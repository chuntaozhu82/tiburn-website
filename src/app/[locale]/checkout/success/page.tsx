'use client'

import { Suspense, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'

const translations: Record<string, Record<string, string>> = {
  zh: {
    title: '支付成功！',
    subtitle: '感谢您的购买',
    orderNumber: '订单编号',
    emailSent: '确认邮件已发送至您的邮箱',
    continueShopping: '继续购物',
    viewOrders: '查看我的订单',
    processing: '正在验证支付状态...',
    verifying: '验证中',
  },
  en: {
    title: 'Payment Successful!',
    subtitle: 'Thank you for your purchase',
    orderNumber: 'Order Number',
    emailSent: 'A confirmation email has been sent to your inbox',
    continueShopping: 'Continue Shopping',
    viewOrders: 'View My Orders',
    processing: 'Verifying payment status...',
    verifying: 'Verifying',
  },
  ja: {
    title: '支払いが完了しました！',
    subtitle: 'ご購入ありがとうございます',
    orderNumber: '注文番号',
    emailSent: '確認メールを送信いたしました',
    continueShopping: '買い物を続ける',
    viewOrders: '注文履歴を見る',
    processing: '決済状況を確認中...',
    verifying: '確認中',
  },
  ko: {
    title: '결제가 완료되었습니다!',
    subtitle: '구매해주셔서 감사합니다',
    orderNumber: '주문 번호',
    emailSent: '확인 이메일을 보냈습니다',
    continueShopping: '쇼핑 계속하기',
    viewOrders: '주문 내역 보기',
    processing: '결제 상태를 확인하는 중입니다...',
    verifying: '확인 중',
  },
  es: {
    title: '¡Pago Exitoso!',
    subtitle: 'Gracias por tu compra',
    orderNumber: 'Número de Pedido',
    emailSent: 'Se ha enviado un correo de confirmación a tu bandeja',
    continueShopping: 'Seguir Comprando',
    viewOrders: 'Ver Mis Pedidos',
    processing: 'Verificando estado del pago...',
    verificando: 'Verificando',
  },
  fr: {
    title: 'Paiement Réussi !',
    subtitle: "Merci pour votre achat",
    orderNumber: 'Numéro de Commande',
    emailSent: 'Un email de confirmation a été envoyé à votre boîte de réception',
    continueShopping: 'Continuer les Achats',
    viewOrders: 'Voir Mes Commandes',
    processing: 'Vérification du statut du paiement...',
    verifying: 'Vérification',
  },
  pt: {
    title: 'Pagamento Bem-sucedido!',
    subtitle: 'Obrigado pela sua compra',
    orderNumber: 'Número do Pedido',
    emailSent: 'Um email de confirmação foi enviado para sua caixa de entrada',
    continueShopping: 'Continuar Comprando',
    viewOrders: 'Ver Meus Pedidos',
    processamento: 'Verificando status do pagamento...',
    verificando: 'Verificando',
  },
}

function SuccessContent() {
  const searchParams = useSearchParams()
  const sessionId = searchParams?.get('session_id')
  
  // Get locale from path
  const [locale, setLocale] = useState('en')
  const [verified, setVerified] = useState(false)
  const [orderNumber, setOrderNumber] = useState('')
  
  const t = translations[locale] || translations.en

  useEffect(() => {
    // Extract locale from URL
    const path = window.location.pathname
    const localeFromPath = path.split('/')[1]
    if (translations[localeFromPath]) setLocale(localeFromPath)
    
    // Verify session with our API
    if (sessionId) {
      fetch(`/api/checkout/verify?session_id=${sessionId}`)
        .then(res => res.json())
        .then(data => {
          setVerified(true)
          if (data.orderNumber) setOrderNumber(data.orderNumber)
        })
        .catch(() => {
          setVerified(true) // Show page even if verify fails
        })
    }
  }, [sessionId])

  return (
    <div className="min-h-screen bg-[#0A0A0A] pt-24 pb-16 px-4 flex items-center justify-center">
      <div className="max-w-lg w-full text-center">
        {/* Success Animation */}
        <div className="mb-8 relative">
          <div className="w-24 h-24 mx-auto rounded-full bg-green-500/20 flex items-center justify-center animate-bounce-in">
            <svg className="w-12 h-12 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div className="absolute inset-0 w-24 h-24 mx-auto rounded-full bg-green-500/10 animate-ping opacity-30" />
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-Rajdhani font-bold text-white mb-3">
          {t.title}
        </h1>
        <p className="text-gray-400 mb-8">{t.subtitle}</p>

        {/* Order Info */}
        <div className="bg-[#141414] rounded-lg border border-gray-800 p-6 mb-8">
          {!verified ? (
            <div className="flex items-center justify-center gap-3 py-4">
              <svg className="animate-spin h-5 w-5 text-[#FFD700]" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              <span className="text-gray-400">{t.processing}</span>
            </div>
          ) : (
            <>
              {orderNumber && (
                <div className="mb-4 pb-4 border-b border-gray-800">
                  <span className="text-sm text-gray-500 block">{t.orderNumber}</span>
                  <span className="text-xl font-Rajdhani font-bold text-[#FFD700]">{orderNumber}</span>
                </div>
              )}
              <div className="flex items-start gap-3 text-left">
                <span className="text-green-500 mt-0.5">✓</span>
                <p className="text-sm text-gray-300">{t.emailSent}</p>
              </div>
              {sessionId && (
                <div className="mt-2 text-xs text-gray-600 font-mono truncate">
                  Session: {sessionId}
                </div>
              )}
            </>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href={`/${locale}/products`}
            className="px-8 py-3 bg-gradient-to-r from-[#FFD700] to-[#FFA500] text-black font-bold hover:brightness-110 transition-all"
          >
            {t.continueShopping}
          </Link>
        </div>
        
        {/* Payment Methods */}
        <div className="mt-8 flex items-center justify-center gap-4 opacity-40">
          <span className="text-xs text-gray-500">Powered by</span>
          <span className="text-white font-bold text-sm">Stripe</span>
        </div>
      </div>
    </div>
  )
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#0A0A0A] pt-24 pb-16 px-4 flex items-center justify-center">
        <p className="text-gray-400">Loading...</p>
      </div>
    }>
      <SuccessContent />
    </Suspense>
  )
}
