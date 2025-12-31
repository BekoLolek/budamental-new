import { useState, useEffect } from 'react'
import { teamMembers as staticMembers } from '../data/people'
import TeamMember from './TeamMember'

export default function Team() {
  const [members, setMembers] = useState(staticMembers)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const response = await fetch('/api/people')
        if (response.ok) {
          const text = await response.text()
          if (text) {
            const data = JSON.parse(text)
            if (Array.isArray(data) && data.length > 0) {
              setMembers(data)
            }
          }
        }
      } catch (error) {
        // Silently fail and use static data
        console.log('Using static data')
      } finally {
        setIsLoading(false)
      }
    }

    fetchMembers()
  }, [])

  return (
    <section
      id="szakembereink"
      className="relative py-24 md:py-32 bg-cream-200/50 overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-cream-100 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-cream-100 to-transparent" />

        {/* Organic shapes */}
        <div className="absolute top-1/4 -right-32 w-64 h-64 bg-sage-100/30 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -left-32 w-80 h-80 bg-terracotta-100/20 rounded-full blur-3xl" />
      </div>

      <div className="section-container relative z-10">
        {/* Section header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="reveal inline-block px-4 py-2 bg-sage-100/60 text-sage-700 font-body text-sm font-medium rounded-full mb-6">
            Csapatunk
          </span>
          <h2 className="reveal font-display text-display-md md:text-display-lg text-bark-900 mb-6">
            [Szakembereink]
          </h2>
          <p className="reveal font-body text-lg text-bark-500 max-w-2xl mx-auto">
            Tapasztalt, elkötelezett pszichológusok, akik személyre szabott támogatást nyújtanak az Ön számára.
          </p>
        </div>

        {/* Team grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {members.map((member, index) => (
            <TeamMember key={member.id || member.contact?.email || member.name} member={member} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="reveal text-center mt-16">
          <p className="font-body text-bark-500 mb-6">
            Nem biztos melyik szakemberünk lenne a legmegfelelőbb?
          </p>
          <a href="#kapcsolat" className="btn-primary">
            Segítünk a választásban
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
