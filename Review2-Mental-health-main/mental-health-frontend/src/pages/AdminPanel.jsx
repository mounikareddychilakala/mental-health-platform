import { useEffect, useState } from 'react'
import { api } from '../context/AuthContext'

export default function AdminPanel() {
  const [tab, setTab] = useState('overview')
  const [users, setUsers] = useState([])
  const [resources, setResources] = useState([])
  const [groups, setGroups] = useState([])
  const [resForm, setResForm] = useState({ title: '', content: '', category: '', type: 'ARTICLE', url: '', tags: '' })
  const [groupForm, setGroupForm] = useState({ name: '', description: '', category: '' })
  const [msg, setMsg] = useState({ text: '', type: '' })

  useEffect(() => {
    api.get('/admin/users').then(r => setUsers(r.data)).catch(() => {})
    api.get('/resources').then(r => setResources(r.data)).catch(() => {})
    api.get('/groups').then(r => setGroups(r.data)).catch(() => {})
  }, [])

  const showMsg = (text, type = 'success') => {
    setMsg({ text, type })
    setTimeout(() => setMsg({ text: '', type: '' }), 3000)
  }

  const createResource = async e => {
    e.preventDefault()
    try {
      const r = await api.post('/resources', resForm)
      setResources(prev => [...prev, r.data])
      setResForm({ title: '', content: '', category: '', type: 'ARTICLE', url: '', tags: '' })
      showMsg('Resource created successfully!')
    } catch { showMsg('Failed to create resource.', 'error') }
  }

  const deleteResource = async id => {
    if (!confirm('Delete this resource?')) return
    await api.delete(`/resources/${id}`)
    setResources(prev => prev.filter(r => r.id !== id))
    showMsg('Resource deleted.')
  }

  const createGroup = async e => {
    e.preventDefault()
    try {
      const r = await api.post('/groups', groupForm)
      setGroups(prev => [...prev, r.data])
      setGroupForm({ name: '', description: '', category: '' })
      showMsg('Support group created!')
    } catch { showMsg('Failed to create group.', 'error') }
  }

  const stats = [
    { label: 'Total Users', value: users.length, icon: '👥', color: 'bg-blue-50 text-blue-600' },
    { label: 'Resources', value: resources.length, icon: '📚', color: 'bg-green-50 text-green-600' },
    { label: 'Support Groups', value: groups.length, icon: '🤝', color: 'bg-purple-50 text-purple-600' },
    { label: 'Admins', value: users.filter(u => u.roles?.includes('ROLE_ADMIN')).length, icon: '🛡️', color: 'bg-red-50 text-red-600' },
  ]

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'users', label: `Users (${users.length})` },
    { id: 'resources', label: `Resources (${resources.length})` },
    { id: 'groups', label: `Groups (${groups.length})` },
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
          <svg className="w-5 h-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Panel</h1>
          <p className="text-gray-500 text-sm">Manage users, resources, and groups</p>
        </div>
      </div>

      {/* Global Message */}
      {msg.text && (
        <div className={`flex items-center gap-2 text-sm px-4 py-3 rounded-xl mb-6 ${msg.type === 'success' ? 'bg-green-50 border border-green-200 text-green-700' : 'bg-red-50 border border-red-200 text-red-700'}`}>
          {msg.type === 'success' ? '✓' : '✕'} {msg.text}
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit mb-8 flex-wrap">
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${tab === t.id ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Overview */}
      {tab === 'overview' && (
        <div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {stats.map(s => (
              <div key={s.label} className="card">
                <div className={`w-12 h-12 ${s.color} rounded-2xl flex items-center justify-center text-2xl mb-3`}>{s.icon}</div>
                <p className="text-3xl font-bold text-gray-900">{s.value}</p>
                <p className="text-sm text-gray-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="font-bold text-gray-900 mb-4">Recent Users</h3>
              <div className="space-y-3">
                {users.slice(0, 5).map(u => (
                  <div key={u.id} className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-accent-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      {(u.name || u.email || 'U')[0].toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{u.name || u.email}</p>
                      <p className="text-xs text-gray-400 truncate">{u.email}</p>
                    </div>
                    <span className={`badge ${u.roles?.includes('ROLE_ADMIN') ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'}`}>
                      {u.roles?.includes('ROLE_ADMIN') ? 'Admin' : 'User'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="card">
              <h3 className="font-bold text-gray-900 mb-4">Recent Resources</h3>
              <div className="space-y-3">
                {resources.slice(0, 5).map(r => (
                  <div key={r.id} className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-sm">
                      {r.type === 'VIDEO' ? '🎥' : r.type === 'PODCAST' ? '🎙️' : r.type === 'GUIDE' ? '📘' : '📄'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{r.title}</p>
                      <p className="text-xs text-gray-400">{r.category}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Users */}
      {tab === 'users' && (
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b border-gray-100">
                <th className="pb-3 font-semibold text-gray-600">User</th>
                <th className="pb-3 font-semibold text-gray-600">Email</th>
                <th className="pb-3 font-semibold text-gray-600">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {users.map(u => (
                <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-accent-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        {(u.name || u.email || 'U')[0].toUpperCase()}
                      </div>
                      <span className="font-medium text-gray-900">{u.name || '—'}</span>
                    </div>
                  </td>
                  <td className="py-3 text-gray-500">{u.email}</td>
                  <td className="py-3">
                    <span className={`badge ${u.roles?.includes('ROLE_ADMIN') ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'}`}>
                      {u.roles?.includes('ROLE_ADMIN') ? 'Admin' : 'User'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Resources */}
      {tab === 'resources' && (
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="card">
            <h2 className="font-bold text-gray-900 mb-5">Add New Resource</h2>
            <form onSubmit={createResource} className="space-y-3">
              {[
                { label: 'Title', key: 'title', placeholder: 'Resource title' },
                { label: 'Category', key: 'category', placeholder: 'e.g. Anxiety, Wellness' },
                { label: 'URL (optional)', key: 'url', placeholder: 'https://...' },
                { label: 'Tags', key: 'tags', placeholder: 'tag1, tag2, tag3' },
              ].map(({ label, key, placeholder }) => (
                <div key={key}>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">{label}</label>
                  <input type="text" className="input-field" placeholder={placeholder}
                    value={resForm[key]} onChange={e => setResForm({ ...resForm, [key]: e.target.value })} />
                </div>
              ))}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Type</label>
                <select className="input-field" value={resForm.type} onChange={e => setResForm({ ...resForm, type: e.target.value })}>
                  {['ARTICLE', 'VIDEO', 'PODCAST', 'GUIDE'].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Content</label>
                <textarea className="input-field resize-none" rows={3} placeholder="Resource description..."
                  value={resForm.content} onChange={e => setResForm({ ...resForm, content: e.target.value })} required />
              </div>
              <button type="submit" className="btn-primary w-full">Create Resource</button>
            </form>
          </div>

          <div className="space-y-3 max-h-[600px] overflow-y-auto">
            {resources.map(r => (
              <div key={r.id} className="card flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <span className="text-xl flex-shrink-0">{r.type === 'VIDEO' ? '🎥' : r.type === 'PODCAST' ? '🎙️' : r.type === 'GUIDE' ? '📘' : '📄'}</span>
                  <div className="min-w-0">
                    <p className="font-semibold text-gray-900 text-sm truncate">{r.title}</p>
                    <p className="text-xs text-gray-400">{r.type} · {r.category}</p>
                  </div>
                </div>
                <button onClick={() => deleteResource(r.id)}
                  className="flex-shrink-0 p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Groups */}
      {tab === 'groups' && (
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="card">
            <h2 className="font-bold text-gray-900 mb-5">Create Support Group</h2>
            <form onSubmit={createGroup} className="space-y-3">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Group Name</label>
                <input type="text" className="input-field" placeholder="e.g. Anxiety Warriors"
                  value={groupForm.name} onChange={e => setGroupForm({ ...groupForm, name: e.target.value })} required />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Category</label>
                <select className="input-field" value={groupForm.category} onChange={e => setGroupForm({ ...groupForm, category: e.target.value })}>
                  <option value="">Select category</option>
                  {['Anxiety', 'Depression', 'Stress', 'Wellness', 'Mindfulness', 'Grief'].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
                <textarea className="input-field resize-none" rows={3} placeholder="Describe the group's purpose..."
                  value={groupForm.description} onChange={e => setGroupForm({ ...groupForm, description: e.target.value })} />
              </div>
              <button type="submit" className="btn-primary w-full">Create Group</button>
            </form>
          </div>

          <div className="space-y-3 max-h-[500px] overflow-y-auto">
            {groups.map(g => (
              <div key={g.id} className="card">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-accent-500 rounded-xl flex items-center justify-center text-white font-bold flex-shrink-0">
                    {g.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{g.name}</p>
                    {g.category && <span className="badge bg-primary-100 text-primary-700 mt-1">{g.category}</span>}
                    {g.description && <p className="text-xs text-gray-400 mt-1 line-clamp-2">{g.description}</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
