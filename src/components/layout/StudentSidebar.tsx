'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { LayoutDashboard, User, BookOpen, BrainCircuit, ClipboardList, Search, LogOut, Cpu } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

const NAV = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'My Profile', href: '/profile', icon: User },
  { label: 'My Courses', href: '/my-courses', icon: BookOpen },
  { label: 'AI Teacher', href: '/ai-teacher', icon: BrainCircuit },
  { label: 'Assignments', href: '/assignments', icon: ClipboardList },
  { label: 'Electronics Lab', href: '/robotics', icon: Cpu },
  { label: 'Browse Courses', href: '/courses', icon: Search },
]

export default function StudentSidebar() {
  const path = usePathname()
  const router = useRouter()
  const supabase = createClient()

  async function logout() {
    await supabase.auth.signOut()
    router.push('/')
  }

  return (
    <aside className="w-56 min-h-screen bg-white border-r border-slate-200 flex flex-col sticky top-0 h-screen overflow-y-auto">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-slate-100">
        <Link href="/" className="font-heading font-extrabold text-[#0B1120]">
          Giant<span className="text-[#1A6BF0]">Tech</span>
        </Link>
        <div className="text-xs text-slate-400 mt-0.5">Student Portal</div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest px-3 mb-2">Main</div>
        {NAV.map(item => {
          const Icon = item.icon
          const active = path === item.href || path.startsWith(item.href + '/')
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                active
                  ? 'bg-[#E8F0FE] text-[#1A6BF0]'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
              }`}
            >
              <Icon size={16} />
              {item.label}
            </Link>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="px-3 pb-5 border-t border-slate-100 pt-3">
        <button
          onClick={logout}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-slate-500 hover:bg-red-50 hover:text-red-600 transition-all"
        >
          <LogOut size={16} />
          Sign Out
        </button>
      </div>
    </aside>
  )
}
