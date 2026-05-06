'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Crosshair, Cpu, Cable, Sparkles } from 'lucide-react'

const seriesContent: Record<string, { subtitle: string; title: string }> = {
  zh: { subtitle: 'PRODUCT SERIES', title: '产品系列' },
  en: { subtitle: 'PRODUCT SERIES', title: 'Product Series' },
  ja: { subtitle: 'PRODUCT SERIES', title: '製品シリーズ' },
  ko: { subtitle: 'PRODUCT SERIES', title: '제품 시리즈' }
}

const series = [
  { id: 'tactical', icon: Crosshair, color: 'from-orange-500 to-red-600', bgColor: 'bg-orange-500/10', borderColor: 'border-orange-500/30', name: 'Tactical Series', nameCn: '战术系列', products: 4 },
  { id: 'edc', icon: Cpu, color: 'from-blue-500 to-cyan-600', bgColor: 'bg-blue-500/10', borderColor: 'border-blue-500/30', name: 'EDC Series', nameCn: 'EDC系列', products: 2 },
  { id: 'cables', icon: Cable, color: 'from-green-500 to-emerald-600', bgColor: 'bg-green-500/10', borderColor: 'border-green-500/30', name: 'Cable Series', nameCn: '数据线系列', products: 1 },
  { id: 'ip', icon: Sparkles, color: 'from-purple-500 to-pink-600', bgColor: 'bg-purple-500/10', borderColor: 'border-purple-500/30', name: 'IP Collection', nameCn: 'IP联名系列', products: 2 }
]

export function SeriesGrid({ locale }: { locale: string }) {
  const t = seriesContent[locale] || seriesContent['zh']
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="section-padding bg-gradient-to-b from-black to-[#0a0a0a]" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2">
            <span className="font-Rajdhani text-sm font-semibold tracking-wider text-orange-500">{t.subtitle}</span>
          </div>
          <h2 className="mt-4 font-Rajdhani text-4xl font-bold text-white md:text-5xl">{t.title}</h2>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {series.map((item, index) => (
            <motion.div key={item.id} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: index * 0.1 }}>
              <Link href={`/${locale}/products?series=${item.id}`} className={`group block rounded-2xl border ${item.borderColor} ${item.bgColor} p-6 transition-all hover:scale-105 hover:shadow-xl`} style={{ backdropFilter: 'blur(10px)' }}>
                <div className={`inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} mb-4`}>
                  <item.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="font-Rajdhani text-xl font-bold text-white group-hover:text-orange-400 transition-colors">{item.name}</h3>
                <p className="mt-2 text-sm text-gray-400">{locale === 'zh' ? item.nameCn : item.name}</p>
                <div className="mt-4 flex items-center gap-2 text-sm text-orange-500">
                  <span>{item.products} Products</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
