import { useEffect, useState } from 'react'
import { api } from '../context/AuthContext'
import { useAuth } from '../context/AuthContext'

const CATEGORY_COLORS = {
  Anxiety: 'bg-blue-100 text-blue-700',
  Depression: 'bg-purple-100 text-purple-700',
  Stress: 'bg-orange-100 text-orange-700',
  Wellness: 'bg-green-100 text-green-700',
  Mindfulness: 'bg-teal-100 text-teal-700',
  Grief: 'bg-gray-100 text-gray-700',
}

export default function SupportGroups() {
  const { user } = useAuth()
  const [groups, setGroups] = useState([])
  const [selected, setSelected] = useState(null)
  const [posts, setPosts] = useState([])
  const [newPost, setNewPost] = useState('')
  const [loading, setLoading] = useState(true)
  const [posting, setPosting] = useState(false)

  useEffect(() => {
    api.get('/groups').then(r => setGroups(r.data)).finally(() => setLoading(false))
  }, [])

  const selectGroup = async group => {
    setSelected(group)
    setPosts([])
    try {
      const r = await api.get(`/groups/${group.id}/posts`)
      setPosts(r.data)
    } catch { setPosts([]) }
  }

  const submitPost = async e => {
    e.preventDefault()
    if (!newPost.trim()) return
    setPosting(true)
    try {
      await api.post(`/groups/${selected.id}/posts`, { content: newPost })
      setNewPost('')
      const r = await api.get(`/groups/${selected.id}/posts`)
      setPosts(r.data)
    } catch { } finally { setPosting(false) }
  }

  const categoryColor = cat => CATEGORY_COLORS[cat] || 'bg-gray-100 text-gray-600'

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-1">Support Groups</h1>
        <p className="text-gray-500">Connect with people who understand your journey</p>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Group List */}
        <div className="lg:col-span-2 space-y-3">
          <h2 className="font-semibold text-gray-700 text-sm uppercase tracking-wide mb-3">Available Groups</h2>
          {loading ? (
            [...Array(4)].map((_, i) => (
              <div key={i} className="card animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
                <div className="h-3 bg-gray-100 rounded w-1/2" />
              </div>
            ))
          ) : groups.length === 0 ? (
            <div className="card text-center py-8">
              <p className="text-gray-400 text-sm">No groups available yet</p>
            </div>
          ) : groups.map(g => (
            <button key={g.id} onClick={() => selectGroup(g)}
              className={`w-full text-left card-hover transition-all ${selected?.id === g.id ? 'border-primary-400 border-2 bg-primary-50' : ''}`}>
              <div className="flex items-start justify-between mb-2">
                <p className="font-semibold text-gray-900 text-sm">{g.name}</p>
                {selected?.id === g.id && (
                  <svg className="w-4 h-4 text-primary-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" /></svg>
                )}
              </div>
              {g.category && (
                <span className={`badge ${categoryColor(g.category)} mb-2`}>{g.category}</span>
              )}
              {g.description && (
                <p className="text-xs text-gray-400 line-clamp-2 mt-1">{g.description}</p>
              )}
            </button>
          ))}
        </div>

        {/* Forum */}
        <div className="lg:col-span-3">
          {!selected ? (
            <div className="card flex flex-col items-center justify-center py-20 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </div>
              <p className="text-gray-500 font-medium">Select a group to view discussions</p>
              <p className="text-gray-400 text-sm mt-1">Choose from the list on the left</p>
            </div>
          ) : (
            <div className="card flex flex-col h-full" style={{ minHeight: '500px' }}>
              {/* Group Header */}
              <div className="flex items-center gap-3 pb-4 border-b border-gray-100 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-accent-500 rounded-xl flex items-center justify-center text-white font-bold">
                  {selected.name[0]}
                </div>
                <div>
                  <h2 className="font-bold text-gray-900">{selected.name}</h2>
                  {selected.category && <span className={`badge ${categoryColor(selected.category)}`}>{selected.category}</span>}
                </div>
              </div>

              {/* Posts */}
              <div className="flex-1 space-y-3 overflow-y-auto max-h-80 mb-4 pr-1">
                {posts.length === 0 ? (
                  <div className="text-center py-10">
                    <p className="text-gray-400 text-sm">No posts yet. Be the first to share! 💬</p>
                  </div>
                ) : posts.map(p => (
                  <div key={p.id} className="flex gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-gray-300 to-gray-400 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                      {(p.userEmail || p.userName || 'U')[0].toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <div className="bg-gray-50 rounded-2xl rounded-tl-sm px-4 py-3">
                        <p className="text-xs font-semibold text-gray-500 mb-1">{p.userEmail || p.userName || 'Anonymous'}</p>
                        <p className="text-sm text-gray-800">{p.content}</p>
                      </div>
                      <p className="text-xs text-gray-400 mt-1 ml-2">{new Date(p.createdAt).toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Post Input */}
              <form onSubmit={submitPost} className="flex gap-2 pt-3 border-t border-gray-100">
                <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-accent-500 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  {(user?.fullName || user?.email || 'U')[0].toUpperCase()}
                </div>
                <div className="flex-1 flex gap-2">
                  <input className="input-field text-sm" placeholder="Share something with the group..."
                    value={newPost} onChange={e => setNewPost(e.target.value)} />
                  <button type="submit" disabled={posting || !newPost.trim()}
                    className="btn-primary text-sm py-2 px-4 flex-shrink-0 flex items-center gap-1.5">
                    {posting ? (
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                    ) : (
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                    )}
                    Post
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
