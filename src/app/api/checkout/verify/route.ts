import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  const session_id = req.nextUrl.searchParams.get('session_id')

  if (!session_id) {
    return NextResponse.json({ error: 'Missing session_id' }, { status: 400 })
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(session_id)

    // Find order by paymentIntent (which stores session id)
    const order = await prisma.order.findFirst({
      where: { paymentIntent: session_id },
    })

    return NextResponse.json({
      status: session.payment_status,
      paid: session.payment_status === 'paid',
      orderNumber: order?.orderNumber || null,
      orderId: order?.id || null,
      customerEmail: session.customer_email,
      amountTotal: (session.amount_total ?? 0) / 100,
      currency: session.currency,
    })
  } catch (error) {
    console.error('Verify checkout error:', error)
    return NextResponse.json(
      { error: 'Failed to verify session' },
      { status: 500 }
    )
  }
}
