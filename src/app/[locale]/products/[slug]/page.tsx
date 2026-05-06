'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ShoppingCart, Check, Minus, Plus, ExternalLink, ArrowLeft, Loader2 } from 'lucide-react'
import { useCartStore } from '@/store/cart-store'

interface Product {
  id: string
  slug: string
  price: number
  images: string
  specs: string
  amazonLinks: string
  tiktokLink?: string
  series: { slug: string; translations: { locale: string; name: string }[] }
  translations: { locale: string; name: string; tagline?: string; description?: string; features?: string }[]
}

const detailContent: Record<string, {
  back: string; features: string; specs: string; addToCart: string;
  amazonUs: string; amazonJp: string; amazonKr: string; tiktok: string;
  added: string; qty: string
}> = {
  en: { back: '← Back to Products', features: 'Features', specs: 'Specifications', addToCart: 'Add to Cart', amazonUs: 'Buy on Amazon 🇺🇸', amazonJp: 'Amazon JP 🇯🇵', amazonKr: 'Amazon KR 🇰🇷', tiktok: 'TikTok Shop', added: 'Added!', qty: 'Qty' },
  zh: { back: '← 返回产品列表', features: '产品特点', specs: '规格参数', addToCart: '加入购物车', amazonUs: '在 Amazon 上购买 🇺🇸', amazonJp: 'Amazon 日本 🇯🇵', amazonKr: 'Amazon 韩国 🇰🇷', tiktok: 'TikTok Shop', added: '已添加！', qty: '数量' },
  ja: { back: '← 製品一覧に戻る', features: '特徴', specs: '仕様', addToCart: 'カートに追加', amazonUs: 'Amazon で購入 🇺🇸', amazonJp: 'Amazon JP 🇯🇵', amazonKr: 'Amazon KR 🇰🇷', tiktok: 'TikTok Shop', added: '追加完了！', qty: '数量' },
  ko: { back: '← 제품 목록으로', features: '특징', specs: '사양', addToCart: '장바구니에 추가', amazonUs: 'Amazon에서 구매 🇺🇸', amazonJp: 'Amazon JP 🇯🇵', amazonKr: 'Amazon KR 🇰🇷', tiktok: 'TikTok Shop', added: '추가됨!', qty: '수량' },
  es: { back: '← Volver a Productos', features: 'Características', specs: 'Especificaciones', addToCart: 'Añadir al Carrito', amazonUs: 'Comprar en Amazon 🇺🇸', amazonJp: 'Amazon JP 🇯🇵', amazonKr: 'Amazon KR 🇰🇷', tiktok: 'TikTok Shop', added: '¡Añadido!', qty: 'Cant.' },
  fr: { back: '← Retour aux Produits', features: "Caractéristiques", specs: "Spécifications", addToCart: 'Ajouter au Panier', amazonUs: "Acheter sur Amazon 🇺🇸", amazonJp: 'Amazon JP 🇯🇵', amazonKr: 'Amazon KR 🇰🇷', tiktok: 'TikTok Shop', added: 'Ajouté !', qty: 'Qté' },
  pt: { back: '← Voltar aos Produtos', features: 'Recursos', specs: 'Especificações', addToCart: 'Adicionar ao Carrinho', amazonUs: 'Comprar na Amazon 🇺🇸', amazonJp: 'Amazon JP 🇯🇵', amazonKr: 'Amazon KR 🇰🇷', tiktok: 'TikTok Shop', added: 'Adicionado!', qty: 'Qtd.' },
}

const notFoundContent: Record<string, string> = {
  en: 'Product not found', zh: '产品未找到', ja: '製品が見つかりません', ko: '제품을 찾을 수 없습니다',
  es: 'Producto no encontrado', fr: 'Produit introuvable', pt: 'Produto não encontrado'
}

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string; locale: string }> }) {
  const [slug, setSlug] = useState('')
  const [locale, setLocale] = useState('en')
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const addItem = useCartStore(state => state.addItem)

  useEffect(() => {
    params.then(p => {
      setSlug(p.slug)
      setLocale(p.locale)
    })
  }, [params])

  useEffect(() => {
    if (!slug) return
    async function fetchProduct() {
      try {
        const res = await fetch(`/api/products/${slug}`)
        if (res.ok) {
          const data = await res.json()
          setProduct(data)
        }
      } catch (error) {
        console.error('Failed to fetch product:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [slug])

  const t = detailContent[locale] || detailContent['en']

  const getTranslation = () => {
    if (!product) return null
    return product.translations.find(tr => tr.locale === locale) || product.translations[0]
  }

  const getImages = (): string[] => {
    if (!product) return []
    try { return JSON.parse(product.images) } catch { return [] }
  }

  const getSpecs = (): { label: string; value: string }[] => {
    if (!product) return []
    try { return JSON.parse(product.specs) } catch { return [] }
  }

  const getAmazonLinks = (): { us?: string; jp?: string; kr?: string } => {
    if (!product) return {}
    try { return JSON.parse(product.amazonLinks) } catch { return {} }
  }

  const getFeatures = (): string[] => {
    const tr = getTranslation()
    if (!tr?.features) return []
    try { return JSON.parse(tr.features) } catch { return [] }
  }

  const getSeriesName = (): string => {
    if (!product) return ''
    const tr = product.series.translations.find(t => t.locale === locale)
    return tr?.name || product.series.slug
  }

  const handleAddToCart = () => {
    if (!product) return
    const tr = getTranslation()
    addItem({
      id: product.id, slug: product.slug,
      name: tr?.name || product.translations[0]?.name || 'Product',
      nameEn: product.translations.find(t => t.locale === 'en')?.name || '',
      price: product.price, image: getImages()[0] || '', quantity
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-black">
        <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-black text-white">
        <p className="text-xl text-gray-400">{notFoundContent[locale] || notFoundContent['en']}</p>
        <Link href={`/${locale}/products`} className="mt-4 text-orange-500 hover:underline">{t.back}</Link>
      </div>
    )
  }

  const tr = getTranslation()
  const images = getImages()
  const specs = getSpecs()
  const amazonLinks = getAmazonLinks()
  const features = getFeatures()

  return (
    <div className="min-h-screen bg-black py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <Link href={`/${locale}/products`} className="inline-flex items-center gap-2 text-gray-400 transition-colors hover:text-white">
          <ArrowLeft className="h-4 w-4" />{t.back}
        </Link>

        <div className="mt-8 grid gap-12 lg:grid-cols-2">
          {/* Images */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-gray-800 to-gray-900">
              {images[selectedImage] && (
                <Image src={images[selectedImage]} alt={tr?.name || ''} fill className="object-cover" />
              )}
            </div>
            {images.length > 1 && (
              <div className="mt-4 grid grid-cols-4 gap-3">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`relative aspect-square overflow-hidden rounded-xl border-2 transition-all ${selectedImage === i ? 'border-orange-500' : 'border-white/10 hover:border-white/30'}`}
                  >
                    <Image src={img} alt="" fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Details */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col">
            <span className="inline-flex w-fit items-center rounded-full bg-orange-500/20 px-3 py-1 text-sm font-medium text-orange-400 capitalize">
              {getSeriesName()}
            </span>
            <h1 className="mt-4 font-Rajdhani text-4xl font-bold text-white md:text-5xl">{tr?.name || '—'}</h1>
            {tr?.tagline && <p className="mt-2 text-lg text-gray-400">{tr.tagline}</p>}
            <div className="mt-6"><span className="font-Rajdhani text-5xl font-bold text-orange-500">${product.price}</span></div>
            {tr?.description && <p className="mt-6 leading-relaxed text-gray-400">{tr.description}</p>}

            {/* Features */}
            {features.length > 0 && (
              <div className="mt-8">
                <h3 className="font-Rajdhani text-lg font-semibold text-white">{t.features}</h3>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-orange-500 shrink-0" />
                      <span className="text-sm text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Add to Cart */}
            <div className="mt-8">
              <div className="flex items-center gap-4">
                <div className="flex items-center rounded-full border border-white/20">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 text-gray-400 hover:text-white transition-colors"><Minus className="h-4 w-4" /></button>
                  <span className="w-12 text-center font-semibold text-white">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="p-3 text-gray-400 hover:text-white transition-colors"><Plus className="h-4 w-4" /></button>
                </div>
                <button
                  onClick={handleAddToCart}
                  className={`flex-1 flex items-center justify-center gap-2 rounded-full px-6 py-4 font-semibold text-white transition-all ${
                    added ? 'bg-green-500 hover:bg-green-600' : 'bg-orange-500 hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/30'
                  }`}
                >
                  <ShoppingCart className="h-5 w-5" />
                  {added ? `✓ ${t.added}` : t.addToCart}
                </button>
              </div>
            </div>

            {/* Amazon & TikTok Links */}
            {(amazonLinks.us || product.tiktokLink) && (
              <div className="mt-6 space-y-3">
                {amazonLinks.us && (
                  <a href={amazonLinks.us} target="_blank" rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-[#FF9900]/50 bg-[#FF9900]/10 px-6 py-3 font-semibold text-[#FF9900] transition-all hover:bg-[#FF9900]/20">
                    {t.amazonUs}<ExternalLink className="h-4 w-4" />
                  </a>
                )}
                {(amazonLinks.jp || amazonLinks.kr) && (
                  <div className="grid grid-cols-2 gap-3">
                    {amazonLinks.jp && (
                      <a href={amazonLinks.jp} target="_blank" rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-sm text-white transition-all hover:bg-white/10">
                        {t.amazonJp}
                      </a>
                    )}
                    {amazonLinks.kr && (
                      <a href={amazonLinks.kr} target="_blank" rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-sm text-white transition-all hover:bg-white/10">
                        {t.amazonKr}
                      </a>
                    )}
                  </div>
                )}
                {product.tiktokLink && (
                  <a href={product.tiktokLink} target="_blank" rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 font-semibold text-white transition-all hover:bg-white/10">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.47v-7.05a8.27 8.27 0 005.58 2.13V6.69z"/></svg>
                    {t.tiktok}
                  </a>
                )}
              </div>
            )}

            {/* Specs */}
            {specs.length > 0 && (
              <div className="mt-8">
                <h3 className="font-Rajdhani text-lg font-semibold text-white">{t.specs}</h3>
                <div className="mt-4 divide-y divide-white/10 border-t border-white/10">
                  {specs.map((spec, i) => (
                    <div key={i} className="flex justify-between py-3">
                      <span className="text-gray-400">{spec.label}</span>
                      <span className="text-white text-right max-w-[60%]">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
