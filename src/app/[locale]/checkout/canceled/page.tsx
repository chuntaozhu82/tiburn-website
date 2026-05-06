'use client'

import { Suspense, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'

const translations: Record<string, Record<string, string>> = {
  zh: {
    title: '支付已取消',
    subtitle: '您的订单尚未完成',
    description: '您取消了支付流程。如果改变主意，随时可以回来继续。',
    backToCart: '返回购物车',
    tryAgain: '重新尝试支付',
  },
  en: {
    title: 'Payment Cancelled',
    subtitle: 'Your order was not completed',
    description: 'You cancelled the payment process. You can come back anytime if you change your mind.',
    backToCart: 'Back to Cart',
    tryAgain: 'Try Again',
  },
  ja: {
    title: '支払いがキャンセルされました',
    subtitle: '注文は完了していません',
    description: 'お支払いをキャンセルしました。気が変わったらいつでも戻っていただけます。',
    backToCart: 'カートに戻る',
    tryAgain: 'もう一度試す',
  },
  ko: {
    title: '결제가 취소되었습니다',
    subtitle: '주문이 완료되지 않았습니다',
    description: '결제를 취소했습니다. 마음이 바뀌면 언제든 돌아오실 수 있습니다.',
    backToCart: '장바구니로 돌아가기',
    tryAgain: '다시 시도',
  },
  es: {
    title: 'Pago Cancelado',
    subtitle: 'Tu pedido no se completó',
    description: 'Has cancelado el proceso de pago. Puedes volver cuando quieras si cambias de opinión.',
    backToCart: 'Volver al Carrito',
    tryAgain: 'Intentar de Nuevo',
  },
  fr: {
    title: 'Paiement Annulé',
    subtitle: "Votre commande n'a pas été finalisée",
    description: "Vous avez annulé le processus de paiement. Vous pouvez revenir à tout moment si vous changez d'avis.",
    backToCart: 'Retour au Panier',
    tryAgain: 'Réessayer',
  },
  pt: {
    title: 'Pagamento Cancelado',
    subtitle: 'Seu pedido não foi concluído',
    description: 'Você cancelou o processo de pagamento. Você pode voltar a qualquer momento se mudar de ideia.',
    backToCart: 'Voltar ao Carrinho',
    tryAgain: 'Tentar Novamente',
  },
}

function CanceledContent() {
  useSearchParams()
  
  const [locale, setLocale] = useState('en')
  const t = translations[locale] || translations.en

  useEffect(() => {
    const path = window.location.pathname
    const localeFromPath = path.split('/')[1]
    if (translations[localeFromPath]) setLocale(localeFromPath)
  }, [])

  return (
    <div className="min-h-screen bg-[#0A0A0A] pt-24 pb-16 px-4 flex items-center justify-center">
      <div className="max-lg w-full text-center">
        {/* Cancel Icon */}
        <div className="mb-8">
          <div className="w-24 h-24 mx-auto rounded-full bg-red-500/20 flex items-center justify-center">
            <svg className="w-12 h-12 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-Rajdhani font-bold text-white mb-3">
          {t.title}
        </h1>
        <p className="text-xl text-gray-400 mb-2">{t.subtitle}</p>
        <p className="text-gray-500 mb-8 max-w-md mx-auto">{t.description}</p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href={`/${locale}/cart`}
            className="px-8 py-3 border border-gray-600 text-white hover:border-gray-400 transition-colors"
          >
            {t.backToCart}
          </Link>
          <Link
            href={`/${locale}/checkout`}
            className="px-8 py-3 bg-gradient-to-r from-[#FFD700] to-[#FFA500] text-black font-bold hover:brightness-110 transition-all"
          >
            {t.tryAgain}
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function CheckoutCanceledPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#0A0A0A] pt-24 pb-16 px-4 flex items-center justify-center">
        <p className="text-gray-400">Loading...</p>
      </div>
    }>
      <CanceledContent />
    </Suspense>
  )
}
