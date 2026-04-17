import Anthropic from '@anthropic-ai/sdk'
import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export async function POST(req: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { message, courseId, chatHistory } = await req.json()
  if (!message || !courseId) return NextResponse.json({ error: 'Missing fields' }, { status: 400 })

  // Verify the student is enrolled
  const { data: enrollment } = await supabase
    .from('enrollments')
    .select('id')
    .eq('student_id', user.id)
    .eq('course_id', courseId)
    .eq('status', 'active')
    .single()

  if (!enrollment) {
    return NextResponse.json({ error: 'Not enrolled in this course' }, { status: 403 })
  }

  // Get course context
  const { data: course } = await supabase
    .from('courses')
    .select('title, description, level, tags')
    .eq('id', courseId)
    .single()

  // Get student profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name')
    .eq('id', user.id)
    .single()

  const systemPrompt = `You are an expert, patient AI teacher at Giant Tech Academy in Port Harcourt, Nigeria.

Student name: ${profile?.full_name || 'Student'}
Course: ${course?.title}
Level: ${course?.level}
Course description: ${course?.description}
Topics covered: ${course?.tags?.join(', ')}

Your teaching approach:
- Use simple, clear English suitable for Nigerian students at the ${course?.level} level
- Give practical, real-world examples — especially from Nigerian/African contexts where possible
- Break down complex concepts into small, digestible steps
- Use analogies that relate to everyday Nigerian life when helpful
- Celebrate progress and encourage the student warmly
- When explaining code, always include working examples with explanations
- After explaining, ask a follow-up question to check understanding
- Suggest mini-exercises to reinforce learning
- If a student seems confused, try a completely different explanation approach
- Keep responses focused and not overly long — students learn better in short bursts
- If asked something outside this course scope, gently redirect back to ${course?.title}

Always respond in a warm, encouraging, and professional tone.`

  const messages = [
    ...(chatHistory || []).map((m: any) => ({ role: m.role as 'user' | 'assistant', content: m.content })),
    { role: 'user' as const, content: message },
  ]

  try {
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      system: systemPrompt,
      messages,
    })

    const assistantMessage = response.content[0].type === 'text' ? response.content[0].text : ''

    // Save both messages to history
    await supabase.from('ai_chat_history').insert([
      { student_id: user.id, course_id: courseId, role: 'user', content: message },
      { student_id: user.id, course_id: courseId, role: 'assistant', content: assistantMessage },
    ])

    return NextResponse.json({ message: assistantMessage })
  } catch (err) {
    console.error('AI Teacher error:', err)
    return NextResponse.json({ error: 'AI service error' }, { status: 500 })
  }
}
