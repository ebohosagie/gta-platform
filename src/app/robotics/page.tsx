'use client'
import StudentSidebar from '@/components/layout/StudentSidebar'
import Link from 'next/link'

const QUICK_PROJECTS = [
  { name: 'Traffic Light', emoji: '🚦', color: '#E6FAF4', text: '#047857' },
  { name: 'Obstacle Robot', emoji: '🤖', color: '#E8F0FE', text: '#0C447C' },
  { name: 'Temp Monitor', emoji: '🌡️', color: '#FEF3C7', text: '#92400E' },
  { name: 'Smart Plant', emoji: '🌱', color: '#E6FAF4', text: '#047857' },
  { name: 'Line Follower', emoji: '🏎️', color: '#EDE9FE', text: '#5B21B6' },
  { name: 'Gas Alarm', emoji: '💨', color: '#FEF3C7', text: '#92400E' },
  { name: 'Security Alarm', emoji: '🚨', color: '#FEE2E2', text: '#991B1B' },
  { name: 'Countdown Timer', emoji: '⏱️', color: '#FEF3C7', text: '#92400E' },
  { name: 'RFID Lock', emoji: '🔐', color: '#FEE2E2', text: '#991B1B' },
  { name: 'BT Car', emoji: '📱', color: '#E8F0FE', text: '#0C447C' },
  { name: 'Robot Arm 3DOF', emoji: '🦾', color: '#FEE2E2', text: '#991B1B' },
  { name: 'NeoPixel Show', emoji: '🌈', color: '#EDE9FE', text: '#5B21B6' },
  { name: 'LED Matrix 8x8', emoji: '⬛', color: '#F1F5F9', text: '#334155' },
  { name: '555 Blinker', emoji: '⏱️', color: '#FFF7ED', text: '#9A3412' },
  { name: 'Weather Stn', emoji: '⛅', color: '#E0F2FE', text: '#075985' },
  { name: 'Self-Balance', emoji: '🤸', color: '#EDE9FE', text: '#5B21B6' },
  { name: 'Mini Piano', emoji: '🎹', color: '#F0FDF4', text: '#166534' },
  { name: 'Dice 7-Seg', emoji: '🎲', color: '#FFF7ED', text: '#9A3412' },
  { name: 'SOS Blinker', emoji: '🆘', color: '#FEE2E2', text: '#991B1B' },
  { name: 'LED Dimmer', emoji: '🔆', color: '#FFFBEB', text: '#92400E' },
]

export default function RoboticsLabPage() {
  return (
    <div className="flex min-h-screen bg-[#F7F9FC]">
      <StudentSidebar />
      <main className="flex-1 flex flex-col overflow-hidden" style={{ maxHeight: '100vh' }}>

        {/* Top header bar */}
        <div className="bg-white border-b border-slate-200 px-5 py-3 flex items-center gap-3 flex-shrink-0">
          <div>
            <h1 className="font-heading font-extrabold text-[#0B1120] text-base leading-tight">
              Electronics &amp; Robotics Lab
            </h1>
            <p className="text-slate-400 text-xs mt-0.5">
              Build circuits with 95+ components, simulate, and generate Arduino code
            </p>
          </div>
          <div className="ml-auto flex items-center gap-2 flex-wrap justify-end">
            <span className="text-xs bg-[#E6FAF4] text-[#047857] font-semibold px-2.5 py-1 rounded-full">
              95+ components
            </span>
            <span className="text-xs bg-[#E8F0FE] text-[#1A6BF0] font-semibold px-2.5 py-1 rounded-full">
              20 projects
            </span>
            <span className="text-xs bg-[#FEF3C7] text-[#92400E] font-semibold px-2.5 py-1 rounded-full">
              Code generator
            </span>
            <Link
              href="/ai-teacher"
              className="text-xs bg-[#1A6BF0] text-white font-semibold px-3 py-1.5 rounded-full hover:bg-[#0D4BBF] transition-colors"
            >
              Ask AI Teacher →
            </Link>
          </div>
        </div>

        {/* Quick project launch strip */}
        <div className="bg-white border-b border-slate-100 px-4 py-1.5 flex items-center gap-1.5 overflow-x-auto flex-shrink-0 scrollbar-none">
          <span className="text-xs text-slate-400 font-medium flex-shrink-0">Load:</span>
          {QUICK_PROJECTS.map(p => (
            <button
              key={p.name}
              className="flex items-center gap-1 px-2 py-0.5 rounded-full border border-slate-200 text-xs font-medium flex-shrink-0 transition-all hover:border-[#1A6BF0] hover:shadow-sm"
              style={{ background: p.color, color: p.text, fontSize: '10px' }}
            >
              {p.emoji} {p.name}
            </button>
          ))}
        </div>

        {/* Full-height simulator iframe */}
        <div className="flex-1 overflow-hidden">
          <iframe
            src="/robotics/simulator"
            className="w-full h-full border-none"
            title="Giant Tech Academy — Electronics & Robotics Lab"
            allow="clipboard-write"
          />
        </div>

      </main>
    </div>
  )
}
