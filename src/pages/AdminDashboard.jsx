import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ImageUpload from '../components/ImageUpload'

export default function AdminDashboard() {
  const [members, setMembers] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [editingMember, setEditingMember] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const navigate = useNavigate()

  const emptyMember = {
    name: '',
    image: '/img/people/',
    specializations: [],
    availability: '',
    contact: { phone: '', email: '' },
    description: '',
  }

  useEffect(() => {
    const token = localStorage.getItem('adminToken')
    if (!token) {
      navigate('/admin')
      return
    }
    fetchMembers()
  }, [navigate])

  const getAuthHeaders = () => ({
    'Content-Type': 'application/json',
    Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
  })

  const fetchMembers = async () => {
    try {
      const response = await fetch('/api/people', {
        headers: getAuthHeaders(),
      })
      if (!response.ok) {
        if (response.status === 401) {
          localStorage.removeItem('adminToken')
          navigate('/admin')
          return
        }
        throw new Error('Hiba történt az adatok betöltésekor')
      }
      const text = await response.text()
      if (text) {
        const data = JSON.parse(text)
        if (Array.isArray(data)) {
          setMembers(data)
        }
      }
    } catch (err) {
      setError('API nem elérhető. Kérjük, telepítse a Vercel-re az adatbázis használatához.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('adminToken')
    navigate('/admin')
  }

  const openModal = (member = null) => {
    setEditingMember(member ? { ...member, specializations: [...member.specializations] } : { ...emptyMember, specializations: [] })
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setEditingMember(null)
    setIsModalOpen(false)
  }

  const handleSave = async () => {
    if (!editingMember.name.trim()) {
      alert('A név megadása kötelező!')
      return
    }

    setIsSaving(true)
    try {
      const isNew = !editingMember.id
      const url = isNew ? '/api/people' : `/api/people/${editingMember.id}`
      const method = isNew ? 'POST' : 'PUT'

      const response = await fetch(url, {
        method,
        headers: getAuthHeaders(),
        body: JSON.stringify(editingMember),
      })

      if (!response.ok) {
        throw new Error('Hiba történt a mentés során')
      }

      await fetchMembers()
      closeModal()
    } catch (err) {
      alert(err.message)
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Biztosan törölni szeretné ezt a szakembert?')) return

    try {
      const response = await fetch(`/api/people/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      })

      if (!response.ok) {
        throw new Error('Hiba történt a törlés során')
      }

      await fetchMembers()
    } catch (err) {
      alert(err.message)
    }
  }

  const updateField = (field, value) => {
    setEditingMember((prev) => ({ ...prev, [field]: value }))
  }

  const updateContactField = (field, value) => {
    setEditingMember((prev) => ({
      ...prev,
      contact: { ...prev.contact, [field]: value },
    }))
  }

  const addSpecialization = () => {
    setEditingMember((prev) => ({
      ...prev,
      specializations: [...prev.specializations, ''],
    }))
  }

  const updateSpecialization = (index, value) => {
    setEditingMember((prev) => ({
      ...prev,
      specializations: prev.specializations.map((s, i) => (i === index ? value : s)),
    }))
  }

  const removeSpecialization = (index) => {
    setEditingMember((prev) => ({
      ...prev,
      specializations: prev.specializations.filter((_, i) => i !== index),
    }))
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-cream-100 flex items-center justify-center">
        <div className="text-center">
          <svg className="animate-spin w-12 h-12 text-sage-500 mx-auto mb-4" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <p className="text-bark-600">Betöltés...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream-100">
      {/* Header */}
      <header className="bg-white shadow-soft sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/favicon.png" alt="" className="w-10 h-10" />
            <div>
              <h1 className="font-display text-xl text-bark-800">BudaMentál Admin</h1>
              <p className="text-xs text-bark-500">Szakember kezelés</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="/" className="text-sm text-bark-500 hover:text-sage-600 transition-colors">
              Főoldal megtekintése
            </a>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
            >
              Kijelentkezés
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700">
            {error}
          </div>
        )}

        {/* Actions bar */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-2xl text-bark-800">
            Szakemberek ({members.length})
          </h2>
          <button onClick={() => openModal()} className="btn-primary">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Új szakember
          </button>
        </div>

        {/* Members grid */}
        <div className="grid gap-4">
          {members.map((member) => (
            <div
              key={member.id || member.email}
              className="bg-white rounded-2xl shadow-soft p-6 flex items-center gap-6"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
              />
              <div className="flex-grow min-w-0">
                <h3 className="font-display text-xl text-bark-800 mb-1">{member.name}</h3>
                <p className="text-sm text-bark-500 mb-2">{member.availability}</p>
                <div className="flex flex-wrap gap-1">
                  {member.specializations.slice(0, 3).map((spec, i) => (
                    <span key={i} className="px-2 py-0.5 bg-cream-200 text-bark-600 text-xs rounded-full">
                      {spec}
                    </span>
                  ))}
                  {member.specializations.length > 3 && (
                    <span className="px-2 py-0.5 bg-sage-100 text-sage-700 text-xs rounded-full">
                      +{member.specializations.length - 3}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => openModal(member)}
                  className="p-2 text-bark-500 hover:text-sage-600 hover:bg-sage-50 rounded-lg transition-colors"
                  title="Szerkesztés"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
                <button
                  onClick={() => handleDelete(member.id)}
                  className="p-2 text-bark-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Törlés"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {members.length === 0 && (
          <div className="text-center py-12">
            <p className="text-bark-500 mb-4">Még nincsenek szakemberek hozzáadva.</p>
            <button onClick={() => openModal()} className="btn-secondary">
              Első szakember hozzáadása
            </button>
          </div>
        )}
      </main>

      {/* Edit Modal */}
      {isModalOpen && editingMember && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="fixed inset-0 bg-black/50" onClick={closeModal} />
          <div className="relative min-h-screen flex items-center justify-center p-4">
            <div className="relative bg-white rounded-3xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-cream-200 px-6 py-4 flex items-center justify-between rounded-t-3xl">
                <h3 className="font-display text-xl text-bark-800">
                  {editingMember.id ? 'Szakember szerkesztése' : 'Új szakember'}
                </h3>
                <button onClick={closeModal} className="p-2 text-bark-400 hover:text-bark-600 transition-colors">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Name */}
                <div>
                  <label className="block font-body text-sm font-medium text-bark-700 mb-2">
                    Név *
                  </label>
                  <input
                    type="text"
                    value={editingMember.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    className="w-full px-4 py-3 bg-cream-50 border border-cream-300 rounded-xl font-body text-bark-800 focus:outline-none focus:ring-2 focus:ring-sage-400 focus:border-transparent"
                    placeholder="Dr. Példa Péter"
                  />
                </div>

                {/* Image upload */}
                <ImageUpload
                  currentImage={editingMember.image}
                  onImageChange={(path) => updateField('image', path)}
                />

                {/* Availability */}
                <div>
                  <label className="block font-body text-sm font-medium text-bark-700 mb-2">
                    Rendelési idő
                  </label>
                  <input
                    type="text"
                    value={editingMember.availability}
                    onChange={(e) => updateField('availability', e.target.value)}
                    className="w-full px-4 py-3 bg-cream-50 border border-cream-300 rounded-xl font-body text-bark-800 focus:outline-none focus:ring-2 focus:ring-sage-400 focus:border-transparent"
                    placeholder="Hétfő, Szerda, Péntek"
                  />
                </div>

                {/* Contact */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-body text-sm font-medium text-bark-700 mb-2">
                      Telefon
                    </label>
                    <input
                      type="text"
                      value={editingMember.contact.phone}
                      onChange={(e) => updateContactField('phone', e.target.value)}
                      className="w-full px-4 py-3 bg-cream-50 border border-cream-300 rounded-xl font-body text-bark-800 focus:outline-none focus:ring-2 focus:ring-sage-400 focus:border-transparent"
                      placeholder="+36 XX XXX XXXX"
                    />
                  </div>
                  <div>
                    <label className="block font-body text-sm font-medium text-bark-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={editingMember.contact.email}
                      onChange={(e) => updateContactField('email', e.target.value)}
                      className="w-full px-4 py-3 bg-cream-50 border border-cream-300 rounded-xl font-body text-bark-800 focus:outline-none focus:ring-2 focus:ring-sage-400 focus:border-transparent"
                      placeholder="email@example.com"
                    />
                  </div>
                </div>

                {/* Specializations */}
                <div>
                  <label className="block font-body text-sm font-medium text-bark-700 mb-2">
                    Szakterületek
                  </label>
                  <div className="space-y-2">
                    {editingMember.specializations.map((spec, index) => (
                      <div key={index} className="flex gap-2">
                        <input
                          type="text"
                          value={spec}
                          onChange={(e) => updateSpecialization(index, e.target.value)}
                          className="flex-grow px-4 py-2 bg-cream-50 border border-cream-300 rounded-xl font-body text-bark-800 text-sm focus:outline-none focus:ring-2 focus:ring-sage-400 focus:border-transparent"
                          placeholder="Szakterület"
                        />
                        <button
                          type="button"
                          onClick={() => removeSpecialization(index)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={addSpecialization}
                    className="mt-2 text-sm text-sage-600 hover:text-sage-700 font-medium"
                  >
                    + Szakterület hozzáadása
                  </button>
                </div>

                {/* Description */}
                <div>
                  <label className="block font-body text-sm font-medium text-bark-700 mb-2">
                    Bemutatkozás
                  </label>
                  <textarea
                    value={editingMember.description}
                    onChange={(e) => updateField('description', e.target.value)}
                    rows={6}
                    className="w-full px-4 py-3 bg-cream-50 border border-cream-300 rounded-xl font-body text-bark-800 focus:outline-none focus:ring-2 focus:ring-sage-400 focus:border-transparent resize-none"
                    placeholder="Rövid bemutatkozó szöveg..."
                  />
                </div>
              </div>

              {/* Footer */}
              <div className="sticky bottom-0 bg-white border-t border-cream-200 px-6 py-4 flex justify-end gap-3 rounded-b-3xl">
                <button onClick={closeModal} className="btn-secondary">
                  Mégse
                </button>
                <button onClick={handleSave} disabled={isSaving} className="btn-primary disabled:opacity-50">
                  {isSaving ? 'Mentés...' : 'Mentés'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
