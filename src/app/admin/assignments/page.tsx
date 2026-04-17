'use client'
import { useEffect, useState } from 'react'
import { CheckCircle, ExternalLink } from 'lucide-react'
import toast from 'react-hot-toast'
import { createClient } from '@/lib/supabase/client'
import AdminSidebar from '@/components/layout/AdminSidebar'
import { format } from 'date-fns'

export default function AdminAssignmentsPage() {
  const [submissions, setSubmissions] = useState<any[]>([])
  const [grading, setGrading] = useState<Record<string, { score: string; feedback: string }>>({})
  const [saving, setSaving] = useState<string | null>(null)
  const [filter, setFilter] = useState<'submitted' | 'graded'>('submitted')
  const supabase = createClient()

  useEffect(() => { load() }, [filter])

  async function load() {
    const { data } = await supabase
      .from('assignment_submissions')
      .select('*, student:profiles(full_name,email), assignment:assignments(title,max_score,course_id,course:courses(title))')
      .eq('status', filter)
      .order('submitted_at', { ascending: false })
    setSubmissions(data || [])
  }

  async function grade(subId: string, studentEmail: string, studentName: string, assignmentTitle: string, maxScore: number) {
    const g = grading[subId]
    if (!g?.score) { toast.error('Enter a score.'); return }
    const scoreNum = parseInt(g.score)
    if (isNaN(scoreNum) || scoreNum < 0 || scoreNum > maxScore) { toast.error(`Score must be 0–${maxScore}.`); return }

    setSaving(subId)
    const { data: { user } } = await supabase.auth.getUser()
    const { error } = await supabase.from('assignment_submissions').update({
      status: 'graded',
      score: scoreNum,
      feedback: g.feedback || '',
      graded_at: new Date().toISOString(),
      graded_by: user?.id,
    }).eq('id', subId)

    if (error) { toast.error('Failed to grade.'); setSaving(null); return }
    toast.success('Graded and notified! ✅')
    setSaving(null)
    load()
  }

  return (
    <div className="flex min-h-screen bg-[#F7F9FC]">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <h1 className="font-heading text-2xl font-extrabold text-[#0B1120] mb-1">Grade Assignments</h1>
        <p className="text-slate-500 text-sm mb-6">Review student submissions and provide feedback.</p>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-6">
          {(['submitted', 'graded'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all capitalize ${
                filter === f ? 'bg-[#1A6BF0] text-white' : 'bg-white border border-slate-200 text-slate-500 hover:border-[#1A6BF0]'
              }`}
            >
              {f === 'submitted' ? '⏳ Awaiting Grade' : '✅ Graded'}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {!submissions.length && (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-400">
              {filter === 'submitted' ? 'No pending submissions 🎉' : 'No graded assignments yet.'}
            </div>
          )}
          {submissions.map(s => {
            const student = s.student as any
            const assignment = s.assignment as any
            const course = assignment?.course as any
            const initials = student?.full_name?.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)

            return (
              <div key={s.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                {/* Header */}
                <div className="p-5 flex flex-wrap items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#1A6BF0] flex items-center justify-center text-white font-bold text-sm flex-shrink-0">{initials}</div>
                  <div className="flex-1">
                    <div className="font-heading font-bold text-[#0B1120]">{assignment?.title}</div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      {student?.full_name} · {course?.title} · Submitted {format(new Date(s.submitted_at), 'MMM d, yyyy HH:mm')}
                    </div>
                  </div>
                  {s.status === 'graded' && (
                    <span className="text-sm font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full">
                      {s.score}/{assignment?.max_score}
                    </span>
                  )}
                </div>

                {/* Submission content */}
                <div className="px-5 pb-4 border-t border-slate-50">
                  {s.content && (
                    <div className="mt-4">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-2">Student Response</div>
                      <div className="bg-slate-50 rounded-xl p-4 text-sm text-slate-700 leading-relaxed whitespace-pre-wrap max-h-48 overflow-y-auto">
                        {s.content}
                      </div>
                    </div>
                  )}
                  {s.file_url && (
                    <a href={s.file_url} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-3 text-[#1A6BF0] text-sm font-semibold hover:underline"
                    >
                      <ExternalLink size={14} /> {s.file_name || 'View uploaded file'}
                    </a>
                  )}
                </div>

                {/* Grading form (only for submitted) */}
                {s.status === 'submitted' && (
                  <div className="border-t border-slate-100 p-5 bg-slate-50/50">
                    <div className="grid sm:grid-cols-3 gap-3 mb-3">
                      <div>
                        <label className="label">Score (out of {assignment?.max_score})</label>
                        <input
                          type="number"
                          min={0}
                          max={assignment?.max_score}
                          placeholder={`0–${assignment?.max_score}`}
                          className="input"
                          value={grading[s.id]?.score || ''}
                          onChange={e => setGrading(prev => ({ ...prev, [s.id]: { ...prev[s.id], score: e.target.value } }))}
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="label">Feedback for student</label>
                        <input
                          className="input"
                          placeholder="Write encouraging feedback…"
                          value={grading[s.id]?.feedback || ''}
                          onChange={e => setGrading(prev => ({ ...prev, [s.id]: { ...prev[s.id], feedback: e.target.value } }))}
                        />
                      </div>
                    </div>
                    <button
                      onClick={() => grade(s.id, student?.email, student?.full_name, assignment?.title, assignment?.max_score)}
                      disabled={saving === s.id}
                      className="btn-primary flex items-center gap-2 text-sm disabled:opacity-60"
                    >
                      <CheckCircle size={15} />
                      {saving === s.id ? 'Saving…' : 'Submit Grade & Notify Student'}
                    </button>
                  </div>
                )}

                {/* Existing feedback */}
                {s.status === 'graded' && s.feedback && (
                  <div className="border-t border-slate-100 p-5">
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-2">Your Feedback</div>
                    <p className="text-sm text-slate-600 italic">{s.feedback}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </main>
    </div>
  )
}
