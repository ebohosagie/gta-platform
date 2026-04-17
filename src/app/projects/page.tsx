import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppFloat from '@/components/shared/WhatsAppFloat'

const PROJECTS = [
  { icon: '💻', bg: 'from-blue-50 to-indigo-100', title: 'Portfolio Website', student: 'Amaka M.', course: 'Web Development', desc: 'A fully responsive personal portfolio with contact form and project gallery.' },
  { icon: '🐍', bg: 'from-green-50 to-emerald-100', title: 'Python Chatbot', student: 'Tunde N.', course: 'Python Programming', desc: 'A command-line chatbot that answers FAQs using keyword matching.' },
  { icon: '🤖', bg: 'from-orange-50 to-amber-100', title: 'Line-Following Robot', student: 'Emeka J.', course: 'Robotics', desc: 'A robot that follows a black line track using infrared sensors.' },
  { icon: '🎨', bg: 'from-purple-50 to-violet-100', title: 'Brand Identity Pack', student: 'Ngozi A.', course: 'Graphic Design', desc: 'Complete brand kit including logo, colours, business card, and social templates.' },
  { icon: '🎬', bg: 'from-red-50 to-rose-100', title: 'YouTube Promo Video', student: 'David O.', course: 'Video Editing', desc: 'A 60-second promotional video with motion graphics and colour grading.' },
  { icon: '📊', bg: 'from-teal-50 to-cyan-100', title: 'Sales Dashboard', student: 'Chioma E.', course: 'Data Analysis', desc: 'An Excel dashboard visualising monthly sales trends with pivot tables.' },
]

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <section className="bg-[#0B1120] pt-20 pb-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#1A6BF0]/15 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
          <div className="max-w-6xl mx-auto px-5">
            <p className="text-[#00C48C] text-xs font-bold uppercase tracking-widest mb-3">Student Work</p>
            <h1 className="font-heading text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">Student Projects</h1>
            <p className="text-white/60 max-w-lg">
              Real projects built by real students. This is what you&apos;ll be able to create after completing a course.
            </p>
          </div>
        </section>

        {/* Projects grid */}
        <section className="bg-[#F7F9FC] py-20">
          <div className="max-w-6xl mx-auto px-5">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {PROJECTS.map(p => (
                <div key={p.title} className="bg-white rounded-2xl border border-slate-200 overflow-hidden group hover:-translate-y-1 hover:shadow-lg transition-all duration-200">
                  <div className={`h-32 bg-gradient-to-br ${p.bg} flex items-center justify-center text-5xl`}>
                    {p.icon}
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-semibold text-[#1A6BF0] bg-[#E8F0FE] px-2.5 py-1 rounded-full">{p.course}</span>
                    <h3 className="font-heading font-bold text-[#0B1120] mt-3 mb-1">{p.title}</h3>
                    <p className="text-xs text-slate-400 mb-3">by {p.student}</p>
                    <p className="text-slate-500 text-sm leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Upload placeholder notice */}
            <div className="mt-12 bg-white rounded-2xl border-2 border-dashed border-slate-200 p-10 text-center">
              <div className="text-4xl mb-4">📸</div>
              <h3 className="font-heading font-bold text-[#0B1120] mb-2">More Projects Coming Soon</h3>
              <p className="text-slate-500 text-sm max-w-sm mx-auto mb-5">
                Student photos, videos, and live project demos will be added here. Enroll today and your project could be featured!
              </p>
              <Link href="/admissions" className="btn-primary">Start Building Yours →</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
