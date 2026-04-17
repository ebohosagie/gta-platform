'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { LayoutDashboard, Users, BookOpen, ClipboardList, CreditCard, LogOut, PlusCircle } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

const NAV = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Students', href: '/admin/students', icon: Users },
  { label: 'Courses', href: '/admin/courses', icon: BookOpen },
  { label: 'Upload Course', href: '/admin/courses/new', icon: PlusCircle },
  { label: 'Assignments', href: '/admin/assignments', icon: ClipboardList },
  { label: 'Payments', href: '/admin/payments', icon: CreditCard },
]

export default function AdminSidebar() {
  const path = usePathname()
  const router = useRouter()
  const supabase = createClient()

  async function logout() {
    await supabase.auth.signOut()
    router.push('/')
  }

  return (
    <aside className="w-56 min-h-screen bg-[#0B1120] flex flex-col sticky top-0 h-screen overflow-y-auto">
      <div className="px-5 py-5 border-b border-white/10">
        <Link href="/" className="font-heading font-extrabold text-white">
          Giant<span className="text-[#1A6BF0]">Tech</span>
        </Link>
        <div className="text-xs text-white/40 mt-0.5">Admin Portal</div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        <div className="text-xs font-bold text-white/30 uppercase tracking-widest px-3 mb-2">Admin</div>
        {NAV.map(item => {
          const Icon = item.icon
          const active = path === item.href || (item.href !== '/admin' && path.startsWith(item.href))
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                active
                  ? 'bg-[#1A6BF0] text-white'
                  : 'text-white/50 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon size={16} />
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className="px-3 pb-5 border-t border-white/10 pt-3">
        <button
          onClick={logout}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-white/40 hover:bg-white/10 hover:text-white transition-all"
        >
          <LogOut size={16} />
          Sign Out
        </button>
      </div>
    </aside>
  )
}
