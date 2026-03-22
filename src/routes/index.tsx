import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: WAMSWorksHome,
})

function WAMSWorksHome() {
  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200">
      <Nav />
      <HeroSection />
      <ServicesSection />
      <CCTVSection />
      <AlarmSection />
      <VinylSection />
      <SignageSection />
      <WhyUsSection />
      <ContactSection />
      <Footer />
    </div>
  )
}

/* ─── Navigation ─────────────────────────────────────────────────────────── */
function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0f172a]/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#2477c6] flex items-center justify-center font-black text-white text-sm">
            WW
          </div>
          <div>
            <span className="font-bold text-white text-lg leading-none block">WAMS WORKS</span>
            <span className="text-xs text-slate-400 font-medium tracking-widest uppercase">Est. 2020</span>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {['Services', 'CCTV', 'Alarm', 'Vinyl', 'Signage', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 bg-[#2477c6] hover:bg-[#1d68b0] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
        >
          Get a Quote
        </a>
      </div>
    </nav>
  )
}

/* ─── Hero ───────────────────────────────────────────────────────────────── */
function HeroSection() {
  return (
    <section className="relative pt-32 pb-24 px-6 overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#2477c6]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-[#2477c6]/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-[#2477c6]/15 border border-[#2477c6]/30 text-[#60a5fa] text-sm font-medium px-4 py-2 rounded-full mb-8">
          <span className="w-2 h-2 rounded-full bg-[#60a5fa] animate-pulse" />
          Professional Services Since 2020
        </div>

        <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
          Security &amp; Style{' '}
          <span className="gradient-text">Solutions</span>
        </h1>

        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          From advanced CCTV and alarm systems to custom vinyl wraps and professional signage — WAMS WORKS delivers expert installations across Cape Town.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="w-full sm:w-auto bg-[#2477c6] hover:bg-[#1d68b0] text-white font-bold px-8 py-4 rounded-xl text-base transition-all duration-300 hover:shadow-lg hover:shadow-[#2477c6]/30"
          >
            Schedule a Consultation
          </a>
          <a
            href="#services"
            className="w-full sm:w-auto border border-white/20 hover:border-white/40 text-white font-semibold px-8 py-4 rounded-xl text-base transition-all duration-300 hover:bg-white/5"
          >
            Explore Services
          </a>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: '5+', label: 'Years Experience' },
            { value: '200+', label: 'Installations Done' },
            { value: '4', label: 'Service Categories' },
            { value: '24/7', label: 'Remote Monitoring' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white/5 rounded-2xl p-5 border border-white/10">
              <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
              <div className="text-sm text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Services Overview ───────────────────────────────────────────────────── */
function ServicesSection() {
  const services = [
    {
      icon: '📹',
      title: 'CCTV Installations',
      desc: 'Expert CCTV installation for enhanced security and peace of mind with 24/7 remote monitoring.',
      href: '#cctv',
    },
    {
      icon: '🔔',
      title: 'Alarm Systems',
      desc: 'Advanced alarm systems designed for maximum protection and convenience.',
      href: '#alarm',
    },
    {
      icon: '🎨',
      title: 'Vinyl Applications',
      desc: 'Custom vinyl applications for vehicles, kitchens, and homes showcasing your style.',
      href: '#vinyl',
    },
    {
      icon: '🪧',
      title: 'Signage',
      desc: 'Professional signage for businesses of all sizes with custom designs and quality finishes.',
      href: '#signage',
    },
  ]

  return (
    <section id="services" className="py-20 px-6 bg-[#0a1628]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-[#60a5fa] font-semibold text-sm uppercase tracking-widest mb-3">What We Offer</p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Our Services</h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Comprehensive solutions for security, aesthetics, and branding — all under one roof.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s) => (
            <a
              key={s.title}
              href={s.href}
              className="card-hover group bg-[#162032] border border-white/10 hover:border-[#2477c6]/50 rounded-2xl p-7 block"
            >
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="text-lg font-bold text-white mb-3 group-hover:text-[#60a5fa] transition-colors">
                {s.title}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">{s.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── CCTV Section ───────────────────────────────────────────────────────── */
function CCTVSection() {
  const features = [
    { icon: '👁️', title: 'Comprehensive Coverage', desc: 'Full surveillance across all entry points and key areas.' },
    { icon: '📱', title: 'User-Friendly Interface', desc: 'Monitor from any device with our simple remote access app.' },
    { icon: '🕐', title: '24/7 Remote Monitoring', desc: 'Round-the-clock security with instant mobile alerts.' },
    { icon: '🤖', title: 'Facial Recognition', desc: 'Advanced AI-powered facial recognition for enhanced access control.' },
    { icon: '🔏', title: 'Fingerprint Scanning', desc: 'Biometric fingerprint scanning for secure access management.' },
  ]

  return (
    <section id="cctv" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-[#60a5fa] font-semibold text-sm uppercase tracking-widest mb-3">Security</p>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
              CCTV<br />
              <span className="gradient-text">Installations</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-10">
              Expert CCTV installation for enhanced security and peace of mind. Our professional team designs and installs tailored surveillance systems for homes, businesses, and commercial properties across Cape Town.
            </p>
            <a
              href="#contact"
              className="inline-flex bg-[#2477c6] hover:bg-[#1d68b0] text-white font-bold px-7 py-3.5 rounded-xl transition-colors"
            >
              Request a Quote
            </a>
          </div>

          <div className="space-y-4">
            {features.map((f) => (
              <div
                key={f.title}
                className="flex items-start gap-4 bg-[#162032] border border-white/10 rounded-xl p-5"
              >
                <span className="text-2xl flex-shrink-0">{f.icon}</span>
                <div>
                  <h4 className="font-semibold text-white mb-1">{f.title}</h4>
                  <p className="text-sm text-slate-400">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Alarm Section ──────────────────────────────────────────────────────── */
function AlarmSection() {
  const features = [
    { icon: '🚨', title: 'Instant Alerts', desc: 'Immediate notifications to your phone and monitoring center.' },
    { icon: '🔒', title: 'Smart Integration', desc: 'Integrates seamlessly with existing smart home systems.' },
    { icon: '🛡️', title: 'Perimeter Protection', desc: 'Motion sensors, door/window contacts, and glass-break detectors.' },
    { icon: '⚡', title: 'Backup Power', desc: 'Battery backup ensures protection even during load-shedding.' },
    { icon: '🔧', title: 'Professional Setup', desc: 'Expert installation with full on-site training and support.' },
  ]

  return (
    <section id="alarm" className="py-24 px-6 bg-[#0a1628]">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 space-y-4">
            {features.map((f) => (
              <div
                key={f.title}
                className="flex items-start gap-4 bg-[#162032] border border-white/10 rounded-xl p-5"
              >
                <span className="text-2xl flex-shrink-0">{f.icon}</span>
                <div>
                  <h4 className="font-semibold text-white mb-1">{f.title}</h4>
                  <p className="text-sm text-slate-400">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="order-1 md:order-2">
            <p className="text-[#60a5fa] font-semibold text-sm uppercase tracking-widest mb-3">Protection</p>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
              Alarm<br />
              <span className="gradient-text">Systems</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-10">
              Advanced alarm systems designed for maximum protection and convenience. Whether you need a basic burglar alarm or a fully integrated smart security system, we have the right solution for you.
            </p>
            <a
              href="#contact"
              className="inline-flex bg-[#2477c6] hover:bg-[#1d68b0] text-white font-bold px-7 py-3.5 rounded-xl transition-colors"
            >
              Get Your Estimate
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Vinyl Section ──────────────────────────────────────────────────────── */
function VinylSection() {
  const applications = [
    'Kitchen Wraps',
    'Table Tops',
    'Counter Tops',
    'Cupboard Doors',
    'Kitchen Appliances',
    'Fridge Wraps',
    'Vehicle Wraps',
    'Wall Wraps',
  ]

  return (
    <section id="vinyl" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-[#60a5fa] font-semibold text-sm uppercase tracking-widest mb-3">Aesthetics</p>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
              Vinyl<br />
              <span className="gradient-text">Applications</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-6">
              Custom vinyl applications for vehicles and homes, showcasing your style. Kitchen vinyl wrapping gives a smooth, clean finish while keeping costs low — transforming any space without a full renovation.
            </p>
            <p className="text-slate-400 leading-relaxed mb-10">
              Our premium vinyl films are durable, easy to maintain, and available in hundreds of colours, patterns, and textures.
            </p>

            <div className="grid grid-cols-2 gap-3 mb-10">
              {applications.map((app) => (
                <div
                  key={app}
                  className="flex items-center gap-2 text-sm text-slate-300 bg-[#162032] border border-white/10 rounded-lg px-4 py-2.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2477c6] flex-shrink-0" />
                  {app}
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex bg-[#2477c6] hover:bg-[#1d68b0] text-white font-bold px-7 py-3.5 rounded-xl transition-colors"
            >
              Explore Service Packages
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { bg: 'bg-gradient-to-br from-slate-700 to-slate-800', label: 'Kitchen Wraps' },
              { bg: 'bg-gradient-to-br from-blue-900 to-slate-800', label: 'Vehicle Wraps' },
              { bg: 'bg-gradient-to-br from-slate-800 to-slate-900', label: 'Counter Tops' },
              { bg: 'bg-gradient-to-br from-slate-600 to-slate-700', label: 'Cupboard Doors' },
            ].map((item) => (
              <div
                key={item.label}
                className={`${item.bg} rounded-2xl aspect-square flex items-end p-4 border border-white/10`}
              >
                <span className="text-xs font-semibold text-white/70 bg-black/40 px-3 py-1.5 rounded-lg">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Signage Section ────────────────────────────────────────────────────── */
function SignageSection() {
  const features = [
    { icon: '✏️', title: 'Custom Designs', desc: 'Unique designs tailored to your brand identity and requirements.' },
    { icon: '🏆', title: 'Premium Materials', desc: 'High-quality materials and finishes built to last.' },
    { icon: '🔩', title: 'Expert Installation', desc: 'Professional installation for maximum durability and impact.' },
    { icon: '🚗', title: 'Vehicle Branding', desc: 'Custom designs for every vehicle, turning them into moving billboards.' },
    { icon: '🏢', title: 'Business Signage', desc: 'Professional signage for businesses of all sizes.' },
    { icon: '🎯', title: 'Flexible Options', desc: 'A range of sizes, formats, and materials to suit any budget.' },
  ]

  return (
    <section id="signage" className="py-24 px-6 bg-[#0a1628]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-[#60a5fa] font-semibold text-sm uppercase tracking-widest mb-3">Branding</p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Professional <span className="gradient-text">Signage</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-lg">
            Professional signage for businesses of all sizes — custom designs for every vehicle, high-quality materials, and expert installation for durability.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {features.map((f) => (
            <div
              key={f.title}
              className="card-hover bg-[#162032] border border-white/10 hover:border-[#2477c6]/40 rounded-2xl p-6"
            >
              <div className="text-3xl mb-4">{f.icon}</div>
              <h4 className="font-bold text-white mb-2">{f.title}</h4>
              <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="#contact"
            className="inline-flex bg-[#2477c6] hover:bg-[#1d68b0] text-white font-bold px-8 py-4 rounded-xl transition-colors"
          >
            Request a Quote
          </a>
        </div>
      </div>
    </section>
  )
}

/* ─── Why Us Section ─────────────────────────────────────────────────────── */
function WhyUsSection() {
  const reasons = [
    {
      icon: '⭐',
      title: 'Quality Guaranteed',
      desc: 'We use only premium-grade equipment and materials for lasting results.',
    },
    {
      icon: '🗓️',
      title: 'Flexible Scheduling',
      desc: 'We work around your availability — weekday, weekend, or after hours.',
    },
    {
      icon: '💬',
      title: 'Expert Advice',
      desc: 'Free consultations to help you choose the right solution for your needs and budget.',
    },
    {
      icon: '📍',
      title: 'Cape Town Based',
      desc: 'Locally owned and operated in Maitland, Cape Town — fast response times guaranteed.',
    },
  ]

  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="rounded-3xl bg-gradient-to-br from-[#162032] to-[#1a2d4a] border border-[#2477c6]/20 p-10 md:p-16">
          <div className="text-center mb-14">
            <p className="text-[#60a5fa] font-semibold text-sm uppercase tracking-widest mb-3">Our Commitment</p>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Why Choose WAMS WORKS?</h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              Since 2020, we have been delivering trusted, professional services to homes and businesses across Cape Town.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {reasons.map((r) => (
              <div key={r.title} className="text-center">
                <div className="text-5xl mb-5">{r.icon}</div>
                <h4 className="font-bold text-white text-lg mb-3">{r.title}</h4>
                <p className="text-sm text-slate-400 leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Contact Section ────────────────────────────────────────────────────── */
function ContactSection() {
  return (
    <section id="contact" className="py-24 px-6 bg-[#0a1628]">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-[#60a5fa] font-semibold text-sm uppercase tracking-widest mb-3">Contact</p>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
              We'd Love to<br />
              <span className="gradient-text">Hear From You!</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-10">
              Ready to get started? Reach out for a free consultation or quote. Our team is here to help you find the perfect solution.
            </p>

            <div className="space-y-5">
              <ContactDetail
                icon="📧"
                label="Email"
                value="Wakeem.seat88@gmail.com"
                href="mailto:Wakeem.seat88@gmail.com"
              />
              <ContactDetail
                icon="📞"
                label="Phone"
                value="084 464 5363"
                href="tel:0844645363"
              />
              <ContactDetail
                icon="📍"
                label="Address"
                value="12 Highclere Street, Maitland, Cape Town"
                href="https://maps.google.com/?q=12+Highclere+Street+Maitland+Cape+Town"
              />
            </div>
          </div>

          <div className="bg-[#162032] border border-white/10 rounded-3xl p-8 md:p-10">
            <h3 className="text-2xl font-bold text-white mb-8">Get in Touch</h3>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="space-y-5"
            >
              <div className="grid grid-cols-2 gap-4">
                <FormField label="First Name" id="firstName" placeholder="John" />
                <FormField label="Last Name" id="lastName" placeholder="Doe" />
              </div>
              <FormField label="Email Address" id="email" type="email" placeholder="john@example.com" />
              <FormField label="Phone Number" id="phone" type="tel" placeholder="082 000 0000" />
              <div>
                <label htmlFor="service" className="block text-sm font-medium text-slate-300 mb-2">
                  Service Interested In
                </label>
                <select
                  id="service"
                  className="w-full bg-[#0f172a] border border-white/15 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-[#2477c6] transition-colors"
                >
                  <option value="">Select a service</option>
                  <option>CCTV Installation</option>
                  <option>Alarm System</option>
                  <option>Vinyl Application</option>
                  <option>Signage</option>
                  <option>Multiple Services</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Tell us about your project..."
                  className="w-full bg-[#0f172a] border border-white/15 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-[#2477c6] transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#2477c6] hover:bg-[#1d68b0] text-white font-bold py-4 rounded-xl transition-colors text-base"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactDetail({
  icon,
  label,
  value,
  href,
}: {
  icon: string
  label: string
  value: string
  href: string
}) {
  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      className="flex items-start gap-4 group"
    >
      <div className="w-12 h-12 rounded-xl bg-[#2477c6]/15 border border-[#2477c6]/30 flex items-center justify-center text-xl flex-shrink-0">
        {icon}
      </div>
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-0.5">{label}</p>
        <p className="text-slate-200 font-medium group-hover:text-[#60a5fa] transition-colors">{value}</p>
      </div>
    </a>
  )
}

function FormField({
  label,
  id,
  type = 'text',
  placeholder,
}: {
  label: string
  id: string
  type?: string
  placeholder: string
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-300 mb-2">
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        className="w-full bg-[#0f172a] border border-white/15 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-[#2477c6] transition-colors placeholder:text-slate-600"
      />
    </div>
  )
}

/* ─── Footer ─────────────────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="bg-[#060d1a] border-t border-white/10 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-[#2477c6] flex items-center justify-center font-black text-white text-xs">
                WW
              </div>
              <div>
                <span className="font-bold text-white leading-none block">WAMS WORKS</span>
                <span className="text-xs text-slate-500 font-medium tracking-widest uppercase">Est. 2020</span>
              </div>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              Professional security, vinyl, and signage services for homes and businesses across Cape Town.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-widest">Services</h4>
            <ul className="space-y-2">
              {['CCTV Installations', 'Alarm Systems', 'Vinyl Applications', 'Signage'].map((s) => (
                <li key={s}>
                  <a
                    href={`#${s.split(' ')[0].toLowerCase()}`}
                    className="text-sm text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-widest">Contact</h4>
            <ul className="space-y-3">
              <li className="text-sm text-slate-500">
                <span className="text-slate-400">Email: </span>
                <a href="mailto:Wakeem.seat88@gmail.com" className="hover:text-slate-300 transition-colors">
                  Wakeem.seat88@gmail.com
                </a>
              </li>
              <li className="text-sm text-slate-500">
                <span className="text-slate-400">Phone: </span>
                <a href="tel:0844645363" className="hover:text-slate-300 transition-colors">
                  084 464 5363
                </a>
              </li>
              <li className="text-sm text-slate-500">
                <span className="text-slate-400">Address: </span>
                12 Highclere Street, Maitland, Cape Town
              </li>
            </ul>
          </div>
        </div>

        <div className="section-divider mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-600">
            © {new Date().getFullYear()} WAMS WORKS. All rights reserved.
          </p>
          <p className="text-sm text-slate-600">Est. 2020 · Cape Town, South Africa</p>
        </div>
      </div>
    </footer>
  )
}
