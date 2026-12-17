'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  ArrowLeft,
} from 'lucide-react'

/* ---------------------------------------------
   Scroll-reveal hook (IntersectionObserver)
--------------------------------------------- */
function useReveal<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, visible }
}

/* ---------------------------------------------
   Reusable reveal wrapper
--------------------------------------------- */
function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  const { ref, visible } = useReveal<HTMLDivElement>()
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out will-change-transform ${
        visible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-8'
      } ${className}`}
    >
      {children}
    </div>
  )
}

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setErrorMsg('')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
          from_name: 'ZUNLLY Website',
        }),
      })

      const result = await response.json()

      if (result.success) {
        setSubmitted(true)
        setForm({ name: '', email: '', subject: '', message: '' })
        setTimeout(() => setSubmitted(false), 5000)
      } else {
        throw new Error(result.message || 'Failed to send message.')
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#f8f7f4] text-[#292722] overflow-hidden">
      {/* ---------- Ambient background accents ---------- */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full bg-[#b49a62]/10 blur-[120px]" />
        <div className="absolute top-1/2 -right-32 h-[380px] w-[380px] rounded-full bg-[#b49a62]/8 blur-[120px]" />
      </div>

      {/* ---------- Fixed Back Button ---------- */}
      <div className="fixed top-4 left-4 z-50 md:top-5 md:left-5">
        <Link
          href="/"
          className="group inline-flex items-center gap-3 rounded-full border border-[#e6e1d9] bg-white/80 px-5 py-2.5 text-xs font-semibold uppercase tracking-[.18em] text-[#1d1c1a] shadow-[0_1px_2px_rgba(41,39,34,0.06)] backdrop-blur-sm transition-all duration-300 hover:border-[#1d1c1a] hover:bg-[#1d1c1a] hover:text-white hover:shadow-[0_12px_30px_-12px_rgba(29,28,26,0.5)] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b49a62] focus-visible:ring-offset-2"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#b49a62]/10 text-[#b49a62] transition-all duration-300 group-hover:bg-white/15 group-hover:text-white group-hover:-translate-x-0.5">
            <ArrowLeft size={14} strokeWidth={2.5} />
          </span>
          <span>Back to ZUNLLY</span>
        </Link>
      </div>

      {/* ---------- Header ---------- */}
      <section className="relative px-5 pt-24 pb-16 md:px-8 lg:px-12 md:pt-28 max-w-7xl mx-auto">
        <div className="mt-16 text-center max-w-2xl mx-auto">
          <Reveal delay={80}>
            <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#b49a62]">
              Get in Touch
            </p>
          </Reveal>
          <Reveal delay={160}>
            <h1 className="mt-4 font-serif text-5xl md:text-6xl leading-[1.05]">
              We&apos;d love to hear from you.
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-6 text-lg text-[#827b70] leading-relaxed">
              Whether you need help finding your signature scent, have a question
              about an order, or just want to say hello — our fragrance concierge
              is here for you.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------- Main Content ---------- */}
      <section className="relative px-5 pb-28 md:px-8 lg:px-12 max-w-6xl mx-auto">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.45fr] items-start">

          {/* ================= LEFT COLUMN ================= */}
          <div className="space-y-6">

            {/* Contact Info Card */}
            <Reveal>
              <div className="group relative border border-[#e6e1d9] bg-white p-8 rounded-2xl shadow-[0_1px_2px_rgba(41,39,34,0.04)] transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(41,39,34,0.18)] hover:-translate-y-1">
                <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#b49a62]/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <h2 className="font-serif text-2xl mb-2">Contact Information</h2>
                <p className="text-sm text-[#9b9387] mb-8">
                  Reach out through any of the channels below.
                </p>

                <div className="space-y-6">
                  {/* Email */}
                  <div className="flex items-start gap-4 group/item">
                    <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f8f7f4] text-[#b49a62] transition-all duration-300 group-hover/item:scale-110 group-hover/item:bg-[#b49a62] group-hover/item:text-white">
                      <Mail size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-[#9b9387] uppercase tracking-[.16em]">
                        Email Us
                      </p>
                      <a
                        href="mailto:zunllyofficial@gmail.com"
                        className="mt-1 block text-lg break-all transition-colors duration-300 hover:text-[#b49a62]"
                      >
                        zunllyofficial@gmail.com
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-4 group/item">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f8f7f4] text-[#b49a62] transition-all duration-300 group-hover/item:scale-110 group-hover/item:bg-[#b49a62] group-hover/item:text-white">
                      <Phone size={18} />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold text-[#9b9387] uppercase tracking-[.16em]">
                        Call Us
                      </p>
                      <a
                        href="tel:03028770999"
                        className="mt-1 block text-lg transition-colors duration-300 hover:text-[#b49a62]"
                      >
                        0302 8770999
                      </a>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="flex items-start gap-4 group/item">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white transition-all duration-300 group-hover/item:scale-110">
                      <MessageCircle size={18} />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold text-[#9b9387] uppercase tracking-[.16em]">
                        WhatsApp
                      </p>
                      <a
                        href="https://wa.me/923028770999"
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1 block text-lg transition-colors duration-300 hover:text-[#25D366]"
                      >
                        Chat with us
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Location + Map Card */}
            <Reveal delay={120}>
              <div className="group relative border border-[#e6e1d9] bg-white p-6 rounded-2xl shadow-[0_1px_2px_rgba(41,39,34,0.04)] transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(41,39,34,0.18)] hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f8f7f4] text-[#b49a62] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#b49a62] group-hover:text-white">
                    <MapPin size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-semibold text-[#9b9387] uppercase tracking-[.16em]">
                      Our Location
                    </p>
                    <p className="mt-1 text-lg leading-snug">
                      Lakar Mandi (Wood Market), Rahim Yar Khan, Punjab, Pakistan.
                    </p>
                  </div>
                </div>

                {/* Elegant map frame */}
                <div className="mt-5 overflow-hidden rounded-xl border border-[#e6e1d9] bg-[#f8f7f4] shadow-inner transition-all duration-500 group-hover:border-[#b49a62]/40 group-hover:shadow-[0_12px_30px_-12px_rgba(180,154,98,0.35)]">
                  <div className="relative">
                    <iframe
                      title="ZUNLLY Location - Lakar Mandi, Rahim Yar Khan"
                      src="https://www.google.com/maps?q=Lakar%20Mandi%20Wood%20Market%2C%20Rahim%20Yar%20Khan%2C%20Punjab%2C%20Pakistan&output=embed"
                      className="h-[240px] w-full border-0 md:h-[280px] transition-transform duration-700 group-hover:scale-[1.03]"
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                    <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-black/5" />
                  </div>
                </div>

                {/* Directions link */}
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=Lakar+Mandi+Wood+Market,+Rahim+Yar+Khan,+Punjab,+Pakistan"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[.16em] text-[#b49a62] transition-all duration-300 hover:text-[#292722] hover:gap-2.5"
                >
                  Open in Google Maps for directions
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </Reveal>

            {/* Business Hours Card */}
            <Reveal delay={200}>
              <div className="group relative overflow-hidden border border-[#1d1c1a] bg-[#1d1c1a] p-8 rounded-2xl text-white transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(29,28,26,0.6)] hover:-translate-y-1">
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#b49a62]/20 blur-2xl transition-all duration-700 group-hover:scale-125" />
                <div className="relative flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#b49a62] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#b49a62] group-hover:text-white">
                    <Clock size={18} />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl mb-2">Concierge Hours</h3>
                    <p className="text-sm text-[#9b9387] leading-relaxed">
                      Monday – Saturday<br />
                      8:00 AM – 10:00 PM (PKT)
                    </p>
                    <p className="mt-3 text-xs text-[#9b9387]/80">
                      We typically reply within 2–3 business hours.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* ================= RIGHT COLUMN: FORM ================= */}
          <Reveal delay={100}>
            <div className="group relative border border-[#e6e1d9] bg-white p-8 md:p-10 rounded-2xl shadow-[0_1px_2px_rgba(41,39,34,0.04)] transition-all duration-500 hover:shadow-[0_24px_60px_-24px_rgba(41,39,34,0.2)]">
              <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#b49a62]/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <h2 className="font-serif text-2xl mb-2">Send a Message</h2>
              <p className="text-sm text-[#827b70] mb-8">
                Fill out the form below and we&apos;ll get back to you shortly.
              </p>

              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center animate-in fade-in zoom-in duration-500">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
                    <CheckCircle2 size={36} className="text-green-600" />
                  </div>
                  <h3 className="font-serif text-2xl">Message Sent!</h3>
                  <p className="text-[#827b70] mt-2">
                    Thank you for reaching out. We&apos;ll be in touch soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-[11px] font-semibold uppercase tracking-[.16em] text-[#827b70]">
                        Full Name
                      </label>
                      <input
                        required
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full rounded-lg border border-[#e6e1d9] bg-[#f8f7f4] px-4 py-3 text-sm outline-none transition-all duration-300 focus:border-[#b49a62] focus:bg-white focus:shadow-[0_0_0_3px_rgba(180,154,98,0.12)]"
                        placeholder="Your name"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[11px] font-semibold uppercase tracking-[.16em] text-[#827b70]">
                        Email Address
                      </label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full rounded-lg border border-[#e6e1d9] bg-[#f8f7f4] px-4 py-3 text-sm outline-none transition-all duration-300 focus:border-[#b49a62] focus:bg-white focus:shadow-[0_0_0_3px_rgba(180,154,98,0.12)]"
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[11px] font-semibold uppercase tracking-[.16em] text-[#827b70]">
                      Subject
                    </label>
                    <input
                      required
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full rounded-lg border border-[#e6e1d9] bg-[#f8f7f4] px-4 py-3 text-sm outline-none transition-all duration-300 focus:border-[#b49a62] focus:bg-white focus:shadow-[0_0_0_3px_rgba(180,154,98,0.12)]"
                      placeholder="How can we help?"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[11px] font-semibold uppercase tracking-[.16em] text-[#827b70]">
                      Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full rounded-lg border border-[#e6e1d9] bg-[#f8f7f4] px-4 py-3 text-sm outline-none transition-all duration-300 focus:border-[#b49a62] focus:bg-white focus:shadow-[0_0_0_3px_rgba(180,154,98,0.12)] resize-none"
                      placeholder="Write your message here..."
                    />
                  </div>

                  {errorMsg && (
                    <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="group/btn relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-lg bg-[#1d1c1a] px-6 py-4 text-xs font-semibold uppercase tracking-[.18em] text-white transition-all duration-300 hover:bg-[#b49a62] hover:shadow-[0_12px_30px_-12px_rgba(180,154,98,0.6)] disabled:opacity-50"
                  >
                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full" />
                    {loading ? (
                      <span className="relative">Sending...</span>
                    ) : (
                      <>
                        <Send
                          size={16}
                          className="relative transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1"
                        />
                        <span className="relative">Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}