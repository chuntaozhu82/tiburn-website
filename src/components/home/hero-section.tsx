'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const heroContent: Record<string, { title: string; subtitle: string; tagline: string; cta: string }> = {
  zh: {
    title: 'TIBURN',
    subtitle: '战术科技 × 竞技周边 × 桌面工作站',
    tagline: '精工设计 · 战术性能 · 全球品牌',
    cta: '探索产品'
  },
  en: {
    title: 'TIBURN',
    subtitle: 'Tactical Tech × Esports Peripherals × Desktop Solutions',
    tagline: 'Premium design. Tactical performance. Global brand.',
    cta: 'Explore Products'
  },
  ja: {
    title: 'TIBURN',
    subtitle: 'タクティカルテック × eスポーツ周辺機器 × デスクトップソリューション',
    tagline: 'プレミアムデザイン · タクティカルパフォーマンス · グローバルブランド',
    cta: '製品を見る'
  },
  ko: {
    title: 'TIBURN',
    subtitle: '택티컬 테크 × e스포츠 주변기기 × 데스크탑 솔루션',
    tagline: '프리미엄 디자인 · 택티컬 퍼포먼스 · 글로벌 브랜드',
    cta: '제품 보기'
  },
  es: {
    title: 'TIBURN',
    subtitle: 'Tecnología Táctica × Periféricos de Esports × Soluciones de Escritorio',
    tagline: 'Diseño premium. Rendimiento táctico. Marca global.',
    cta: 'Explorar Productos'
  },
  fr: {
    title: 'TIBURN',
    subtitle: 'Tech Tactique × Périphériques Esports × Solutions de Bureau',
    tagline: 'Design premium. Performance tactique. Marque globale.',
    cta: 'Explorer les Produits'
  },
  pt: {
    title: 'TIBURN',
    subtitle: 'Tech Tática × Periféricos de Esports × Soluções de Desktop',
    tagline: 'Design premium. Performance tática. Marca global.',
    cta: 'Explorar Produtos'
  }
}

export function HeroSection({ locale }: { locale: string }) {
  const content = heroContent[locale] || heroContent['zh']

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0a0a] to-black" />
        <div className="absolute left-1/2 top-0 h-[800px] w-[800px] -translate-x-1/2 rounded-full bg-orange-500/10 blur-[150px]" />
        <div className="absolute bottom-0 left-1/4 h-[400px] w-[400px] rounded-full bg-orange-600/5 blur-[100px]" />
      </div>

      <div className="absolute inset-0 opacity-10">
        <div className="h-full w-full" style={{
          backgroundImage: `linear-gradient(rgba(249,115,22,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(249,115,22,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 text-center lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
            <span className="text-sm font-medium text-orange-400">FY2026 Collection</span>
          </div>

          <h1 className="font-Rajdhani text-8xl font-bold tracking-wider text-white md:text-9xl lg:text-[180px]">
            TIB<span className="text-orange-500">U</span>RN
          </h1>

          <p className="mt-4 font-Rajdhani text-xl font-medium tracking-wider text-gray-300 md:text-2xl lg:text-3xl">
            {content.subtitle}
          </p>

          <p className="mx-auto mt-6 max-w-2xl text-sm text-gray-500 md:text-base">
            {content.tagline}
          </p>

          <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/products"
              className="group flex items-center gap-2 rounded-full bg-orange-500 px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-orange-600 hover:shadow-xl hover:shadow-orange-500/30 animate-pulse-glow"
            >
              {content.cta}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/about"
              className="flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 text-lg font-semibold text-white transition-all hover:border-orange-500 hover:bg-white/5"
            >
              Learn More
            </Link>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-20 left-1/2 -translate-x-1/2"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="relative">
          <div className="h-48 w-48 rounded-2xl border border-white/10 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl" />
          <div className="absolute inset-4 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-700/20 flex items-center justify-center">
            <span className="font-Rajdhani text-4xl font-bold text-white/20">T</span>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
