import { NextRequest, NextResponse } from 'next/server'
import crypto from 'crypto'
import { createClient } from '@/lib/supabase/server'

export async function POST(req: NextRequest) {
  const body = await req.text()
  const signature = req.headers.get('x-paystack-signature')

  const hash = crypto
    .createHmac('sha512', process.env.PAYSTACK_SECRET_KEY!)
    .update(body)
    .digest('hex')

  if (hash !== signature) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  const event = JSON.parse(body)
  const supabase = await createClient()

  if (event.event === 'charge.success') {
    const { reference } = event.data
    await supabase
      .from('payments')
      .update({ status: 'success', paid_at: new Date().toISOString() })
      .eq('paystack_reference', reference)
  }

  return NextResponse.json({ received: true })
}
