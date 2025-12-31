import { useState, useEffect } from 'react'

const navLinks = [
  { href: '#home', label: 'Kezdőlap' },
  { href: '#szakembereink', label: 'Szakembereink' },
  { href: '#kapcsolat', label: 'Kapcsolat' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 overflow-hidden ${
        isScrolled ? 'py-3 shadow-soft' : 'py-6'
      }`}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'url(/img/site/budamental_back.png)',
          backgroundPosition: 'top center',
          backgroundSize: '100% auto',
          backgroundRepeat: 'no-repeat',
        }}
      />
      <div className="w-full px-6 md:px-12 relative z-10">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <a
              href="/admin"
              className="hover:opacity-70 transition-opacity"
              title="Admin"
            >
              <img src="/favicon.png" alt="" className="w-8 h-8 md:w-10 md:h-10 object-contain" />
            </a>
            <a
              href="#home"
              className="font-display text-2xl md:text-3xl font-semibold text-white hover:text-white/80 transition-colors"
            >
              BudaMentál
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-body text-sm font-medium text-white hover:text-white/80 transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full rounded-full" />
              </a>
            ))}
            <a
              href="#kapcsolat"
              className="text-sm py-3 px-6 rounded-full font-medium bg-white text-bark-800 hover:bg-white/90 transition-colors"
            >
              Időpontot kérek
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-white hover:text-white/80 transition-colors"
            aria-label="Menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isMobileMenuOpen ? 'max-h-64 mt-4' : 'max-h-0'
          }`}
        >
          <div className="flex flex-col gap-4 py-4 border-t border-white/30">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-body text-base font-medium text-white hover:text-white/80 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#kapcsolat"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-center mt-2 py-3 px-6 rounded-full font-medium bg-white text-bark-800 hover:bg-white/90 transition-colors"
            >
              Időpontot kérek
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
