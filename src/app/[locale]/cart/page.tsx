'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ShoppingCart, Trash2, Minus, Plus, ArrowLeft, ArrowRight } from 'lucide-react'
import { useCartStore } from '@/store/cart-store'
import { formatPrice } from '@/lib/utils'

const cartContent: Record<string, { empty: string; continue: string; title: string; subtitle: string; total: string; checkout: string }> = {
  zh: { empty: '购物车是空的', continue: '继续购物', title: '购物车', subtitle: '查看和管理您的商品', total: '总计', checkout: '去结算' },
  en: { empty: 'Your cart is empty', continue: 'Continue Shopping', title: 'Shopping Cart', subtitle: 'Review and manage your items', total: 'Total', checkout: 'Checkout' },
  ja: { empty: 'カートは空です', continue: '買い物を続ける', title: 'ショッピングカート', subtitle: '商品をご確認ください', total: '合計', checkout: '購入手続き' },
  ko: { empty: '장바구니가 비어 있습니다', continue: '쇼핑 계속하기', title: '쇼핑카트', subtitle: '상품 확인 및 관리', total: '합계', checkout: '결제하기' },
  es: { empty: 'Tu carrito está vacío', continue: 'Seguir Comprando', title: 'Carrito de Compra', subtitle: 'Revisa y gestiona tus artículos', total: 'Total', checkout: 'Pagar' },
  fr: { empty: 'Votre panier est vide', continue: 'Continuer les Achats', title: 'Panier', subtitle: 'Consultez et gérez vos articles', total: 'Total', checkout: 'Commander' },
  pt: { empty: 'Seu carrinho está vazio', continue: 'Continuar Comprando', title: 'Carrinho de Compras', subtitle: 'Revise e gerencie seus itens', total: 'Total', checkout: 'Finalizar' }
}

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotal } = useCartStore()
  const total = getTotal()
  const t = cartContent['zh']

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-black py-24">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <ShoppingCart className="mx-auto h-24 w-24 text-gray-700" />
          <h2 className="mt-6 font-Rajdhani text-3xl font-bold text-white">{t.empty}</h2>
          <Link href="/zh/products" className="mt-8 inline-flex items-center gap-2 rounded-full bg-orange-500 px-8 py-4 font-semibold text-white transition-all hover:bg-orange-600">
            {t.continue}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black py-24">
      <div className="mx-auto max-w-4xl px-4 lg:px-8">
        <div className="text-center">
          <h1 className="font-Rajdhani text-5xl font-bold text-white">{t.title}</h1>
          <p className="mt-2 text-gray-400">{t.subtitle}</p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="font-Rajdhani text-lg font-bold text-white">{item.name}</h3>
                    <p className="text-sm text-gray-500">{item.nameEn}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 rounded-full border border-white/20">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-2 text-gray-400 hover:text-white"><Minus className="h-4 w-4" /></button>
                      <span className="w-8 text-center text-sm font-semibold text-white">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2 text-gray-400 hover:text-white"><Plus className="h-4 w-4" /></button>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-Rajdhani text-lg font-bold text-orange-500">{formatPrice(item.price * item.quantity)}</span>
                      <button onClick={() => removeItem(item.id)} className="p-2 text-gray-400 transition-colors hover:text-red-500"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-Rajdhani text-xl font-bold text-white">Order Summary</h3>
              <div className="mt-6 space-y-4">
                <div className="flex justify-between text-gray-400"><span>Subtotal</span><span>{formatPrice(total)}</span></div>
                <div className="flex justify-between text-gray-400"><span>Shipping</span><span className="text-green-500">Free</span></div>
                <div className="border-t border-white/10 pt-4">
                  <div className="flex justify-between">
                    <span className="font-semibold text-white">{t.total}</span>
                    <span className="font-Rajdhani text-2xl font-bold text-orange-500">{formatPrice(total)}</span>
                  </div>
                </div>
              </div>
              <Link href="/zh/checkout" className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-orange-500 px-6 py-4 font-semibold text-white transition-all hover:bg-orange-600">
                {t.checkout}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/zh/products" className="mt-3 flex w-full items-center justify-center gap-2 text-gray-400 transition-colors hover:text-white">
                <ArrowLeft className="h-4 w-4" />
                {t.continue}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
