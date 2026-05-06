import { NextRequest, NextResponse } from 'next/server'
import { headers } from 'next/headers'
import { prisma } from '@/lib/prisma'
import { stripe } from '@/lib/stripe'

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!

interface StripeSessionMetadata {
  orderId: string
  orderNumber: string
}

interface StripeSession {
  id: string
  payment_intent: string | null
  metadata: StripeSessionMetadata | null
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.text()
    const signature = (await headers()).get('stripe-signature')

    if (!signature) {
      console.error('Missing stripe-signature header')
      return NextResponse.json({ error: 'Missing signature' }, { status: 400 })
    }

    let event
    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error'
      console.error(`Webhook signature verification failed:`, message)
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
    }

    // Handle the event
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as unknown as StripeSession
        await handleCheckoutComplete(session)
        break
      }
      case 'checkout.session.async_payment_succeeded': {
        // For Alipay/WeChat Pay async payments
        const session = event.data.object as unknown as StripeSession
        await handleCheckoutComplete(session)
        break
      }
      case 'checkout.session.async_payment_failed': {
        const session = event.data.object as unknown as StripeSession
        await handlePaymentFailed(session)
        break
      }
      default:
        console.log(`Unhandled event type: ${event.type}`)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 500 }
    )
  }
}

async function handleCheckoutComplete(session: StripeSession) {
  const orderId = session.metadata?.orderId

  if (!orderId) {
    console.error('No orderId in session metadata', session.id)
    return
  }

  // Update order to paid status
  await prisma.order.update({
    where: { id: orderId },
    data: {
      status: 'paid',
      paymentIntent: session.payment_intent,
    },
  })

  console.log(`Order ${session.metadata?.orderNumber} marked as PAID`)

  // TODO: Send confirmation email
  // TODO: Update inventory if needed
}

async function handlePaymentFailed(session: StripeSession) {
  const orderId = session.metadata?.orderId

  if (!orderId) return

  await prisma.order.update({
    where: { id: orderId },
    data: {
      status: 'failed',
    },
  })

  console.log(`Order ${session.metadata?.orderNumber} marked as FAILED`)
}
