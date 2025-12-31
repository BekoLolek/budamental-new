export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-bark-800 text-cream-200 py-12">
      <div className="section-container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo and tagline */}
          <div className="text-center md:text-left">
            <a href="#home" className="font-display text-2xl text-cream-100 hover:text-sage-300 transition-colors">
              BudaMentál
            </a>
            <p className="font-body text-sm text-cream-400 mt-1">
              Pszichológiai Tanácsadó
            </p>
          </div>

          {/* Quick links */}
          <nav className="flex items-center gap-6">
            <a
              href="#home"
              className="font-body text-sm text-cream-300 hover:text-sage-300 transition-colors"
            >
              Kezdőlap
            </a>
            <a
              href="#szakembereink"
              className="font-body text-sm text-cream-300 hover:text-sage-300 transition-colors"
            >
              Szakembereink
            </a>
            <a
              href="#kapcsolat"
              className="font-body text-sm text-cream-300 hover:text-sage-300 transition-colors"
            >
              Kapcsolat
            </a>
          </nav>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="font-body text-sm text-cream-400">
              &copy; {currentYear} BudaMentál
            </p>
            <p className="font-body text-xs text-cream-500 mt-1">
              Minden jog fenntartva
            </p>
          </div>
        </div>

        {/* Address line */}
        <div className="mt-8 pt-8 border-t border-bark-700 text-center">
          <p className="font-body text-sm text-cream-400">
            1015 Budapest, Széna tér 7. 1. emelet 2.
          </p>
        </div>
      </div>
    </footer>
  )
}
