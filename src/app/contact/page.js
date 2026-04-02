'use client'
import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, CheckCircle, Send, ExternalLink } from 'lucide-react'
import ParticleCanvas from '@/components/ParticleCanvas'

const productOptions = [
  'Syringes & Injection Systems',
  'Pain Management Devices',
  'Enteral Feeding Systems',
  'Ophthalmic Instruments',
  'Surgical Instruments',
  'Wound Care Products',
  'Diagnostic Instruments',
  'General Enquiry',
]

const enquiryTypes = [
  'Product Information / Specifications',
  'Bulk Purchase / Institutional Supply',
  'Distributorship / Partnership',
  'Sample Request',
  'Pricing & Quotation',
  'Technical Support',
  'Regulatory / Documentation',
  'Other',
]

const contactInfo = [
  {
    icon: MapPin,
    title: 'Registered Office',
    lines: ['Phoenix Medtech India Pvt Ltd', '[Address Line 1]', '[City, State – PIN Code]', 'India'],
  },
  {
    icon: Phone,
    title: 'Phone / WhatsApp',
    lines: ['+91 99999 99999', '+91 88888 88888'],
    link: 'tel:+919999999999',
  },
  {
    icon: Mail,
    title: 'Email',
    lines: ['info@phoenixmedtech.in', 'sales@phoenixmedtech.in'],
    link: 'mailto:info@phoenixmedtech.in',
  },
  {
    icon: Clock,
    title: 'Business Hours',
    lines: ['Monday – Saturday', '9:00 AM – 6:00 PM IST'],
  },
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    designation: '',
    email: '',
    phone: '',
    city: '',
    product: '',
    enquiryType: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // In production, integrate with a backend / email service
    setSubmitted(true)
  }

  return (
    <>
      {/* Header */}
      <section className="relative pt-32 pb-16 overflow-hidden bg-navy-950">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <ParticleCanvas />
        <div className="absolute inset-0 glow-blue pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="tag-badge mb-4 inline-block">Get In Touch</div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-5">
            Partner with
            <span className="text-gold-gradient"> Phoenix Medtech</span>
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            Contact our B2B sales and support team for product enquiries,
            bulk pricing, distributor partnerships, or technical support.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Contact Info Sidebar */}
            <div className="space-y-5">
              {contactInfo.map((info, i) => (
                <div key={i} className="glass rounded-2xl p-5 border border-navy-600/30 card-3d">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-navy-700/60 border border-gold-500/20 flex items-center justify-center shrink-0">
                      <info.icon size={18} className="text-gold-400" />
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm mb-1">{info.title}</p>
                      {info.lines.map((line, li) => (
                        info.link && li === 0 ? (
                          <a key={li} href={info.link} className="text-slate-400 text-sm hover:text-gold-300 transition-colors block">{line}</a>
                        ) : (
                          <p key={li} className="text-slate-400 text-sm">{line}</p>
                        )
                      ))}
                    </div>
                  </div>
                </div>
              ))}

              {/* Manufacturer Link */}
              <div className="glass-gold rounded-2xl p-5 border border-gold-500/20">
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">Products by</p>
                <p className="text-white font-semibold mb-1">TOP Corporation</p>
                <p className="text-slate-400 text-xs mb-3">Tokyo, Japan — Est. 1940</p>
                <a
                  href="https://www.top-tokyo.co.jp/english/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold-400 text-sm flex items-center gap-1.5 hover:text-gold-300 transition-colors"
                >
                  Visit Manufacturer <ExternalLink size={12} />
                </a>
              </div>

              {/* Quick response note */}
              <div className="glass rounded-xl p-4 border border-navy-600/20">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-green-400 text-xs font-semibold">Fast Response</span>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed">
                  We typically respond to all enquiries within <strong className="text-white">4 business hours</strong>.
                  For urgent requirements, please call directly.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div className="glass rounded-2xl p-12 border border-green-500/30 flex flex-col items-center justify-center text-center h-full">
                  <div className="w-16 h-16 rounded-full bg-green-500/20 border border-green-500/40 flex items-center justify-center mb-6">
                    <CheckCircle size={32} className="text-green-400" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-white mb-3">
                    Enquiry Received!
                  </h2>
                  <p className="text-slate-300 mb-2">
                    Thank you for reaching out to Phoenix Medtech India Pvt Ltd.
                  </p>
                  <p className="text-slate-400 text-sm mb-8">
                    Our B2B sales team will respond to your enquiry within 4 business hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-outline px-6 py-2.5 rounded-xl text-sm font-semibold"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 border border-navy-600/30">
                  <h2 className="font-display text-xl font-bold text-white mb-6 pb-4 border-b border-navy-700/50">
                    Send Us an Enquiry
                  </h2>

                  <div className="grid sm:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label className="block text-slate-400 text-xs mb-1.5 uppercase tracking-wide">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Dr. / Mr. / Ms."
                        className="w-full bg-navy-800/80 border border-navy-600/50 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-gold-500/60 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-xs mb-1.5 uppercase tracking-wide">Organization / Hospital *</label>
                      <input
                        type="text"
                        name="organization"
                        required
                        value={formData.organization}
                        onChange={handleChange}
                        placeholder="Hospital / Clinic / Distributor name"
                        className="w-full bg-navy-800/80 border border-navy-600/50 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-gold-500/60 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-xs mb-1.5 uppercase tracking-wide">Designation</label>
                      <input
                        type="text"
                        name="designation"
                        value={formData.designation}
                        onChange={handleChange}
                        placeholder="e.g. Procurement Manager / Doctor"
                        className="w-full bg-navy-800/80 border border-navy-600/50 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-gold-500/60 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-xs mb-1.5 uppercase tracking-wide">City / State</label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        placeholder="Mumbai, Maharashtra"
                        className="w-full bg-navy-800/80 border border-navy-600/50 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-gold-500/60 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-xs mb-1.5 uppercase tracking-wide">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="w-full bg-navy-800/80 border border-navy-600/50 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-gold-500/60 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-xs mb-1.5 uppercase tracking-wide">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full bg-navy-800/80 border border-navy-600/50 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-gold-500/60 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-xs mb-1.5 uppercase tracking-wide">Product Category *</label>
                      <select
                        name="product"
                        required
                        value={formData.product}
                        onChange={handleChange}
                        className="w-full bg-navy-800/80 border border-navy-600/50 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-500/60 transition-colors appearance-none"
                      >
                        <option value="" className="bg-navy-800">Select a product category</option>
                        {productOptions.map(opt => (
                          <option key={opt} value={opt} className="bg-navy-800">{opt}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-slate-400 text-xs mb-1.5 uppercase tracking-wide">Enquiry Type *</label>
                      <select
                        name="enquiryType"
                        required
                        value={formData.enquiryType}
                        onChange={handleChange}
                        className="w-full bg-navy-800/80 border border-navy-600/50 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-500/60 transition-colors appearance-none"
                      >
                        <option value="" className="bg-navy-800">Select enquiry type</option>
                        {enquiryTypes.map(opt => (
                          <option key={opt} value={opt} className="bg-navy-800">{opt}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="block text-slate-400 text-xs mb-1.5 uppercase tracking-wide">
                      Message / Requirements *
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Describe your requirements — product specifications, quantities, intended use, etc."
                      className="w-full bg-navy-800/80 border border-navy-600/50 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-gold-500/60 transition-colors resize-none"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                    <p className="text-slate-500 text-xs">
                      * Required fields. We respect your privacy and never share your data.
                    </p>
                    <button
                      type="submit"
                      className="btn-primary px-8 py-3.5 rounded-xl font-semibold flex items-center gap-2 whitespace-nowrap"
                    >
                      <Send size={15} />
                      Send Enquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* B2B Partners types */}
      <section className="py-16 bg-navy-900/50 border-t border-navy-700/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display text-2xl font-bold text-white mb-3">We Serve</h2>
            <p className="text-slate-400 text-sm">Phoenix Medtech India partners with all segments of India's healthcare ecosystem</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: '🏥', title: 'Hospitals & Health Systems', desc: 'Government, private, and corporate hospital chains' },
              { icon: '🏪', title: 'Medical Distributors', desc: 'Regional and national medical device distributors' },
              { icon: '🩺', title: 'Specialist Clinics', desc: 'Pain clinics, ophthalmic centres, nursing homes' },
              { icon: '🎓', title: 'Medical Institutions', desc: 'Medical colleges, research institutes, labs' },
            ].map((item, i) => (
              <div key={i} className="glass rounded-2xl p-5 border border-navy-600/30 card-3d text-center">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-semibold text-white text-sm mb-1">{item.title}</h3>
                <p className="text-slate-400 text-xs">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
