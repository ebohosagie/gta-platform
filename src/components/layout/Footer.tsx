import Link from 'next/link'

const QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Courses', href: '/courses' },
  { label: 'Admissions', href: '/admissions' },
  { label: 'Student Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
]

const COURSES = [
  'Web Development',
  'Python Programming',
  'Robotics for Kids',
  'Graphic Design',
  'Video Editing',
  'Data Analysis',
]

export default function Footer() {
  return (
    <footer className="bg-[#0B1120] text-white">
      <div className="max-w-6xl mx-auto px-5 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="font-heading font-extrabold text-xl mb-4">
              Giant<span className="text-[#1A6BF0]">Tech</span>{' '}
              <span className="text-white/50 font-normal text-sm">Academy</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-sm">
              Equipping the next generation of African tech talents through practical,
              hands-on digital skills training in Port Harcourt, Nigeria.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="https://wa.me/2347049078075"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white text-xs font-semibold px-4 py-2 rounded-full transition hover:bg-[#1DB954]"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.121 1.528 5.855L.057 23.943l6.271-1.645A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.064-1.407l-.363-.216-3.723.976.994-3.636-.236-.374A9.818 9.818 0 1112 21.818z"/>
                </svg>
                WhatsApp Us
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h5 className="font-heading font-bold text-sm mb-4">Quick Links</h5>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/50 text-sm hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 className="font-heading font-bold text-sm mb-4">Contact</h5>
            <ul className="space-y-2.5 text-white/50 text-sm">
              <li>📍 Port Harcourt, Rivers State, Nigeria</li>
              <li>
                <a href="tel:+2347049078075" className="hover:text-white transition-colors">
                  📞 +234 7049078075
                </a>
              </li>
              <li>
                <a href="mailto:info@gianttechacademy.com" className="hover:text-white transition-colors">
                  ✉️ info@gianttechacademy.com
                </a>
              </li>
              <li>🕐 Mon–Fri: 8am–6pm · Sat: 9am–3pm</li>
            </ul>
            <div className="mt-5">
              <Link href="/login" className="text-sm text-[#1A6BF0] font-semibold hover:underline">Student Login →</Link>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs">© 2026 Giant Tech Academy. All rights reserved.</p>
          <div className="flex items-center gap-1.5 text-white/30 text-xs">
            <span className="w-2 h-2 rounded-full bg-[#00C48C] inline-block"></span>
            Port Harcourt, Nigeria
          </div>
        </div>
      </div>
    </footer>
  )
}
