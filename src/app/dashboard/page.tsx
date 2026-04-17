import { redirect } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import StudentSidebar from '@/components/layout/StudentSidebar'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const [{ data: profile }, { data: enrollments }, { data: submissions }] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user.id).single(),
    supabase.from('enrollments').select('*, course:courses(id,title,slug,thumbnail_url,duration_weeks)').eq('student_id', user.id).eq('status', 'active'),
    supabase.from('assignment_submissions').select('*, assignment:assignments(title,course_id)').eq('student_id', user.id).order('submitted_at', { ascending: false }).limit(5),
  ])

  const firstName = profile?.full_name?.split(' ')[0] || 'Student'
  const graded = submissions?.filter(s => s.status === 'graded') || []

  return (
    <div className="flex min-h-screen bg-[#F7F9FC]">
      <StudentSidebar />
      <main className="flex-1 p-8 overflow-y-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-heading text-2xl font-extrabold text-[#0B1120]">
            Welcome back, {firstName}! 👋
          </h1>
          <p className="text-slate-500 text-sm mt-1">Here&apos;s what&apos;s happening with your learning today.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { icon: '📚', label: 'Active Courses', value: enrollments?.length || 0 },
            { icon: '✅', label: 'Graded Assignments', value: graded.length },
            { icon: '📝', label: 'Total Submissions', value: submissions?.length || 0 },
            { icon: '🔬', label: 'Electronics Lab', value: '→' },
        { icon: '🔥', label: 'Keep Learning!', value: '💪' },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-2xl border border-slate-200 p-5">
              <div className="text-2xl mb-1">{s.icon}</div>
              <div className="font-heading text-2xl font-extrabold text-[#0B1120]">{s.value}</div>
              <div className="text-slate-400 text-xs mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Enrolled courses */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading font-bold text-[#0B1120]">Continue Learning</h2>
            <Link href="/my-courses" className="text-xs text-[#1A6BF0] font-semibold hover:underline">View all →</Link>
          </div>
          {!enrollments?.length ? (
            <div className="text-center py-8">
              <div className="text-4xl mb-3">📚</div>
              <p className="text-slate-500 text-sm mb-4">You haven&apos;t enrolled in any courses yet.</p>
              <Link href="/courses" className="btn-primary">Browse Courses</Link>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {enrollments.map(e => {
                const c = e.course as any
                return (
                  <Link
                    key={e.id}
                    href={`/my-courses/${c?.id}`}
                    className="border border-slate-200 rounded-xl p-4 hover:border-[#1A6BF0]/40 hover:bg-[#E8F0FE]/30 transition-all group"
                  >
                    <div className="font-heading font-bold text-[#0B1120] mb-1 group-hover:text-[#1A6BF0] transition-colors">
                      {c?.title}
                    </div>
                    <div className="text-xs text-slate-400">{c?.duration_weeks} weeks · Active</div>
                    <div className="mt-3 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <div className="h-full bg-[#1A6BF0] rounded-full w-1/3" />
                    </div>
                    <div className="text-[10px] text-[#1A6BF0] mt-1">33% complete</div>
                  </Link>
                )
              })}
            </div>
          )}
        </div>

        {/* Recent submissions */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading font-bold text-[#0B1120]">Recent Assignments</h2>
            <Link href="/assignments" className="text-xs text-[#1A6BF0] font-semibold hover:underline">View all →</Link>
          </div>
          {!submissions?.length ? (
            <p className="text-slate-400 text-sm text-center py-6">No submissions yet.</p>
          ) : (
            <div className="space-y-3">
              {submissions.map(s => {
                const a = s.assignment as any
                return (
                  <div key={s.id} className="flex items-center gap-3 p-3 rounded-xl border border-slate-100">
                    <div className="w-9 h-9 rounded-lg bg-[#E8F0FE] flex items-center justify-center text-sm flex-shrink-0">📝</div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-[#0B1120] truncate">{a?.title}</div>
                      <div className="text-xs text-slate-400">Submitted</div>
                    </div>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ${
                      s.status === 'graded'
                        ? 'bg-green-50 text-green-700'
                        : s.status === 'submitted'
                        ? 'bg-yellow-50 text-yellow-700'
                        : 'bg-slate-100 text-slate-500'
                    }`}>
                      {s.status === 'graded' ? `${s.score}/${(a as any)?.max_score || 100}` : s.status}
                    </span>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
