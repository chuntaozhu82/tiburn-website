import type { Metadata } from 'next'

const titles: Record<string, string> = {
  zh: '全部产品 - TIBURN 钛搏',
  en: 'All Products - TIBURN',
  ja: 'すべての製品 - TIBURN',
  ko: '모든 제품 - TIBURN',
}

const descriptions: Record<string, string> = {
  zh: '探索TIBURN全系列产品：战术充电宝、EDC配件、数据线和桌面工作站。军事风格设计，全球销售。',
  en: 'Explore the complete TIBURN product lineup: tactical power banks, EDC accessories, premium cables, and desktop workstations. Military-inspired design, shipped globally.',
  ja: 'TIBURNの全製品ラインアップ: タクティカルパワーバンク、EDCアクセサリー、プレミアムケーブル、デスクトップワークステーション。',
  ko: 'TIBURN 전 제품 라인업: 택티컬 보조배터리, EDC 액세서리, 프리미엄 케이블, 데스크탑 워크스테이션.',
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  return {
    title: titles[locale] || titles.en,
    description: descriptions[locale] || descriptions.en,
    openGraph: {
      title: titles[locale] || titles.en,
      description: descriptions[locale] || descriptions.en,
    },
  }
}
