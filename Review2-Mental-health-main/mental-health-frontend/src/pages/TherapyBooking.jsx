import { useEffect, useState } from 'react'
import { api } from '../context/AuthContext'

const STATUS_CONFIG = {
  BOOKED: { color: 'bg-blue-100 text-blue-700', label: 'Booked' },
  COMPLETED: { color: 'bg-green-100 text-green-700', label: 'Completed' },
  CANCELLED: { color: 'bg-red-100 text-red-700', label: 'Cancelled' },
  PENDING: { color: 'bg-yellow-100 text-yellow-700', label: 'Pending' },
}

const THERAPISTS = [
  { name: 'Dr. Sarah Johnson', specialty: 'Anxiety & Depression', rating: 4.9, sessions: 120, avatar: 'SJ' },
  { name: 'Dr. Michael Chen', specialty: 'Stress & Trauma', rating: 4.8, sessions: 98, avatar: 'MC' },
  { name: 'Dr. Priya Patel', specialty: 'Mindfulness & CBT', rating: 4.9, sessions: 145, avatar: 'PP' },
  { name: 'Dr. James Wilson', specialty: 'Relationship Issues', rating: 4.7, sessions: 87, avatar: 'JW' },
]

export default function TherapyBooking() {
  const [sessions, setSessions] = useState([])
  const [form, setForm] = useState({ therapistName: '', scheduledAt: '', notes: '' })
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState({ text: '', type: '' })
  const [selectedTherapist, setSelectedTherapist] = useState(null)
  const [activeTab, setActiveTab] = useState('book')

  const fetchSessions = () => api.get('/sessions').then(r => setSessions(r.data)).catch(() => {})
  useEffect(() => { fetchSessions() }, [])

  const selectTherapist = t => {
    setSelectedTherapist(t)
    setForm(f => ({ ...f, therapistName: t.name }))
  }

  const handleBook = async e => {
    e.preventDefault()
    setLoading(true)
    setMsg({ text: '', type: '' })
    try {
      await api.post('/sessions', { ...form, status: 'BOOKED' })
      setMsg({ text: 'Session booked successfully! 🎉', type: 'success' })
      setForm({ therapistName: '', scheduledAt: '', notes: '' })
      setSelectedTherapist(null)
      fetchSessions()
      setTimeout(() => setActiveTab('sessions'), 1500)
    } catch {
      setMsg({ text: 'Failed to book session. Please try again.', type: 'error' })
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = async id => {
    if (!confirm('Cancel this session?')) return
    await api.delete(`/sessions/${id}`)
    fetchSessions()
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-1">Therapy Sessions</h1>
        <p className="text-gray-500">Book one-on-one sessions with licensed therapists</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit mb-8">
        {[{ id: 'book', label: 'Book Session' }, { id: 'sessions', label: `My Sessions (${sessions.length})` }].map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)}
            className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === t.id ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {activeTab === 'book' && (
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Therapist Selection */}
          <div>
            <h2 className="font-bold text-gray-900 mb-4">Choose a Therapist</h2>
            <div className="space-y-3">
              {THERAPISTS.map(t => (
                <button key={t.name} onClick={() => selectTherapist(t)}
                  className={`w-full text-left card-hover flex items-center gap-4 transition-all ${selectedTherapist?.name === t.name ? 'border-primary-400 border-2 bg-primary-50' : ''}`}>
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-accent-500 rounded-2xl flex items-center justify-center text-white font-bold flex-shrink-0">
                    {t.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.specialty}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="flex items-center gap-1 text-xs text-yellow-600">
                        <svg className="w-3 h-3 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                        {t.rating}
                      </span>
                      <span className="text-xs text-gray-400">{t.sessions} sessions</span>
                    </div>
                  </div>
                  {selectedTherapist?.name === t.name && (
                    <svg className="w-5 h-5 text-primary-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Booking Form */}
          <div className="card">
            <h2 className="font-bold text-gray-900 mb-5">Session Details</h2>

            {msg.text && (
              <div className={`flex items-center gap-2 text-sm px-4 py-3 rounded-xl mb-5 ${msg.type === 'success' ? 'bg-green-50 border border-green-200 text-green-700' : 'bg-red-50 border border-red-200 text-red-700'}`}>
                {msg.type === 'success' ? '✓' : '✕'} {msg.text}
              </div>
            )}

            <form onSubmit={handleBook} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Therapist</label>
                <input className="input-field bg-gray-50" value={form.therapistName}
                  onChange={e => setForm({ ...form, therapistName: e.target.value })}
                  placeholder="Select a therapist above or type a name" required />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Date & Time</label>
                <input type="datetime-local" className="input-field"
                  value={form.scheduledAt} onChange={e => setForm({ ...form, scheduledAt: e.target.value })}
                  min={new Date().toISOString().slice(0, 16)} required />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Notes <span className="text-gray-400 font-normal">(optional)</span></label>
                <textarea className="input-field resize-none" rows={3}
                  placeholder="What would you like to discuss in this session?"
                  value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
              </div>
              <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2" disabled={loading}>
                {loading ? (
                  <><svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>Booking...</>
                ) : (
                  <><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>Confirm Booking</>
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {activeTab === 'sessions' && (
        <div>
          {sessions.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              </div>
              <p className="text-gray-500 font-medium mb-3">No sessions yet</p>
              <button onClick={() => setActiveTab('book')} className="btn-primary text-sm py-2 px-5">Book Your First Session</button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {sessions.map(s => {
                const config = STATUS_CONFIG[s.status] || STATUS_CONFIG.PENDING
                return (
                  <div key={s.id} className="card">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-accent-500 rounded-xl flex items-center justify-center text-white font-bold text-sm">
                          {s.therapistName?.[0] || 'T'}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900 text-sm">{s.therapistName}</p>
                          <p className="text-xs text-gray-400">{new Date(s.scheduledAt).toLocaleString()}</p>
                        </div>
                      </div>
                      <span className={`badge ${config.color}`}>{config.label}</span>
                    </div>
                    {s.notes && <p className="text-sm text-gray-500 bg-gray-50 rounded-lg px-3 py-2 mb-3">{s.notes}</p>}
                    {s.status === 'BOOKED' && (
                      <button onClick={() => handleCancel(s.id)}
                        className="text-xs text-red-500 hover:text-red-700 font-semibold flex items-center gap-1">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                        Cancel Session
                      </button>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
