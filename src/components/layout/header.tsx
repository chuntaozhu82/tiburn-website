'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { ShoppingCart, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useCartStore } from '@/store/cart-store'
import { LanguageSwitcher } from './language-switcher'

const navLabels: Record<string, Record<string, string>> = {
  zh: { home: '首页', products: '产品中心', about: '关于我们', contact: '联系我们', cart: '购物车' },
  en: { home: 'Home', products: 'Products', about: 'About', contact: 'Contact', cart: 'Cart' },
  ja: { home: 'ホーム', products: '製品', about: '会社概要', contact: 'お問い合わせ', cart: 'カート' },
  ko: { home: '홈', products: '제품', about: '회사 소개', contact: '문의하기', cart: '장바구니' },
  es: { home: 'Inicio', products: 'Productos', about: 'Nosotros', contact: 'Contacto', cart: 'Carrito' },
  fr: { home: 'Accueil', products: 'Produits', about: 'À propos', contact: 'Contact', cart: 'Panier' },
  pt: { home: 'Início', products: 'Produtos', about: 'Sobre Nós', contact: 'Contato', cart: 'Carrinho' },
}

export function Header({ locale }: { locale: string }) {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const cartCount = useCartStore(s => s.getCount())
  const labels = navLabels[locale] || navLabels['zh']

  const navLinks = [
    { href: `/${locale}`, label: labels.home },
    { href: `/${locale}/products`, label: labels.products },
    { href: `/${locale}/about`, label: labels.about },
    { href: `/${locale}/contact`, label: labels.contact },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-20 border-b border-white/10 bg-black/80 backdrop-blur-xl">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 lg:px-8">
        {/* Logo */}
        <Link href={`/${locale}`} className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded bg-gradient-to-br from-orange-500 to-orange-700 font-Rajdhani text-xl font-bold text-white">
            T
          </div>
          <span className="font-Rajdhani text-2xl font-bold tracking-wider text-white">
            TIBURN
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'font-medium transition-colors hover:text-orange-500',
                pathname === link.href ? 'text-orange-500' : 'text-gray-300'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <LanguageSwitcher locale={locale} />
          <Link
            href={`/${locale}/cart`}
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/5 transition-colors hover:bg-white/10"
          >
            <ShoppingCart className="h-5 w-5 text-white" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-xs font-bold">
                {cartCount}
              </span>
            )}
          </Link>
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-black/95 md:hidden">
          <nav className="flex flex-col p-4">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'py-3 font-medium transition-colors hover:text-orange-500',
                  pathname === link.href ? 'text-orange-500' : 'text-gray-300'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
