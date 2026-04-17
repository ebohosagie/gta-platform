'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Courses', href: '/courses' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const supabase = createClient()

  async function handleLogout() {
    await supabase.auth.signOut()
    window.location.href = '/'
  }

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-5 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="font-heading font-extrabold text-lg text-[#0B1120]">
          Giant<span className="text-[#1A6BF0]">Tech</span>
          <span className="text-slate-400 font-normal text-sm ml-1">Academy</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(l => (
            <Link
              key={l.href}
              href={l.href}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                path === l.href
                  ? 'bg-[#E8F0FE] text-[#1A6BF0]'
                  : 'text-slate-500 hover:text-[#0B1120] hover:bg-slate-50'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/login" className="text-sm font-medium text-slate-600 hover:text-[#1A6BF0] transition-colors">
            Login
          </Link>
          <Link href="/admissions" className="btn-primary !py-2 !px-5">
            Enroll Now
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden p-2 rounded-lg text-slate-600"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-slate-100 bg-white px-5 pb-5 pt-3 flex flex-col gap-1">
          {NAV_LINKS.map(l => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                path === l.href
                  ? 'bg-[#E8F0FE] text-[#1A6BF0]'
                  : 'text-slate-600'
              }`}
            >
              {l.label}
            </Link>
          ))}
          <div className="mt-3 pt-3 border-t border-slate-100 flex flex-col gap-2">
            <Link href="/login" className="px-4 py-2.5 text-sm font-medium text-slate-600 text-center">Login</Link>
            <Link href="/admissions" className="btn-primary text-center">Enroll Now</Link>
          </div>
        </div>
      )}
    </nav>
  )
}
