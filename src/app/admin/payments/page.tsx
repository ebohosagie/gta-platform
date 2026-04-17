import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import AdminSidebar from '@/components/layout/AdminSidebar'
import { format } from 'date-fns'

export default async function AdminPaymentsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
  if (profile?.role !== 'admin') redirect('/dashboard')

  const { data: payments } = await supabase
    .from('payments')
    .select('*, student:profiles(full_name,email), course:courses(title)')
    .order('created_at', { ascending: false })

  const successful = payments?.filter(p => p.status === 'success') || []
  const totalRevenue = successful.reduce((sum, p) => sum + Number(p.amount), 0)
  const pending = payments?.filter(p => p.status === 'pending') || []

  return (
    <div className="flex min-h-screen bg-[#F7F9FC]">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="font-heading text-2xl font-extrabold text-[#0B1120]">Payments</h1>
          <p className="text-slate-500 text-sm mt-1">All payment records processed via Paystack.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-[#E6FAF4] rounded-2xl p-5">
            <div className="text-2xl mb-1">💰</div>
            <div className="font-heading text-2xl font-extrabold text-[#0B1120]">₦{totalRevenue.toLocaleString()}</div>
            <div className="text-slate-500 text-xs mt-0.5">Total Revenue</div>
          </div>
          <div className="bg-[#E8F0FE] rounded-2xl p-5">
            <div className="text-2xl mb-1">✅</div>
            <div className="font-heading text-2xl font-extrabold text-[#0B1120]">{successful.length}</div>
            <div className="text-slate-500 text-xs mt-0.5">Successful Payments</div>
          </div>
          <div className="bg-amber-50 rounded-2xl p-5">
            <div className="text-2xl mb-1">⏳</div>
            <div className="font-heading text-2xl font-extrabold text-[#0B1120]">{pending.length}</div>
            <div className="text-slate-500 text-xs mt-0.5">Pending</div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100">
                  {['Student', 'Course', 'Amount', 'Reference', 'Status', 'Date'].map(h => (
                    <th key={h} className="px-6 py-3 text-left text-xs font-bold text-slate-400 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {payments?.map(p => {
                  const student = p.student as any
                  const course = p.course as any
                  return (
                    <tr key={p.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-3">
                        <div className="text-sm font-medium text-[#0B1120]">{student?.full_name}</div>
                        <div className="text-xs text-slate-400">{student?.email}</div>
                      </td>
                      <td className="px-6 py-3 text-sm text-slate-600">{course?.title}</td>
                      <td className="px-6 py-3 text-sm font-bold text-[#0B1120]">
                        ₦{Number(p.amount).toLocaleString()}
                      </td>
                      <td className="px-6 py-3">
                        <code className="text-xs bg-slate-100 px-2 py-1 rounded font-mono">
                          {p.paystack_reference || '—'}
                        </code>
                      </td>
                      <td className="px-6 py-3">
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                          p.status === 'success'
                            ? 'bg-green-50 text-green-700'
                            : p.status === 'pending'
                            ? 'bg-yellow-50 text-yellow-700'
                            : 'bg-red-50 text-red-700'
                        }`}>
                          {p.status}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-xs text-slate-400">
                        {format(new Date(p.created_at), 'MMM d, yyyy')}
                      </td>
                    </tr>
                  )
                })}
                {!payments?.length && (
                  <tr>
                    <td colSpan={6} className="px-6 py-10 text-center text-slate-400 text-sm">
                      No payment records yet.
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
