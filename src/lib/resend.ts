import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)
const FROM = process.env.RESEND_FROM_EMAIL!
const APP_URL = process.env.NEXT_PUBLIC_APP_URL!

export async function sendWelcomeEmail(to: string, name: string) {
  await resend.emails.send({
    from: FROM,
    to,
    subject: 'Welcome to Giant Tech Academy! 🎉',
    html: `
      <div style="font-family:DM Sans,sans-serif;max-width:560px;margin:0 auto;background:#fff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;">
        <div style="background:linear-gradient(135deg,#0B1120,#0D2B6B);padding:32px 32px 24px;text-align:center;">
          <h1 style="font-family:Syne,sans-serif;color:white;font-size:24px;margin:0;">Giant<span style="color:#1A6BF0;">Tech</span> Academy</h1>
        </div>
        <div style="padding:32px;">
          <h2 style="font-family:Syne,sans-serif;color:#0B1120;font-size:20px;margin:0 0 12px;">Welcome, ${name}! 👋</h2>
          <p style="color:#64748b;line-height:1.7;">Your account is ready. Start learning today — browse courses, enroll, and use your AI Teacher to accelerate your learning.</p>
          <a href="${APP_URL}/dashboard" style="display:inline-block;margin:20px 0;background:#1A6BF0;color:white;padding:12px 28px;border-radius:30px;text-decoration:none;font-weight:700;font-size:14px;">Go to Dashboard →</a>
          <p style="font-size:13px;color:#94a3b8;">Questions? WhatsApp us: <a href="https://wa.me/2347049078075" style="color:#1A6BF0;">+234 7049078075</a></p>
        </div>
        <div style="padding:16px 32px;background:#F7F9FC;border-top:1px solid #e2e8f0;font-size:12px;color:#94a3b8;text-align:center;">
          © 2026 Giant Tech Academy · Port Harcourt, Nigeria
        </div>
      </div>
    `,
  })
}

export async function sendEnrollmentConfirmation(
  to: string,
  name: string,
  courseName: string,
  courseId: string
) {
  await resend.emails.send({
    from: FROM,
    to,
    subject: `You're enrolled in ${courseName}! 🎓`,
    html: `
      <div style="font-family:DM Sans,sans-serif;max-width:560px;margin:0 auto;background:#fff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;">
        <div style="background:linear-gradient(135deg,#0B1120,#0D2B6B);padding:32px;text-align:center;">
          <h1 style="font-family:Syne,sans-serif;color:white;font-size:22px;margin:0 0 8px;">Enrollment Confirmed!</h1>
          <div style="display:inline-block;background:rgba(0,196,140,0.2);color:#00C48C;padding:6px 16px;border-radius:20px;font-size:13px;font-weight:700;">✅ Payment Successful</div>
        </div>
        <div style="padding:32px;">
          <h2 style="font-family:Syne,sans-serif;color:#0B1120;margin:0 0 8px;">Hi ${name},</h2>
          <p style="color:#64748b;line-height:1.7;">You've been enrolled in <strong style="color:#0B1120;">${courseName}</strong>. Your learning journey starts now!</p>
          <div style="background:#E8F0FE;border-radius:12px;padding:16px;margin:20px 0;">
            <p style="margin:0;font-size:14px;color:#1A6BF0;font-weight:600;">💡 Pro Tip: Use the AI Teacher to learn faster</p>
            <p style="margin:6px 0 0;font-size:13px;color:#3b82f6;">Ask your AI teacher anything — explanations, quizzes, code examples — available 24/7.</p>
          </div>
          <a href="${APP_URL}/my-courses" style="display:inline-block;background:#1A6BF0;color:white;padding:12px 28px;border-radius:30px;text-decoration:none;font-weight:700;font-size:14px;">Start Learning →</a>
        </div>
        <div style="padding:16px 32px;background:#F7F9FC;border-top:1px solid #e2e8f0;font-size:12px;color:#94a3b8;text-align:center;">
          © 2026 Giant Tech Academy · Port Harcourt, Nigeria
        </div>
      </div>
    `,
  })
}

export async function sendAssignmentGraded(
  to: string,
  name: string,
  assignmentTitle: string,
  score: number,
  maxScore: number,
  feedback: string
) {
  const pct = Math.round((score / maxScore) * 100)
  const colour = pct >= 70 ? '#00C48C' : pct >= 50 ? '#F59E0B' : '#EF4444'

  await resend.emails.send({
    from: FROM,
    to,
    subject: `Assignment graded: ${assignmentTitle}`,
    html: `
      <div style="font-family:DM Sans,sans-serif;max-width:560px;margin:0 auto;background:#fff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;">
        <div style="background:linear-gradient(135deg,#0B1120,#0D2B6B);padding:32px;text-align:center;">
          <h1 style="font-family:Syne,sans-serif;color:white;font-size:20px;margin:0;">Assignment Graded</h1>
        </div>
        <div style="padding:32px;">
          <h2 style="font-family:Syne,sans-serif;color:#0B1120;margin:0 0 16px;">Hi ${name},</h2>
          <p style="color:#64748b;">Your assignment has been reviewed:</p>
          <div style="border:1px solid #e2e8f0;border-radius:12px;padding:20px;margin:16px 0;">
            <div style="font-weight:700;color:#0B1120;margin-bottom:8px;">${assignmentTitle}</div>
            <div style="font-size:32px;font-weight:800;color:${colour};font-family:Syne,sans-serif;">${score}/${maxScore}</div>
            <div style="font-size:13px;color:#94a3b8;">${pct}% — ${pct >= 70 ? 'Excellent!' : pct >= 50 ? 'Good effort!' : 'Keep practising!'}</div>
          </div>
          <div style="background:#F7F9FC;border-radius:12px;padding:16px;border-left:4px solid #1A6BF0;">
            <div style="font-size:12px;font-weight:700;color:#64748b;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:6px;">Teacher Feedback</div>
            <p style="color:#1C2A40;font-size:14px;line-height:1.7;margin:0;">${feedback}</p>
          </div>
          <a href="${APP_URL}/assignments" style="display:inline-block;margin-top:20px;background:#1A6BF0;color:white;padding:12px 28px;border-radius:30px;text-decoration:none;font-weight:700;font-size:14px;">View Assignment →</a>
        </div>
        <div style="padding:16px 32px;background:#F7F9FC;border-top:1px solid #e2e8f0;font-size:12px;color:#94a3b8;text-align:center;">
          © 2026 Giant Tech Academy · Port Harcourt, Nigeria
        </div>
      </div>
    `,
  })
}
