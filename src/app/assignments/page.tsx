'use client'
import { useEffect, useState } from 'react'
import { CheckCircle, Clock, Upload, Send } from 'lucide-react'
import toast from 'react-hot-toast'
import { createClient } from '@/lib/supabase/client'
import StudentSidebar from '@/components/layout/StudentSidebar'
import { format } from 'date-fns'

export default function AssignmentsPage() {
  const [assignments, setAssignments] = useState<any[]>([])
  const [submissions, setSubmissions] = useState<Record<string, any>>({})
  const [activeId, setActiveId] = useState<string | null>(null)
  const [content, setContent] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    load()
  }, [])

  async function load() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    // Get enrolled course IDs
    const { data: enrollments } = await supabase
      .from('enrollments')
      .select('course_id')
      .eq('student_id', user.id)
      .eq('status', 'active')

    const courseIds = enrollments?.map(e => e.course_id) || []
    if (!courseIds.length) return

    // Get assignments for those courses
    const { data: asgns } = await supabase
      .from('assignments')
      .select('*, course:courses(title)')
      .in('course_id', courseIds)
      .order('due_date', { ascending: true })

    setAssignments(asgns || [])

    // Get this student's submissions
    const aIds = asgns?.map(a => a.id) || []
    if (aIds.length) {
      const { data: subs } = await supabase
        .from('assignment_submissions')
        .select('*')
        .eq('student_id', user.id)
        .in('assignment_id', aIds)

      const map: Record<string, any> = {}
      subs?.forEach(s => { map[s.assignment_id] = s })
      setSubmissions(map)
    }
  }

  async function handleSubmit(assignmentId: string) {
    if (!content && !file) { toast.error('Add a response or upload a file.'); return }
    setSubmitting(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    let fileUrl = null, fileName = null
    if (file) {
      const ext = file.name.split('.').pop()
      const path = `${user.id}/${assignmentId}/${Date.now()}.${ext}`
      const { data: uploaded } = await supabase.storage.from('assignment-submissions').upload(path, file, { upsert: true })
      if (uploaded) {
        const { data: url } = supabase.storage.from('assignment-submissions').getPublicUrl(path)
        fileUrl = url.publicUrl
        fileName = file.name
      }
    }

    const { error } = await supabase.from('assignment_submissions').upsert({
      assignment_id: assignmentId,
      student_id: user.id,
      content,
      file_url: fileUrl,
      file_name: fileName,
      status: 'submitted',
      submitted_at: new Date().toISOString(),
    })

    if (error) { toast.error('Submission failed.'); setSubmitting(false); return }
    toast.success('Assignment submitted! ✅')
    setActiveId(null)
    setContent('')
    setFile(null)
    load()
    setSubmitting(false)
  }

  const pending = assignments.filter(a => !submissions[a.id])
  const submitted = assignments.filter(a => submissions[a.id])

  return (
    <div className="flex min-h-screen bg-[#F7F9FC]">
      <StudentSidebar />
      <main className="flex-1 p-8">
        <h1 className="font-heading text-2xl font-extrabold text-[#0B1120] mb-1">Assignments</h1>
        <p className="text-slate-500 text-sm mb-8">Submit your work and track feedback from your teacher.</p>

        {/* Pending */}
        <h2 className="font-heading font-bold text-[#0B1120] mb-3 flex items-center gap-2">
          <Clock size={16} className="text-yellow-500" /> Pending ({pending.length})
        </h2>
        <div className="space-y-3 mb-8">
          {!pending.length && <p className="text-slate-400 text-sm">No pending assignments. 🎉</p>}
          {pending.map(a => (
            <div key={a.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
              <div className="flex items-center gap-4 p-5">
                <div className="w-10 h-10 rounded-xl bg-yellow-50 flex items-center justify-center text-xl flex-shrink-0">📝</div>
                <div className="flex-1">
                  <div className="font-semibold text-[#0B1120]">{a.title}</div>
                  <div className="text-xs text-slate-400">{(a.course as any)?.title} · {a.due_date ? `Due ${format(new Date(a.due_date), 'MMM d, yyyy')}` : 'No due date'}</div>
                </div>
                <button
                  onClick={() => setActiveId(activeId === a.id ? null : a.id)}
                  className="btn-primary !py-2 !px-4 text-sm"
                >
                  {activeId === a.id ? 'Cancel' : 'Submit'}
                </button>
              </div>

              {activeId === a.id && (
                <div className="border-t border-slate-100 p-5">
                  <p className="text-slate-600 text-sm mb-4 leading-relaxed">{a.description}</p>
                  <div className="mb-4">
                    <label className="label">Your Answer</label>
                    <textarea
                      value={content}
                      onChange={e => setContent(e.target.value)}
                      rows={5}
                      className="input resize-none"
                      placeholder="Write your response, paste code, or explain your approach…"
                    />
                  </div>
                  <div className="mb-4">
                    <label className="label">Upload File <span className="text-slate-400 normal-case font-normal">(optional — PDF, ZIP, image)</span></label>
                    <label className="flex items-center gap-3 p-3 border-2 border-dashed border-slate-200 rounded-xl cursor-pointer hover:border-[#1A6BF0] hover:bg-[#E8F0FE]/30 transition-all">
                      <Upload size={18} className="text-slate-400 flex-shrink-0" />
                      <span className="text-sm text-slate-500">{file ? file.name : 'Click to upload file'}</span>
                      <input type="file" className="hidden" accept=".pdf,.zip,.jpg,.jpeg,.png,.py,.js,.html,.css" onChange={e => setFile(e.target.files?.[0] || null)} />
                    </label>
                  </div>
                  <button
                    onClick={() => handleSubmit(a.id)}
                    disabled={submitting || (!content && !file)}
                    className="btn-primary flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <Send size={15} />
                    {submitting ? 'Submitting…' : 'Submit Assignment'}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Submitted */}
        <h2 className="font-heading font-bold text-[#0B1120] mb-3 flex items-center gap-2">
          <CheckCircle size={16} className="text-green-500" /> Submitted ({submitted.length})
        </h2>
        <div className="space-y-3">
          {!submitted.length && <p className="text-slate-400 text-sm">No submissions yet.</p>}
          {submitted.map(a => {
            const sub = submissions[a.id]
            return (
              <div key={a.id} className="bg-white rounded-2xl border border-slate-200 p-5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center text-xl flex-shrink-0">✅</div>
                  <div className="flex-1">
                    <div className="font-semibold text-[#0B1120]">{a.title}</div>
                    <div className="text-xs text-slate-400">{(a.course as any)?.title} · Submitted {format(new Date(sub.submitted_at), 'MMM d, yyyy')}</div>
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                    sub.status === 'graded' ? 'bg-green-50 text-green-700' : 'bg-yellow-50 text-yellow-700'
                  }`}>
                    {sub.status === 'graded' ? `${sub.score}/${a.max_score}` : 'Awaiting grade'}
                  </span>
                </div>
                {sub.status === 'graded' && sub.feedback && (
                  <div className="mt-4 p-4 bg-[#E8F0FE] rounded-xl border-l-4 border-[#1A6BF0]">
                    <div className="text-xs font-bold text-[#1A6BF0] uppercase tracking-wide mb-1">Teacher Feedback</div>
                    <p className="text-sm text-[#0B1120] leading-relaxed">{sub.feedback}</p>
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
