'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { Upload, Plus, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { createClient } from '@/lib/supabase/client'
import AdminSidebar from '@/components/layout/AdminSidebar'

const LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Kids (8–16)', 'All Levels']

export default function NewCoursePage() {
  const [thumbnail, setThumbnail] = useState<File | null>(null)
  const [modules, setModules] = useState([{ title: '', description: '', content: '' }])
  const [publishing, setPublishing] = useState(false)
  const router = useRouter()
  const supabase = createClient()
  const { register, handleSubmit, formState: { errors } } = useForm()

  function addModule() {
    setModules(prev => [...prev, { title: '', description: '', content: '' }])
  }
  function removeModule(i: number) {
    setModules(prev => prev.filter((_, idx) => idx !== i))
  }
  function updateModule(i: number, field: string, val: string) {
    setModules(prev => prev.map((m, idx) => idx === i ? { ...m, [field]: val } : m))
  }

  async function onSubmit(values: any) {
    setPublishing(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    // Upload thumbnail if provided
    let thumbnailUrl = null
    if (thumbnail) {
      const ext = thumbnail.name.split('.').pop()
      const path = `${Date.now()}.${ext}`
      const { data } = await supabase.storage.from('course-thumbnails').upload(path, thumbnail)
      if (data) {
        const { data: url } = supabase.storage.from('course-thumbnails').getPublicUrl(path)
        thumbnailUrl = url.publicUrl
      }
    }

    const slug = values.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')

    // Create course
    const { data: course, error: courseErr } = await supabase.from('courses').insert({
      title: values.title,
      slug: `${slug}-${Date.now()}`,
      description: values.description,
      short_description: values.short_description,
      price: parseFloat(values.price),
      duration_weeks: parseInt(values.duration_weeks) || null,
      level: values.level,
      tags: values.tags?.split(',').map((t: string) => t.trim()).filter(Boolean) || [],
      thumbnail_url: thumbnailUrl,
      status: values.publish === 'true' ? 'published' : 'draft',
      created_by: user.id,
    }).select().single()

    if (courseErr) { toast.error('Failed to create course.'); setPublishing(false); return }

    // Create modules
    const validModules = modules.filter(m => m.title.trim())
    if (validModules.length) {
      await supabase.from('course_modules').insert(
        validModules.map((m, i) => ({
          course_id: course.id,
          title: m.title,
          description: m.description,
          content: m.content,
          order_index: i,
        }))
      )
    }

    toast.success('Course created! 🎉')
    router.push('/admin/courses')
  }

  return (
    <div className="flex min-h-screen bg-[#F7F9FC]">
      <AdminSidebar />
      <main className="flex-1 p-8 max-w-3xl">
        <h1 className="font-heading text-2xl font-extrabold text-[#0B1120] mb-1">Upload New Course</h1>
        <p className="text-slate-500 text-sm mb-8">Fill in the details to create and publish a course.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Thumbnail */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="font-heading font-bold text-[#0B1120] mb-4">Course Thumbnail</h2>
            <label className="block border-2 border-dashed border-slate-200 rounded-xl p-8 text-center cursor-pointer hover:border-[#1A6BF0] hover:bg-[#E8F0FE]/30 transition-all">
              <div className="text-4xl mb-3">{thumbnail ? '🖼️' : '📸'}</div>
              <p className="text-slate-500 text-sm">{thumbnail ? thumbnail.name : 'Click to upload course thumbnail'}</p>
              <p className="text-slate-400 text-xs mt-1">PNG or JPG · Max 5MB · Recommended 800×450px</p>
              <input type="file" accept="image/*" className="hidden" onChange={e => setThumbnail(e.target.files?.[0] || null)} />
            </label>
          </div>

          {/* Course info */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="font-heading font-bold text-[#0B1120] mb-4">Course Information</h2>
            <div className="space-y-4">
              <div>
                <label className="label">Course Title *</label>
                <input {...register('title', { required: true })} className="input" placeholder="e.g. Web Development" />
                {errors.title && <p className="text-red-500 text-xs mt-1">Title is required</p>}
              </div>
              <div>
                <label className="label">Short Description</label>
                <input {...register('short_description')} className="input" placeholder="One-liner shown on course cards" />
              </div>
              <div>
                <label className="label">Full Description *</label>
                <textarea {...register('description', { required: true })} rows={4} className="input resize-none" placeholder="Detailed course description…" />
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="label">Price (₦) *</label>
                  <input {...register('price', { required: true })} type="number" className="input" placeholder="25000" />
                </div>
                <div>
                  <label className="label">Duration (weeks)</label>
                  <input {...register('duration_weeks')} type="number" className="input" placeholder="8" />
                </div>
                <div>
                  <label className="label">Level</label>
                  <select {...register('level')} className="input">
                    {LEVELS.map(l => <option key={l}>{l}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="label">Tags <span className="text-slate-400 normal-case font-normal">(comma-separated)</span></label>
                <input {...register('tags')} className="input" placeholder="HTML, CSS, JavaScript" />
              </div>
              <div>
                <label className="label">Publish Status</label>
                <select {...register('publish')} className="input">
                  <option value="true">Published (visible to students)</option>
                  <option value="false">Draft (hidden)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Modules */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading font-bold text-[#0B1120]">Course Modules ({modules.length})</h2>
              <button type="button" onClick={addModule} className="flex items-center gap-1.5 text-xs font-semibold text-[#1A6BF0] hover:underline">
                <Plus size={14} /> Add Module
              </button>
            </div>
            <div className="space-y-4">
              {modules.map((m, i) => (
                <div key={i} className="border border-slate-200 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-slate-400">Module {i + 1}</span>
                    {modules.length > 1 && (
                      <button type="button" onClick={() => removeModule(i)} className="text-red-400 hover:text-red-600 transition-colors">
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                  <div className="space-y-3">
                    <input className="input" placeholder="Module title *" value={m.title} onChange={e => updateModule(i, 'title', e.target.value)} />
                    <input className="input" placeholder="Module description" value={m.description} onChange={e => updateModule(i, 'description', e.target.value)} />
                    <textarea className="input resize-none" rows={3} placeholder="Module content / lesson notes (Markdown supported)" value={m.content} onChange={e => updateModule(i, 'content', e.target.value)} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Submit */}
          <div className="flex gap-3">
            <button type="submit" disabled={publishing} className="btn-primary disabled:opacity-60 flex items-center gap-2">
              <Upload size={16} />
              {publishing ? 'Creating course…' : 'Create Course'}
            </button>
            <button type="button" onClick={() => router.back()} className="btn-outline">Cancel</button>
          </div>
        </form>
      </main>
    </div>
  )
}
