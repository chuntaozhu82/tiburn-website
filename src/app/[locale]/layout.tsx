import { notFound } from 'next/navigation'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import type { Metadata } from 'next'

type Props = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

const locales = ['zh', 'en', 'ja', 'ko', 'es', 'fr', 'pt']

const titles: Record<string, string> = {
  zh: 'TIBURN 钛搏 - 顶级IP授权 × 竞技周边 × 科技数码',
  en: 'TIBURN - Premium IP Licensed × Esports Peripherals × Tech Products',
  ja: 'TIBURN - プレミアムIPライセンス × eスポーツ周辺機器 × テック製品',
  ko: 'TIBURN - 프리미엄 IP 라이선스 × e스포츠 주변기기 × 테크 제품',
  es: 'TIBURN - Productos con Licencia IP Premium × Periféricos de Esports × Tecnología',
  fr: 'TIBURN - Produits Sous Licence IP Premium × Périphériques Esports × Tech',
  pt: 'TIBURN - Produtos com Licença IP Premium × Periféricos de Esports × Tecnologia',
}

const descriptions: Record<string, string> = {
  zh: 'TIBURN 钛搏是专注于顶级IP授权产品、电子竞技周边和科技数码消费品的创新公司。拥有变形金刚、漫威钢铁侠、暗黑破坏神等官方授权。',
  en: 'TIBURN is an innovative company specializing in premium IP licensed products, esports peripherals, and tech consumer electronics. Official licensed products from Transformers, Marvel Iron Man, and more.',
  ja: 'TIBURNは、プレミアムIPライセンス製品、eスポーツ周辺機器、テックデジタルエレクトロニクスに専門とするイノベーション企業です。トランスフォーマー、マーベル・アイアンマンなどの公式ライセンス製品。',
  ko: 'TIBURN은 프리미엄 IP 라이선스 제품, e스포츠 주변기기, 테크 디지털 일렉트로닉스에 전문하는 이노베이션 기업입니다. 트렌스포머, 마블 아이언맨 등의 공식 라이선스 제품.',
  es: 'TIBURN es una empresa innovadora especializada en productos con licencia IP premium, periféricos de esports y tecnología electrónica de consumo. Oficial licencia de Transformers, Marvel Iron Man y más.',
  fr: "TIBURN est une entreprise innovante spécialisée dans les produits sous licence IP premium, les périphériques d'esports et l'électronique grand public. Licence officielle de Transformers, Marvel Iron Man et plus.",
  pt: 'A TIBURN é uma empresa inovadora especializada em produtos com licença IP premium, periféricos de esports e tecnologia eletrônica de consumo. Licença oficial de Transformers, Marvel Iron Man e mais.',
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return {
    title: titles[locale] || titles.en,
    description: descriptions[locale] || descriptions.en,
    keywords: ['TIBURN', '钛搏', 'IP授权', '充电宝', 'TWS耳机', 'Esports', 'Power Bank', 'Earbuds', 'Transformers', 'Marvel', 'tactical', 'EDC'],
    authors: [{ name: 'TIBURN' }],
    openGraph: {
      type: 'website',
      locale: locale,
      alternateLocale: locales.filter(l => l !== locale),
      url: `https://tiburn.com/${locale}`,
      siteName: 'TIBURN',
      title: titles[locale] || titles.en,
      description: descriptions[locale] || descriptions.en,
    },
    twitter: {
      card: 'summary_large_image',
      title: titles[locale] || titles.en,
      description: descriptions[locale] || descriptions.en,
    },
    robots: {
      index: true,
      follow: true,
    },
  }
}

export function generateStaticParams() {
  return locales.map(locale => ({ locale }))
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params

  if (!locales.includes(locale)) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white font-sans antialiased">
      <Header locale={locale} />
      <main className="pt-20">{children}</main>
      <Footer locale={locale} />
    </div>
  )
}
