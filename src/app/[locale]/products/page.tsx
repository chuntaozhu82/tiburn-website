'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ShoppingCart, Filter, Loader2 } from 'lucide-react'
import { useCartStore } from '@/store/cart-store'

interface Product {
  id: string
  slug: string
  price: number
  images: string
  series: {
    slug: string
    translations: { locale: string; name: string }[]
  }
  translations: { locale: string; name: string; tagline?: string }[]
}

const seriesData: Record<string, { id: string; name: string }[]> = {
  zh: [
    { id: 'all', name: '全部产品' },
    { id: 'tactical', name: '战术系列' },
    { id: 'edc', name: 'EDC系列' },
    { id: 'cables', name: '数据线系列' },
    { id: 'ip', name: 'IP联名系列' }
  ],
  en: [
    { id: 'all', name: 'All Products' },
    { id: 'tactical', name: 'Tactical Series' },
    { id: 'edc', name: 'EDC Series' },
    { id: 'cables', name: 'Cable Series' },
    { id: 'ip', name: 'IP Collection' }
  ],
  ja: [
    { id: 'all', name: 'すべての製品' },
    { id: 'tactical', name: 'タクティカルシリーズ' },
    { id: 'edc', name: 'EDCシリーズ' },
    { id: 'cables', name: 'ケーブルシリーズ' },
    { id: 'ip', name: 'IPコレクション' }
  ],
  ko: [
    { id: 'all', name: '모든 제품' },
    { id: 'tactical', name: '택티컬 시리즈' },
    { id: 'edc', name: 'EDC 시리즈' },
    { id: 'cables', name: '케이블 시리즈' },
    { id: 'ip', name: 'IP 컬렉션' }
  ],
  es: [
    { id: 'all', name: 'Todos los Productos' },
    { id: 'tactical', name: 'Serie Táctica' },
    { id: 'edc', name: 'Serie EDC' },
    { id: 'cables', name: 'Serie de Cables' },
    { id: 'ip', name: 'Colección IP' }
  ],
  fr: [
    { id: 'all', name: 'Tous les Produits' },
    { id: 'tactical', name: 'Série Tactique' },
    { id: 'edc', name: "Série d'EDC" },
    { id: 'cables', name: 'Série de Câbles' },
    { id: 'ip', name: 'Collection IP' }
  ],
  pt: [
    { id: 'all', name: 'Todos os Produtos' },
    { id: 'tactical', name: 'Série Tática' },
    { id: 'edc', name: 'Série EDC' },
    { id: 'cables', name: 'Série de Cabos' },
    { id: 'ip', name: 'Coleção IP' }
  ]
}

const pageContent: Record<string, { title: string; subtitle: string; addToCart: string }> = {
  zh: { title: '全部产品', subtitle: '探索TIBURN全系列产品', addToCart: '加入购物车' },
  en: { title: 'All Products', subtitle: 'Explore the complete TIBURN product lineup', addToCart: 'Add to Cart' },
  ja: { title: 'すべての製品', subtitle: 'TIBURNの全製品ラインをご覧ください', addToCart: 'カートに追加' },
  ko: { title: '모든 제품', subtitle: 'TIBURN 전 제품 라인을 살펴보세요', addToCart: '장바구니에 추가' },
  es: { title: 'Todos los Productos', subtitle: 'Explora el catálogo completo de TIBURN', addToCart: 'Añadir al Carrito' },
  fr: { title: 'Tous les Produits', subtitle: "Découvrez la gamme complète TIBURN", addToCart: 'Ajouter au Panier' },
  pt: { title: 'Todos os Produtos', subtitle: 'Explore o catálogo completo TIBURN', addToCart: 'Adicionar ao Carrinho' }
}

export default function ProductsPage({ params }: { params: Promise<{ locale: string }> }) {
  const [locale, setLocale] = useState('zh')
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [activeSeries, setActiveSeries] = useState('all')
  const addItem = useCartStore(state => state.addItem)

  useEffect(() => {
    params.then(p => setLocale(p.locale))
  }, [params])

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch('/api/products')
        if (res.ok) {
          const data = await res.json()
          setProducts(data)
        }
      } catch (error) {
        console.error('Failed to fetch products:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  const getProductName = (product: Product) => {
    const translation = product.translations.find(t => t.locale === locale)
    return translation?.name || product.translations[0]?.name || 'Product'
  }

  const getProductTagline = (product: Product) => {
    const translation = product.translations.find(t => t.locale === locale)
    return translation?.tagline || ''
  }

  const getSeriesName = (product: Product) => {
    const translation = product.series.translations.find(t => t.locale === locale)
    return translation?.name || product.series.slug
  }

  const getProductImage = (product: Product) => {
    try {
      const images = JSON.parse(product.images)
      return images[0] || 'https://placehold.co/400x400/1a1a1a/f97316?text=Product'
    } catch {
      return 'https://placehold.co/400x400/1a1a1a/f97316?text=Product'
    }
  }

  const filteredProducts = activeSeries === 'all'
    ? products
    : products.filter(p => p.series.slug === activeSeries)

  const handleAddToCart = (product: Product) => {
    addItem({
      id: product.id,
      slug: product.slug,
      name: getProductName(product),
      nameEn: getProductName(product),
      price: product.price,
      image: getProductImage(product),
      quantity: 1
    })
  }

  const series = seriesData[locale] || seriesData['zh']
  const t = pageContent[locale] || pageContent['zh']

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-black">
        <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center">
          <h1 className="font-Rajdhani text-5xl font-bold text-white md:text-6xl">{t.title}</h1>
          <p className="mt-4 text-gray-400">{t.subtitle}</p>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          <Filter className="h-5 w-5 text-gray-500" />
          {series.map(s => (
            <button
              key={s.id}
              onClick={() => setActiveSeries(s.id)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                activeSeries === s.id
                  ? 'bg-orange-500 text-white'
                  : 'border border-white/20 text-gray-400 hover:border-orange-500 hover:text-orange-500'
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <div className="group rounded-2xl border border-white/10 bg-white/5 overflow-hidden card-hover">
                <Link href={`/${locale}/products/${product.slug}`}>
                  <div className="relative aspect-square overflow-hidden">
                    <Image
                      src={getProductImage(product)}
                      alt={getProductName(product)}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  </div>
                </Link>
                <div className="p-5">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-orange-500/20 px-2 py-0.5 text-xs font-medium text-orange-400 capitalize">
                      {getSeriesName(product)}
                    </span>
                  </div>
                  <Link href={`/${locale}/products/${product.slug}`}>
                    <h3 className="mt-3 font-Rajdhani text-xl font-bold text-white group-hover:text-orange-400 transition-colors">
                      {getProductName(product)}
                    </h3>
                  </Link>
                  <p className="mt-1 text-sm text-gray-500">{getProductTagline(product)}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-Rajdhani text-2xl font-bold text-orange-500">${product.price}</span>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="flex items-center gap-2 rounded-full bg-orange-500 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-orange-600"
                    >
                      <ShoppingCart className="h-4 w-4" />
                      {t.addToCart}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="py-20 text-center text-gray-500">
            No products found in this category
          </div>
        )}
      </div>
    </div>
  )
}
