'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Target, Shield, Zap, Globe, Heart, Award } from 'lucide-react'

const values = [
  { icon: Target, title: 'Precision Craft', description: 'Every product is meticulously designed with attention to detail, combining authentic tactical aesthetics with cutting-edge technology.' },
  { icon: Shield, title: 'Premium Quality', description: 'We use only the finest materials - aerospace-grade aluminum, military-spec zinc alloy, and premium lithium cells for uncompromising reliability.' },
  { icon: Zap, title: 'Innovation', description: 'From patent-pending battery swap mechanisms to proprietary fast-charging protocols, innovation is at the heart of everything we create.' },
  { icon: Globe, title: 'Global Vision', description: 'Born in China, designed for the world. Our products meet international standards and are loved by customers across 30+ countries.' },
  { icon: Heart, title: 'Passion', description: 'We are gamers, tech enthusiasts, and collectors. Every product reflects our genuine love for great design and exceptional performance.' },
  { icon: Award, title: 'Excellence', description: 'We set the bar high and never settle. Premium IP licensing, premium materials, premium experience - excellence in every detail.' }
]

const aboutContent: Record<string, { subtitle: string }> = {
  zh: { subtitle: '关于我们' },
  en: { subtitle: 'ABOUT US' },
  ja: { subtitle: '会社概要' },
  ko: { subtitle: '회사 소개' },
  es: { subtitle: 'NOSOTROS' },
  fr: { subtitle: 'À PROPOS' },
  pt: { subtitle: 'SOBRE NÓS' }
}

export default function AboutPage() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const t = aboutContent['zh']

  return (
    <div className="min-h-screen bg-black py-24">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-orange-950/20 via-black to-black" />
        <div className="relative mx-auto max-w-4xl px-4 py-24 text-center lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2">
              <span className="font-Rajdhani text-sm font-semibold tracking-wider text-orange-500">{t.subtitle}</span>
            </div>
            <h1 className="mt-6 font-Rajdhani text-6xl font-bold text-white md:text-7xl">TIB<span className="text-orange-500">U</span>RN</h1>
            <p className="mt-6 text-xl text-gray-400">Precision tactical tech designed for performance</p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-[#0a0a0a]" ref={ref}>
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1 }}
                className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition-all hover:border-orange-500/50"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 border border-orange-500/20">
                  <value.icon className="h-6 w-6 text-orange-500" />
                </div>
                <h3 className="mt-4 font-Rajdhani text-xl font-bold text-white">{value.title}</h3>
                <p className="mt-2 text-sm text-gray-400 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
