'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useCartStore } from '@/store/cart-store'

interface FormData {
  email: string
  name: string
  phone: string
  address: string
  city: string
  country: string
  postalCode: string
}

interface CheckoutTranslations {
  title: string
  subtitle: string
  contactInfo: string
  shippingAddress: string
  orderSummary: string
  items: string
  subtotal: string
  tax: string
  total: string
  payNow: string
  processing: string
  backToCart: string
  placeholder: Record<string, string>
  errors: Record<string, string>
}

const translations: Record<string, CheckoutTranslations> = {
  zh: {
    title: '结算',
    subtitle: '完成您的订单',
    contactInfo: '联系信息',
    shippingAddress: '收货地址',
    orderSummary: '订单摘要',
    items: '商品',
    subtotal: '小计',
    tax: '税费',
    total: '总计',
    payNow: '立即支付',
    processing: '正在跳转到支付页面...',
    backToCart: '返回购物车',
    placeholder: {
      email: '邮箱地址',
      name: '姓名',
      phone: '手机号码',
      address: '详细地址',
      city: '城市',
      country: '国家/地区',
      postalCode: '邮政编码',
    },
    errors: {
      required: '此字段为必填项',
      email: '请输入有效的邮箱地址',
    },
  },
  en: {
    title: 'Checkout',
    subtitle: 'Complete your order',
    contactInfo: 'Contact Information',
    shippingAddress: 'Shipping Address',
    orderSummary: 'Order Summary',
    items: 'Items',
    subtotal: 'Subtotal',
    tax: 'Tax',
    total: 'Total',
    payNow: 'Pay Now',
    processing: 'Redirecting to payment...',
    backToCart: 'Back to Cart',
    placeholder: {
      email: 'Email Address',
      name: 'Full Name',
      phone: 'Phone Number',
      address: 'Street Address',
      city: 'City',
      country: 'Country / Region',
      postalCode: 'Postal Code',
    },
    errors: {
      required: 'This field is required',
      email: 'Please enter a valid email',
    },
  },
  ja: {
    title: 'チェックアウト',
    subtitle: '注文を完了してください',
    contactInfo: '連絡先情報',
    shippingAddress: '配送先住所',
    orderSummary: '注文サマリー',
    items: '商品',
    subtotal: '小計',
    tax: '税金',
    total: '合計',
    payNow: '今すぐ支払う',
    processing: '支払いページに移動中...',
    backToCart: 'カートに戻る',
    placeholder: {
      email: 'メールアドレス',
      name: '氏名',
      phone: '電話番号',
      address: '住所',
      city: '都市',
      country: '国/地域',
      postalCode: '郵便番号',
    },
    errors: {
      required: 'この項目は必須です',
      email: '有効なメールを入力してください',
    },
  },
  ko: {
    title: '체크아웃',
    subtitle: '주문을 완료하세요',
    contactInfo: '연락처 정보',
    shippingAddress: '배송 주소',
    orderSummary: '주문 요약',
    items: '상품',
    subtotal: '소계',
    tax: '세금',
    total: '합계',
    payNow: '지금 결제',
    processing: '결제 페이지로 이동 중...',
    backToCart: '장바구니로 돌아가기',
    placeholder: {
      email: '이메일 주소',
      name: '이름',
      phone: '전화번호',
      address: '상세 주소',
      city: '도시',
      country: '국가/지역',
      postalCode: '우편번호',
    },
    errors: {
      required: '필수 항목입니다',
      email: '유효한 이메일을 입력하세요',
    },
  },
  es: {
    title: 'Pago',
    subtitle: 'Completa tu pedido',
    contactInfo: 'Información de Contacto',
    shippingAddress: 'Dirección de Envío',
    orderSummary: 'Resumen del Pedido',
    items: 'Artículos',
    subtotal: 'Subtotal',
    tax: 'Impuestos',
    total: 'Total',
    payNow: 'Pagar Ahora',
    processing: 'Redirigiendo al pago...',
    backToCart: 'Volver al Carrito',
    placeholder: {
      email: 'Correo Electrónico',
      name: 'Nombre Completo',
      phone: 'Teléfono',
      address: 'Dirección',
      city: 'Ciudad',
      country: 'País / Región',
      postalCode: 'Código Postal',
    },
    errors: {
      required: 'Este campo es obligatorio',
      email: 'Introduce un correo válido',
    },
  },
  fr: {
    title: 'Paiement',
    subtitle: 'Finalisez votre commande',
    contactInfo: "Informations de Contact",
    shippingAddress: "Adresse de Livraison",
    orderSummary: 'Résumé de la Commande',
    items: 'Articles',
    subtotal: 'Sous-total',
    tax: 'Taxes',
    total: 'Total',
    payNow: 'Payer Maintenant',
    processing: "Redirection vers le paiement...",
    backToCart: 'Retour au Panier',
    placeholder: {
      email: 'Adresse E-mail',
      name: 'Nom Complet',
      phone: 'Téléphone',
      address: 'Adresse',
      city: 'Ville',
      country: 'Pays / Région',
      postalCode: 'Code Postal',
    },
    errors: {
      required: 'Ce champ est obligatoire',
      email: "Veuillez entrer une adresse e-mail valide",
    },
  },
  pt: {
    title: 'Pagamento',
    subtitle: 'Finalize seu pedido',
    contactInfo: 'Informações de Contato',
    shippingAddress: 'Endereço de Entrega',
    orderSummary: 'Resumo do Pedido',
    items: 'Itens',
    subtotal: 'Subtotal',
    tax: 'Impostos',
    total: 'Total',
    payNow: 'Pagar Agora',
    processing: 'Redirecionando para o pagamento...',
    backToCart: 'Voltar ao Carrinho',
    placeholder: {
      email: 'E-mail',
      name: 'Nome Completo',
      phone: 'Telefone',
      address: 'Endereço',
      city: 'Cidade',
      country: 'País / Região',
      postalCode: 'CEP',
    },
    errors: {
      required: 'Este campo é obrigatório',
      email: 'Digite um e-mail válido',
    },
  },
}

export default function CheckoutPage() {
  const pathname = usePathname()
  const locale = pathname?.split('/')?.[1] || 'en'
  const t = translations[locale] || translations.en
  
  const { items, getTotal } = useCartStore()
  
  const [formData, setFormData] = useState<FormData>({
    email: '',
    name: '',
    phone: '',
    address: '',
    city: '',
    country: '',
    postalCode: '',
  })
  
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const updateField = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  const validateForm = () => {
    const newErrors: Partial<Record<keyof FormData, string>> = {}
    
    if (!formData.email.trim()) newErrors.email = t.errors.required
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = t.errors.email
    
    ;(['name', 'address', 'city', 'country'] as const).forEach(field => {
      if (!formData[field].trim()) newErrors[field] = t.errors.required
    })
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return
    if (items.length === 0) return

    setIsSubmitting(true)

    try {
      const res = await fetch('/api/create-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items,
          customerEmail: formData.email,
          shippingInfo: formData,
          locale,
        }),
      })

      const data = await res.json()

      if (!res.ok) throw new Error(data.error || 'Checkout failed')

      // Redirect to Stripe Checkout
      if (data.url) {
        window.location.href = data.url
      }
    } catch (error) {
      console.error('Checkout error:', error)
      alert(error instanceof Error ? error.message : t.errors.required)
      setIsSubmitting(false)
    }
  }

  if (items.length === 0 && !isSubmitting) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-3xl font-Rajdhani text-white mb-4">🛒 Empty Cart</h1>
          <p className="text-gray-400 mb-6">Add some products before checking out</p>
          <Link href={`/${locale}/products`} className="inline-block px-8 py-3 bg-[#FFD700] text-black font-bold hover:bg-[#FFC700] transition-colors">
            {t.backToCart}
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] pt-24 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-Rajdhani font-bold text-white mb-2">{t.title}</h1>
          <p className="text-gray-400">{t.subtitle}</p>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left Column - Forms */}
          <div className="lg:col-span-3 space-y-6">
            {/* Contact Info */}
            <div className="bg-[#141414] rounded-lg border border-gray-800 p-6">
              <h2 className="text-xl font-Rajdhani font-bold text-white mb-4 flex items-center gap-2">
                <span>✉</span> {t.contactInfo}
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Email *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder={t.placeholder.email}
                    className={`w-full px-4 py-3 bg-[#1E1E1E] border ${errors.email ? 'border-red-500' : 'border-gray-700'} rounded text-white focus:border-[#FFD700] outline-none transition-colors`}
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>
              </div>
            </div>

            {/* Shipping Info */}
            <div className="bg-[#141414] rounded-lg border border-gray-800 p-6">
              <h2 className="text-xl font-Rajdhani font-bold text-white mb-4 flex items-center gap-2">
                <span>📍</span> {t.shippingAddress}
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">{t.placeholder.name} *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder={t.placeholder.name}
                    className={`w-full px-4 py-3 bg-[#1E1E1E] border ${errors.name ? 'border-red-500' : 'border-gray-700'} rounded text-white focus:border-[#FFD700] outline-none transition-colors`}
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">{t.placeholder.country} *</label>
                    <input
                      type="text"
                      value={formData.country}
                      onChange={(e) => updateField('country', e.target.value)}
                      placeholder={t.placeholder.country}
                      className={`w-full px-4 py-3 bg-[#1E1E1E] border ${errors.country ? 'border-red-500' : 'border-gray-700'} rounded text-white focus:border-[#FFD700] outline-none transition-colors`}
                    />
                    {errors.country && <p className="text-red-500 text-xs mt-1">{errors.country}</p>}
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">{t.placeholder.city} *</label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => updateField('city', e.target.value)}
                      placeholder={t.placeholder.city}
                      className={`w-full px-4 py-3 bg-[#1E1E1E] border ${errors.city ? 'border-red-500' : 'border-gray-700'} rounded text-white focus:border-[#FFD700] outline-none transition-colors`}
                    />
                    {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-1">{t.placeholder.address} *</label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => updateField('address', e.target.value)}
                    placeholder={t.placeholder.address}
                    className={`w-full px-4 py-3 bg-[#1E1E1E] border ${errors.address ? 'border-red-500' : 'border-gray-700'} rounded text-white focus:border-[#FFD700] outline-none transition-colors`}
                  />
                  {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">{t.placeholder.postalCode}</label>
                    <input
                      type="text"
                      value={formData.postalCode}
                      onChange={(e) => updateField('postalCode', e.target.value)}
                      placeholder={t.placeholder.postalCode}
                      className="w-full px-4 py-3 bg-[#1E1E1E] border border-gray-700 rounded text-white focus:border-[#FFD700] outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">{t.placeholder.phone}</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder={t.placeholder.phone}
                      className="w-full px-4 py-3 bg-[#1E1E1E] border border-gray-700 rounded text-white focus:border-[#FFD700] outline-none transition-colors"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-2">
            <div className="bg-[#141414] rounded-lg border border-gray-800 p-6 sticky top-28">
              <h2 className="text-xl font-Rajdhani font-bold text-white mb-4">{t.orderSummary}</h2>
              
              <div className="space-y-3 max-h-64 overflow-y-auto mb-4 pb-4 border-b border-gray-800">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="w-16 h-16 bg-[#1E1E1E] rounded overflow-hidden flex-shrink-0">
                      {item.image ? (
                        <Image src={item.image} alt={item.nameEn || item.name} className="w-full h-full object-cover" unoptimized width={64} height={64} />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-600">No img</div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm truncate">{locale === 'zh' ? item.name : item.nameEn}</p>
                      <p className="text-gray-500 text-xs">x{item.quantity}</p>
                    </div>
                    <p className="text-white text-sm font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">{t.subtitle}</span>
                  <span className="text-white">${getTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">{t.tax}</span>
                  <span className="text-white">$0.00</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 mt-2 border-t border-gray-700">
                  <span className="text-white">{t.total}</span>
                  <span className="text-[#FFD700]">${getTotal().toFixed(2)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-6 py-4 bg-gradient-to-r from-[#FFD700] to-[#FFA500] text-black font-bold rounded-lg hover:brightness-110 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    {t.processing}
                  </>
                ) : (
                  t.payNow
                )}
              </button>

              <p className="mt-3 text-xs text-gray-500 text-center">
                Secure payment powered by Stripe · Cards, Alipay & WeChat Pay accepted
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
