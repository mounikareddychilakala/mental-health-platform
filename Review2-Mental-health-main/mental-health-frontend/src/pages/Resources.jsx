import { useEffect, useState } from 'react'
import { api } from '../context/AuthContext'

const TYPE_CONFIG = {
  ARTICLE: { icon: '📄', color: 'bg-blue-100 text-blue-700' },
  VIDEO: { icon: '🎥', color: 'bg-red-100 text-red-700' },
  PODCAST: { icon: '🎙️', color: 'bg-purple-100 text-purple-700' },
  GUIDE: { icon: '📘', color: 'bg-green-100 text-green-700' },
}

const CATEGORIES = ['All', 'Anxiety', 'Depression', 'Stress', 'Wellness', 'Mindfulness']

export default function Resources() {
  const [resources, setResources] = useState([])
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const url = category !== 'All' ? `/resources?category=${category}` : '/resources'
    setLoading(true)
    api.get(url).then(r => setResources(r.data)).catch(console.error).finally(() => setLoading(false))
  }, [category])

  const filtered = resources.filter(r =>
    r.title?.toLowerCase().includes(search.toLowerCase()) ||
    r.content?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-1">Mental Health Resources</h1>
        <p className="text-gray-500">Expert-curated content to support your wellness journey</p>
      </div>

      {/* Search + Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          <input
            type="text"
            className="input-field pl-10"
            placeholder="Search resources..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 flex-wrap mb-8">
        {CATEGORIES.map(c => (
          <button key={c} onClick={() => setCategory(c)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${category === c ? 'bg-primary-600 text-white shadow-sm' : 'bg-white text-gray-600 border border-gray-200 hover:border-primary-300 hover:text-primary-600'}`}>
            {c}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="card animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-3" />
              <div className="h-3 bg-gray-100 rounded w-full mb-2" />
              <div className="h-3 bg-gray-100 rounded w-2/3" />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
          <p className="text-gray-500 font-medium">No resources found</p>
          <p className="text-gray-400 text-sm mt-1">Try a different category or search term</p>
        </div>
      ) : (
        <>
          <p className="text-sm text-gray-400 mb-4">{filtered.length} resource{filtered.length !== 1 ? 's' : ''} found</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map(r => {
              const config = TYPE_CONFIG[r.type] || TYPE_CONFIG.ARTICLE
              return (
                <div key={r.id} className="card-hover flex flex-col">
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-2xl">{config.icon}</span>
                    <span className={`badge ${config.color}`}>{r.type}</span>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2 leading-snug">{r.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed line-clamp-3 flex-1">{r.content}</p>

                  {r.tags && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {r.tags.split(',').map(t => (
                        <span key={t} className="badge bg-gray-100 text-gray-600">{t.trim()}</span>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
                    <span className="text-xs text-gray-400 font-medium">{r.category}</span>
                    {r.url && (
                      <a href={r.url} target="_blank" rel="noreferrer"
                        className="flex items-center gap-1 text-sm text-primary-600 font-semibold hover:text-primary-700">
                        Read more
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                      </a>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
