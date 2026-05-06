'use client'

import { useState, useEffect } from 'react'
import { Save, ImageIcon as LucideImageIcon, FileText, Globe, Loader2, Check, Plus, Trash2 } from 'lucide-react'

interface ContentBlock {
  id: string
  key: string
  locale: string
  content: string
}

interface Banner {
  id: string
  key: string
  imageUrl: string
  linkUrl?: string
  locale: string
  order: number
  active: boolean
}

const languages = ['en', 'zh', 'ja', 'ko']
const languageLabels: Record<string, string> = {
  en: '🇺🇸 English',
  zh: '🇨🇳 中文',
  ja: '🇯🇵 日本語',
  ko: '🇰🇷 한국어',
}

const contentBlockDefs = [
  { key: 'home-hero-title', label: 'Hero Title' },
  { key: 'home-hero-subtitle', label: 'Hero Subtitle' },
  { key: 'home-hero-tagline', label: 'Hero Tagline' },
  { key: 'home-brand-story', label: 'Brand Story', type: 'textarea' },
  { key: 'about-intro', label: 'About Intro', type: 'textarea' },
  { key: 'contact-email', label: 'Contact Email' },
  { key: 'footer-copyright', label: 'Footer Copyright' },
]

export default function AdminContentPage() {
  const [selectedLocale, setSelectedLocale] = useState('en')
  const [activeTab, setActiveTab] = useState<'content' | 'banners'>('content')
  const [contentBlocks, setContentBlocks] = useState<ContentBlock[]>([])
  const [banners, setBanners] = useState<Banner[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [newBanner, setNewBanner] = useState({ key: '', imageUrl: '', linkUrl: '', locale: 'en', order: 10, active: true })

  useEffect(() => {
    fetchContent()
    fetchBanners()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedLocale])

  async function fetchContent() {
    setLoading(true)
    try {
      const res = await fetch(`/api/admin/content?locale=${selectedLocale}`)
      if (res.ok) {
        const data = await res.json()
        setContentBlocks(data)
      }
    } catch (error) {
      console.error('Failed to fetch content:', error)
    } finally {
      setLoading(false)
    }
  }

  async function fetchBanners() {
    try {
      const res = await fetch('/api/admin/banners')
      if (res.ok) {
        const data = await res.json()
        setBanners(data)
      }
    } catch (error) {
      console.error('Failed to fetch banners:', error)
    }
  }

  async function saveContentBlock(key: string, content: string) {
    try {
      await fetch('/api/admin/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key, locale: selectedLocale, content }),
      })
    } catch (error) {
      console.error('Failed to save content:', error)
    }
  }

  async function handleSaveAll() {
    setSaving(true)
    try {
      for (const block of contentBlockDefs) {
        const el = document.querySelector(`[data-key="${block.key}"]`) as HTMLInputElement | HTMLTextAreaElement
        if (el) {
          await saveContentBlock(block.key, el.value)
        }
      }
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    } finally {
      setSaving(false)
    }
  }

  async function updateBanner(id: string, updates: Partial<Banner>) {
    try {
      const res = await fetch('/api/admin/banners', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...updates }),
      })
      if (res.ok) {
        const updated = await res.json()
        setBanners(prev => prev.map(b => b.id === id ? { ...b, ...updated } : b))
      }
    } catch (error) {
      console.error('Failed to update banner:', error)
    }
  }

  async function createBanner() {
    if (!newBanner.key || !newBanner.imageUrl) return
    try {
      const res = await fetch('/api/admin/banners', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newBanner),
      })
      if (res.ok) {
        const banner = await res.json()
        setBanners(prev => [...prev, banner])
        setNewBanner({ key: '', imageUrl: '', linkUrl: '', locale: 'en', order: 10, active: true })
      }
    } catch (error) {
      console.error('Failed to create banner:', error)
    }
  }

  async function deleteBanner(id: string) {
    if (!confirm('Delete this banner?')) return
    try {
      const res = await fetch(`/api/admin/banners?id=${id}`, { method: 'DELETE' })
      if (res.ok) {
        setBanners(prev => prev.filter(b => b.id !== id))
      }
    } catch (error) {
      console.error('Failed to delete banner:', error)
    }
  }

  function getContent(key: string): string {
    return contentBlocks.find(b => b.key === key)?.content || ''
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-Rajdhani text-3xl font-bold text-gray-900">Content Management</h1>
          <p className="mt-1 text-sm text-gray-500">Edit page content and manage banners</p>
        </div>
        <button
          onClick={handleSaveAll}
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 font-semibold text-white hover:bg-orange-600 disabled:opacity-50"
        >
          {saving ? <Loader2 className="h-5 w-5 animate-spin" /> : saved ? <Check className="h-5 w-5" /> : <Save className="h-5 w-5" />}
          {saved ? 'Saved!' : saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      {/* Language Selector */}
      <div className="flex items-center gap-2 border-b border-gray-200 pb-4">
        <Globe className="h-5 w-5 text-gray-400" />
        <div className="flex gap-2">
          {languages.map(lang => (
            <button
              key={lang}
              onClick={() => setSelectedLocale(lang)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                selectedLocale === lang
                  ? 'bg-orange-100 text-orange-700'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {languageLabels[lang]}
            </button>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-gray-200">
        <button
          onClick={() => setActiveTab('content')}
          className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === 'content'
              ? 'border-orange-500 text-orange-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          <FileText className="h-4 w-4" />
          Page Content
        </button>
        <button
          onClick={() => setActiveTab('banners')}
          className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === 'banners'
              ? 'border-orange-500 text-orange-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          <LucideImageIcon className="h-4 w-4" aria-hidden />
          Banners
        </button>
      </div>

      {/* Content Tab */}
      {activeTab === 'content' && (
        loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
          </div>
        ) : (
          <div className="space-y-4">
            {contentBlockDefs.map(block => (
              <div key={block.key} className="rounded-xl border border-gray-200 bg-white p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-medium text-gray-900">{block.label}</h3>
                    <p className="text-xs text-gray-500">Key: {block.key}</p>
                  </div>
                  <span className="text-xs text-gray-400">{languageLabels[selectedLocale]}</span>
                </div>
                {block.type === 'textarea' ? (
                  <textarea
                    data-key={block.key}
                    defaultValue={getContent(block.key)}
                    rows={4}
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                    placeholder={`Enter ${block.label}...`}
                  />
                ) : (
                  <input
                    data-key={block.key}
                    type="text"
                    defaultValue={getContent(block.key)}
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                    placeholder={`Enter ${block.label}...`}
                  />
                )}
              </div>
            ))}
          </div>
        )
      )}

      {/* Banners Tab */}
      {activeTab === 'banners' && (
        <div className="space-y-6">
          {/* Add New Banner */}
          <div className="rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-6">
            <h3 className="mb-4 font-medium text-gray-900">Add New Banner</h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              <input
                type="text"
                placeholder="Key (e.g. home-hero)"
                value={newBanner.key}
                onChange={e => setNewBanner(p => ({ ...p, key: e.target.value }))}
                className="rounded-xl border border-gray-300 px-4 py-2 text-sm text-gray-900 focus:border-orange-500 focus:outline-none"
              />
              <input
                type="text"
                placeholder="Image URL"
                value={newBanner.imageUrl}
                onChange={e => setNewBanner(p => ({ ...p, imageUrl: e.target.value }))}
                className="rounded-xl border border-gray-300 px-4 py-2 text-sm text-gray-900 focus:border-orange-500 focus:outline-none"
              />
              <input
                type="text"
                placeholder="Link URL (optional)"
                value={newBanner.linkUrl}
                onChange={e => setNewBanner(p => ({ ...p, linkUrl: e.target.value }))}
                className="rounded-xl border border-gray-300 px-4 py-2 text-sm text-gray-900 focus:border-orange-500 focus:outline-none"
              />
              <select
                value={newBanner.locale}
                onChange={e => setNewBanner(p => ({ ...p, locale: e.target.value }))}
                className="rounded-xl border border-gray-300 px-4 py-2 text-sm text-gray-900 focus:border-orange-500 focus:outline-none"
              >
                {languages.map(l => <option key={l} value={l}>{languageLabels[l]}</option>)}
              </select>
              <button
                onClick={createBanner}
                disabled={!newBanner.key || !newBanner.imageUrl}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600 disabled:opacity-50"
              >
                <Plus className="h-4 w-4" /> Add
              </button>
            </div>
          </div>

          {/* Existing Banners */}
          <div className="space-y-4">
            {banners.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-white py-16 text-gray-400">
                <LucideImageIcon className="h-12 w-12 mb-3" aria-label="No banners icon" />
                <p className="text-lg font-medium">No banners yet</p>
              </div>
            ) : (
              banners.map(banner => (
                <div key={banner.id} className="rounded-xl border border-gray-200 bg-white p-6">
                  <div className="flex items-start gap-6">
                    <div className="relative h-24 w-40 shrink-0 overflow-hidden rounded-xl bg-gray-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={banner.imageUrl}
                        alt={`Banner: ${banner.key}`}
                        className="h-full w-full object-cover"
                        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
                      />
                      <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                        <LucideImageIcon className="h-8 w-8" aria-label="Fallback image icon" />
                      </div>
                    </div>
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-medium text-gray-900">{banner.key}</h3>
                          <p className="text-xs text-gray-500">{languageLabels[banner.locale]}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => updateBanner(banner.id, { active: !banner.active })}
                            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                              banner.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                            }`}
                          >
                            {banner.active ? 'Active' : 'Inactive'}
                          </button>
                          <button
                            onClick={() => deleteBanner(banner.id)}
                            className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">Image URL</label>
                        <input
                          type="text"
                          defaultValue={banner.imageUrl}
                          onBlur={(e) => updateBanner(banner.id, { imageUrl: e.target.value })}
                          className="w-full rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-900 focus:border-orange-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">Link URL</label>
                        <input
                          type="text"
                          defaultValue={banner.linkUrl || ''}
                          onBlur={(e) => updateBanner(banner.id, { linkUrl: e.target.value })}
                          className="w-full rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-900 focus:border-orange-500 focus:outline-none"
                          placeholder="/products or https://..."
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}
