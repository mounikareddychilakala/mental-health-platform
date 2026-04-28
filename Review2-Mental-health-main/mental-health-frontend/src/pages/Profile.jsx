import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'

const moods = [
  { emoji: '😄', label: 'Great', value: 5 },
  { emoji: '🙂', label: 'Good', value: 4 },
  { emoji: '😐', label: 'Okay', value: 3 },
  { emoji: '😔', label: 'Low', value: 2 },
  { emoji: '😢', label: 'Bad', value: 1 },
]

export default function Profile() {
  const { user, logout } = useAuth()
  const { dark, toggleTheme } = useTheme()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ fullName: user?.fullName || '', email: user?.email || '', bio: '' })
  const [saved, setSaved] = useState(false)

  const todayMood = localStorage.getItem('todayMood')
  const currentMood = moods.find(m => m.value === Number(todayMood))

  const handleSave = e => {
    e.preventDefault()
    setEditing(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-1">My Profile</h1>
        <p className="text-gray-500">Manage your account and preferences</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-1 space-y-5">
          <div className="card text-center">
            <div className="relative inline-block mb-4">
              <div className="w-24 h-24 bg-gradient-to-br from-primary-400 to-accent-500 rounded-3xl flex items-center justify-center text-white text-4xl font-bold mx-auto">
                {(user?.fullName || user?.email || 'U')[0].toUpperCase()}
              </div>
              {currentMood && (
                <span className="absolute -bottom-1 -right-1 text-xl">{currentMood.emoji}</span>
              )}
            </div>
            <h2 className="font-bold text-gray-900 text-lg">{user?.fullName || 'User'}</h2>
            <p className="text-sm text-gray-400 mb-3">{user?.email}</p>
            <span className={`badge ${user?.role === 'ADMIN' ? 'bg-red-100 text-red-700' : 'bg-primary-100 text-primary-700'}`}>
              {user?.role === 'ADMIN' ? '🛡️ Admin' : '👤 Member'}
            </span>

            {currentMood && (
              <div className="mt-4 p-3 bg-gray-50 rounded-xl">
                <p className="text-xs text-gray-500">Today's mood</p>
                <p className="font-semibold text-gray-900 mt-0.5">{currentMood.emoji} {currentMood.label}</p>
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <div className="card">
            <h3 className="font-bold text-gray-900 mb-4">Preferences</h3>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-700">Dark Mode</p>
                <p className="text-xs text-gray-400">Switch app appearance</p>
              </div>
              <button onClick={toggleTheme}
                className={`relative w-12 h-6 rounded-full transition-colors duration-200 ${dark ? 'bg-primary-600' : 'bg-gray-200'}`}>
                <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${dark ? 'translate-x-7' : 'translate-x-1'}`} />
              </button>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="card border-red-100">
            <h3 className="font-bold text-red-600 mb-3">Account</h3>
            <button onClick={logout}
              className="w-full flex items-center gap-2 text-sm text-red-600 font-semibold hover:bg-red-50 px-3 py-2 rounded-lg transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
              Sign Out
            </button>
          </div>
        </div>

        {/* Edit Profile */}
        <div className="lg:col-span-2 space-y-5">
          <div className="card">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-gray-900">Personal Information</h2>
              {!editing ? (
                <button onClick={() => setEditing(true)} className="btn-secondary text-sm py-1.5 px-4 flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                  Edit
                </button>
              ) : (
                <div className="flex gap-2">
                  <button onClick={() => setEditing(false)} className="btn-secondary text-sm py-1.5 px-4">Cancel</button>
                  <button onClick={handleSave} className="btn-primary text-sm py-1.5 px-4">Save</button>
                </div>
              )}
            </div>

            {saved && (
              <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 text-sm px-4 py-3 rounded-xl mb-4">
                ✓ Profile updated successfully
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name</label>
                  <input type="text" className={`input-field ${!editing ? 'bg-gray-50 cursor-not-allowed' : ''}`}
                    value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })}
                    disabled={!editing} />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address</label>
                  <input type="email" className="input-field bg-gray-50 cursor-not-allowed"
                    value={form.email} disabled />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Bio <span className="text-gray-400 font-normal">(optional)</span></label>
                <textarea className={`input-field resize-none ${!editing ? 'bg-gray-50 cursor-not-allowed' : ''}`}
                  rows={3} placeholder="Tell us a bit about yourself..."
                  value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })}
                  disabled={!editing} />
              </div>
            </form>
          </div>

          {/* Wellness Summary */}
          <div className="card">
            <h2 className="font-bold text-gray-900 mb-4">Wellness Summary</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: 'Days Active', value: '—', icon: '🔥' },
                { label: 'Sessions', value: '—', icon: '📅' },
                { label: 'Resources Read', value: '—', icon: '📚' },
                { label: 'Posts Shared', value: '—', icon: '💬' },
              ].map(s => (
                <div key={s.label} className="bg-gray-50 rounded-2xl p-4 text-center">
                  <span className="text-2xl">{s.icon}</span>
                  <p className="text-xl font-bold text-gray-900 mt-1">{s.value}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
