import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppFloat from '@/components/shared/WhatsAppFloat'

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <section className="bg-[#0B1120] pt-20 pb-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#1A6BF0]/15 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
          <div className="max-w-6xl mx-auto px-5">
            <p className="text-[#00C48C] text-xs font-bold uppercase tracking-widest mb-3">Get in Touch</p>
            <h1 className="font-heading text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">Contact Giant Tech Academy</h1>
            <p className="text-white/60 max-w-lg">Have questions? We're here to help. Reach out via WhatsApp, phone, or email — we respond fast.</p>
          </div>
        </section>

        <section className="bg-[#F7F9FC] py-20">
          <div className="max-w-6xl mx-auto px-5">
            <div className="grid md:grid-cols-2 gap-10">

              {/* Contact info */}
              <div className="flex flex-col gap-4">
                <div className="bg-white rounded-2xl border border-slate-200 p-6">
                  <h2 className="font-heading font-bold text-[#0B1120] text-lg mb-5">Contact Information</h2>
                  {[
                    { icon: '📍', label: 'Location', value: 'Port Harcourt, Rivers State, Nigeria' },
                    { icon: '📞', label: 'Phone', value: '+234 7049078075', href: 'tel:+2347049078075' },
                    { icon: '✉️', label: 'Email', value: 'info@gianttechacademy.com', href: 'mailto:info@gianttechacademy.com' },
                  ].map(c => (
                    <div key={c.label} className="flex gap-4 items-start mb-5">
                      <div className="w-10 h-10 rounded-xl bg-[#E8F0FE] flex items-center justify-center text-lg flex-shrink-0">{c.icon}</div>
                      <div>
                        <div className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-0.5">{c.label}</div>
                        {c.href ? (
                          <a href={c.href} className="text-sm font-medium text-[#0B1120] hover:text-[#1A6BF0] transition-colors">{c.value}</a>
                        ) : (
                          <p className="text-sm font-medium text-[#0B1120]">{c.value}</p>
                        )}
                      </div>
                    </div>
                  ))}

                  <div className="border-t border-slate-100 pt-5">
                    <a
                      href="https://wa.me/2347049078075?text=Hello%20Giant%20Tech%20Academy!"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-green w-full flex items-center justify-center gap-3 !rounded-xl"
                    >
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.121 1.528 5.855L.057 23.943l6.271-1.645A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.064-1.407l-.363-.216-3.723.976.994-3.636-.236-.374A9.818 9.818 0 1112 21.818z"/>
                      </svg>
                      Chat on WhatsApp Now
                    </a>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-6">
                  <h3 className="font-heading font-bold text-[#0B1120] mb-4">Office Hours</h3>
                  <div className="space-y-2 text-sm text-slate-600">
                    <div className="flex justify-between"><span>Monday – Friday</span><span className="font-semibold text-[#0B1120]">8:00am – 6:00pm</span></div>
                    <div className="flex justify-between"><span>Saturday</span><span className="font-semibold text-[#0B1120]">9:00am – 3:00pm</span></div>
                    <div className="flex justify-between"><span>Sunday</span><span className="text-slate-400">Closed</span></div>
                  </div>
                </div>
              </div>

              {/* Quick message form (sends to WhatsApp) */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <h2 className="font-heading font-bold text-[#0B1120] text-lg mb-1">Send a Quick Message</h2>
                <p className="text-slate-500 text-sm mb-6">Fill this out and we&apos;ll get back to you on WhatsApp.</p>
                <div className="space-y-4">
                  <div>
                    <label className="label">Full Name</label>
                    <input className="input" placeholder="Your full name" />
                  </div>
                  <div>
                    <label className="label">Phone / WhatsApp</label>
                    <input className="input" placeholder="+234 xxx xxx xxxx" />
                  </div>
                  <div>
                    <label className="label">Email</label>
                    <input className="input" type="email" placeholder="you@email.com" />
                  </div>
                  <div>
                    <label className="label">What are you interested in?</label>
                    <select className="input">
                      <option value="">Select a course</option>
                      <option>Web Development</option>
                      <option>Python Programming</option>
                      <option>Robotics for Kids</option>
                      <option>Graphic Design</option>
                      <option>Video Editing</option>
                      <option>Data Analysis</option>
                      <option>General Enquiry</option>
                    </select>
                  </div>
                  <div>
                    <label className="label">Message</label>
                    <textarea className="input resize-none" rows={4} placeholder="How can we help you?" />
                  </div>
                  <a
                    href="https://wa.me/2347049078075"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary w-full text-center block"
                  >
                    Send via WhatsApp →
                  </a>
                  <p className="text-slate-400 text-xs text-center">
                    We typically respond within 2 hours during office hours.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
