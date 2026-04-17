import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppFloat from '@/components/shared/WhatsAppFloat'

const STEPS = [
  { n: 1, title: 'Choose Your Course', desc: 'Browse our 6 available courses and pick the one that matches your interests and goals.' },
  { n: 2, title: 'Fill the Registration Form', desc: 'Complete the short registration form via WhatsApp or at our Port Harcourt campus.' },
  { n: 3, title: 'Pay the Registration Fee', desc: 'Secure your spot by paying via Paystack (card, bank transfer, USSD, mobile money).' },
  { n: 4, title: 'Start Learning Immediately', desc: 'Join your class and start building real tech skills from day one.' },
]

const COURSES = [
  { title: 'Web Development', price: 25000, icon: '💻' },
  { title: 'Python Programming', price: 25000, icon: '🐍' },
  { title: 'Robotics for Kids', price: 20000, icon: '🤖' },
  { title: 'Graphic Design', price: 20000, icon: '🎨' },
  { title: 'Video Editing', price: 20000, icon: '🎬' },
  { title: 'Data Analysis', price: 22000, icon: '📊' },
]

export default function AdmissionsPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <section className="bg-[#0B1120] pt-20 pb-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#1A6BF0]/15 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
          <div className="max-w-6xl mx-auto px-5">
            <p className="text-[#00C48C] text-xs font-bold uppercase tracking-widest mb-3">Get Started</p>
            <h1 className="font-heading text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">How to Apply</h1>
            <p className="text-white/60 max-w-lg">
              Simple, fast, and open to everyone. Join Giant Tech Academy in 4 easy steps.
            </p>
          </div>
        </section>

        {/* Steps + Quick Apply */}
        <section className="bg-white py-20">
          <div className="max-w-6xl mx-auto px-5">
            <div className="grid md:grid-cols-2 gap-16 items-start">

              {/* Steps */}
              <div>
                <p className="section-tag">Application process</p>
                <h2 className="section-title mb-8">4 Steps to Start Learning</h2>
                <div className="space-y-6">
                  {STEPS.map((s, i) => (
                    <div key={s.n} className="flex gap-5 items-start">
                      <div className="w-10 h-10 rounded-full bg-[#1A6BF0] text-white flex items-center justify-center font-heading font-bold flex-shrink-0">
                        {s.n}
                      </div>
                      <div>
                        <h4 className="font-heading font-bold text-[#0B1120] mb-1">{s.title}</h4>
                        <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Requirements */}
                <div className="mt-10 bg-[#E8F0FE] rounded-2xl p-5">
                  <h4 className="font-heading font-bold text-[#0B1120] mb-3">Requirements</h4>
                  <ul className="space-y-2 text-sm text-slate-600">
                    <li className="flex items-center gap-2">✅ Basic computer knowledge <span className="text-slate-400">(not required for beginners)</span></li>
                    <li className="flex items-center gap-2">✅ Passion to learn</li>
                    <li className="flex items-center gap-2">✅ That&apos;s it!</li>
                  </ul>
                </div>

                {/* WhatsApp apply */}
                <div className="mt-8">
                  <a
                    href="https://wa.me/2347049078075?text=Hello!%20I%20want%20to%20apply%20to%20Giant%20Tech%20Academy."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-green inline-flex items-center gap-3 text-base !px-8 !py-4"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.121 1.528 5.855L.057 23.943l6.271-1.645A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.064-1.407l-.363-.216-3.723.976.994-3.636-.236-.374A9.818 9.818 0 1112 21.818z"/>
                    </svg>
                    Apply via WhatsApp
                  </a>
                  <p className="text-slate-400 text-xs mt-3">We reply within a few hours · Mon–Sat 8am–6pm</p>
                </div>
              </div>

              {/* Course + Paystack cards */}
              <div>
                <p className="section-tag">Online enrollment</p>
                <h2 className="section-title mb-6">Pay & Enroll Online</h2>
                <p className="text-slate-500 text-sm mb-6 leading-relaxed">
                  Already have an account? Log in and enroll directly via Paystack — card, bank transfer, USSD, and mobile money accepted.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  {COURSES.map(c => (
                    <div key={c.title} className="bg-[#F7F9FC] rounded-xl border border-slate-200 p-4 flex items-center gap-3">
                      <span className="text-2xl">{c.icon}</span>
                      <div>
                        <div className="text-sm font-semibold text-[#0B1120]">{c.title}</div>
                        <div className="text-xs text-[#1A6BF0] font-bold">₦{c.price.toLocaleString()}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Paystack badge */}
                <div className="bg-gradient-to-br from-[#0B1120] to-[#0D2B6B] rounded-2xl p-6 text-white">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-xl">💳</div>
                    <div>
                      <div className="font-heading font-bold">Powered by Paystack</div>
                      <div className="text-white/60 text-xs">Nigeria&apos;s trusted payment gateway</div>
                    </div>
                  </div>
                  <p className="text-white/65 text-sm leading-relaxed mb-5">
                    All payments are 100% secure. Accepts Mastercard, Visa, GTBank, Access Bank, USSD, and more.
                  </p>
                  <Link
                    href="/signup"
                    className="btn-white inline-block text-sm font-bold text-center w-full !py-3"
                  >
                    Create Account & Enroll Online →
                  </Link>
                  <p className="text-white/40 text-xs text-center mt-3">Already have an account? <Link href="/login" className="text-white/70 underline">Login here</Link></p>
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
