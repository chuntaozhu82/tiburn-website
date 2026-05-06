'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useCallback } from 'react'

const languages = [
  { code: 'zh', label: '中文', flag: '🇨🇳' },
  { code: 'en', label: 'EN', flag: '🇺🇸' },
  { code: 'ja', label: '日本語', flag: '🇯🇵' },
  { code: 'ko', label: '한국어', flag: '🇰🇷' },
  { code: 'es', label: 'ES', flag: '🇪🇸' },
  { code: 'fr', label: 'FR', flag: '🇫🇷' },
  { code: 'pt', label: 'PT', flag: '🇧🇷' },
]

export function LanguageSwitcher({ locale }: { locale: string }) {
  const pathname = usePathname()
  const router = useRouter()

  const switchLocale = useCallback((newLocale: string) => {
    // Extract the path after the locale
    // pathname format: /zh/products or /zh/products/slug
    const segments = pathname.split('/')
    
    // If pathname is /zh/xxx, replace the locale
    if (segments.length >= 2 && ['zh', 'en', 'ja', 'ko', 'es', 'fr', 'pt'].includes(segments[1])) {
      segments[1] = newLocale
      router.push(segments.join('/'))
    } else {
      // Fallback: prepend locale
      router.push(`/${newLocale}${pathname}`)
    }
  }, [pathname, router])

  return (
    <div className="relative flex items-center gap-1 rounded-full bg-white/5 p-1">
      {languages.map(lang => (
        <button
          key={lang.code}
          onClick={() => switchLocale(lang.code)}
          className={`flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium transition-all ${
            locale === lang.code
              ? 'bg-orange-500 text-white'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <span>{lang.flag}</span>
          <span className="hidden sm:inline">{lang.label}</span>
        </button>
      ))}
    </div>
  )
}
