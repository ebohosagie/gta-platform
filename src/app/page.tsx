import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppFloat from '@/components/shared/WhatsAppFloat'

const COURSES = [
  { icon: '💻', title: 'Web Development', desc: 'HTML, CSS, JavaScript — build full websites from scratch.', badge: 'Beginner–Advanced' },
  { icon: '🐍', title: 'Python Programming', desc: 'Code apps, automation tools & simple AI projects.', badge: 'Beginner–Intermediate' },
  { icon: '🤖', title: 'Robotics for Kids', desc: 'Hands-on training using robotics kits & logic building.', badge: 'Ages 8–16' },
  { icon: '🎨', title: 'Graphic Design', desc: 'Canva & Photoshop for branding, posters & social media.', badge: 'All Levels' },
  { icon: '🎬', title: 'Video Editing', desc: 'CapCut & Premiere Pro for content creation.', badge: 'All Levels' },
  { icon: '📊', title: 'Data Analysis', desc: 'Excel, charts & data skills for jobs and freelancing.', badge: 'Beginner' },
]

const WHY = [
  { icon: '🛠', title: 'Practical Learning', desc: 'Every lesson is hands-on — you build real projects, not just watch slides.' },
  { icon: '👶', title: 'Beginner Friendly', desc: 'No prior experience needed. We start from the very basics.' },
  { icon: '🌍', title: 'Real-World Projects', desc: 'Graduate with a portfolio that employers and clients will love.' },
  { icon: '🏅', title: 'Certification', desc: 'Receive a recognised certificate upon completing any course.' },
  { icon: '👩‍🏫', title: 'Expert Instructors', desc: 'Learn from experienced professionals working in the tech industry.' },
  { icon: '🤖', title: 'AI Teacher — 24/7', desc: 'Ask your personal AI teacher anything, anytime. Powered by Claude AI.' },
]

const TESTIMONIALS = [
  { initials: 'AM', color: '#1A6BF0', name: 'Amaka M.', role: 'Web Dev Student', text: 'Before Giant Tech Academy, I didn\'t know anything about coding. Now I build full websites and have landed my first freelance client.' },
  { initials: 'JO', color: '#00C48C', name: 'Mrs J. Okoro', role: 'Parent', text: 'This academy changed my child\'s interest in technology. He now builds little robots at home and talks about AI every single day!' },
  { initials: 'TN', color: '#8B5CF6', name: 'Tunde N.', role: 'Python Student', text: 'The instructors are patient and the curriculum actually makes sense. Best investment I made this year — landed a data job in 3 months.' },
]

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        {/* ──────────── HERO ──────────── */}
        <section className="relative bg-[#0B1120] overflow-hidden">
          {/* blobs */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#1A6BF0]/20 blur-3xl -translate-y-1/4 translate-x-1/4 pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] rounded-full bg-[#00C48C]/10 blur-3xl pointer-events-none" />

          <div className="relative max-w-6xl mx-auto px-5 pt-24 pb-28 text-center">
            <div className="inline-flex items-center gap-2 bg-[#00C48C]/15 border border-[#00C48C]/30 text-[#00C48C] text-xs font-bold px-4 py-1.5 rounded-full mb-8 tracking-wide uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00C48C]" /> Port Harcourt, Nigeria
            </div>

            <h1 className="font-heading text-4xl md:text-6xl font-extrabold text-white leading-[1.05] mb-6">
              Build Future{' '}
              <span className="text-[#00C48C]">Tech Skills</span>{' '}
              <br className="hidden md:block" />
              Today with Giant Tech Academy
            </h1>

            <p className="text-white/65 text-lg max-w-xl mx-auto leading-relaxed mb-10">
              Learn Coding, Robotics, AI, Graphic Design, and Digital Skills with
              hands-on training designed for beginners and professionals alike.
            </p>

            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/admissions" className="btn-primary text-base !px-8 !py-3.5">
                Enroll Now
              </Link>
              <Link href="/courses" className="border border-white/25 text-white text-base font-semibold px-8 py-3.5 rounded-full hover:bg-white/10 transition-all">
                View Courses
              </Link>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-0 mt-16 divide-x divide-white/15">
              {[
                { n: '6+', l: 'Courses' },
                { n: '100%', l: 'Hands-On' },
                { n: '24/7', l: 'AI Teacher' },
                { n: 'PHC', l: 'Based' },
              ].map(s => (
                <div key={s.l} className="px-8 text-center">
                  <div className="font-heading text-3xl font-extrabold text-white">{s.n}</div>
                  <div className="text-white/40 text-xs mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ──────────── ABOUT PREVIEW ──────────── */}
        <section className="bg-white py-20">
          <div className="max-w-6xl mx-auto px-5 text-center">
            <p className="section-tag">Who we are</p>
            <h2 className="section-title mb-4">Raising the Next Generation<br className="hidden md:block" /> of Tech Innovators</h2>
            <p className="section-sub mx-auto text-center mb-8">
              A modern tech training academy committed to equipping students with in-demand digital skills
              through practical, beginner-friendly, and result-driven education.
            </p>
            <Link href="/about" className="btn-primary">Learn About Us</Link>
          </div>
        </section>

        {/* ──────────── COURSES ──────────── */}
        <section className="bg-[#F7F9FC] py-20">
          <div className="max-w-6xl mx-auto px-5">
            <p className="section-tag">What we teach</p>
            <h2 className="section-title mb-3">Our Courses</h2>
            <p className="section-sub mb-10">
              From web development to robotics — practical courses that prepare you for real-world opportunities.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {COURSES.map(c => (
                <div
                  key={c.title}
                  className="bg-white rounded-2xl border border-slate-200 p-6 group hover:-translate-y-1 hover:shadow-lg hover:border-[#1A6BF0]/30 transition-all duration-200 relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#1A6BF0] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                  <div className="w-11 h-11 bg-[#E8F0FE] rounded-xl flex items-center justify-center text-2xl mb-4">{c.icon}</div>
                  <h3 className="font-heading font-bold text-[#0B1120] mb-2">{c.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4">{c.desc}</p>
                  <span className="text-xs font-semibold text-[#1A6BF0] bg-[#E8F0FE] px-3 py-1 rounded-full">{c.badge}</span>
                </div>
              ))}
            </div>
            <div className="text-center mt-10">
              <Link href="/courses" className="btn-primary">Explore All Courses</Link>
            </div>
          </div>
        </section>

        {/* ──────────── WHY US ──────────── */}
        <section className="bg-white py-20">
          <div className="max-w-6xl mx-auto px-5">
            <p className="section-tag">Why us</p>
            <h2 className="section-title mb-10">Why Choose Giant Tech Academy?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {WHY.map(w => (
                <div key={w.title} className="bg-[#F7F9FC] rounded-2xl p-5">
                  <div className="w-10 h-10 bg-[#E6FAF4] rounded-xl flex items-center justify-center text-xl mb-3">{w.icon}</div>
                  <h4 className="font-heading font-bold text-[#0B1120] mb-1.5">{w.title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{w.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ──────────── TESTIMONIALS ──────────── */}
        <section className="bg-[#F7F9FC] py-20">
          <div className="max-w-6xl mx-auto px-5">
            <p className="section-tag">Student stories</p>
            <h2 className="section-title mb-10">What Our Students Say</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {TESTIMONIALS.map(t => (
                <div key={t.name} className="bg-white rounded-2xl border border-slate-200 p-6">
                  <div className="text-yellow-400 tracking-wider text-sm mb-4">★★★★★</div>
                  <p className="text-slate-600 text-sm leading-relaxed italic mb-5">"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center font-heading font-bold text-white text-xs flex-shrink-0"
                      style={{ background: t.color }}
                    >
                      {t.initials}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#0B1120]">{t.name}</div>
                      <div className="text-xs text-slate-400">{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ──────────── CTA ──────────── */}
        <section className="bg-gradient-to-br from-[#1A6BF0] to-[#0D4BBF] py-20 text-center">
          <div className="max-w-2xl mx-auto px-5">
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-white mb-4">
              Start Your Tech Journey Today
            </h2>
            <p className="text-white/75 mb-8">
              Limited slots available. Join Giant Tech Academy and build skills that matter.
            </p>
            <Link href="/admissions" className="btn-white text-base !px-10 !py-4">
              Enroll Now — It&apos;s Free to Apply
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
