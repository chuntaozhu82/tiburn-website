import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { stripe } from '@/lib/stripe'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { items, customerEmail, shippingInfo, locale } = body

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: 'Cart is empty' },
        { status: 400 }
      )
    }

    // Calculate total and build Stripe line items
    let totalAmount = 0
    const lineItems = []

    // Fetch products from DB to verify prices
    const productSlugs = [...new Set(items.map((item: { slug: string }) => item.slug))]
    const products = await prisma.product.findMany({
      where: { slug: { in: productSlugs }, published: true },
    })

    for (const item of items) {
      const product = products.find((p) => p.slug === item.slug)
      if (!product) {
        return NextResponse.json(
          { error: `Product not found: ${item.slug}` },
          { status: 404 }
        )
      }
      
      const unitAmount = Math.round(product.price * 100) // Stripe uses cents
      totalAmount += unitAmount * item.quantity
      
      lineItems.push({
        price_data: {
          currency: 'usd',
          product_data: {
            name: item.nameEn || item.name,
            description: `TIBURN | ${item.nameEn || item.name}`,
            images: item.image ? [item.image] : [],
          },
          unit_amount: unitAmount,
        },
        quantity: item.quantity,
      })
    }

    // Generate order number
    const orderNumber = `TIB-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`
    
    // Build items JSON for storage
    const itemsJson = JSON.stringify(
      items.map((item: { id: string; name: string; nameEn: string; price: number; quantity: number; image: string }) => ({
        productId: item.id,
        productName: item.nameEn || item.name,
        quantity: item.quantity,
        unitPrice: item.price,
        totalPrice: item.price * item.quantity,
        image: item.image,
      }))
    )

    // Build customer info JSON for storage
    const customerInfoJson = JSON.stringify({
      email: customerEmail || '',
      name: shippingInfo?.name || '',
      phone: shippingInfo?.phone || '',
      address: shippingInfo?.address || '',
      city: shippingInfo?.city || '',
      country: shippingInfo?.country || '',
      postalCode: shippingInfo?.postalCode || '',
    })

    // Create order record in DB (status: pending)
    const order = await prisma.order.create({
      data: {
        orderNumber,
        status: 'pending',
        total: totalAmount / 100,
        items: itemsJson,
        customerInfo: customerInfoJson,
        paymentIntent: '', // Will be set by webhook after session creation
        orderItems: {
          create: items.map((item: { id: string; name: string; nameEn: string; price: number; quantity: number }) => ({
            productId: item.id,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
    })

    // Determine success/cancel URLs based on locale
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 
      (process.env.NODE_ENV === 'production' 
        ? 'https://tiburn.com' 
        : 'http://localhost:3001')
    const langPrefix = locale && locale !== 'en' ? `/${locale}` : ''

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card', 'alipay', 'wechat_pay'],
      mode: 'payment',
      line_items: lineItems,
      customer_email: customerEmail || undefined,
      metadata: {
        orderId: order.id,
        orderNumber: order.orderNumber,
      },
      billing_address_collection: 'auto',
      shipping_address_collection: {
        allowed_countries: [
          'US', 'CA', 'GB', 'AU', 'NZ', 'JP', 'KR', 'CN', 
          'TW', 'HK', 'MO', 'SG', 'MY', 'TH', 'VN', 'PH', 'ID',
          'DE', 'FR', 'IT', 'ES', 'NL', 'BE', 'AT', 'CH',
          'BR', 'MX', 'AR', 'CO', 'CL', 'PE',
          'AE', 'SA', 'QA', 'KW', 'BH', 'OM',
          'IN', 'ZA', 'EG', 'MA', 'NG', 'KE'
        ],
      },
      success_url: `${baseUrl}${langPrefix}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}${langPrefix}/checkout/canceled?order_id=${order.id}`,
      expires_at: Math.floor(Date.now() / 1000) + 30 * 60, // 30 min expiry
    })

    // Update order with Stripe session ID
    await prisma.order.update({
      where: { id: order.id },
      data: { paymentIntent: session.id },
    })

    return NextResponse.json({ url: session.url, orderId: order.id })
  } catch (error) {
    console.error('Create checkout error:', error)
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    )
  }
}
