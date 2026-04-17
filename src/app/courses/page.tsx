import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppFloat from '@/components/shared/WhatsAppFloat'

const COURSES = [
  {
    icon: '💻',
    title: 'Web Development',
    price: 25000,
    duration: '8 weeks',
    level: 'Beginner–Advanced',
    tags: ['HTML', 'CSS', 'JavaScript'],
    bg: 'from-blue-50 to-indigo-100',
    desc: 'Learn how to build websites from scratch using HTML, CSS, and JavaScript. By the end of this course, you\'ll have a portfolio of real websites to show employers and clients. Topics include responsive design, DOM manipulation, forms, APIs, and deploying your site live.',
  },
  {
    icon: '🐍',
    title: 'Python Programming',
    price: 25000,
    duration: '6 weeks',
    level: 'Beginner–Intermediate',
    tags: ['Python', 'Automation', 'AI Basics'],
    bg: 'from-green-50 to-emerald-100',
    desc: 'Start coding real applications, automation tools, and simple AI projects using Python — one of the world\'s most in-demand programming languages. Perfect for beginners with no coding experience.',
  },
  {
    icon: '🤖',
    title: 'Robotics for Kids',
    price: 20000,
    duration: '4 weeks',
    level: 'Ages 8–16',
    tags: ['Hardware', 'Logic', 'Problem Solving'],
    bg: 'from-orange-50 to-amber-100',
    desc: 'Hands-on training for kids using simple robotics kits and logic building exercises. Children learn how sensors, motors, and code work together to build real moving machines.',
  },
  {
    icon: '🎨',
    title: 'Graphic Design',
    price: 20000,
    duration: '6 weeks',
    level: 'All Levels',
    tags: ['Canva', 'Photoshop', 'Branding'],
    bg: 'from-purple-50 to-violet-100',
    desc: 'Learn Canva and Photoshop for designing posters, brand identities, and social media content. Launch a freelance career in design with a strong portfolio by the end of the course.',
  },
  {
    icon: '🎬',
    title: 'Video Editing',
    price: 20000,
    duration: '4 weeks',
    level: 'All Levels',
    tags: ['CapCut', 'Premiere Pro', 'Content'],
    bg: 'from-red-50 to-rose-100',
    desc: 'Master CapCut and Premiere Pro for content creation, YouTube channels, brand videos, and social media reels. Learn colour grading, sound design, and motion graphics.',
  },
  {
    icon: '📊',
    title: 'Data Analysis',
    price: 22000,
    duration: '5 weeks',
    level: 'Beginner',
    tags: ['Excel', 'Charts', 'Insights'],
    bg: 'from-teal-50 to-cyan-100',
    desc: 'Learn Excel, charts, and basic data skills for jobs and freelancing. Understand how to turn raw data into clear business insights — a skill in demand across every industry.',
  },
]

export default function CoursesPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <section className="bg-[#0B1120] pt-20 pb-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#1A6BF0]/15 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
          <div className="max-w-6xl mx-auto px-5">
            <p className="text-[#00C48C] text-xs font-bold uppercase tracking-widest mb-3">Curriculum</p>
            <h1 className="font-heading text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">All Courses</h1>
            <p className="text-white/60 max-w-lg">
              Choose your path. All courses are beginner-friendly, hands-on, and lead to a recognised certificate.
            </p>
          </div>
        </section>

        {/* Course list */}
        <section className="bg-[#F7F9FC] py-16">
          <div className="max-w-6xl mx-auto px-5 flex flex-col gap-5">
            {COURSES.map(c => (
              <div
                key={c.title}
                className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start group hover:border-[#1A6BF0]/40 hover:shadow-lg transition-all duration-200"
              >
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${c.bg} flex items-center justify-center text-4xl flex-shrink-0`}>
                  {c.icon}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-start gap-3 mb-2">
                    <h2 className="font-heading text-xl font-bold text-[#0B1120]">{c.title}</h2>
                    <span className="text-xs font-semibold bg-[#E6FAF4] text-[#00774D] px-3 py-1 rounded-full">{c.level}</span>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4">{c.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {c.tags.map(t => (
                      <span key={t} className="text-xs font-medium bg-[#E8F0FE] text-[#1A6BF0] px-2.5 py-1 rounded-full">{t}</span>
                    ))}
                    <span className="text-xs font-medium bg-slate-100 text-slate-500 px-2.5 py-1 rounded-full">⏱ {c.duration}</span>
                    <span className="text-xs font-medium bg-slate-100 text-slate-500 px-2.5 py-1 rounded-full">🏅 Certificate</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-3 flex-shrink-0 w-full md:w-auto">
                  <div className="font-heading text-2xl font-extrabold text-[#0B1120]">
                    ₦{c.price.toLocaleString()}
                  </div>
                  <Link href="/admissions" className="btn-primary whitespace-nowrap">
                    Enroll Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-white py-16 text-center border-t border-slate-200">
          <div className="max-w-xl mx-auto px-5">
            <h2 className="font-heading text-2xl font-bold text-[#0B1120] mb-3">Not sure which course to pick?</h2>
            <p className="text-slate-500 mb-6">Chat with us on WhatsApp — we'll help you choose the right path for your goals.</p>
            <a
              href="https://wa.me/2347049078075"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-green inline-flex items-center gap-2"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.121 1.528 5.855L.057 23.943l6.271-1.645A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.064-1.407l-.363-.216-3.723.976.994-3.636-.236-.374A9.818 9.818 0 1112 21.818z"/>
              </svg>
              Chat on WhatsApp
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
