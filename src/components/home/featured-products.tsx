'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'

const content: Record<string, { subtitle: string; title: string }> = {
  zh: { subtitle: 'HOT PRODUCTS', title: '热卖单品' },
  en: { subtitle: 'HOT PRODUCTS', title: 'Featured Products' },
  ja: { subtitle: 'HOT PRODUCTS', title: '人気製品' },
  ko: { subtitle: 'HOT PRODUCTS', title: '인기 제품' }
}

export function FeaturedProducts({ locale }: { locale: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const c = content[locale] || content['zh']

  return (
    <section className="section-padding bg-[#0a0a0a]" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} className="mb-12 flex items-end justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2">
              <span className="font-Rajdhani text-sm font-semibold tracking-wider text-orange-500">{c.subtitle}</span>
            </div>
            <h2 className="mt-4 font-Rajdhani text-4xl font-bold text-white md:text-5xl">{c.title}</h2>
          </div>
          <Link href={`/${locale}/products`} className="hidden items-center gap-2 text-orange-500 transition-colors hover:text-orange-400 md:flex">
            View All <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
        <p className="text-center text-gray-500">Products grid - detailed product cards with images, prices, and buy buttons</p>
      </div>
    </section>
  )
}
