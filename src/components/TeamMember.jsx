import { useState, useRef } from 'react'

export default function TeamMember({ member, index }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const isEven = index % 2 === 1
  const cardRef = useRef(null)

  const handleToggle = () => {
    const willExpand = !isExpanded
    setIsExpanded(willExpand)

    if (willExpand && cardRef.current) {
      setTimeout(() => {
        cardRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }, 100)
    }
  }

  return (
    <article
      ref={cardRef}
      className={`group relative bg-white rounded-3xl shadow-soft overflow-hidden hover:shadow-soft-lg transition-shadow duration-300 h-full ${
        isExpanded ? 'md:col-span-2 lg:col-span-2' : ''
      }`}
    >
      <div className={`flex flex-col h-full ${isExpanded ? 'md:flex-row' : ''}`}>
        {/* Image container */}
        <div className={`relative overflow-hidden ${isExpanded ? 'md:w-2/5' : ''}`}>
          {/* Organic shape overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-sage-500/10 to-transparent z-10" />

          <img
            src={member.image}
            alt={member.name}
            className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
              isExpanded ? 'h-full min-h-[300px]' : 'h-80 md:h-96'
            }`}
            loading="lazy"
          />

          {/* Availability badge */}
          <div className="absolute top-4 left-4 z-20">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-sage-700 shadow-sm">
              <span className="w-2 h-2 bg-sage-500 rounded-full animate-pulse" />
              {member.availability}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className={`p-6 md:p-8 flex flex-col flex-grow ${isExpanded ? 'md:w-3/5' : ''}`}>
          {/* Name */}
          <h3 className="font-display text-2xl md:text-3xl text-bark-800 mb-3">
            {member.name}
          </h3>

          {/* Specializations */}
          <div className="mb-4">
            <div className="flex flex-wrap gap-2">
              {member.specializations.slice(0, isExpanded ? undefined : 4).map((spec, i) => (
                <span
                  key={i}
                  className="inline-block px-3 py-1 bg-cream-200/80 text-bark-600 text-xs font-medium rounded-full"
                >
                  {spec}
                </span>
              ))}
              {!isExpanded && member.specializations.length > 4 && (
                <span className="inline-block px-3 py-1 bg-sage-100 text-sage-700 text-xs font-medium rounded-full">
                  +{member.specializations.length - 4} további
                </span>
              )}
            </div>
          </div>

          {/* Description (expanded) */}
          {isExpanded && (
            <div className="mb-6">
              <p className="font-body text-bark-600 leading-relaxed">
                {member.description}
              </p>
            </div>
          )}

          {/* Contact info (expanded) */}
          {isExpanded && (
            <div className="mb-6 p-4 bg-cream-100 rounded-2xl">
              <h4 className="font-display text-lg text-bark-700 mb-3">Kapcsolat</h4>
              <div className="space-y-2">
                {member.contact.phone && (
                  <a
                    href={`tel:${member.contact.phone.replace(/\s/g, '')}`}
                    className="flex items-center gap-3 text-bark-600 hover:text-sage-600 transition-colors"
                  >
                    <svg className="w-5 h-5 text-sage-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span className="font-body text-sm">{member.contact.phone}</span>
                  </a>
                )}
                {member.contact.email && (
                  <a
                    href={`mailto:${member.contact.email}`}
                    className="flex items-center gap-3 text-bark-600 hover:text-sage-600 transition-colors"
                  >
                    <svg className="w-5 h-5 text-sage-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span className="font-body text-sm">{member.contact.email}</span>
                  </a>
                )}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="mt-auto flex items-center gap-3">
            <button
              onClick={handleToggle}
              className="flex items-center gap-2 text-sage-600 hover:text-sage-700 font-medium text-sm transition-colors"
            >
              <img
                src="/img/site/buttonbuborek.png"
                alt=""
                className="w-6 h-6 object-contain"
              />
              {isExpanded ? 'Kevesebb' : 'Rólam'}
              <svg
                className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {!isExpanded && (
              <a
                href="#kapcsolat"
                className="ml-auto text-sm font-medium text-bark-500 hover:text-sage-600 transition-colors"
              >
                Időpontot kérek &rarr;
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
