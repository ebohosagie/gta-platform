import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import AdminSidebar from '@/components/layout/AdminSidebar'

export default async function AdminDashboard() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
  if (profile?.role !== 'admin') redirect('/dashboard')

  const [
    { count: studentCount },
    { count: courseCount },
    { data: payments },
    { count: pendingGrades },
    { data: recentEnrollments },
  ] = await Promise.all([
    supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'student'),
    supabase.from('courses').select('*', { count: 'exact', head: true }).eq('status', 'published'),
    supabase.from('payments').select('amount').eq('status', 'success'),
    supabase.from('assignment_submissions').select('*', { count: 'exact', head: true }).eq('status', 'submitted'),
    supabase.from('enrollments').select('*, student:profiles(full_name,email), course:courses(title)').order('enrolled_at', { ascending: false }).limit(8),
  ])

  const totalRevenue = payments?.reduce((sum, p) => sum + Number(p.amount), 0) || 0

  const stats = [
    { icon: '🎓', label: 'Total Students', value: studentCount || 0, color: 'bg-[#E8F0FE]' },
    { icon: '📚', label: 'Published Courses', value: courseCount || 0, color: 'bg-[#E6FAF4]' },
    { icon: '💰', label: 'Total Revenue', value: `₦${totalRevenue.toLocaleString()}`, color: 'bg-amber-50' },
    { icon: '📝', label: 'Pending Grades', value: pendingGrades || 0, color: 'bg-red-50' },
  ]

  return (
    <div className="flex min-h-screen bg-[#F7F9FC]">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <h1 className="font-heading text-2xl font-extrabold text-[#0B1120] mb-1">Admin Dashboard ⚙️</h1>
        <p className="text-slate-500 text-sm mb-8">Overview of Giant Tech Academy.</p>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map(s => (
            <div key={s.label} className={`${s.color} rounded-2xl p-5`}>
              <div className="text-2xl mb-2">{s.icon}</div>
              <div className="font-heading text-2xl font-extrabold text-[#0B1120]">{s.value}</div>
              <div className="text-slate-500 text-xs mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Recent enrollments */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100">
            <h2 className="font-heading font-bold text-[#0B1120]">Recent Enrollments</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100">
                  {['Student', 'Email', 'Course', 'Status', 'Date'].map(h => (
                    <th key={h} className="px-6 py-3 text-left text-xs font-bold text-slate-400 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentEnrollments?.map(e => {
                  const student = e.student as any
                  const course = e.course as any
                  const initials = student?.full_name?.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)
                  return (
                    <tr key={e.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-[#1A6BF0] flex items-center justify-center text-white font-bold text-xs flex-shrink-0">{initials}</div>
                          <span className="text-sm font-medium text-[#0B1120]">{student?.full_name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-3 text-sm text-slate-400">{student?.email}</td>
                      <td className="px-6 py-3 text-sm text-[#0B1120]">{course?.title}</td>
                      <td className="px-6 py-3">
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                          e.status === 'active' ? 'bg-green-50 text-green-700' :
                          e.status === 'pending_payment' ? 'bg-yellow-50 text-yellow-700' :
                          'bg-slate-100 text-slate-500'
                        }`}>{e.status}</span>
                      </td>
                      <td className="px-6 py-3 text-xs text-slate-400">
                        {new Date(e.enrolled_at).toLocaleDateString('en-NG', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}
