'use client'
import Link from 'next/link'
import { MapPin, Phone, Mail, ExternalLink, ArrowRight } from 'lucide-react'

const productLinks = [
  { label: 'Syringes & Injection Systems', href: '/products#syringes' },
  { label: 'Pain Management Devices', href: '/products#pain' },
  { label: 'Enteral Feeding Systems', href: '/products#enteral' },
  { label: 'Ophthalmic Instruments', href: '/products#ophthalmic' },
  { label: 'Surgical Instruments', href: '/products#surgical' },
  { label: 'Wound Care Products', href: '/products#wound' },
]

const companyLinks = [
  { label: 'About Phoenix Medtech', href: '/about' },
  { label: 'Our Products', href: '/products' },
  { label: 'Quality Assurance', href: '/about#quality' },
  { label: 'Partner with Us', href: '/contact' },
  { label: 'Enquire Now', href: '/contact' },
]

export default function Footer() {
  return (
    <footer className="relative bg-navy-950 border-t border-navy-700/40">
      {/* Top gradient line */}
      <div className="divider-gold" />

      {/* Partner Badge */}
      <div className="bg-navy-900/60 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold-300 to-gold-600 flex items-center justify-center">
                <span className="text-navy-950 font-black text-sm">P</span>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-widest">Authorized Sole Importer in India</p>
                <p className="text-white font-semibold text-sm">Products by TOP Corporation, Tokyo, Japan</p>
              </div>
            </div>
            <a
              href="https://www.top-tokyo.co.jp/english/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gold-400 hover:text-gold-300 text-sm transition-colors group"
            >
              <span>Visit TOP Corporation</span>
              <ExternalLink size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gold-300 to-gold-600 flex items-center justify-center">
                <span className="text-navy-950 font-black text-lg">P</span>
              </div>
              <div>
                <p className="font-display font-bold text-white text-sm">PHOENIX MEDTECH</p>
                <p className="text-gold-500 text-xs tracking-wider">INDIA PVT LTD</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">
              India's trusted partner for precision medical devices. Sole authorized importer of
              TOP Corporation's world-class medical instruments and consumables.
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin size={15} className="text-gold-400 mt-0.5 shrink-0" />
                <p className="text-slate-400 text-sm">
                  [Registered Office Address],<br />India
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={15} className="text-gold-400 shrink-0" />
                <a href="tel:+919999999999" className="text-slate-400 text-sm hover:text-gold-300 transition-colors">
                  +91 99999 99999
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={15} className="text-gold-400 shrink-0" />
                <a href="mailto:info@phoenixmedtech.in" className="text-slate-400 text-sm hover:text-gold-300 transition-colors">
                  info@phoenixmedtech.in
                </a>
              </div>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-5 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-gold-500 inline-block" />
              Products
            </h3>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 text-sm hover:text-gold-300 transition-colors flex items-center gap-1.5 group"
                  >
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -ml-1 transition-opacity text-gold-400" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-5 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-gold-500 inline-block" />
              Company
            </h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 text-sm hover:text-gold-300 transition-colors flex items-center gap-1.5 group"
                  >
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -ml-1 transition-opacity text-gold-400" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter / CTA */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-5 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-gold-500 inline-block" />
              Stay Updated
            </h3>
            <p className="text-slate-400 text-sm mb-4">
              Get the latest product updates and medical device news delivered to your inbox.
            </p>
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email address"
                className="w-full bg-navy-800 border border-navy-600/50 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-gold-500/60 transition-colors"
              />
              <button
                type="submit"
                className="btn-primary w-full py-2.5 rounded-lg text-sm font-semibold"
              >
                Subscribe
              </button>
            </form>

            {/* Certifications */}
            <div className="mt-6 pt-5 border-t border-navy-700/40">
              <p className="text-slate-500 text-xs mb-3 uppercase tracking-wider">Certifications</p>
              <div className="flex flex-wrap gap-2">
                {['ISO 13485', 'CE Marked', 'CDSCO', 'FDA Compliant'].map((cert) => (
                  <span key={cert} className="tag-badge">{cert}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-navy-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-500 text-xs">
            © {new Date().getFullYear()} Phoenix Medtech India Pvt Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="text-slate-500 text-xs hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-slate-500 text-xs hover:text-slate-300 transition-colors">Terms of Use</Link>
            <span className="text-slate-600 text-xs">|</span>
            <span className="text-slate-600 text-xs">Designed for Medical Professionals</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
