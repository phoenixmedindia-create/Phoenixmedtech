export default function PrivacyPage() {
  return (
    <section className="pt-32 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-bold text-white mb-8">Privacy Policy</h1>
        <div className="glass rounded-2xl p-8 border border-navy-600/30 prose prose-invert prose-sm max-w-none">
          <p className="text-slate-300 leading-relaxed mb-4">
            <strong className="text-white">Phoenix Medtech India Pvt Ltd</strong> is committed to protecting your privacy.
            This policy explains how we collect, use, and safeguard your personal information when you visit our website
            or contact us for business enquiries.
          </p>
          <h2 className="text-white font-semibold text-lg mt-6 mb-3">Information We Collect</h2>
          <p className="text-slate-400 leading-relaxed mb-4">
            We collect information you provide directly, such as name, organization, email, phone number,
            and enquiry details when you submit our contact form. We do not collect sensitive personal data.
          </p>
          <h2 className="text-white font-semibold text-lg mt-6 mb-3">How We Use Your Information</h2>
          <p className="text-slate-400 leading-relaxed mb-4">
            Your information is used solely to respond to your business enquiries, provide product information,
            and facilitate B2B transactions. We do not sell or share your data with third parties.
          </p>
          <h2 className="text-white font-semibold text-lg mt-6 mb-3">Contact</h2>
          <p className="text-slate-400 leading-relaxed">
            For privacy-related queries, contact us at{' '}
            <a href="mailto:info@phoenixmedtech.in" className="text-gold-400 hover:text-gold-300">
              info@phoenixmedtech.in
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
