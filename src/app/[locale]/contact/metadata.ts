import type { Metadata } from 'next'

const titles: Record<string, string> = {
  zh: '联系我们 - TIBURN 钛搏',
  en: 'Contact Us - TIBURN',
  ja: 'お問い合わせ - TIBURN',
  ko: '문의하기 - TIBURN',
}

const descriptions: Record<string, string> = {
  zh: '联系我们获取TIBURN产品合作、IP授权、跨境电商等商务咨询。',
  en: 'Contact us for TIBURN product collaboration, IP licensing, and cross-border e-commerce inquiries.',
  ja: 'TIBURN製品のコラボレーション、IPライセンス跨境ECなど、お気軽にお問い合わせください。',
  ko: 'TIBURN 제품 협업, IP 라이선스,跨境 이커머스 등 문의 사항을。欢迎随时联系.',
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  return {
    title: titles[locale] || titles.en,
    description: descriptions[locale] || descriptions.en,
  }
}
