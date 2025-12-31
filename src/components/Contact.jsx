import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <section
      id="kapcsolat"
      className="relative py-24 md:py-32 bg-gradient-to-br from-cream-300 via-cream-200 to-cream-100 overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 right-1/4 w-96 h-96 bg-sage-100/40 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-terracotta-100/30 rounded-full blur-3xl" />

        {/* Decorative pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000000' fill-opacity='1' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="section-container relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="reveal inline-block px-4 py-2 bg-white/60 text-bark-600 font-body text-sm font-medium rounded-full mb-6 backdrop-blur-sm">
            Lépjen kapcsolatba velünk
          </span>
          <h2 className="reveal font-display text-display-md md:text-display-lg text-bark-900 mb-6">
            [Kapcsolat]
          </h2>
          <p className="reveal font-body text-lg text-bark-500 max-w-xl mx-auto">
            Írjon nekünk és 24 órán belül felvesszük Önnel a kapcsolatot.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact form */}
          <div className="reveal">
            <div className="bg-white rounded-3xl shadow-soft-lg p-8 md:p-10">
              <form
                method="POST"
                action="https://formsubmit.co/ccc6f8f3c2db9c4242e9ee11227af89b"
              >
                <div className="space-y-6">
                  {/* Name field */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block font-body text-sm font-medium text-bark-700 mb-2"
                    >
                      Teljes név
                    </label>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-cream-50 border border-cream-300 rounded-xl font-body text-bark-800 placeholder-bark-400 focus:outline-none focus:ring-2 focus:ring-sage-400 focus:border-transparent transition-all"
                      placeholder="Az Ön neve"
                    />
                  </div>

                  {/* Email field */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block font-body text-sm font-medium text-bark-700 mb-2"
                    >
                      Email cím
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-cream-50 border border-cream-300 rounded-xl font-body text-bark-800 placeholder-bark-400 focus:outline-none focus:ring-2 focus:ring-sage-400 focus:border-transparent transition-all"
                      placeholder="pelda@email.hu"
                    />
                  </div>

                  {/* Phone field */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="block font-body text-sm font-medium text-bark-700 mb-2"
                    >
                      Telefonszám
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      id="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-cream-50 border border-cream-300 rounded-xl font-body text-bark-800 placeholder-bark-400 focus:outline-none focus:ring-2 focus:ring-sage-400 focus:border-transparent transition-all"
                      placeholder="+36 XX XXX XXXX"
                    />
                  </div>

                  {/* Message field */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block font-body text-sm font-medium text-bark-700 mb-2"
                    >
                      Miben vár segítséget?
                    </label>
                    <textarea
                      name="message"
                      id="message"
                      rows="4"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-cream-50 border border-cream-300 rounded-xl font-body text-bark-800 placeholder-bark-400 focus:outline-none focus:ring-2 focus:ring-sage-400 focus:border-transparent transition-all resize-none"
                      placeholder="Írja le röviden, miben segíthetünk..."
                    />
                  </div>

                  {/* Hidden FormSubmit fields */}
                  <input type="hidden" name="_next" value="https://budamental.hu/email.html" />
                  <input type="hidden" name="_subject" value="Új jelentkező!" />
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="text" name="_honey" style={{ display: 'none' }} />

                  {/* Submit button */}
                  <button type="submit" className="btn-primary w-full text-lg">
                    Küldés
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Office info and map */}
          <div className="reveal space-y-8">
            {/* Office info card */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-soft p-8">
              <h3 className="font-display text-2xl text-sage-600 mb-4">
                BudaMentál Pszichológiai Tanácsadó
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-sage-100 rounded-xl flex items-center justify-center">
                    <svg className="w-5 h-5 text-sage-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-body font-semibold text-bark-700 mb-1">Cím</h4>
                    <p className="font-body text-bark-500">
                      1015 Budapest,<br />
                      Széna tér 7. 1. emelet 2.<br />
                      <span className="text-sm text-bark-400">(6-os kapucsengő)</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-sage-100 rounded-xl flex items-center justify-center">
                    <svg className="w-5 h-5 text-sage-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-body font-semibold text-bark-700 mb-1">Válaszidő</h4>
                    <p className="font-body text-bark-500">
                      Jelentkezését 24 órán belül megválaszoljuk
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-3xl overflow-hidden shadow-soft-lg aspect-video">
              <iframe
                src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=hu&amp;q=Sz%C3%A9na%20t%C3%A9r%207%20Budapest,%20Hungary&amp;t=&amp;z=17&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="BudaMentál helyszín"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
