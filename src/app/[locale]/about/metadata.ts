import type { Metadata } from 'next'

const titles: Record<string, string> = {
  zh: '关于我们 - TIBURN 钛搏',
  en: 'About Us - TIBURN',
  ja: '会社概要 - TIBURN',
  ko: '회사 소개 - TIBURN',
}

const descriptions: Record<string, string> = {
  zh: 'TIBURN钛搏是一家专注于战术科技、竞技周边和桌面工作站的创新公司。产品涵盖战术充电宝、数据线、桌面扩展坞等。',
  en: 'TIBURN is an innovative company specializing in tactical tech, esports peripherals, and desktop solutions. Products include tactical power banks, premium cables, and desktop workstations.',
  ja: 'TIBURNは、タクティカルテック、eスポーツ周辺機器、デスクトップソリューションに特化したイノベーション企業です。製品はタクティカルモバイルバッテリー、プレミアムケーブル、デスクトップワークステーションなど。',
  ko: 'TIBURN은 택티컬 테크, e스포츠 주변기기, 데스크탑 솔루션을 전문으로 하는 이노베이션 기업입니다. 택티컬 보조배터리, 프리미엄 케이블, 데스크탑 워크스테이션 등을 제공합니다.',
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  return {
    title: titles[locale] || titles.en,
    description: descriptions[locale] || descriptions.en,
  }
}
