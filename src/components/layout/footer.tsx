import Link from 'next/link'
import { Github, Twitter, Instagram } from 'lucide-react'

const footerLabels: Record<string, { products: string; support: string; allProducts: string; tactical: string; edc: string; cables: string; ip: string; contact: string; about: string; shipping: string; privacy: string; terms: string; copyright: string }> = {
  zh: {
    products: '产品', support: '支持', allProducts: '全部产品', tactical: '战术系列', edc: 'EDC系列', cables: '数据线', ip: 'IP联名',
    contact: '联系我们', about: '关于我们', shipping: '配送说明', privacy: '隐私政策', terms: '使用条款',
    copyright: '© 2026 TIBURN. All rights reserved.'
  },
  en: {
    products: 'Products', support: 'Support', allProducts: 'All Products', tactical: 'Tactical Series', edc: 'EDC Series', cables: 'Cables', ip: 'IP Collection',
    contact: 'Contact', about: 'About Us', shipping: 'Shipping', privacy: 'Privacy Policy', terms: 'Terms of Service',
    copyright: '© 2026 TIBURN. All rights reserved.'
  },
  ja: {
    products: '製品', support: 'サポート', allProducts: 'すべての製品', tactical: 'タクティカル', edc: 'EDC', cables: 'ケーブル', ip: 'IPコレクション',
    contact: 'お問い合わせ', about: '会社概要', shipping: '配送について', privacy: 'プライバシーポリシー', terms: '利用規約',
    copyright: '© 2026 TIBURN. All rights reserved.'
  },
  ko: {
    products: '제품', support: '지원', allProducts: '모든 제품', tactical: '택티컬', edc: 'EDC', cables: '케이블', ip: 'IP 컬렉션',
    contact: '문의하기', about: '회사 소개', shipping: '배송 안내', privacy: '개인정보 처리방침', terms: '이용약관',
    copyright: '© 2026 TIBURN. All rights reserved.'
  },
  es: {
    products: 'Productos', support: 'Soporte', allProducts: 'Todos los Productos', tactical: 'Serie Táctica', edc: 'Serie EDC', cables: 'Cables', ip: 'Colección IP',
    contact: 'Contacto', about: 'Nosotros', shipping: 'Envíos', privacy: 'Política de Privacidad', terms: 'Términos de Servicio',
    copyright: '© 2026 TIBURN. Todos los derechos reservados.'
  },
  fr: {
    products: 'Produits', support: 'Assistance', allProducts: 'Tous les Produits', tactical: 'Série Tactique', edc: 'Série EDC', cables: 'Câbles', ip: 'Collection IP',
    contact: 'Contact', about: 'À Propos', shipping: 'Livraison', privacy: 'Politique de Confidentialité', terms: "Conditions d'Utilisation",
    copyright: '© 2026 TIBURN. Tous droits réservés.'
  },
  pt: {
    products: 'Produtos', support: 'Suporte', allProducts: 'Todos os Produtos', tactical: 'Série Tática', edc: 'Série EDC', cables: 'Cabos', ip: 'Coleção IP',
    contact: 'Contato', about: 'Sobre Nós', shipping: 'Entregas', privacy: 'Política de Privacidade', terms: 'Termos de Serviço',
    copyright: '© 2026 TIBURN. Todos os direitos reservados.'
  }
}

export function Footer({ locale }: { locale: string }) {
  const labels = footerLabels[locale] || footerLabels['zh']

  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded bg-gradient-to-br from-orange-500 to-orange-700 font-Rajdhani text-xl font-bold text-white">
                T
              </div>
              <span className="font-Rajdhani text-2xl font-bold tracking-wider text-white">
                TIBURN
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm text-gray-400">
              Premium IP Licensed × Esports Peripherals × Tech Consumer Products.
              Redefining the intersection of pop culture and everyday tech.
            </p>
            <div className="mt-6 flex gap-4">
              <a href="#" className="text-gray-400 transition-colors hover:text-white">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 transition-colors hover:text-white">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 transition-colors hover:text-white">
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="mb-4 font-Rajdhani text-lg font-semibold text-white">{labels.products}</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href={`/${locale}/products`} className="hover:text-orange-500">{labels.allProducts}</Link></li>
              <li><Link href={`/${locale}/products?tactical`} className="hover:text-orange-500">{labels.tactical}</Link></li>
              <li><Link href={`/${locale}/products?edc`} className="hover:text-orange-500">{labels.edc}</Link></li>
              <li><Link href={`/${locale}/products?cables`} className="hover:text-orange-500">{labels.cables}</Link></li>
              <li><Link href={`/${locale}/products?ip`} className="hover:text-orange-500">{labels.ip}</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="mb-4 font-Rajdhani text-lg font-semibold text-white">{labels.support}</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href={`/${locale}/contact`} className="hover:text-orange-500">{labels.contact}</Link></li>
              <li><Link href={`/${locale}/about`} className="hover:text-orange-500">{labels.about}</Link></li>
              <li><a href="#" className="hover:text-orange-500">{labels.shipping}</a></li>
              <li><a href="#" className="hover:text-orange-500">{labels.privacy}</a></li>
              <li><a href="#" className="hover:text-orange-500">{labels.terms}</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-sm text-gray-500">{labels.copyright}</p>
          <p className="text-xs text-gray-600">
            Powered by TIBODO TECHNOLOGY
          </p>
        </div>
      </div>
    </footer>
  )
}
