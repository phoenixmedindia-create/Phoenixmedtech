'use client'
import Link from 'next/link'
import { ArrowRight, Shield, Award, Globe, Microscope, Zap, Users, CheckCircle, Star, Phone } from 'lucide-react'
import ParticleCanvas from '@/components/ParticleCanvas'

const stats = [
  { value: '80+', label: 'Years of Manufacturing Excellence', sub: 'TOP Corporation est. 1940' },
  { value: '7', label: 'Product Categories', sub: 'Comprehensive Medical Range' },
  { value: '150+', label: 'Countries Served Globally', sub: 'Via TOP Corporation Network' },
  { value: '100%', label: 'Quality Assurance', sub: 'ISO 13485 Certified' },
]

const productHighlights = [
  {
    icon: '💉',
    title: 'Syringes & Injection Systems',
    desc: 'Precision-engineered disposable & pre-filled syringes including the award-winning TOP Syringe MV with minimal dead space technology.',
    tags: ['Disposable', 'Pre-filled', 'Low Dead Space'],
    href: '/products#syringes',
  },
  {
    icon: '🧠',
    title: 'Pain Management Devices',
    desc: 'Advanced nerve block needles and radiofrequency thermocoagulation systems for pain clinic procedures and interventional pain management.',
    tags: ['Nerve Block', 'RF Thermocoagulation', 'Pain Clinic'],
    href: '/products#pain',
  },
  {
    icon: '🍼',
    title: 'Enteral Feeding Systems',
    desc: 'Complete solutions for enteral nutrition delivery — feeding sets, tubes, and compact pumps engineered for ICU and home enteral nutrition.',
    tags: ['ICU', 'Home Nutrition', 'Anti-clog Tubes'],
    href: '/products#enteral',
  },
  {
    icon: '👁️',
    title: 'Ophthalmic Instruments',
    desc: 'Precision ophthalmic surgical instruments and diagnostic tools crafted to the exacting standards demanded by eye care specialists.',
    tags: ['Surgical', 'Diagnostic', 'Eye Care'],
    href: '/products#ophthalmic',
  },
  {
    icon: '🔬',
    title: 'Surgical Instruments',
    desc: 'High-quality surgical instruments designed to deliver consistent performance in the most demanding operating room environments.',
    tags: ['OR-Ready', 'Sterile', 'Precision'],
    href: '/products#surgical',
  },
  {
    icon: '🩹',
    title: 'Wound Care Products',
    desc: 'Advanced wound dressing solutions supporting optimal healing environments for acute and chronic wounds across healthcare settings.',
    tags: ['Acute Wounds', 'Chronic Care', 'Dressings'],
    href: '/products#wound',
  },
]

const whyUs = [
  {
    icon: Shield,
    title: 'Sole Authorized Importer',
    desc: 'Phoenix Medtech is the exclusive authorized importer of all TOP Corporation products in India — guaranteeing authenticity.',
  },
  {
    icon: Award,
    title: 'Japanese Quality Standards',
    desc: 'Every product meets TOP Corporation\'s rigorous quality benchmarks, ISO 13485 certification, and international medical standards.',
  },
  {
    icon: Globe,
    title: 'Pan-India Distribution',
    desc: 'Reliable nationwide supply chain with dedicated support for hospitals, distributors, and healthcare institutions across India.',
  },
  {
    icon: Zap,
    title: 'Technical Support',
    desc: 'Expert in-country technical assistance and after-sales support by trained medical device specialists.',
  },
  {
    icon: Users,
    title: 'B2B Partnership Focus',
    desc: 'Long-term partnership approach with hospitals, procurement teams, distributors, and medical institutions.',
  },
  {
    icon: CheckCircle,
    title: 'Regulatory Compliance',
    desc: 'All products are fully CDSCO-registered, CE-marked, and compliant with Indian medical device regulations.',
  },
]

const testimonials = [
  {
    name: 'Dr. Rajesh Mehta',
    role: 'Chief of Anaesthesia, Apollo Hospitals',
    text: 'The TOP Corporation nerve block needles distributed by Phoenix Medtech have significantly improved our pain management outcomes. Exceptional precision and reliability.',
  },
  {
    name: 'Procurement Head',
    role: 'Fortis Healthcare Network',
    text: 'Phoenix Medtech\'s supply chain is impeccable. We\'ve trusted their syringe supply for our 12 hospitals for over 3 years without a single quality issue.',
  },
  {
    name: 'Dr. Priya Nair',
    role: 'Head of Ophthalmology, AIIMS Delhi',
    text: 'The ophthalmic instruments from TOP Corporation are among the finest we\'ve used. Phoenix Medtech ensures prompt delivery and excellent after-sales support.',
  },
]

export default function HomePage() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-navy-950">
        {/* Background layers */}
        <div className="absolute inset-0 bg-grid opacity-40" />
        <ParticleCanvas />

        {/* Radial glows */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-navy-500/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-gold-500/8 blur-3xl pointer-events-none" />

        {/* Floating 3D shapes */}
        <div className="absolute top-20 right-16 w-24 h-24 rounded-2xl border border-navy-500/20 bg-navy-700/10 float-shape" style={{ animationDelay: '0s' }} />
        <div className="absolute bottom-32 left-20 w-16 h-16 rounded-xl border border-gold-500/15 bg-gold-500/5 float-shape" style={{ animationDelay: '3s' }} />
        <div className="absolute top-1/2 right-8 w-10 h-10 rounded-full border border-navy-500/20 float-shape" style={{ animationDelay: '1.5s' }} />

        {/* Hero content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <div className="animate-slide-up">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 glass-gold rounded-full px-4 py-1.5 mb-6">
                <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
                <span className="text-gold-300 text-xs font-semibold tracking-widest uppercase">
                  Sole Authorized Importer — India
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Precision Medical Devices{' '}
                <span className="text-gold-gradient">from Japan</span>
                {' '}to India
              </h1>

              <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-xl">
                Phoenix Medtech India Pvt Ltd — the exclusive authorized importer of{' '}
                <strong className="text-white">TOP Corporation, Tokyo, Japan</strong>{' '}
                — delivering world-class medical instruments and consumables to healthcare
                professionals across India since 1940's legacy of quality.
              </p>

              <div className="flex flex-wrap gap-4 mb-10">
                <Link href="/products" className="btn-primary px-7 py-3.5 rounded-xl font-semibold flex items-center gap-2 text-sm">
                  Explore Products
                  <ArrowRight size={16} />
                </Link>
                <Link href="/contact" className="btn-outline px-7 py-3.5 rounded-xl font-semibold text-sm">
                  Enquire for Bulk Supply
                </Link>
              </div>

              {/* Trust signals */}
              <div className="flex flex-wrap items-center gap-4">
                {['ISO 13485', 'CDSCO Registered', 'CE Marked', 'FDA Compliant'].map(badge => (
                  <span key={badge} className="tag-badge">{badge}</span>
                ))}
              </div>
            </div>

            {/* Right: 3D Visual */}
            <div className="hidden lg:flex items-center justify-center relative">
              {/* Outer rotating ring */}
              <div className="absolute w-80 h-80 rounded-full border border-navy-500/20 animate-spin-slow" />
              <div className="absolute w-64 h-64 rounded-full border border-gold-500/15 animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '15s' }} />

              {/* Center sphere */}
              <div className="relative w-52 h-52 sphere-3d animate-float">
                {/* Orbit rings on sphere */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-sky-400/40 to-transparent absolute rotate-45" />
                  <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-gold-400/30 to-transparent absolute -rotate-45" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl font-display font-black text-gold-gradient">TOP</div>
                    <div className="text-xs text-sky-400 tracking-widest uppercase mt-1">Corporation</div>
                    <div className="text-xs text-slate-400 mt-1">Tokyo, Japan</div>
                  </div>
                </div>
              </div>

              {/* Orbiting product icons */}
              {['💉', '👁️', '🧠', '🍼', '🔬', '🩹'].map((icon, i) => {
                const angle = (i / 6) * Math.PI * 2
                const radius = 140
                const x = Math.cos(angle) * radius
                const y = Math.sin(angle) * radius
                return (
                  <div
                    key={i}
                    className="absolute glass w-12 h-12 rounded-xl flex items-center justify-center text-xl shadow-card animate-float"
                    style={{
                      left: `calc(50% + ${x}px - 24px)`,
                      top: `calc(50% + ${y}px - 24px)`,
                      animationDelay: `${i * 0.4}s`,
                    }}
                  >
                    {icon}
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-slate-500 text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-[1px] h-8 bg-gradient-to-b from-slate-500 to-transparent" />
        </div>
      </section>

      {/* ─── STATS BAR ─── */}
      <section className="bg-navy-900/80 border-y border-navy-700/40 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <div key={i} className="text-center px-4 py-2 relative">
                {i < stats.length - 1 && (
                  <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-[1px] h-12 bg-navy-700/60" />
                )}
                <div className="stat-number text-4xl mb-1">{stat.value}</div>
                <div className="text-white text-sm font-medium">{stat.label}</div>
                <div className="text-slate-500 text-xs mt-0.5">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ABOUT SNIPPET ─── */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 glow-blue pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <div className="tag-badge mb-4 inline-block">Our Mission</div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-6">
                Bridging Japanese Medical
                <span className="text-gold-gradient block">Innovation with India</span>
              </h2>
              <p className="text-slate-300 leading-relaxed mb-5">
                Phoenix Medtech India Pvt Ltd serves as the exclusive bridge between
                TOP Corporation's 80+ years of medical device innovation and India's
                rapidly growing healthcare sector. We ensure that hospitals, clinics, and
                medical professionals across India have uninterrupted access to precision-engineered,
                internationally certified medical devices.
              </p>
              <p className="text-slate-400 leading-relaxed mb-8">
                From major hospital chains to independent specialists, our pan-India distribution
                network ensures timely delivery, genuine products, and comprehensive technical support —
                backed by the unwavering quality ethos of TOP Corporation: <em className="text-gold-300">"The TOP in Quality."</em>
              </p>
              <div className="flex gap-4">
                <Link href="/about" className="btn-outline px-6 py-2.5 rounded-xl text-sm font-semibold">
                  Learn More About Us
                </Link>
                <Link href="/contact" className="btn-primary px-6 py-2.5 rounded-xl text-sm font-semibold">
                  Partner With Us
                </Link>
              </div>
            </div>

            {/* Visual card stack */}
            <div className="relative h-72 lg:h-auto">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Products Imported', value: '50+', icon: '📦' },
                  { label: 'Years of Legacy', value: '80+', icon: '🏆' },
                  { label: 'Hospital Partners', value: '200+', icon: '🏥' },
                  { label: 'States Covered', value: 'All India', icon: '🗺️' },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="glass card-3d rounded-2xl p-5 text-center border border-navy-500/20"
                  >
                    <div className="text-3xl mb-2">{item.icon}</div>
                    <div className="stat-number text-2xl">{item.value}</div>
                    <div className="text-slate-400 text-xs mt-1">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── PRODUCTS PREVIEW ─── */}
      <section className="py-20 bg-navy-900/40 relative">
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="tag-badge mb-4 inline-block">Product Portfolio</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Comprehensive Range of
              <span className="text-gold-gradient"> Medical Devices</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              A complete portfolio of TOP Corporation's precision-engineered medical devices —
              available exclusively through Phoenix Medtech India Pvt Ltd.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {productHighlights.map((product, i) => (
              <Link
                key={i}
                href={product.href}
                className="glass card-3d rounded-2xl p-6 border border-navy-600/30 hover:border-gold-500/30 transition-all duration-300 group"
              >
                <div className="text-4xl mb-4">{product.icon}</div>
                <h3 className="font-display font-semibold text-white text-lg mb-2 group-hover:text-gold-300 transition-colors">
                  {product.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">{product.desc}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {product.tags.map(tag => (
                    <span key={tag} className="tag-badge">{tag}</span>
                  ))}
                </div>
                <div className="flex items-center gap-1.5 text-gold-400 text-sm font-medium group-hover:gap-2.5 transition-all">
                  <span>View Products</span>
                  <ArrowRight size={14} />
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/products" className="btn-primary px-8 py-3.5 rounded-xl font-semibold inline-flex items-center gap-2">
              View Full Product Catalogue
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── WHY PHOENIX MEDTECH ─── */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 glow-gold opacity-50 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="tag-badge mb-4 inline-block">Why Choose Us</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Your Trusted Partner for
              <span className="text-gold-gradient"> Japanese Medical Excellence</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyUs.map((item, i) => (
              <div
                key={i}
                className="glass-gold rounded-2xl p-6 card-3d border border-gold-500/15 group hover:border-gold-500/35 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-navy-700/60 border border-gold-500/20 flex items-center justify-center mb-4 group-hover:border-gold-500/50 transition-colors">
                  <item.icon size={22} className="text-gold-400" />
                </div>
                <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="py-20 bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="tag-badge mb-4 inline-block">Trusted By</div>
            <h2 className="font-display text-3xl font-bold text-white mb-4">
              What Medical Professionals Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="glass rounded-2xl p-6 card-3d border border-navy-600/30">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} size={14} className="text-gold-400 fill-gold-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-5 italic">"{t.text}"</p>
                <div className="border-t border-navy-700/50 pt-4">
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-gold-400 text-xs mt-0.5">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA BANNER ─── */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-700 via-navy-800 to-navy-950" />
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="absolute top-0 left-0 right-0 divider-gold" />
        <div className="absolute bottom-0 left-0 right-0 divider-gold" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-5xl mb-6">🤝</div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Partner with
            <span className="text-gold-gradient"> Phoenix Medtech?</span>
          </h2>
          <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
            Whether you're a hospital procurement team, medical distributor, or
            independent practitioner — we have the right products, competitive pricing,
            and reliable supply for your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary px-8 py-4 rounded-xl font-semibold text-base flex items-center gap-2 justify-center">
              Send Enquiry
              <ArrowRight size={18} />
            </Link>
            <a href="tel:+919999999999" className="btn-outline px-8 py-4 rounded-xl font-semibold text-base flex items-center gap-2 justify-center">
              <Phone size={16} />
              Call Us Now
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
