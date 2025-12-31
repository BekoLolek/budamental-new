export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-cream-50 via-cream-100 to-cream-200"
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Organic blob shapes */}
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-sage-100/40 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -left-32 w-80 h-80 bg-terracotta-100/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-64 h-64 bg-moss-100/30 rounded-full blur-3xl" />

        {/* Subtle pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Floating bubbles decoration - using existing graphics */}
      <div className="absolute bottom-8 right-8 w-24 md:w-32 opacity-60 pointer-events-none">
        <img
          src="/img/site/2buborek.png"
          alt=""
          className="w-full h-auto"
          loading="lazy"
        />
      </div>

      {/* Couch illustration - using existing graphics */}
      <div className="absolute bottom-0 left-4 md:left-12 lg:left-24 w-48 md:w-64 lg:w-80 opacity-80 pointer-events-none">
        <img
          src="/img/site/kanap.png"
          alt=""
          className="w-full h-auto"
          loading="lazy"
        />
      </div>

      {/* Main content */}
      <div className="section-container relative z-10 pt-24 pb-32">
        <div className="max-w-4xl mx-auto text-center">
          {/* Tagline */}
          <div className="reveal mb-6">
            <span className="inline-block px-4 py-2 bg-sage-100/60 text-sage-700 font-body text-sm font-medium rounded-full backdrop-blur-sm">
              Pszichológiai Tanácsadó
            </span>
          </div>

          {/* Main heading */}
          <h1 className="reveal font-display text-display-lg md:text-display-xl text-bark-900 mb-6">
            Buda<span className="text-sage-600">Mentál</span>
          </h1>

          {/* Subheading */}
          <p className="reveal font-body text-xl md:text-2xl text-bark-600 mb-8 max-w-2xl mx-auto leading-relaxed text-balance">
            Buda centrumában található rendelőnkben biztonságos, elfogadó, barátságos légkör fogadja.
          </p>

          {/* Description */}
          <p className="reveal font-body text-base md:text-lg text-bark-500 mb-12 max-w-xl mx-auto leading-relaxed">
            Elkötelezett szakemberekből álló praxisközösségünk a pszichológiai problémák széles körének kezelésében jártas.
            Segítünk megtalálni csapatunkban az Önnek leginkább megfelelő kollégát.
          </p>

          {/* CTA buttons */}
          <div className="reveal flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#szakembereink" className="btn-primary">
              Szakembereink
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </a>
            <a href="#kapcsolat" className="btn-secondary">
              Kapcsolatfelvétel
            </a>
          </div>
        </div>
      </div>

    </section>
  )
}
