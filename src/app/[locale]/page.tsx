import Link from 'next/link'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { HeroSection } from '@/components/home/hero-section'
import { BrandStory } from '@/components/home/brand-story'
import { SeriesGrid } from '@/components/home/series-grid'
import { FeaturedProducts } from '@/components/home/featured-products'
import { IPPartners } from '@/components/home/ip-partners'

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  return {
    title: locale === 'zh' ? 'TIBURN - 战术科技·竞技周边·桌面工作站' :
           locale === 'ja' ? 'TIBURN - タクティカルテック·eスポーツ·ワークステーション' :
           locale === 'ko' ? 'TIBURN - 택티컬 테크·e스포츠·워크스테이션' :
           'TIBURN - Tactical Tech · Esports · Desktop Solutions',
    description: 'Tactical power banks, premium cables, desktop workstations — military-inspired design meets cutting-edge technology.'
  }
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params

  return (
    <div className="min-h-screen">
      <HeroSection locale={locale} />
      <div className="flex justify-center pb-8">
        <ChevronDown className="h-8 w-8 animate-bounce text-orange-500" />
      </div>
      <BrandStory locale={locale} />
      <SeriesGrid locale={locale} />
      <FeaturedProducts locale={locale} />
      <IPPartners locale={locale} />

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-black via-orange-950/20 to-black py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(249,115,22,0.1,0)_0%,rgba(0,0,0,0)_70%)]" />
        <div className="relative mx-auto max-w-4xl px-4 text-center lg:px-8">
          <h2 className="font-Rajdhani text-4xl font-bold text-white md:text-6xl">
            Ready to <span className="gradient-text">Explore</span>?
          </h2>
          <p className="mt-4 text-lg text-gray-400">
            Discover our full range of tactical tech and desktop solutions
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href={`/${locale}/products`}
              className="group flex items-center gap-2 rounded-full bg-orange-500 px-8 py-4 font-semibold text-white transition-all hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/25"
            >
              View All Products
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href={`/${locale}/contact`}
              className="flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 font-semibold text-white transition-all hover:border-orange-500 hover:bg-white/5"
            >
              Business Inquiry
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
