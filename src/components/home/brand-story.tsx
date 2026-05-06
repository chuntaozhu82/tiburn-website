'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Target, Globe, Award } from 'lucide-react'

const content: Record<string, { subtitle: string; title: string; description: string }> = {
  zh: { subtitle: 'WHO WE ARE', title: '品牌故事', description: '钛搏（TIBURN）是一家专注于战术科技 × 竞技周边 × 桌面工作站的创新企业。我们以精工设计为核心，以战术性能为壁垒，致力于成为全球战术科技品牌的领导者。' },
  en: { subtitle: 'WHO WE ARE', title: 'Brand Story', description: 'TIBURN is an innovative company specializing in tactical tech, esports peripherals, and desktop solutions. With precision design as our core and tactical performance as our signature, we are committed to becoming a global leader in tactical tech.' },
  ja: { subtitle: 'WHO WE ARE', title: 'ブランドストーリー', description: 'TIBURNは、タクティカルテック、eスポーツ周辺機器、デスクトップソリューションに特化したイノベーション企業です。' },
  ko: { subtitle: 'WHO WE ARE', title: '브랜드 스토리', description: 'TIBURN은 택티컬 테크, e스포츠 주변기기, 데스크탑 솔루션을 전문으로 하는 이노베이션 기업입니다.' },
  es: { subtitle: 'QUIÉNES SOMOS', title: 'Nuestra Historia', description: 'TIBURN es una empresa innovadora especializada en tecnología táctica, periféricos de esports y soluciones de escritorio. Con el diseño de precisión como núcleo y el rendimiento táctico como sello, nos comprometemos a ser líderes globales en tecnología táctica.' },
  fr: { subtitle: 'QUI NOUS SOMMES', title: 'Notre Histoire', description: "TIBURN est une entreprise innovante spécialisée dans la tech tactique, les périphériques esports et les solutions de bureau. Avec le design de précision comme cœur et la performance tactique comme signature, nous nous engageons à devenir un leader mondial de la tech tactique." },
  pt: { subtitle: 'QUEM SOMOS', title: 'Nossa História', description: 'A TIBURN é uma empresa inovadora especializada em tecnologia tática, periféricos de esports e soluções de desktop. Com design de precisão como núcleo e performance tática como assinatura, comprometemo-nos a ser líderes globais em tecnologia tática.' }
}

const values = [
  { icon: Target, title: 'Precision', description: 'Meticulous craftsmanship in every detail' },
  { icon: Globe, title: 'Global Vision', description: 'Connecting cultures through IP-licensed tech' },
  { icon: Award, title: 'Premium Quality', description: 'Uncompromising standards for materials' }
]

export function BrandStory({ locale }: { locale: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const c = content[locale] || content['zh']

  return (
    <section className="section-padding bg-black" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2">
              <span className="font-Rajdhani text-sm font-semibold tracking-wider text-orange-500">{c.subtitle}</span>
            </div>
            <h2 className="mt-4 font-Rajdhani text-4xl font-bold text-white md:text-5xl">{c.title}</h2>
            <p className="mt-6 text-lg leading-relaxed text-gray-400">{c.description}</p>

            <div className="mt-10 space-y-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 border border-orange-500/20">
                    <value.icon className="h-6 w-6 text-orange-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{value.title}</h3>
                    <p className="mt-1 text-sm text-gray-500">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-square">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-orange-500/20 via-orange-600/10 to-transparent p-1">
                <div className="h-full w-full rounded-3xl bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(249,115,22,0.15),transparent_60%)]" />
                  <span className="font-Rajdhani text-9xl font-bold text-white/10">T</span>
                </div>
              </div>
              <div className="absolute -left-8 -top-8 rounded-2xl border border-orange-500/30 bg-black/80 p-4 backdrop-blur-xl">
                <div className="text-3xl font-bold text-orange-500">8+</div>
                <div className="text-xs text-gray-400">Products</div>
              </div>
              <div className="absolute -bottom-4 -right-4 rounded-2xl border border-orange-500/30 bg-black/80 p-4 backdrop-blur-xl">
                <div className="text-3xl font-bold text-orange-500">5+</div>
                <div className="text-xs text-gray-400">Countries</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
