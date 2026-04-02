'use client'
import Link from 'next/link'
import { ArrowRight, CheckCircle, ExternalLink, Phone } from 'lucide-react'
import ParticleCanvas from '@/components/ParticleCanvas'

const categories = [
  {
    id: 'syringes',
    emoji: '💉',
    title: 'Syringes & Injection Systems',
    subtitle: 'Precision Injection Technology',
    description:
      'TOP Corporation has been a pioneer in syringe manufacturing since 1940. Their syringe range covers every clinical need — from standard disposables to advanced pre-filled systems engineered for safety and minimal drug waste.',
    products: [
      {
        name: 'TOP Syringe MV (Low Dead Space)',
        desc: 'Award-winning fixed-needle syringe with minimal dead space — reduces drug retention for maximum dose delivery. MHLW-approved. Used extensively in COVID-19 vaccination programs in Japan.',
        highlights: ['Fixed needle design', 'Minimal dead space < 0.05mL', 'ISO-certified materials', 'MHLW & CE Approved'],
      },
      {
        name: 'Disposable Syringes — Standard Range',
        desc: 'A comprehensive range of 1mL to 50mL disposable syringes with luer-lock and slip-tip configurations. Clear barrel for precise volume reading.',
        highlights: ['1mL – 50mL range', 'Luer-lock & slip-tip', 'Crystal-clear barrel', 'EO sterilized'],
      },
      {
        name: 'Pre-filled Syringe Systems',
        desc: 'Dedicated pre-filled syringe platform designed to meet stringent pharmaceutical packaging requirements for biologics, vaccines, and specialty drugs.',
        highlights: ['Pharma-grade borosilicate', 'Tungsten-free', 'Minimal extractables', 'Customizable'],
      },
      {
        name: 'Insulin & Tuberculin Syringes',
        desc: 'Ultra-fine graduated syringes for insulin administration and tuberculin skin testing — designed for patient comfort and dosage accuracy.',
        highlights: ['0.1mL graduation', 'U-100 insulin scale', 'Painless ultra-thin needle', 'Individually packed'],
      },
    ],
    color: 'from-blue-600/20 to-blue-900/10',
    border: 'border-blue-500/20',
    tag: '#syringes',
  },
  {
    id: 'pain',
    emoji: '🧠',
    title: 'Pain Management Devices',
    subtitle: 'Interventional Pain Care Solutions',
    description:
      'A comprehensive range of devices developed for pain clinics and interventional pain management. TOP Corporation\'s pain products are trusted by anaesthesiologists and pain specialists across Asia for their precision and reliability.',
    products: [
      {
        name: 'Nerve Block Needles',
        desc: 'High-quality nerve block needles in a range of gauges and bevel configurations for peripheral nerve blocks, epidural procedures, and regional anaesthesia.',
        highlights: ['Short & long bevel options', 'Multiple gauge range', 'Echogenic tip available', 'Sterile packed'],
      },
      {
        name: 'Radiofrequency Thermocoagulation System',
        desc: 'State-of-the-art RF system for denervation procedures — delivers precise high-frequency current to biological tissues for durable pain relief.',
        highlights: ['Precise temperature control', 'Pulsed RF mode', 'Multiple electrode sizes', 'Digital display unit'],
      },
      {
        name: 'Continuous Nerve Block Catheters',
        desc: 'Catheter systems designed for continuous peripheral nerve blockade, enabling extended post-operative pain relief in orthopedic and surgical patients.',
        highlights: ['Atraumatic tip design', 'Kink-resistant tubing', 'Secure fixation', 'Compatible with stimulators'],
      },
      {
        name: 'Pain Clinic Accessories',
        desc: 'Comprehensive set of accessories including extension sets, connectors, and injection ports designed for pain clinic workflow efficiency.',
        highlights: ['Luer-lock connectors', 'Bacterial filters', 'Anti-reflux valves', 'Sterile packed'],
      },
    ],
    color: 'from-purple-600/20 to-purple-900/10',
    border: 'border-purple-500/20',
    tag: '#pain',
  },
  {
    id: 'enteral',
    emoji: '🍼',
    title: 'Enteral Feeding Systems',
    subtitle: 'Nutritional Support Solutions',
    description:
      'Complete enteral nutrition delivery systems for ICU, ward, and home settings. TOP Corporation\'s enteral range is engineered to minimize tube occlusion, ensure accurate delivery, and support long-term home enteral nutrition (HEN).',
    products: [
      {
        name: 'Enteral Feeding Sets — Large Diameter',
        desc: 'Anti-clog enteral feeding sets with large-bore tubing specifically engineered to minimize blockages from viscous nutritional formulas.',
        highlights: ['Large bore 8CH–14CH', 'Anti-clog tube design', 'Y-port for medication', 'Gravity & pump compatible'],
      },
      {
        name: 'Enteral Feeding Pump',
        desc: 'Compact, easy-to-operate enteral feeding pump designed for continuous delivery of nutritional formulas at precise flow rates. Suitable for both hospital and home use.',
        highlights: ['0.1–400 mL/hr flow range', 'Anti-free flow safety', 'Battery backup', 'Portable for HEN'],
      },
      {
        name: 'Nasogastric & PEG Tubes',
        desc: 'Soft, flexible nasogastric tubes and PEG systems for short-term and long-term enteral access. Radio-opaque line for X-ray verification.',
        highlights: ['PVC-free material', 'Radio-opaque stripe', 'Depth markings', 'Multiple Fr sizes'],
      },
      {
        name: 'Kangaroo Bags & Extension Sets',
        desc: 'Compatible feeding bags and extension lines with secure connectors to prevent disconnection and accidental misconnection.',
        highlights: ['ENFit connector', 'Anti-misconnect design', '500mL & 1000mL', 'Hang time rated'],
      },
    ],
    color: 'from-green-600/20 to-green-900/10',
    border: 'border-green-500/20',
    tag: '#enteral',
  },
  {
    id: 'ophthalmic',
    emoji: '👁️',
    title: 'Ophthalmic Instruments',
    subtitle: 'Precision Eye Care Technology',
    description:
      'Ophthalmic instruments from TOP Corporation reflect decades of precision engineering for eye care specialists. Each instrument is crafted to meet the exacting demands of cataract, vitreoretinal, and diagnostic ophthalmology.',
    products: [
      {
        name: 'Ophthalmic Surgical Blades & Knives',
        desc: 'Ultra-sharp ophthalmic micro-surgical blades and diamond-coated knives for cataract, corneal, and vitreoretinal surgery.',
        highlights: ['Diamond-honed edge', 'Stainless steel handle', 'Sterile packed', 'Multiple cut angles'],
      },
      {
        name: 'Intraocular Pressure Measurement Tools',
        desc: 'Precision tonometry instruments for accurate intraocular pressure measurement in glaucoma screening and management.',
        highlights: ['Goldmann-type applanation', 'High accuracy ±1 mmHg', 'Slit-lamp compatible', 'Reusable'],
      },
      {
        name: 'Ophthalmic Cannulas & Needles',
        desc: 'Irrigation and aspiration cannulas designed for anterior and posterior segment procedures with optimal flow control.',
        highlights: ['23G–30G range', 'Angled tip options', 'Side-port design', 'EO sterilized'],
      },
      {
        name: 'Diagnostic Lenses',
        desc: 'High-quality diagnostic contact lenses for fundus examination, laser photocoagulation, and vitreoretinal surgery.',
        highlights: ['Wide-field 130°+', 'Anti-reflection coating', 'Multiple diopter range', 'Autoclavable'],
      },
    ],
    color: 'from-teal-600/20 to-teal-900/10',
    border: 'border-teal-500/20',
    tag: '#ophthalmic',
  },
  {
    id: 'surgical',
    emoji: '🔬',
    title: 'Surgical Instruments',
    subtitle: 'Operating Room Excellence',
    description:
      'Surgical instruments engineered for consistent performance in the most demanding operating room environments. TOP Corporation\'s surgical line combines high-grade stainless steel with ergonomic design.',
    products: [
      {
        name: 'General Surgical Forceps & Clamps',
        desc: 'A full range of surgical forceps, needle holders, and clamps manufactured from 316L surgical-grade stainless steel for durability and precision grip.',
        highlights: ['316L stainless steel', 'Tungsten carbide inserts', 'Autoclavable', 'Ergonomic handles'],
      },
      {
        name: 'Surgical Scissors',
        desc: 'Sharp, durable surgical scissors for dissection, cutting, and tissue handling in general, cardiovascular, and laparoscopic procedures.',
        highlights: ['Curved & straight options', 'Micro-serrated blades', 'Corrosion-resistant', 'Multiple sizes'],
      },
      {
        name: 'Retractors & Dilators',
        desc: 'Wound retractors and tissue dilators designed to provide optimal surgical exposure with minimal tissue trauma.',
        highlights: ['Self-retaining options', 'Malleable blades', 'Adjustable depth', 'Lightweight alloy'],
      },
      {
        name: 'Laparoscopic Instrument Set',
        desc: 'Complete laparoscopic instrument sets including graspers, dissectors, scissors, and irrigators designed for minimally invasive procedures.',
        highlights: ['5mm & 10mm options', 'Insulated shaft', 'Reusable design', 'HD camera compatible'],
      },
    ],
    color: 'from-orange-600/20 to-orange-900/10',
    border: 'border-orange-500/20',
    tag: '#surgical',
  },
  {
    id: 'wound',
    emoji: '🩹',
    title: 'Wound Care Products',
    subtitle: 'Advanced Wound Management',
    description:
      'Advanced wound dressing solutions from TOP Corporation designed to optimize the wound healing environment, reduce infection risk, and improve patient outcomes across acute and chronic wound care settings.',
    products: [
      {
        name: 'Hydrocolloid Wound Dressings',
        desc: 'Occlusive hydrocolloid dressings that create a moist wound environment conducive to autolytic debridement and accelerated healing.',
        highlights: ['Moist wound healing', 'Waterproof outer layer', '7-day wear time', 'Multiple sizes'],
      },
      {
        name: 'Foam Dressings — Absorbent',
        desc: 'High-absorbency foam dressings for moderately to highly exuding wounds including pressure ulcers, leg ulcers, and surgical wounds.',
        highlights: ['Super-absorbent core', 'Silicone border option', 'Reduces maceration', 'Breathable backing'],
      },
      {
        name: 'Antimicrobial Silver Dressings',
        desc: 'Silver-containing wound dressings that provide broad-spectrum antimicrobial activity against bacteria, fungi, and biofilm-forming organisms.',
        highlights: ['Ionic silver release', 'Biofilm management', '48–72 hr dwell time', 'Reduces malodour'],
      },
      {
        name: 'Transparent Film Dressings',
        desc: 'Semi-permeable transparent films for superficial wounds, IV site protection, and secondary dressings — providing visual monitoring without removal.',
        highlights: ['Waterproof & breathable', 'Easy application', 'See-through monitoring', 'Non-traumatic removal'],
      },
    ],
    color: 'from-red-600/20 to-red-900/10',
    border: 'border-red-500/20',
    tag: '#wound',
  },
  {
    id: 'diagnostic',
    emoji: '🩺',
    title: 'Diagnostic Instruments',
    subtitle: 'Accurate Diagnostic Tools',
    description:
      'Reliable diagnostic instruments crafted by TOP Corporation to support accurate clinical assessment and patient monitoring across diverse healthcare settings.',
    products: [
      {
        name: 'Blood Pressure Monitoring Cuffs',
        desc: 'Latex-free aneroid and electronic blood pressure measurement cuffs in neonatal, pediatric, adult, and bariatric sizes.',
        highlights: ['Latex-free', 'Multiple patient sizes', 'D-ring cuff design', 'Calibration certified'],
      },
      {
        name: 'Stethoscopes — Clinical Range',
        desc: 'High-acoustic stethoscopes for auscultation of heart, lung, and bowel sounds with dual-head chest pieces.',
        highlights: ['Dual diaphragm/bell', 'High-acoustic tubing', 'Comfortable earpieces', 'Multiple colours'],
      },
      {
        name: 'Peak Flow Meters',
        desc: 'Portable peak expiratory flow meters for asthma monitoring and respiratory assessment in clinic and home settings.',
        highlights: ['Adult & pediatric', 'ATS/ERS scale', 'Disposable mouthpiece', 'Colour-coded zones'],
      },
      {
        name: 'Diagnostic Sets — ENT & Ophthalmology',
        desc: 'Complete ENT and ophthalmic diagnostic sets including otoscopes, ophthalmoscopes, and illuminated tongue depressors.',
        highlights: ['LED illumination', 'Rechargeable handle', 'Multiple specula', 'Durable carry case'],
      },
    ],
    color: 'from-cyan-600/20 to-cyan-900/10',
    border: 'border-cyan-500/20',
    tag: '#diagnostic',
  },
]

export default function ProductsPage() {
  return (
    <>
      {/* Page Header */}
      <section className="relative pt-32 pb-16 overflow-hidden bg-navy-950">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <ParticleCanvas />
        <div className="absolute inset-0 glow-blue pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="tag-badge mb-4 inline-block">Product Portfolio</div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-5">
            Medical Devices by
            <span className="text-gold-gradient"> TOP Corporation, Japan</span>
          </h1>
          <p className="text-slate-300 text-lg max-w-3xl mx-auto mb-8">
            Exclusively imported and distributed in India by Phoenix Medtech India Pvt Ltd.
            Explore our comprehensive range of precision-engineered medical devices
            certified to international standards.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map(cat => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className="glass px-4 py-2 rounded-full text-sm text-slate-300 hover:text-gold-300 border border-navy-600/30 hover:border-gold-500/30 transition-all"
              >
                {cat.emoji} {cat.title.split(' ')[0]} {cat.title.split(' ')[1] || ''}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Partner strip */}
      <div className="bg-navy-900/70 border-y border-navy-700/40 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-slate-400 text-sm">Manufactured by:</span>
            <span className="text-white font-semibold">TOP Corporation, Tokyo, Japan</span>
            <span className="tag-badge">Est. 1940</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-slate-400 text-sm">Imported exclusively by:</span>
            <span className="text-gold-300 font-semibold">Phoenix Medtech India Pvt Ltd</span>
          </div>
        </div>
      </div>

      {/* Product Categories */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {categories.map((cat, ci) => (
          <section key={cat.id} id={cat.id} className="scroll-mt-24">
            {/* Category Header */}
            <div className={`glass rounded-2xl p-8 mb-8 bg-gradient-to-br ${cat.color} border ${cat.border}`}>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
                <div className="text-5xl">{cat.emoji}</div>
                <div>
                  <p className="tag-badge mb-1">{cat.subtitle}</p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">{cat.title}</h2>
                </div>
              </div>
              <p className="text-slate-300 leading-relaxed">{cat.description}</p>
            </div>

            {/* Products Grid */}
            <div className="grid sm:grid-cols-2 gap-5">
              {cat.products.map((product, pi) => (
                <div
                  key={pi}
                  className="glass card-3d rounded-xl p-6 border border-navy-600/30 hover:border-gold-500/25 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-white text-base leading-snug pr-3">{product.name}</h3>
                    <span className="text-navy-500/40 font-mono text-xs shrink-0 mt-0.5">{String(pi + 1).padStart(2,'0')}</span>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">{product.desc}</p>
                  <ul className="space-y-1.5">
                    {product.highlights.map((h, hi) => (
                      <li key={hi} className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle size={12} className="text-gold-400 shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Enquire for this category */}
            <div className="mt-6 flex flex-col sm:flex-row gap-4 items-center justify-between glass-gold rounded-xl p-4 border border-gold-500/15">
              <div>
                <p className="text-white text-sm font-medium">Interested in {cat.title}?</p>
                <p className="text-slate-400 text-xs">Request pricing, samples, or product specifications</p>
              </div>
              <Link
                href={`/contact?product=${encodeURIComponent(cat.title)}`}
                className="btn-primary px-5 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap flex items-center gap-2 shrink-0"
              >
                Enquire Now <ArrowRight size={14} />
              </Link>
            </div>
          </section>
        ))}
      </div>

      {/* CTA */}
      <section className="py-16 bg-navy-900/50 border-t border-navy-700/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl font-bold text-white mb-4">
            Need a Custom Product Quotation?
          </h2>
          <p className="text-slate-300 mb-8">
            Contact our B2B sales team for bulk pricing, hospital procurement support,
            and distributor partnership enquiries.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary px-8 py-3.5 rounded-xl font-semibold flex items-center gap-2 justify-center">
              Send Enquiry <ArrowRight size={16} />
            </Link>
            <a
              href="https://www.top-tokyo.co.jp/english/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline px-8 py-3.5 rounded-xl font-semibold flex items-center gap-2 justify-center"
            >
              Manufacturer Website <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
