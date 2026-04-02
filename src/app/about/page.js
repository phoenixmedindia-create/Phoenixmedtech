'use client'
import Link from 'next/link'
import { ArrowRight, Shield, Award, Globe, CheckCircle, Microscope, Users, TrendingUp } from 'lucide-react'
import ParticleCanvas from '@/components/ParticleCanvas'

const timeline = [
  {
    year: '1940',
    title: 'TOP Corporation Founded',
    desc: 'TOP Corporation established in Tokyo, Japan, beginning with the manufacture and sale of precision glass syringes for medical use.',
    side: 'left',
  },
  {
    year: '1960s',
    title: 'Expansion to Disposable Syringes',
    desc: 'Pioneered mass production of disposable plastic syringes, establishing national leadership in syringe production and earning a reputation for unmatched quality.',
    side: 'right',
  },
  {
    year: '1980s',
    title: 'Diversification into Surgical & Ophthalmic',
    desc: 'Expanded product portfolio to include ophthalmic instruments, pain management devices, and surgical instruments, becoming a comprehensive medical device manufacturer.',
    side: 'left',
  },
  {
    year: '2000s',
    title: 'Global Expansion',
    desc: 'Established international sales bases in Singapore, Taiwan, and Malaysia. Manufacturing presence extended across Asia with a focus on consistent quality at global scale.',
    side: 'right',
  },
  {
    year: '2015',
    title: 'Enteral Feeding & Pre-filled Systems',
    desc: 'Launched advanced enteral feeding system and built a new dedicated manufacturing facility for pre-filled syringe systems to meet growing global pharmaceutical demand.',
    side: 'left',
  },
  {
    year: '2020',
    title: 'COVID-19 Response — TOP Syringe MV',
    desc: 'TOP Syringe MV received MHLW approval and was supplied for Japan\'s national COVID-19 vaccination program, demonstrating TOP\'s commitment to public health crises.',
    side: 'right',
  },
  {
    year: 'Present',
    title: 'Phoenix Medtech — Sole India Importer',
    desc: 'Phoenix Medtech India Pvt Ltd serves as the exclusive authorized importer of all TOP Corporation products in India, bringing Japanese medical precision to Indian healthcare.',
    side: 'left',
    highlight: true,
  },
]

const values = [
  {
    icon: Shield,
    title: 'Authenticity Guaranteed',
    desc: 'As the sole authorized importer, every product we supply is 100% genuine and directly sourced from TOP Corporation\'s Japanese manufacturing facilities.',
  },
  {
    icon: Award,
    title: 'Quality First',
    desc: 'We uphold TOP Corporation\'s philosophy of "The TOP in Quality" — no compromises on product standards, documentation, or cold-chain integrity.',
  },
  {
    icon: Globe,
    title: 'Pan-India Reach',
    desc: 'Our supply chain covers all 28 states and 8 Union Territories, ensuring reliable access to TOP Corporation products regardless of location.',
  },
  {
    icon: Users,
    title: 'B2B Partnership',
    desc: 'We build long-term supply partnerships with hospital procurement teams, distributors, and medical institutions — not just transactions.',
  },
  {
    icon: Microscope,
    title: 'Technical Expertise',
    desc: 'Our trained team provides product training, clinical support, and technical guidance to ensure optimal utilization of each device.',
  },
  {
    icon: TrendingUp,
    title: 'Regulatory Compliance',
    desc: 'All imported products are fully CDSCO-registered under the Medical Device Rules 2017, with complete documentation and market authorization.',
  },
]

const certifications = [
  { code: 'ISO 13485', title: 'Medical Device QMS', body: 'International Organization for Standardization' },
  { code: 'CE Mark', title: 'European Conformity', body: 'European Union Conformity Assessment' },
  { code: 'CDSCO', title: 'Central Drugs Standard Control', body: 'Government of India, Ministry of Health' },
  { code: 'MDR 2017', title: 'Medical Devices Rules', body: 'Indian Regulatory Compliance' },
  { code: 'MHLW', title: 'Japan MHW Approval', body: 'Ministry of Health, Labour & Welfare, Japan' },
  { code: 'WHO GMP', title: 'Good Manufacturing Practice', body: 'World Health Organization' },
]

const team = [
  {
    name: 'Managing Director',
    role: 'Strategic Leadership & Partnerships',
    desc: 'Extensive experience in medical device importation and B2B healthcare supply chain across India.',
  },
  {
    name: 'Head of Regulatory Affairs',
    role: 'CDSCO Compliance & Registration',
    desc: 'Specialist in Indian medical device regulations, import licensing, and CDSCO registration processes.',
  },
  {
    name: 'Head of Sales & Distribution',
    role: 'National B2B Sales Network',
    desc: 'Pan-India network spanning hospital procurement, distribution partnerships, and key account management.',
  },
  {
    name: 'Technical Support Manager',
    role: 'Product Training & Clinical Support',
    desc: 'Trained directly by TOP Corporation in Japan, providing in-depth product knowledge and clinical guidance.',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="relative pt-32 pb-16 overflow-hidden bg-navy-950">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <ParticleCanvas />
        <div className="absolute inset-0 glow-blue pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="tag-badge mb-4 inline-block">About Phoenix Medtech</div>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
                India's Gateway to
                <span className="text-gold-gradient block">Japanese Medical Precision</span>
              </h1>
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                Phoenix Medtech India Pvt Ltd is the sole authorized importer and
                distributor of TOP Corporation (Tokyo, Japan) medical devices in India.
                We connect 80+ years of Japanese medical device innovation with India's
                growing healthcare ecosystem.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/products" className="btn-primary px-6 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2">
                  Our Products <ArrowRight size={14} />
                </Link>
                <Link href="/contact" className="btn-outline px-6 py-2.5 rounded-xl text-sm font-semibold">
                  Contact Us
                </Link>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { val: '1940', label: 'Year TOP Corporation Founded', icon: '🏭' },
                { val: 'Japan', label: 'Country of Manufacture', icon: '🗾' },
                { val: 'ISO 13485', label: 'Quality Management Standard', icon: '✅' },
                { val: 'All India', label: 'Distribution Coverage', icon: '🗺️' },
              ].map((s, i) => (
                <div key={i} className="glass card-3d rounded-2xl p-5 border border-navy-600/30 text-center">
                  <div className="text-3xl mb-2">{s.icon}</div>
                  <div className="stat-number text-xl mb-1">{s.val}</div>
                  <div className="text-slate-400 text-xs leading-snug">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 relative">
        <div className="absolute inset-0 glow-gold opacity-40 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="glass-gold rounded-2xl p-8 border border-gold-500/20 card-3d">
              <div className="text-4xl mb-4">🎯</div>
              <h2 className="font-display text-xl font-bold text-white mb-3">Our Mission</h2>
              <p className="text-slate-300 leading-relaxed">
                To make TOP Corporation's world-class medical devices accessible to every
                hospital, clinic, and healthcare provider in India — ensuring authentic
                products, reliable supply, and exceptional technical support to elevate
                the standard of medical care across the country.
              </p>
            </div>
            <div className="glass-gold rounded-2xl p-8 border border-gold-500/20 card-3d">
              <div className="text-4xl mb-4">🔭</div>
              <h2 className="font-display text-xl font-bold text-white mb-3">Our Vision</h2>
              <p className="text-slate-300 leading-relaxed">
                To be India's most trusted B2B medical device partner — recognized for
                unwavering product quality, regulatory integrity, and the depth of clinical
                support we provide to medical professionals who depend on precision instruments
                every day.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About TOP Corporation */}
      <section className="py-20 bg-navy-900/50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <div>
              <div className="tag-badge mb-4 inline-block">Our Manufacturing Partner</div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-6">
                TOP Corporation
                <span className="text-gold-gradient block">Tokyo, Japan — Est. 1940</span>
              </h2>
              <p className="text-slate-300 leading-relaxed mb-5">
                Founded in 1940, TOP Corporation began as a manufacturer of precision glass
                syringes, driven by a commitment to advancing medical care through better
                products. Over eight decades, this ethos has guided the company's evolution
                into a <strong className="text-white">comprehensive medical device manufacturer</strong>{' '}
                with a global footprint.
              </p>
              <p className="text-slate-400 leading-relaxed mb-5">
                Under their foundational philosophy — <em className="text-gold-300">"Contributing to human health
                and welfare through the creation of better products"</em> — TOP Corporation
                has built a reputation for manufacturing devices that pursue the highest
                quality standards: <strong className="text-white">"The TOP in Quality."</strong>
              </p>
              <p className="text-slate-400 leading-relaxed mb-8">
                Today, TOP Corporation operates five manufacturing bases in Japan and
                overseas facilities in Taiwan and Malaysia, with international sales bases
                in Singapore, Taiwan, and Malaysia. Their products are trusted by healthcare
                systems across Asia, the Middle East, and beyond.
              </p>
              <a
                href="https://www.top-tokyo.co.jp/english/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline px-6 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2"
              >
                Visit TOP Corporation Website
                <ArrowRight size={14} />
              </a>
            </div>

            {/* Key facts */}
            <div className="space-y-4">
              {[
                { label: 'Founded', value: '1940, Tokyo, Japan' },
                { label: 'Industry', value: 'Medical Devices & Instruments' },
                { label: 'Manufacturing', value: '5 Facilities in Japan + Taiwan + Malaysia' },
                { label: 'Global Sales', value: 'Singapore, Taiwan, Malaysia + worldwide' },
                { label: 'Quality Standard', value: 'ISO 13485, MHLW, CE Marked' },
                { label: 'Key Products', value: 'Syringes, Pain, Enteral, Ophthalmic, Surgical, Wound Care' },
                { label: 'India Importer', value: 'Phoenix Medtech India Pvt Ltd (Sole Authorized)' },
                { label: 'India Coverage', value: 'Pan-India — All States & Union Territories' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 glass rounded-xl px-5 py-3.5 border border-navy-600/30">
                  <span className="text-slate-500 text-sm w-36 shrink-0">{item.label}</span>
                  <span className="text-white text-sm font-medium">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="tag-badge mb-4 inline-block">Our Journey</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              80+ Years of Medical Innovation
            </h2>
          </div>

          <div className="relative">
            {/* Center line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-navy-600 via-gold-500/30 to-navy-600 -translate-x-1/2 hidden md:block" />

            <div className="space-y-8">
              {timeline.map((item, i) => (
                <div key={i} className={`md:flex items-start gap-8 ${item.side === 'right' ? 'md:flex-row-reverse' : ''}`}>
                  {/* Content */}
                  <div className="flex-1">
                    <div className={`glass card-3d rounded-2xl p-5 border ${item.highlight ? 'border-gold-500/40 bg-gold-500/5' : 'border-navy-600/30'}`}>
                      <div className="flex items-center gap-3 mb-2">
                        <span className={`stat-number text-lg ${item.highlight ? '' : ''}`}>{item.year}</span>
                        {item.highlight && <span className="tag-badge bg-gold-500/10 border-gold-500/30 text-gold-300">Current</span>}
                      </div>
                      <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="hidden md:flex w-8 h-8 rounded-full border-2 items-center justify-center shrink-0 mt-4 z-10 relative
                    ${item.highlight ? 'border-gold-400 bg-gold-400/20' : 'border-navy-500 bg-navy-800'}">
                    <div className={`w-2 h-2 rounded-full ${item.highlight ? 'bg-gold-400' : 'bg-navy-500'}`} />
                  </div>

                  {/* Spacer for opposite side */}
                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section id="quality" className="py-20 bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="tag-badge mb-4 inline-block">Why Partner With Us</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Our Commitment to
              <span className="text-gold-gradient"> Excellence</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <div key={i} className="glass-gold rounded-2xl p-6 card-3d border border-gold-500/15 group">
                <div className="w-12 h-12 rounded-xl bg-navy-800/60 border border-gold-500/20 flex items-center justify-center mb-4 group-hover:border-gold-500/50 transition-colors">
                  <v.icon size={20} className="text-gold-400" />
                </div>
                <h3 className="font-semibold text-white mb-2">{v.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="tag-badge mb-4 inline-block">Quality Assurance</div>
            <h2 className="font-display text-3xl font-bold text-white mb-4">
              Certifications & Regulatory Compliance
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              All TOP Corporation products supplied by Phoenix Medtech hold the requisite
              international and Indian regulatory approvals.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {certifications.map((cert, i) => (
              <div key={i} className="glass rounded-xl p-5 card-3d border border-navy-600/30 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-navy-700/60 flex items-center justify-center shrink-0">
                  <CheckCircle size={18} className="text-gold-400" />
                </div>
                <div>
                  <p className="font-bold text-white text-sm">{cert.code}</p>
                  <p className="text-gold-400 text-xs font-medium mt-0.5">{cert.title}</p>
                  <p className="text-slate-500 text-xs mt-0.5">{cert.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="tag-badge mb-4 inline-block">Leadership</div>
            <h2 className="font-display text-3xl font-bold text-white mb-4">
              Our Team
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <div key={i} className="glass card-3d rounded-2xl p-6 border border-navy-600/30 text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-navy-600 to-navy-800 border border-gold-500/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-gold-300 font-display font-bold text-xl">
                    {member.name.split(' ').map(w => w[0]).join('')}
                  </span>
                </div>
                <h3 className="font-semibold text-white text-sm mb-1">{member.name}</h3>
                <p className="text-gold-400 text-xs mb-3">{member.role}</p>
                <p className="text-slate-400 text-xs leading-relaxed">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-700 via-navy-800 to-navy-950" />
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="absolute top-0 divider-gold w-full" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl font-bold text-white mb-4">
            Ready to Source Genuine
            <span className="text-gold-gradient"> TOP Corporation Products?</span>
          </h2>
          <p className="text-slate-300 mb-8">
            Connect with Phoenix Medtech India today for authentic products,
            competitive pricing, and reliable India-wide delivery.
          </p>
          <Link href="/contact" className="btn-primary px-8 py-4 rounded-xl font-semibold inline-flex items-center gap-2">
            Get in Touch <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  )
}
