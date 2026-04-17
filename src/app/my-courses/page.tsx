'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import toast from 'react-hot-toast'
import { createClient } from '@/lib/supabase/client'
import StudentSidebar from '@/components/layout/StudentSidebar'

export default function MyCoursesPage() {
  const [enrollments, setEnrollments] = useState<any[]>([])
  const [allCourses, setAllCourses] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [enrollingId, setEnrollingId] = useState<string | null>(null)
  const supabase = createClient()
  const params = useSearchParams()

  useEffect(() => {
    const payment = params.get('payment')
    if (payment === 'success') toast.success('Payment successful! Your course is now active. 🎉')
    if (payment === 'failed') toast.error('Payment failed or was cancelled. Please try again.')
  }, [params])

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    setLoading(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const [{ data: enrols }, { data: courses }] = await Promise.all([
      supabase.from('enrollments').select('*, course:courses(*)').eq('student_id', user.id),
      supabase.from('courses').select('*').eq('status', 'published'),
    ])

    setEnrollments(enrols || [])
    setAllCourses(courses || [])
    setLoading(false)
  }

  async function handleEnroll(courseId: string) {
    setEnrollingId(courseId)
    try {
      const res = await fetch('/api/paystack/initialize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId }),
      })
      const data = await res.json()
      if (data.data?.authorization_url) {
        window.location.href = data.data.authorization_url
      } else {
        toast.error('Could not initialize payment. Please try again.')
      }
    } catch {
      toast.error('Payment error. Please try again.')
    } finally {
      setEnrollingId(null)
    }
  }

  const enrolledIds = new Set(enrollments.map(e => e.course_id))
  const activeEnrollments = enrollments.filter(e => e.status === 'active')
  const unenrolledCourses = allCourses.filter(c => !enrolledIds.has(c.id))

  const ICONS: Record<string, string> = {
    'web-development': '💻',
    'python-programming': '🐍',
    'robotics-kids': '🤖',
    'graphic-design': '🎨',
    'video-editing': '🎬',
    'data-analysis': '📊',
  }

  return (
    <div className="flex min-h-screen bg-[#F7F9FC]">
      <StudentSidebar />
      <main className="flex-1 p-8">
        <h1 className="font-heading text-2xl font-extrabold text-[#0B1120] mb-1">My Courses</h1>
        <p className="text-slate-500 text-sm mb-8">Your active enrollments and available courses.</p>

        {/* Active enrollments */}
        {activeEnrollments.length > 0 && (
          <div className="mb-10">
            <h2 className="font-heading font-bold text-[#0B1120] mb-4 flex items-center gap-2">
              📚 Enrolled ({activeEnrollments.length})
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeEnrollments.map(e => {
                const c = e.course as any
                const icon = ICONS[c?.slug?.split('-').slice(0, 2).join('-')] || '📚'
                return (
                  <div key={e.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden group hover:border-[#1A6BF0]/40 hover:shadow-md transition-all">
                    <div className="h-24 bg-[#E8F0FE] flex items-center justify-center text-5xl">{icon}</div>
                    <div className="p-4">
                      <div className="font-heading font-bold text-[#0B1120] mb-1">{c?.title}</div>
                      <div className="text-xs text-slate-400 mb-3">{c?.duration_weeks} weeks · {c?.level}</div>
                      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden mb-1">
                        <div className="h-full bg-[#1A6BF0] rounded-full w-1/4" />
                      </div>
                      <div className="text-xs text-[#1A6BF0] mb-3">25% complete</div>
                      <div className="flex gap-2">
                        <Link href="/ai-teacher" className="flex-1 text-center btn-primary !py-2 !text-xs">
                          AI Teacher
                        </Link>
                        <Link href="/assignments" className="flex-1 text-center btn-outline !py-2 !text-xs">
                          Assignments
                        </Link>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Available to enroll */}
        <div>
          <h2 className="font-heading font-bold text-[#0B1120] mb-4 flex items-center gap-2">
            🔍 Available Courses ({unenrolledCourses.length})
          </h2>
          {!unenrolledCourses.length && !loading && (
            <p className="text-slate-400 text-sm">You&apos;re enrolled in all available courses! 🎉</p>
          )}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {unenrolledCourses.map(c => {
              const icon = ICONS[c.slug?.split('-').slice(0, 2).join('-')] || '📚'
              return (
                <div key={c.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-[#1A6BF0]/40 hover:shadow-md transition-all">
                  <div className="h-24 bg-slate-50 flex items-center justify-center text-5xl">{icon}</div>
                  <div className="p-4">
                    <div className="font-heading font-bold text-[#0B1120] mb-0.5">{c.title}</div>
                    <div className="text-xs text-slate-400 mb-3">{c.duration_weeks} weeks · {c.level}</div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-heading font-bold text-[#0B1120]">₦{Number(c.price).toLocaleString()}</span>
                      <span className="text-xs text-slate-400">🏅 Certificate</span>
                    </div>
                    <button
                      onClick={() => handleEnroll(c.id)}
                      disabled={enrollingId === c.id}
                      className="w-full btn-primary !py-2 !text-sm disabled:opacity-60"
                    >
                      {enrollingId === c.id ? 'Redirecting to Paystack…' : 'Enroll & Pay with Paystack'}
                    </button>
                    <p className="text-xs text-slate-400 text-center mt-1.5">🔒 Secured by Paystack</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </main>
    </div>
  )
}
