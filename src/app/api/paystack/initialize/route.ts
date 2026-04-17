import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { courseId } = await req.json()
  if (!courseId) return NextResponse.json({ error: 'courseId required' }, { status: 400 })

  const [{ data: course }, { data: profile }] = await Promise.all([
    supabase.from('courses').select('id,title,price').eq('id', courseId).single(),
    supabase.from('profiles').select('email,full_name').eq('id', user.id).single(),
  ])

  if (!course) return NextResponse.json({ error: 'Course not found' }, { status: 404 })

  // Upsert enrollment (pending payment)
  const { data: enrollment } = await supabase
    .from('enrollments')
    .upsert({ student_id: user.id, course_id: courseId, status: 'pending_payment' })
    .select()
    .single()

  // Unique reference
  const reference = `GTA-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`
  const amountKobo = Math.round(course.price * 100)

  // Create payment record
  await supabase.from('payments').insert({
    student_id: user.id,
    course_id: courseId,
    enrollment_id: enrollment?.id,
    amount: course.price,
    currency: 'NGN',
    paystack_reference: reference,
    status: 'pending',
  })

  // Call Paystack
  const res = await fetch('https://api.paystack.co/transaction/initialize', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email: profile?.email || user.email,
      amount: amountKobo,
      reference,
      currency: 'NGN',
      metadata: {
        courseId,
        enrollmentId: enrollment?.id,
        studentId: user.id,
        courseName: course.title,
        studentName: profile?.full_name,
      },
      callback_url: `${process.env.NEXT_PUBLIC_APP_URL}/api/paystack/verify?ref=${reference}`,
    }),
  })

  const data = await res.json()
  return NextResponse.json(data)
}
