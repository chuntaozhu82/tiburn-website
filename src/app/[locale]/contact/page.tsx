'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { Mail, MapPin, Phone, Send, Check, Clock, MessageSquare } from 'lucide-react'

const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  company: z.string().optional(),
  subject: z.string().min(5, 'Subject is required'),
  message: z.string().min(20, 'Message must be at least 20 characters')
})

type ContactForm = z.infer<typeof contactSchema>

const contactContent: Record<string, { subtitle: string; title: string; name: string; email: string; business: string; message: string; send: string }> = {
  zh: { subtitle: '联系我们', title: '商务合作', name: '姓名', email: '邮箱', business: '商务询盘', message: '留言', send: '发送消息' },
  en: { subtitle: 'CONTACT US', title: 'Get in Touch', name: 'Name', email: 'Email', business: 'Business Inquiry', message: 'Message', send: 'Send Message' },
  ja: { subtitle: 'お問い合わせ', title: 'ご連絡ください', name: 'お名前', email: 'メールアドレス', business: 'ビジネス問い合わせ', message: 'メッセージ', send: '送信' },
  ko: { subtitle: '문의하기', title: '문의', name: '이름', email: '이메일', business: '비즈니스 문의', message: '메시지', send: '메시지 보내기' },
  es: { subtitle: 'CONTACTO', title: 'Ponte en Contacto', name: 'Nombre', email: 'Correo', business: 'Consulta Comercial', message: 'Mensaje', send: 'Enviar Mensaje' },
  fr: { subtitle: 'CONTACTEZ-NOUS', title: 'Contactez-nous', name: 'Nom', email: 'E-mail', business: "Demande d'Affaires", message: 'Message', send: 'Envoyer' },
  pt: { subtitle: 'CONTATO', title: 'Entre em Contato', name: 'Nome', email: 'E-mail', business: 'Consulta Comercial', message: 'Mensagem', send: 'Enviar Mensagem' }
}

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const t = contactContent['zh']

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema)
  })

  const onSubmit = async (data: ContactForm) => {
    await new Promise(resolve => setTimeout(resolve, 1500))
    console.log('Contact form:', data)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-black py-24">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-500/20">
            <Check className="h-12 w-12 text-green-500" />
          </motion.div>
          <h2 className="mt-6 font-Rajdhani text-4xl font-bold text-white">Message Sent!</h2>
          <p className="mt-4 text-gray-400">Thank you for reaching out. We will get back to you within 24-48 hours.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2">
            <span className="font-Rajdhani text-sm font-semibold tracking-wider text-orange-500">{t.subtitle}</span>
          </div>
          <h1 className="mt-4 font-Rajdhani text-5xl font-bold text-white md:text-6xl">{t.title}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-gray-400">Interested in business partnership, wholesale, or have questions about our products? We would love to hear from you.</p>
        </motion.div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
            <h2 className="font-Rajdhani text-2xl font-bold text-white">Get in Touch</h2>
            <div className="mt-6 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 border border-orange-500/20"><Mail className="h-6 w-6 text-orange-500" /></div>
                <div><h3 className="font-semibold text-white">Email</h3><p className="mt-1 text-gray-400">business@tiburn.com</p><p className="mt-1 text-gray-400">support@tiburn.com</p></div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 border border-orange-500/20"><Phone className="h-6 w-6 text-orange-500" /></div>
                <div><h3 className="font-semibold text-white">Phone</h3><p className="mt-1 text-gray-400">+86 400-XXX-XXXX</p></div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 border border-orange-500/20"><MapPin className="h-6 w-6 text-orange-500" /></div>
                <div><h3 className="font-semibold text-white">Headquarters</h3><p className="mt-1 text-gray-400">TIBODO Technology Co., Ltd.<br />Shenzhen, Guangdong, China</p></div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 border border-orange-500/20"><Clock className="h-6 w-6 text-orange-500" /></div>
                <div><h3 className="font-semibold text-white">Business Hours</h3><p className="mt-1 text-gray-400">Monday - Friday: 9:00 AM - 6:00 PM (CST)<br />Weekend: Closed</p></div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="flex items-center gap-2 font-Rajdhani text-lg font-bold text-white"><MessageSquare className="h-5 w-5 text-orange-500" />Quick Response Channels</h3>
              <div className="mt-4 space-y-3">
                <a href="#" className="flex items-center gap-3 rounded-xl bg-white/5 p-3 text-gray-400 transition-all hover:bg-white/10 hover:text-white"><span className="text-2xl">💬</span><span>WeChat: tiburn_official</span></a>
                <a href="#" className="flex items-center gap-3 rounded-xl bg-white/5 p-3 text-gray-400 transition-all hover:bg-white/10 hover:text-white"><span className="text-2xl">📱</span><span>TikTok: @tiburn</span></a>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
              <h2 className="font-Rajdhani text-2xl font-bold text-white">{t.business}</h2>
              <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div><label className="block text-sm font-medium text-gray-400">{t.name} *</label><input {...register('name')} className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-gray-600 focus:border-orange-500 focus:outline-none" placeholder="Your name" />{errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}</div>
                  <div><label className="block text-sm font-medium text-gray-400">{t.email} *</label><input {...register('email')} type="email" className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-gray-600 focus:border-orange-500 focus:outline-none" placeholder="you@company.com" />{errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}</div>
                </div>
                <div><label className="block text-sm font-medium text-gray-400">Company</label><input {...register('company')} className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-gray-600 focus:border-orange-500 focus:outline-none" placeholder="Your company name" /></div>
                <div><label className="block text-sm font-medium text-gray-400">Subject *</label><input {...register('subject')} className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-gray-600 focus:border-orange-500 focus:outline-none" placeholder="How can we help?" />{errors.subject && <p className="mt-1 text-sm text-red-500">{errors.subject.message}</p>}</div>
                <div><label className="block text-sm font-medium text-gray-400">{t.message} *</label><textarea {...register('message')} rows={6} className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-gray-600 focus:border-orange-500 focus:outline-none resize-none" placeholder="Tell us about your inquiry..." />{errors.message && <p className="mt-1 text-sm text-red-500">{errors.message.message}</p>}</div>
                <button type="submit" disabled={isSubmitting} className="flex w-full items-center justify-center gap-2 rounded-full bg-orange-500 px-8 py-4 font-semibold text-white transition-all hover:bg-orange-600 disabled:opacity-50">
                  {isSubmitting ? <><div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />Sending...</> : <><Send className="h-4 w-4" />{t.send}</>}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
