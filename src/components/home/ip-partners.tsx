'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const productSeries = [
  { name: 'Tactical', logo: '⚡', color: '#f97316', description: 'Power Banks & Gear' },
  { name: 'EDC', logo: '◈', color: '#22c55e', description: 'Everyday Carry' },
  { name: 'Cables', logo: '▭', color: '#a855f7', description: 'Premium Charging' },
  { name: 'Workstation', logo: '⬡', color: '#38bdf8', description: 'Desktop Solutions' }
]

const seriesContent: Record<string, { subtitle: string; title: string; stats: { title: string; value: string }[] }> = {
  zh: {
    subtitle: '产品系列',
    title: '全产品线',
    stats: [
      { title: '12+', value: 'SKU' },
      { title: '4', value: '系列' },
      { title: '7', value: '语言支持' }
    ]
  },
  en: {
    subtitle: 'PRODUCT SERIES',
    title: 'Full Product Lineup',
    stats: [
      { title: '12+', value: 'SKUs' },
      { title: '4', value: 'Series' },
      { title: '7', value: 'Languages' }
    ]
  },
  ja: {
    subtitle: '製品シリーズ',
    title: '製品ラインナップ',
    stats: [
      { title: '12+', value: 'SKU' },
      { title: '4', value: 'シリーズ' },
      { title: '7', value: '言語対応' }
    ]
  },
  ko: {
    subtitle: '제품 시리즈',
    title: '전체 제품 라인업',
    stats: [
      { title: '12+', value: 'SKU' },
      { title: '4', value: '시리즈' },
      { title: '7', value: '언어 지원' }
    ]
  }
}

export function IPPartners({ locale }: { locale: string }) {
  const t = seriesContent[locale] || seriesContent['zh']
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="section-padding bg-black border-t border-white/5" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2">
            <span className="font-Rajdhani text-sm font-semibold tracking-wider text-orange-500">
              {t.subtitle}
            </span>
          </div>
          <h2 className="mt-4 font-Rajdhani text-4xl font-bold text-white md:text-5xl">
            {t.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            Tactical design meets everyday performance
          </p>
        </motion.div>

        {/* Series Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4"
        >
          {productSeries.map((series, index) => (
            <motion.div
              key={series.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group"
            >
              <div className="flex flex-col items-center rounded-2xl border border-white/10 bg-white/5 p-6 transition-all hover:border-orange-500/50 hover:bg-white/10">
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-full text-3xl font-bold"
                  style={{
                    backgroundColor: `${series.color}20`,
                    color: series.color,
                    border: `1px solid ${series.color}50`
                  }}
                >
                  {series.logo}
                </div>
                <h3 className="mt-4 font-Rajdhani text-lg font-bold text-white">
                  {series.name}
                </h3>
                <p className="mt-1 text-center text-xs text-gray-500">
                  {series.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid grid-cols-3 gap-8 rounded-2xl border border-white/10 bg-gradient-to-br from-orange-500/5 to-transparent p-8"
        >
          {t.stats.map((stat) => (
            <div key={stat.value} className="text-center">
              <div className="font-Rajdhani text-4xl font-bold text-orange-500">{stat.title}</div>
              <div className="mt-1 text-sm text-gray-400">{stat.value}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
