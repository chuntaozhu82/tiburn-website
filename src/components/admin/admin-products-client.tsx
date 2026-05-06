'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Plus, Edit, Trash2, ExternalLink, Loader2, X, Star, Eye, EyeOff, Globe, Link2, Settings, ImageIcon } from 'lucide-react'

const LOCALES = [
  { code: 'en', label: 'EN' },
  { code: 'zh', label: '中文' },
  { code: 'ja', label: '日本語' },
  { code: 'ko', label: '한국어' },
]

interface Translation {
  locale: string
  name: string
  tagline?: string
  description?: string
  features?: string
}

interface Product {
  id: string
  slug: string
  price: number
  featured: boolean
  published: boolean
  images: string
  specs: string
  amazonLinks: string
  tiktokLink?: string
  series: {
    slug: string
    translations: { locale: string; name: string }[]
  }
  translations: Translation[]
}

interface Series {
  id: string
  slug: string
  translations: { locale: string; name: string }[]
}

const defaultForm = {
  price: 0,
  seriesId: '',
  featured: false,
  published: true,
  images: '',
  amazonUs: '',
  amazonJp: '',
  amazonKr: '',
  tiktokLink: '',
  specs: '',
  translations: LOCALES.map(l => ({ locale: l.code, name: '', tagline: '', description: '', features: '' })),
}

export function AdminProductsClient() {
  const [products, setProducts] = useState<Product[]>([])
  const [series, setSeries] = useState<Series[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterSeries, setFilterSeries] = useState('all')
  const [showModal, setShowModal] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [saving, setSaving] = useState(false)
  const [activeTab, setActiveTab] = useState<'basic' | 'media' | 'links' | 'settings'>('basic')

  const [form, setForm] = useState(defaultForm)
  const [slug, setSlug] = useState('')

  useEffect(() => { fetchData() }, [])

  async function fetchData() {
    try {
      const [pr, sr] = await Promise.all([
        fetch('/api/admin/products').then(r => r.ok ? r.json() : []),
        fetch('/api/admin/series').then(r => r.ok ? r.json() : []),
      ])
      setProducts(pr)
      setSeries(sr)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  function getTrans(product: Product, locale: string) {
    return product.translations.find(t => t.locale === locale) || { locale, name: '', tagline: '', description: '', features: '' }
  }

  function getSeriesName(product: Product) {
    return product.series.translations.find(t => t.locale === 'en')?.name || product.series.slug
  }

  function getFirstImage(product: Product): string {
    try { const imgs = JSON.parse(product.images); return imgs[0] || '' } catch { return '' }
  }

  const filtered = products.filter(p => {
    const en = getTrans(p, 'en').name.toLowerCase()
    const zh = getTrans(p, 'zh').name.toLowerCase()
    const matches = en.includes(searchTerm.toLowerCase()) || zh.includes(searchTerm.toLowerCase())
    const matchSeries = filterSeries === 'all' || p.series.slug === filterSeries
    return matches && matchSeries
  })

  function handleNew() {
    setEditingProduct(null)
    setForm({ ...defaultForm, translations: LOCALES.map(l => ({ locale: l.code, name: '', tagline: '', description: '', features: '' })) })
    setSlug('')
    setActiveTab('basic')
    setShowModal(true)
  }

  function handleEdit(product: Product) {
    setEditingProduct(product)
    getTrans(product, 'en')
    let amazonLinks: Record<string, string> = {}
    try { amazonLinks = JSON.parse(product.amazonLinks) } catch {}
    setForm({
      price: product.price,
      seriesId: product.series.slug,
      featured: product.featured,
      published: product.published,
      images: product.images,
      amazonUs: amazonLinks.us || '',
      amazonJp: amazonLinks.jp || '',
      amazonKr: amazonLinks.kr || '',
      tiktokLink: product.tiktokLink || '',
      specs: product.specs,
      translations: LOCALES.map(l => {
        const t = getTrans(product, l.code)
        return { locale: l.code, name: t.name || '', tagline: t.tagline || '', description: t.description || '', features: t.features || '' }
      }),
    })
    setSlug(product.slug)
    setActiveTab('basic')
    setShowModal(true)
  }

  function setTrans(locale: string, field: keyof Translation, value: string) {
    setForm(f => ({
      ...f,
      translations: f.translations.map(t => t.locale === locale ? { ...t, [field]: value } : t)
    }))
  }

  function getTransField(locale: string, field: keyof Translation = 'name') {
    return form.translations.find(t => t.locale === locale)?.[field] || ''
  }

  async function handleSave() {
    setSaving(true)
    try {
      // Validate
      const enName = getTransField('en', 'name')
      if (!enName || !form.seriesId) {
        alert('English name and Series are required')
        setSaving(false)
        return
      }

      const payload = {
        price: form.price,
        seriesId: form.seriesId,
        slug: slug || undefined,
        featured: form.featured,
        published: form.published,
        images: form.images || JSON.stringify(['https://placehold.co/600x600/1a1a1a/f97316?text=Product']),
        amazonLinks: JSON.stringify({ us: form.amazonUs, jp: form.amazonJp, kr: form.amazonKr }),
        tiktokLink: form.tiktokLink,
        specs: form.specs,
        translations: form.translations.map(t => ({ ...t, name: t.name || enName })),
      }

      const url = editingProduct ? `/api/admin/products/${editingProduct.id}` : '/api/admin/products'
      const method = editingProduct ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (res.ok) {
        await fetchData()
        setShowModal(false)
      } else {
        const data = await res.json()
        alert(data.error || 'Save failed')
      }
    } catch (e) {
      console.error(e)
      alert('An error occurred')
    }
    setSaving(false)
  }

  async function handleDelete(product: Product) {
    if (!confirm(`Delete "${getTrans(product, 'en').name}"? This cannot be undone.`)) return
    try {
      await fetch(`/api/admin/products/${product.id}`, { method: 'DELETE' })
      await fetchData()
    } catch (e) { console.error(e) }
  }

  const tabs = [
    { key: 'basic' as const, label: 'Basic Info', icon: Globe },
    { key: 'media' as const, label: 'Images', icon: ImageIcon },
    { key: 'links' as const, label: 'Links', icon: Link2 },
    { key: 'settings' as const, label: 'Settings', icon: Settings },
  ]

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-Rajdhani text-3xl font-bold text-gray-900">Products</h1>
          <p className="mt-1 text-sm text-gray-500">{products.length} products total</p>
        </div>
        <button onClick={handleNew} className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 font-semibold text-white hover:bg-orange-600 transition-colors">
          <Plus className="h-5 w-5" /> Add Product
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row">
        <input
          type="search" placeholder="Search by name..." value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="flex-1 rounded-xl border border-gray-300 px-4 py-2.5 text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
        />
        <select value={filterSeries} onChange={e => setFilterSeries(e.target.value)}
          className="rounded-xl border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20">
          <option value="all">All Series</option>
          {series.map(s => (
            <option key={s.id} value={s.slug}>{s.translations.find(t => t.locale === 'en')?.name || s.slug}</option>
          ))}
        </select>
      </div>

      {/* Products Table */}
      <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Product</th>
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Series</th>
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Price</th>
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Featured</th>
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Status</th>
              <th className="px-5 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map(product => (
              <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                      {getFirstImage(product) ? (
                        <Image src={getFirstImage(product)} alt="" fill className="object-cover" unoptimized />
                      ) : (
                        <div className="flex h-full items-center justify-center text-gray-400 text-xs">No img</div>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-medium text-gray-900">{getTrans(product, 'en').name}</p>
                      <p className="truncate text-sm text-gray-400">{getTrans(product, 'zh').name}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <span className="inline-flex rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
                    {getSeriesName(product)}
                  </span>
                </td>
                <td className="px-5 py-4 font-medium text-gray-900">${product.price.toFixed(2)}</td>
                <td className="px-5 py-4">
                  {product.featured ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-medium text-orange-700">
                      <Star className="h-3 w-3 fill-current" /> Featured
                    </span>
                  ) : <span className="text-gray-300">—</span>}
                </td>
                <td className="px-5 py-4">
                  <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${product.published ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {product.published ? 'Published' : 'Draft'}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-1">
                    <button onClick={() => handleEdit(product)} className="p-2 text-gray-400 hover:text-orange-600 transition-colors" title="Edit">
                      <Edit className="h-4 w-4" />
                    </button>
                    <button onClick={() => handleDelete(product)} className="p-2 text-gray-400 hover:text-red-600 transition-colors" title="Delete">
                      <Trash2 className="h-4 w-4" />
                    </button>
                    <Link href={`/en/products/${product.slug}`} target="_blank" className="p-2 text-gray-400 hover:text-gray-600 transition-colors" title="View">
                      <ExternalLink className="h-4 w-4" />
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={6} className="py-12 text-center text-gray-400">No products found</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 overflow-y-auto">
          <div className="my-8 w-full max-w-4xl rounded-2xl bg-white shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
              <div>
                <h2 className="font-Rajdhani text-xl font-bold text-gray-900">
                  {editingProduct ? 'Edit Product' : 'Add Product'}
                </h2>
                {editingProduct && (
                  <p className="mt-0.5 text-xs text-gray-400 font-mono">{editingProduct.slug}</p>
                )}
              </div>
              <button onClick={() => setShowModal(false)} className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 border-b border-gray-200 px-6 pt-4">
              {tabs.map(tab => (
                <button key={tab.key} onClick={() => setActiveTab(tab.key)}
                  className={`flex items-center gap-2 rounded-t-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                    activeTab === tab.key
                      ? 'border-b-2 border-orange-500 text-orange-600'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}>
                  <tab.icon className="h-4 w-4" /> {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="p-6">

              {/* BASIC TAB */}
              {activeTab === 'basic' && (
                <div className="space-y-6">
                  {/* Multi-language names grid */}
                  <div>
                    <label className="mb-3 block text-sm font-semibold text-gray-700">
                      Product Name <span className="text-red-500">*</span>
                    </label>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {LOCALES.map(locale => (
                        <div key={locale.code}>
                          <label className="mb-1 block text-xs font-medium text-gray-500">
                            {locale.label}
                            {locale.code === 'en' && <span className="ml-1 text-red-400">(required)</span>}
                          </label>
                          <input
                            value={getTransField(locale.code, 'name')}
                            onChange={e => setTrans(locale.code, 'name', e.target.value)}
                            placeholder={`Product name (${locale.label})`}
                            className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-300 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Taglines */}
                  <div>
                    <label className="mb-3 block text-sm font-semibold text-gray-700">Tagline / Subtitle</label>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {LOCALES.map(locale => (
                        <div key={locale.code}>
                          <label className="mb-1 block text-xs font-medium text-gray-500">{locale.label} Tagline</label>
                          <input
                            value={getTransField(locale.code, 'tagline')}
                            onChange={e => setTrans(locale.code, 'tagline', e.target.value)}
                            placeholder="Short promotional text"
                            className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-300 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Descriptions */}
                  <div>
                    <label className="mb-3 block text-sm font-semibold text-gray-700">Description</label>
                    <div className="space-y-3">
                      {LOCALES.map(locale => (
                        <div key={locale.code}>
                          <label className="mb-1 block text-xs font-medium text-gray-500">{locale.label} Description</label>
                          <textarea
                            value={getTransField(locale.code, 'description')}
                            onChange={e => setTrans(locale.code, 'description', e.target.value)}
                            rows={3}
                            placeholder="Full product description"
                            className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-300 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20 resize-none"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Features */}
                  <div>
                    <label className="mb-3 block text-sm font-semibold text-gray-700">Key Features (JSON array)</label>
                    <textarea
                      value={getTransField('en', 'features')}
                      onChange={e => {
                        LOCALES.forEach(l => setTrans(l.code, 'features', e.target.value))
                      }}
                      rows={3}
                      placeholder='["Feature 1", "Feature 2", "Feature 3"]'
                      className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm font-mono text-gray-900 placeholder:text-gray-300 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20 resize-none"
                    />
                    <p className="mt-1 text-xs text-gray-400">Used as bullet points. Same value for all languages.</p>
                  </div>
                </div>
              )}

              {/* MEDIA TAB */}
              {activeTab === 'media' && (
                <div className="space-y-5">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">Image URLs (JSON array)</label>
                    <textarea
                      value={form.images}
                      onChange={e => setForm(f => ({ ...f, images: e.target.value }))}
                      rows={6}
                      placeholder={'[\n  "https://example.com/image1.png",\n  "https://example.com/image2.png"\n]'}
                      className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm font-mono text-gray-900 placeholder:text-gray-300 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20 resize-none"
                    />
                    <p className="mt-1 text-xs text-gray-400">Enter as JSON array of URLs. First image is the main product image.</p>
                  </div>

                  {/* Preview */}
                  {(() => {
                    let imgs: string[] = []
                    try { imgs = JSON.parse(form.images) } catch {}
                    if (!imgs.length) return null
                    return (
                      <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">Image Preview</label>
                        <div className="flex gap-2 flex-wrap">
                          {imgs.map((url, i) => (
                            <div key={i} className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-gray-100">
                              <Image key={i} src={url} alt={`Image ${i + 1}`} fill className="object-cover" unoptimized onError={(e: React.SyntheticEvent<HTMLImageElement>) => { e.currentTarget.style.display = 'none' }} />
                            </div>
                          ))}
                        </div>
                      </div>
                    )
                  })()}

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">Specs (JSON object)</label>
                    <textarea
                      value={form.specs}
                      onChange={e => setForm(f => ({ ...f, specs: e.target.value }))}
                      rows={6}
                      placeholder={'{\n  "capacity": "5000mAh",\n  "weight": "320g"\n}'}
                      className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm font-mono text-gray-900 placeholder:text-gray-300 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20 resize-none"
                    />
                    <p className="mt-1 text-xs text-gray-400">Key-value pairs for product specifications.</p>
                  </div>
                </div>
              )}

              {/* LINKS TAB */}
              {activeTab === 'links' && (
                <div className="space-y-5">
                  <div>
                    <label className="mb-3 block text-sm font-semibold text-gray-700">
                      <Link2 className="mr-1.5 inline h-4 w-4" /> Amazon Links
                    </label>
                    <div className="space-y-3">
                      {[
                        { code: 'amazonUs', label: '🇺🇸 Amazon US' },
                        { code: 'amazonJp', label: '🇯🇵 Amazon JP' },
                        { code: 'amazonKr', label: '🇰🇷 Amazon KR' },
                      ].map(({ code, label }) => (
                        <div key={code}>
                          <label className="mb-1 block text-xs font-medium text-gray-500">{label}</label>
                          <input
                            value={String((form as unknown as Record<string, unknown>)[code] ?? '')}
                            onChange={e => setForm(f => ({ ...f, [code]: e.target.value }))}
                            type="url"
                            placeholder="https://amazon.com/..."
                            className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-300 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-5">
                    <label className="mb-2 block text-sm font-semibold text-gray-700">TikTok Shop Link</label>
                    <input
                      value={form.tiktokLink}
                      onChange={e => setForm(f => ({ ...f, tiktokLink: e.target.value }))}
                      type="url"
                      placeholder="https://tiktok.com/@your-store/..."
                      className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-300 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                    />
                  </div>
                </div>
              )}

              {/* SETTINGS TAB */}
              {activeTab === 'settings' && (
                <div className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">Price (USD) <span className="text-red-500">*</span></label>
                      <input
                        type="number"
                        value={form.price}
                        onChange={e => setForm(f => ({ ...f, price: parseFloat(e.target.value) || 0 }))}
                        min="0" step="0.01"
                        className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">Series <span className="text-red-500">*</span></label>
                      <select
                        value={form.seriesId}
                        onChange={e => setForm(f => ({ ...f, seriesId: e.target.value }))}
                        className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20">
                        <option value="">Select Series</option>
                        {series.map(s => (
                          <option key={s.id} value={s.slug}>
                            {s.translations.find(t => t.locale === 'en')?.name || s.slug}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">Slug</label>
                    <input
                      value={slug}
                      onChange={e => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-'))}
                      placeholder="auto-generated-from-name"
                      className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm font-mono text-gray-900 placeholder:text-gray-300 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                    />
                    <p className="mt-1 text-xs text-gray-400">Leave empty to auto-generate from English name.</p>
                  </div>

                  <div className="border-t border-gray-200 pt-5">
                    <label className="mb-3 block text-sm font-semibold text-gray-700">Status</label>
                    <div className="space-y-3">
                      <label className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors">
                        <input
                          type="checkbox"
                          checked={form.featured}
                          onChange={e => setForm(f => ({ ...f, featured: e.target.checked }))}
                          className="h-4 w-4 rounded border-gray-300 text-orange-500 focus:ring-orange-500"
                        />
                        <div className="flex items-center gap-2">
                          <Star className="h-4 w-4 text-orange-500" />
                          <div>
                            <span className="text-sm font-medium text-gray-700">Featured Product</span>
                            <p className="text-xs text-gray-400">Show on homepage featured section</p>
                          </div>
                        </div>
                      </label>

                      <label className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors">
                        <input
                          type="checkbox"
                          checked={form.published}
                          onChange={e => setForm(f => ({ ...f, published: e.target.checked }))}
                          className="h-4 w-4 rounded border-gray-300 text-orange-500 focus:ring-orange-500"
                        />
                        <div className="flex items-center gap-2">
                          {form.published
                            ? <Eye className="h-4 w-4 text-green-600" />
                            : <EyeOff className="h-4 w-4 text-yellow-500" />
                          }
                          <div>
                            <span className="text-sm font-medium text-gray-700">Published</span>
                            <p className="text-xs text-gray-400">Visible to customers on the storefront</p>
                          </div>
                        </div>
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* Footer */}
              <div className="mt-6 flex items-center justify-between border-t border-gray-200 pt-5">
                <p className="text-xs text-gray-400">
                  {editingProduct ? `Editing: ${editingProduct.slug}` : 'New product will be created with default images'}
                </p>
                <div className="flex gap-3">
                  <button onClick={() => setShowModal(false)}
                    className="rounded-xl border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                    Cancel
                  </button>
                  <button onClick={handleSave} disabled={saving}
                    className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 disabled:opacity-50 transition-colors">
                    {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                    {saving ? 'Saving...' : editingProduct ? 'Save Changes' : 'Create Product'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
