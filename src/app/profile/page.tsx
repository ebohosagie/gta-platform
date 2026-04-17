'use client'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { createClient } from '@/lib/supabase/client'
import StudentSidebar from '@/components/layout/StudentSidebar'

export default function ProfilePage() {
  const [loading, setLoading] = useState(false)
  const [profile, setProfile] = useState<any>(null)
  const supabase = createClient()

  const { register, handleSubmit, reset } = useForm()

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single()
      if (data) { setProfile(data); reset(data) }
    }
    load()
  }, [])

  async function onSubmit(values: any) {
    setLoading(true)
    const { data: { user } } = await supabase.auth.getUser()
    const { error } = await supabase.from('profiles').update({
      full_name: values.full_name,
      phone: values.phone,
      bio: values.bio,
    }).eq('id', user!.id)
    if (error) toast.error('Failed to save.')
    else toast.success('Profile updated!')
    setLoading(false)
  }

  const initials = profile?.full_name?.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2) || 'ST'

  return (
    <div className="flex min-h-screen bg-[#F7F9FC]">
      <StudentSidebar />
      <main className="flex-1 p-8">
        <h1 className="font-heading text-2xl font-extrabold text-[#0B1120] mb-1">My Profile</h1>
        <p className="text-slate-500 text-sm mb-8">Update your personal information and settings.</p>

        {/* Profile hero */}
        <div className="bg-gradient-to-br from-[#0B1120] to-[#0D2B6B] rounded-2xl p-6 flex items-center gap-5 mb-6">
          <div className="w-16 h-16 rounded-full bg-[#1A6BF0] flex items-center justify-center font-heading font-extrabold text-white text-xl border-4 border-white/20 flex-shrink-0">
            {initials}
          </div>
          <div>
            <div className="font-heading font-extrabold text-white text-lg">{profile?.full_name}</div>
            <div className="text-white/60 text-sm mt-0.5">{profile?.email}</div>
            <div className="inline-block mt-2 bg-[#00C48C]/20 text-[#00C48C] text-xs font-bold px-3 py-1 rounded-full">
              Student · Active
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="font-heading font-bold text-[#0B1120] mb-5">Personal Information</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Full Name</label>
                <input {...register('full_name')} className="input" placeholder="Your full name" />
              </div>
              <div>
                <label className="label">Phone / WhatsApp</label>
                <input {...register('phone')} className="input" placeholder="+234 xxx xxx xxxx" />
              </div>
            </div>
            <div>
              <label className="label">Email</label>
              <input value={profile?.email || ''} disabled className="input opacity-60 cursor-not-allowed" />
              <p className="text-xs text-slate-400 mt-1">Email cannot be changed here.</p>
            </div>
            <div>
              <label className="label">About Me</label>
              <textarea {...register('bio')} rows={3} className="input resize-none" placeholder="A short bio about yourself…" />
            </div>
            <button type="submit" disabled={loading} className="btn-primary disabled:opacity-60">
              {loading ? 'Saving…' : 'Save Changes'}
            </button>
          </form>
        </div>
      </main>
    </div>
  )
}
