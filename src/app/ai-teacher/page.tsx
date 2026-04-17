'use client'
import { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, Loader2, RefreshCw } from 'lucide-react'
import StudentSidebar from '@/components/layout/StudentSidebar'
import { createClient } from '@/lib/supabase/client'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

const QUICK_PROMPTS = [
  'Explain the basics to me',
  'Give me a quiz',
  'Show me a code example',
  'What should I learn next?',
  'Help me with a project idea',
]

export default function AITeacherPage() {
  const [courses, setCourses] = useState<any[]>([])
  const [selectedCourse, setSelectedCourse] = useState<any>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [loadingHistory, setLoadingHistory] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  const supabase = createClient()

  useEffect(() => {
    async function loadEnrollments() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      const { data } = await supabase
        .from('enrollments')
        .select('course:courses(id,title,slug)')
        .eq('student_id', user.id)
        .eq('status', 'active')
      if (data?.length) {
        const list = data.map(e => e.course as any).filter(Boolean)
        setCourses(list)
        setSelectedCourse(list[0])
      }
    }
    loadEnrollments()
  }, [])

  useEffect(() => {
    if (!selectedCourse) return
    loadChatHistory(selectedCourse.id)
  }, [selectedCourse])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  async function loadChatHistory(courseId: string) {
    setLoadingHistory(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    const { data } = await supabase
      .from('ai_chat_history')
      .select('role,content')
      .eq('student_id', user.id)
      .eq('course_id', courseId)
      .order('created_at', { ascending: true })
      .limit(50)
    setMessages((data as Message[]) || [])
    setLoadingHistory(false)
  }

  async function sendMessage(text?: string) {
    const msg = text || input.trim()
    if (!msg || loading || !selectedCourse) return
    setInput('')

    const userMsg: Message = { role: 'user', content: msg }
    setMessages(prev => [...prev, userMsg])
    setLoading(true)

    try {
      const res = await fetch('/api/ai-teacher', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: msg,
          courseId: selectedCourse.id,
          chatHistory: messages,
        }),
      })
      const data = await res.json()
      if (data.message) {
        setMessages(prev => [...prev, { role: 'assistant', content: data.message }])
      }
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, I had trouble responding. Please try again.' }])
    } finally {
      setLoading(false)
    }
  }

  function clearChat() {
    setMessages([])
  }

  return (
    <div className="flex min-h-screen bg-[#F7F9FC]">
      <StudentSidebar />
      <main className="flex-1 flex flex-col p-6 overflow-hidden" style={{ maxHeight: '100vh' }}>
        <div className="mb-4 flex items-center justify-between flex-shrink-0">
          <div>
            <h1 className="font-heading text-xl font-extrabold text-[#0B1120]">AI Teacher 🤖</h1>
            <p className="text-slate-500 text-sm">Powered by Claude AI — ask anything about your course</p>
          </div>
          <button onClick={clearChat} className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-600 transition-colors">
            <RefreshCw size={13} /> New Chat
          </button>
        </div>

        {/* Course selector */}
        {courses.length > 0 && (
          <div className="flex gap-2 mb-4 flex-wrap flex-shrink-0">
            {courses.map(c => (
              <button
                key={c.id}
                onClick={() => setSelectedCourse(c)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  selectedCourse?.id === c.id
                    ? 'bg-[#1A6BF0] text-white border-[#1A6BF0]'
                    : 'bg-white text-slate-500 border-slate-200 hover:border-[#1A6BF0]'
                }`}
              >
                {c.title}
              </button>
            ))}
          </div>
        )}

        {!selectedCourse ? (
          <div className="flex-1 bg-white rounded-2xl border border-slate-200 flex items-center justify-center">
            <div className="text-center p-10">
              <Bot size={40} className="mx-auto text-slate-300 mb-4" />
              <p className="font-heading font-bold text-[#0B1120] mb-2">No enrolled courses</p>
              <p className="text-slate-500 text-sm">Enroll in a course to access the AI Teacher.</p>
            </div>
          </div>
        ) : (
          <div className="flex-1 bg-white rounded-2xl border border-slate-200 flex flex-col overflow-hidden">
            {/* Chat header */}
            <div className="bg-[#1A6BF0] px-5 py-3 flex items-center gap-3 flex-shrink-0">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <Bot size={16} className="text-white" />
              </div>
              <div>
                <div className="font-heading font-bold text-white text-sm">AI Teacher</div>
                <div className="text-white/70 text-xs">{selectedCourse?.title}</div>
              </div>
              <div className="ml-auto text-xs bg-[#00C48C]/25 text-[#00C48C] px-3 py-1 rounded-full font-semibold">
                ● Online
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {loadingHistory ? (
                <div className="flex justify-center py-10">
                  <Loader2 className="animate-spin text-slate-300" size={24} />
                </div>
              ) : messages.length === 0 ? (
                <div className="flex flex-col items-center py-10 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-[#E8F0FE] flex items-center justify-center text-3xl mb-4">🤖</div>
                  <p className="font-heading font-bold text-[#0B1120] mb-1">Hi! I&apos;m your AI Teacher</p>
                  <p className="text-slate-400 text-sm max-w-xs mb-6">Ask me anything about {selectedCourse?.title}. I&apos;ll explain, quiz you, and give examples!</p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {QUICK_PROMPTS.map(p => (
                      <button
                        key={p}
                        onClick={() => sendMessage(p)}
                        className="px-3 py-1.5 rounded-full border border-[#1A6BF0] bg-[#E8F0FE] text-[#1A6BF0] text-xs font-medium hover:bg-[#1A6BF0] hover:text-white transition-all"
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((msg, i) => (
                  <div key={i} className={`flex gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs ${
                      msg.role === 'user' ? 'bg-[#1A6BF0] text-white' : 'bg-[#E8F0FE]'
                    }`}>
                      {msg.role === 'user' ? <User size={13} className="text-white" /> : <Bot size={13} className="text-[#1A6BF0]" />}
                    </div>
                    <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                      msg.role === 'user'
                        ? 'bg-[#1A6BF0] text-white rounded-tr-sm'
                        : 'bg-[#F1F5F9] text-[#1C2A40] rounded-tl-sm'
                    }`}>
                      {msg.content}
                    </div>
                  </div>
                ))
              )}
              {loading && (
                <div className="flex gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-[#E8F0FE] flex items-center justify-center flex-shrink-0">
                    <Bot size={13} className="text-[#1A6BF0]" />
                  </div>
                  <div className="bg-[#F1F5F9] rounded-2xl rounded-tl-sm px-4 py-2.5 flex gap-1 items-center">
                    {[0, 150, 300].map(d => (
                      <span
                        key={d}
                        className="w-1.5 h-1.5 bg-[#1A6BF0] rounded-full inline-block"
                        style={{ animation: `bounce 0.8s ${d}ms infinite` }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="border-t border-slate-100 px-4 py-3 flex gap-2 flex-shrink-0">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage() } }}
                placeholder={`Ask about ${selectedCourse?.title}…`}
                className="flex-1 px-4 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#1A6BF0] focus:ring-2 focus:ring-[#1A6BF0]/10 transition-all"
              />
              <button
                onClick={() => sendMessage()}
                disabled={!input.trim() || loading}
                className="w-9 h-9 rounded-xl bg-[#1A6BF0] flex items-center justify-center transition-all hover:bg-[#0D4BBF] disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
              >
                <Send size={15} className="text-white" />
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
