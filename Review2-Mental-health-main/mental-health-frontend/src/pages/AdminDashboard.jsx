import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../context/AuthContext'
import { useAuth } from '../context/AuthContext'

export default function AdminDashboard() {
  const { user } = useAuth()
  const [users, setUsers] = useState([])
  const [resources, setResources] = useState([])
  const [groups, setGroups] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      api.get('/admin/users'),
      api.get('/resources'),
      api.get('/groups'),
    ]).then(([u, r, g]) => {
      setUsers(u.data)
      setResources(r.data)
      setGroups(g.data)
    }).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  const firstName = user?.fullName?.split(' ')[0] || user?.email?.split('@')[0] || 'Admin'

  const stats = [
    { label: 'Total Users', value: users.length, icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
    ), color: 'bg-blue-500', light: 'bg-blue-50 text-blue-700', change: '+2 this week' },
    { label: 'Resources', value: resources.length, icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
    ), color: 'bg-green-500', light: 'bg-green-50 text-green-700', change: 'Active content' },
    { label: 'Support Groups', value: groups.length, icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
    ), color: 'bg-purple-500', light: 'bg-purple-50 text-purple-700', change: 'Active groups' },
    { label: 'Admins', value: users.filter(u => u.roles?.includes('ROLE_ADMIN')).length, icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
    ), color: 'bg-red-500', light: 'bg-red-50 text-red-700', change: 'System admins' },
  ]

  const quickActions = [
    { to: '/admin', label: 'Manage Users', desc: 'View & manage all users', icon: '👥', color: 'border-blue-200 hover:border-blue-400 hover:bg-blue-50' },
    { to: '/admin', label: 'Add Resource', desc: 'Create new content', icon: '📚', color: 'border-green-200 hover:border-green-400 hover:bg-green-50' },
    { to: '/admin', label: 'Create Group', desc: 'Add support group', icon: '🤝', color: 'border-purple-200 hover:border-purple-400 hover:bg-purple-50' },
    { to: '/resources', label: 'View Resources', desc: 'Browse all content', icon: '🔍', color: 'border-orange-200 hover:border-orange-400 hover:bg-orange-50' },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="badge bg-red-100 text-red-700 text-xs">🛡️ Admin</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">{greeting}, {firstName} 👋</h1>
          <p className="text-gray-500 mt-1">Here's what's happening on MindCare today.</p>
        </div>
        <Link to="/admin" className="btn-primary flex items-center gap-2 text-sm">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          Open Admin Panel
        </Link>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {stats.map(s => (
          <div key={s.label} className="card">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 ${s.color} bg-opacity-10 rounded-2xl flex items-center justify-center`}
                style={{ background: `${s.color.replace('bg-', '')}20` }}>
                <div className={`${s.light.split(' ')[1]}`}>{s.icon}</div>
              </div>
              <span className="text-xs text-gray-400">{s.change}</span>
            </div>
            <p className="text-3xl font-extrabold text-gray-900">{loading ? '—' : s.value}</p>
            <p className="text-sm text-gray-500 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left: Recent Users + Recent Resources */}
        <div className="lg:col-span-2 space-y-6">
          {/* Recent Users */}
          <div className="card">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-gray-900">Recent Users</h2>
              <Link to="/admin" className="text-sm text-primary-600 font-semibold hover:text-primary-700">View all →</Link>
            </div>
            {loading ? (
              <div className="space-y-3">{[...Array(4)].map((_, i) => <div key={i} className="h-10 bg-gray-100 rounded-xl animate-pulse" />)}</div>
            ) : users.length === 0 ? (
              <p className="text-gray-400 text-sm text-center py-6">No users yet</p>
            ) : (
              <div className="divide-y divide-gray-50">
                {users.slice(0, 6).map(u => (
                  <div key={u.id} className="flex items-center gap-3 py-3">
                    <div className="w-9 h-9 bg-gradient-to-br from-primary-400 to-accent-500 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                      {(u.name || u.email || 'U')[0].toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 truncate">{u.name || '—'}</p>
                      <p className="text-xs text-gray-400 truncate">{u.email}</p>
                    </div>
                    <span className={`badge ${u.roles?.includes('ROLE_ADMIN') ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'}`}>
                      {u.roles?.includes('ROLE_ADMIN') ? '🛡️ Admin' : '👤 User'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent Resources */}
          <div className="card">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-gray-900">Recent Resources</h2>
              <Link to="/admin" className="text-sm text-primary-600 font-semibold hover:text-primary-700">Manage →</Link>
            </div>
            {loading ? (
              <div className="space-y-3">{[...Array(4)].map((_, i) => <div key={i} className="h-10 bg-gray-100 rounded-xl animate-pulse" />)}</div>
            ) : (
              <div className="divide-y divide-gray-50">
                {resources.slice(0, 5).map(r => (
                  <div key={r.id} className="flex items-center gap-3 py-3">
                    <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center text-lg flex-shrink-0">
                      {r.type === 'VIDEO' ? '🎥' : r.type === 'PODCAST' ? '🎙️' : r.type === 'GUIDE' ? '📘' : '📄'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 truncate">{r.title}</p>
                      <p className="text-xs text-gray-400">{r.category}</p>
                    </div>
                    <span className="badge bg-gray-100 text-gray-600">{r.type}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Admin Profile */}
          <div className="card text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-red-400 to-red-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mx-auto mb-3">
              {(user?.fullName || user?.email || 'A')[0].toUpperCase()}
            </div>
            <h3 className="font-bold text-gray-900">{user?.fullName || 'Admin'}</h3>
            <p className="text-sm text-gray-400 mb-1">{user?.email}</p>
            <span className="badge bg-red-100 text-red-700">🛡️ Administrator</span>
            <div className="mt-4">
              <Link to="/profile" className="btn-secondary text-sm w-full block text-center">Edit Profile</Link>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-2">
              {quickActions.map(a => (
                <Link key={a.label} to={a.to}
                  className={`flex items-center gap-3 p-3 rounded-xl border-2 border-transparent transition-all duration-200 ${a.color}`}>
                  <span className="text-xl">{a.icon}</span>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{a.label}</p>
                    <p className="text-xs text-gray-400">{a.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Support Groups */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-900">Support Groups</h3>
              <Link to="/admin" className="text-xs text-primary-600 font-semibold">Manage →</Link>
            </div>
            <div className="space-y-2">
              {loading ? (
                [...Array(3)].map((_, i) => <div key={i} className="h-8 bg-gray-100 rounded-lg animate-pulse" />)
              ) : groups.slice(0, 4).map(g => (
                <div key={g.id} className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50">
                  <div className="w-7 h-7 bg-gradient-to-br from-primary-400 to-accent-500 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {g.name[0]}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-gray-900 truncate">{g.name}</p>
                    {g.category && <p className="text-xs text-gray-400">{g.category}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
