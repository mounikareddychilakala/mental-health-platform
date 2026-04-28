import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { api } from '../context/AuthContext'

const MOODS = [
  { emoji: '😄', label: 'Great', value: 5, color: 'bg-green-100 border-green-400 text-green-700' },
  { emoji: '🙂', label: 'Good', value: 4, color: 'bg-blue-100 border-blue-400 text-blue-700' },
  { emoji: '😐', label: 'Okay', value: 3, color: 'bg-yellow-100 border-yellow-400 text-yellow-700' },
  { emoji: '😔', label: 'Low', value: 2, color: 'bg-orange-100 border-orange-400 text-orange-700' },
  { emoji: '😢', label: 'Bad', value: 1, color: 'bg-red-100 border-red-400 text-red-700' },
]

const FEATURES = [
  { to: '/resources', emoji: '📚', label: 'Resources', desc: 'Articles, videos & guides', color: 'from-blue-500 to-blue-600' },
  { to: '/therapy', emoji: '📅', label: 'Book Therapy', desc: 'Schedule a session', color: 'from-primary-500 to-primary-600' },
  { to: '/chat', emoji: '💬', label: 'Chat Support', desc: 'Talk to a counselor', color: 'from-green-500 to-green-600' },
  { to: '/groups', emoji: '👥', label: 'Support Groups', desc: 'Connect with others', color: 'from-purple-500 to-purple-600' },
  { to: '/assessment', emoji: '🧠', label: 'Self-Assessment', desc: 'Mental health quizzes', color: 'from-orange-500 to-orange-600' },
  { to: '/mood', emoji: '📊', label: 'Mood Tracker', desc: 'Track your emotions', color: 'from-pink-500 to-pink-600' },
  { to: '/journal', emoji: '📝', label: 'My Journal', desc: 'Private journaling space', color: 'from-indigo-500 to-indigo-600' },
  { to: '/wellness', emoji: '🧘', label: 'Wellness', desc: 'Meditation & breathing', color: 'from-teal-500 to-teal-600' },
]

const TIPS = [
  'Take 5 deep breaths when feeling overwhelmed.',
  'A 10-minute walk can significantly boost your mood.',
  'Writing in a journal helps process difficult emotions.',
  'Connecting with others reduces feelings of isolation.',
  'Quality sleep is foundational to mental health.',
  'Practice gratitude by noting 3 good things each day.',
]

export default function Dashboard() {
  const { user } = useAuth()
  const [selectedMood, setSelectedMood] = useState(null)
  const [moodSaved, setMoodSaved] = useState(false)
  const [sessions, setSessions] = useState([])
  const [tip] = useState(TIPS[new Date().getDay() % TIPS.length])
  const [notifications] = useState([
    { id: 1, text: 'Daily mood check-in reminder', time: 'Now', icon: '📊', unread: true },
    { id: 2, text: 'New resource: Managing Exam Stress', time: '2h ago', icon: '📚', unread: true },
    { id: 3, text: 'Support group post in Anxiety Warriors', time: '5h ago', icon: '👥', unread: false },
  ])

  useEffect(() => {
    api.get('/sessions').then(r => setSessions(r.data)).catch(() => {})
    const saved = localStorage.getItem('todayMood')
    if (saved) setSelectedMood(Number(saved))
  }, [])

  const saveMood = mood => {
    setSelectedMood(mood.value)
    localStorage.setItem('todayMood', mood.value)
    setMoodSaved(true)
    setTimeout(() => setMoodSaved(false), 2000)
  }

  const firstName = user?.fullName?.split(' ')[0] || user?.email?.split('@')[0] || 'there'
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  const journalCount = JSON.parse(localStorage.getItem('journal_entries') || '[]').length
  const moodLogs = JSON.parse(localStorage.getItem('mood_logs') || '[]').length

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{greeting}, {firstName} 👋</h1>
          <p className="text-gray-500 mt-1">How are you feeling today? Let's check in.</p>
        </div>
        <Link to="/chat" className="hidden sm:flex items-center gap-2 bg-red-50 text-red-600 border border-red-200 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-red-100 transition-colors">
          🆘 Talk Now
        </Link>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Mood Check-in */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-bold text-gray-900">Daily Mood Check-in</h2>
                <p className="text-xs text-gray-400 mt-0.5">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
              </div>
              <div className="flex items-center gap-2">
                {moodSaved && <span className="badge bg-green-100 text-green-700">✓ Saved</span>}
                <Link to="/mood" className="text-xs text-primary-600 font-semibold hover:underline">View History →</Link>
              </div>
            </div>
            <div className="flex gap-3 flex-wrap">
              {MOODS.map(m => (
                <button key={m.value} onClick={() => saveMood(m)}
                  className={`flex flex-col items-center gap-1.5 px-4 py-3 rounded-2xl border-2 transition-all duration-200 ${selectedMood === m.value ? m.color + ' scale-105 shadow-md' : 'border-gray-100 hover:border-gray-300 bg-gray-50'}`}>
                  <span className="text-2xl">{m.emoji}</span>
                  <span className="text-xs font-semibold">{m.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* All Features Grid */}
          <div>
            <h2 className="font-bold text-gray-900 mb-3">All Features</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {FEATURES.map(f => (
                <Link key={f.to} to={f.to} className="card-hover group flex flex-col items-center text-center gap-2 py-4 px-2">
                  <div className={`w-12 h-12 bg-gradient-to-br ${f.color} rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform`}>
                    {f.emoji}
                  </div>
                  <p className="font-semibold text-gray-900 text-xs">{f.label}</p>
                  <p className="text-xs text-gray-400 leading-tight">{f.desc}</p>
                </Link>
              ))}
            </div>
          </div>

          {/* Upcoming Sessions */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-gray-900">Upcoming Sessions</h2>
              <Link to="/therapy" className="text-sm text-primary-600 font-semibold hover:text-primary-700">View all →</Link>
            </div>
            {sessions.filter(s => s.status === 'BOOKED').length === 0 ? (
              <div className="text-center py-6">
                <p className="text-sm text-gray-500 mb-3">No upcoming sessions</p>
                <Link to="/therapy" className="btn-primary text-sm py-2 px-4">Book a Session</Link>
              </div>
            ) : (
              <div className="space-y-3">
                {sessions.filter(s => s.status === 'BOOKED').slice(0, 3).map(s => (
                  <div key={s.id} className="flex items-center gap-4 p-3 bg-primary-50 rounded-xl">
                    <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600 font-bold">
                      {s.therapistName?.[0] || 'T'}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-sm text-gray-900">{s.therapistName}</p>
                      <p className="text-xs text-gray-500">{new Date(s.scheduledAt).toLocaleString()}</p>
                    </div>
                    <span className="badge bg-blue-100 text-blue-700">Booked</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* Profile */}
          <div className="card text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-primary-400 to-accent-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mx-auto mb-3">
              {(user?.fullName || user?.email || 'U')[0].toUpperCase()}
            </div>
            <h3 className="font-bold text-gray-900">{user?.fullName || 'User'}</h3>
            <p className="text-sm text-gray-400 mb-4">{user?.email}</p>
            <Link to="/profile" className="btn-secondary text-sm w-full block text-center">Edit Profile</Link>
          </div>

          {/* Activity Stats */}
          <div className="card">
            <h3 className="font-bold text-gray-900 mb-4">Your Activity</h3>
            <div className="space-y-3">
              {[
                { label: 'Sessions Booked', value: sessions.filter(s => s.status === 'BOOKED').length, icon: '📅' },
                { label: 'Journal Entries', value: journalCount, icon: '📝' },
                { label: 'Mood Logs', value: moodLogs, icon: '📊' },
                { label: 'Sessions Done', value: sessions.filter(s => s.status === 'COMPLETED').length, icon: '✅' },
              ].map(s => (
                <div key={s.label} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span>{s.icon}</span>
                    <span className="text-sm text-gray-600">{s.label}</span>
                  </div>
                  <span className="font-bold text-gray-900">{s.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Notifications */}
          <div className="card">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-gray-900">🔔 Notifications</h3>
              <span className="badge bg-red-100 text-red-700">{notifications.filter(n => n.unread).length} new</span>
            </div>
            <div className="space-y-2">
              {notifications.map(n => (
                <div key={n.id} className={`flex items-start gap-2 p-2 rounded-xl ${n.unread ? 'bg-primary-50' : 'bg-gray-50'}`}>
                  <span className="text-lg">{n.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-gray-800 leading-snug">{n.text}</p>
                    <p className="text-xs text-gray-400">{n.time}</p>
                  </div>
                  {n.unread && <span className="w-2 h-2 bg-primary-500 rounded-full flex-shrink-0 mt-1" />}
                </div>
              ))}
            </div>
          </div>

          {/* Wellness Tip */}
          <div className="card bg-gradient-to-br from-primary-50 to-accent-50 border-primary-100">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">💡</span>
              <h3 className="font-bold text-gray-900 text-sm">Wellness Tip</h3>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">{tip}</p>
            <Link to="/wellness" className="text-xs text-primary-600 font-semibold mt-2 block hover:underline">More wellness activities →</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
