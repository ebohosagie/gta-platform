import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import { sendEnrollmentConfirmation } from '@/lib/resend'

export async function GET(req: NextRequest) {
  const reference = req.nextUrl.searchParams.get('ref') || req.nextUrl.searchParams.get('reference')
  const APP_URL = process.env.NEXT_PUBLIC_APP_URL!

  if (!reference) {
    return NextResponse.redirect(new URL('/my-courses?payment=failed', APP_URL))
  }

  const verifyRes = await fetch(`https://api.paystack.co/transaction/verify/${reference}`, {
    headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}` },
  })
  const result = await verifyRes.json()

  const supabase = await createClient()

  if (result.data?.status === 'success') {
    // Update payment
    await supabase
      .from('payments')
      .update({
        status: 'success',
        paystack_transaction_id: result.data.id?.toString(),
        paid_at: new Date().toISOString(),
      })
      .eq('paystack_reference', reference)

    // Get payment + send email
    const { data: payment } = await supabase
      .from('payments')
      .select('student_id,course_id,enrollment_id')
      .eq('paystack_reference', reference)
      .single()

    if (payment) {
      const [{ data: profile }, { data: course }] = await Promise.all([
        supabase.from('profiles').select('email,full_name').eq('id', payment.student_id).single(),
        supabase.from('courses').select('title').eq('id', payment.course_id).single(),
      ])

      if (profile?.email && course?.title) {
        await sendEnrollmentConfirmation(profile.email, profile.full_name, course.title, payment.course_id)
      }
    }

    return NextResponse.redirect(new URL('/my-courses?payment=success', APP_URL))
  }

  await supabase.from('payments').update({ status: 'failed' }).eq('paystack_reference', reference)
  return NextResponse.redirect(new URL('/my-courses?payment=failed', APP_URL))
}
