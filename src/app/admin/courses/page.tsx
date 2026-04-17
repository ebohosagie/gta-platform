import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import AdminSidebar from '@/components/layout/AdminSidebar'

export default async function AdminCoursesPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
  if (profile?.role !== 'admin') redirect('/dashboard')

  const { data: courses } = await supabase
    .from('courses')
    .select('*, enrollments:enrollments(count)')
    .order('created_at', { ascending: false })

  return (
    <div className="flex min-h-screen bg-[#F7F9FC]">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-heading text-2xl font-extrabold text-[#0B1120]">Courses</h1>
            <p className="text-slate-500 text-sm mt-1">Manage all published and draft courses.</p>
          </div>
          <Link href="/admin/courses/new" className="btn-primary flex items-center gap-2">
            + Upload New Course
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100">
                {['Course', 'Price', 'Level', 'Enrollments', 'Status', 'Actions'].map(h => (
                  <th key={h} className="px-6 py-3 text-left text-xs font-bold text-slate-400 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {courses?.map(c => {
                const enrollCount = (c.enrollments as any)?.[0]?.count || 0
                return (
                  <tr key={c.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-[#0B1120] text-sm">{c.title}</div>
                      <div className="text-xs text-slate-400 mt-0.5 line-clamp-1 max-w-xs">{c.short_description || c.description}</div>
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-[#0B1120]">₦{Number(c.price).toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm text-slate-500">{c.level}</td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-bold text-[#1A6BF0]">{enrollCount}</span>
                      <span className="text-xs text-slate-400 ml-1">students</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                        c.status === 'published'
                          ? 'bg-green-50 text-green-700'
                          : 'bg-slate-100 text-slate-500'
                      }`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <Link
                        href={`/admin/courses/${c.id}`}
                        className="text-xs font-semibold text-[#1A6BF0] hover:underline"
                      >
                        Edit
                      </Link>
                    </td>
                  </tr>
                )
              })}
              {!courses?.length && (
                <tr>
                  <td colSpan={6} className="px-6 py-10 text-center text-slate-400 text-sm">
                    No courses yet.{' '}
                    <Link href="/admin/courses/new" className="text-[#1A6BF0] font-semibold hover:underline">
                      Upload your first course →
                    </Link>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}
