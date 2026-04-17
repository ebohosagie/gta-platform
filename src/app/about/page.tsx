import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppFloat from '@/components/shared/WhatsAppFloat'

const VALUES = [
  { icon: '🎯', title: 'Result-Driven', desc: 'We measure success by what students can build and do after they graduate.' },
  { icon: '🤝', title: 'Community', desc: 'We grow together. Students support each other and collaborate on real projects.' },
  { icon: '🔬', title: 'Hands-On', desc: 'No passive watching. Every class involves building, creating, and doing.' },
  { icon: '📈', title: 'Future-Focused', desc: 'Our curriculum is updated regularly to match what the tech market demands.' },
]

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="bg-[#0B1120] pt-20 pb-24 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#1A6BF0]/15 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
          </div>
          <div className="max-w-6xl mx-auto px-5 relative">
            <p className="text-[#00C48C] text-xs font-bold uppercase tracking-widest mb-3">About Us</p>
            <h1 className="font-heading text-4xl md:text-5xl font-extrabold text-white mb-5 max-w-2xl leading-tight">
              Tech Education for Everyone in Africa
            </h1>
            <p className="text-white/60 max-w-xl leading-relaxed">
              Giant Tech Academy is a tech education hub based in Port Harcourt, Nigeria, focused on equipping
              students with in-demand digital skills. We believe learning should be practical, simple, and result-driven.
            </p>
          </div>
        </section>

        {/* Story + Vision/Mission */}
        <section className="bg-white py-20">
          <div className="max-w-6xl mx-auto px-5">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="section-tag">Our story</p>
                <h2 className="section-title mb-5">We Exist to Raise World-Class Tech Talent from Africa</h2>
                <p className="text-slate-500 leading-relaxed mb-4">
                  Giant Tech Academy was founded with one goal: to make high-quality tech education accessible
                  to every young person in Nigeria and beyond — regardless of background or prior experience.
                </p>
                <p className="text-slate-500 leading-relaxed mb-8">
                  From school-age children discovering robotics for the first time, to adults looking to switch
                  careers or add freelance skills — Giant Tech Academy meets you exactly where you are.
                </p>
                <div className="flex gap-3 flex-wrap">
                  <Link href="/courses" className="btn-primary">Browse Courses</Link>
                  <Link href="/contact" className="btn-outline">Get in Touch</Link>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#0B1120] to-[#0D2B6B] rounded-2xl p-8 text-white">
                <h3 className="font-heading text-xl font-bold mb-3">Our Purpose</h3>
                <p className="text-white/70 text-sm leading-relaxed mb-8">
                  We exist to make world-class tech education accessible to every young person in Africa —
                  regardless of background or prior experience.
                </p>
                <div className="border-t border-white/15 pt-6 mb-6">
                  <div className="text-[#00C48C] text-xs font-bold uppercase tracking-widest mb-2">Vision</div>
                  <p className="text-white/85 text-sm leading-relaxed">
                    To raise world-class tech talents from Africa.
                  </p>
                </div>
                <div className="border-t border-white/15 pt-6">
                  <div className="text-[#00C48C] text-xs font-bold uppercase tracking-widest mb-2">Mission</div>
                  <p className="text-white/85 text-sm leading-relaxed">
                    To make technology education accessible, practical, and affordable for everyone.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="bg-[#F7F9FC] py-20">
          <div className="max-w-6xl mx-auto px-5">
            <p className="section-tag">What makes us different</p>
            <h2 className="section-title mb-10">Our Core Values</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {VALUES.map(v => (
                <div key={v.title} className="bg-white rounded-2xl p-5 border border-slate-200">
                  <div className="w-10 h-10 bg-[#E8F0FE] rounded-xl flex items-center justify-center text-xl mb-3">{v.icon}</div>
                  <h4 className="font-heading font-bold text-[#0B1120] mb-2">{v.title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-br from-[#1A6BF0] to-[#0D4BBF] py-20 text-center">
          <div className="max-w-xl mx-auto px-5">
            <h2 className="font-heading text-3xl font-extrabold text-white mb-4">Ready to Join Us?</h2>
            <p className="text-white/75 mb-8">Take the first step toward your tech career today.</p>
            <Link href="/admissions" className="btn-white">Apply Now</Link>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
