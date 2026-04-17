import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import AdminSidebar from '@/components/layout/AdminSidebar'
import { format } from 'date-fns'

export default async function AdminStudentsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
  if (profile?.role !== 'admin') redirect('/dashboard')

  const { data: students } = await supabase
    .from('profiles')
    .select('*, enrollments:enrollments(count)')
    .eq('role', 'student')
    .order('created_at', { ascending: false })

  return (
    <div className="flex min-h-screen bg-[#F7F9FC]">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="font-heading text-2xl font-extrabold text-[#0B1120]">Students</h1>
          <p className="text-slate-500 text-sm mt-1">
            {students?.length || 0} registered students
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-3">
            <input
              className="flex-1 max-w-xs px-4 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#1A6BF0] transition-all"
              placeholder="Search students…"
            />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100">
                  {['Student', 'Email', 'Phone', 'Courses', 'Joined', 'Status'].map(h => (
                    <th key={h} className="px-6 py-3 text-left text-xs font-bold text-slate-400 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {students?.map(s => {
                  const initials = s.full_name?.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2) || '?'
                  const enrollCount = (s.enrollments as any)?.[0]?.count || 0
                  return (
                    <tr key={s.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-[#1A6BF0] flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
                            {initials}
                          </div>
                          <span className="text-sm font-medium text-[#0B1120]">{s.full_name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-3 text-sm text-slate-400">{s.email}</td>
                      <td className="px-6 py-3 text-sm text-slate-400">{s.phone || '—'}</td>
                      <td className="px-6 py-3">
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                          enrollCount > 0 ? 'bg-green-50 text-green-700' : 'bg-slate-100 text-slate-400'
                        }`}>
                          {enrollCount} {enrollCount === 1 ? 'course' : 'courses'}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-xs text-slate-400">
                        {format(new Date(s.created_at), 'MMM d, yyyy')}
                      </td>
                      <td className="px-6 py-3">
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-green-50 text-green-700">
                          Active
                        </span>
                      </td>
                    </tr>
                  )
                })}
                {!students?.length && (
                  <tr>
                    <td colSpan={6} className="px-6 py-10 text-center text-slate-400 text-sm">
                      No students registered yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}
