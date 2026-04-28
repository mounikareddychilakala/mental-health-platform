import { useState, useEffect } from 'react'

const MOOD_TAGS = ['😄 Happy', '😔 Sad', '😰 Anxious', '😤 Angry', '😌 Calm', '😴 Tired', '💪 Motivated', '😕 Confused']

export default function Journal() {
  const [entries, setEntries] = useState(() => JSON.parse(localStorage.getItem('journal_entries') || '[]'))
  const [form, setForm] = useState({ title: '', content: '', mood: '', date: new Date().toISOString().slice(0, 10) })
  const [editId, setEditId] = useState(null)
  const [search, setSearch] = useState('')
  const [view, setView] = useState('list')
  const [saved, setSaved] = useState(false)

  useEffect(() => { localStorage.setItem('journal_entries', JSON.stringify(entries)) }, [entries])

  const save = e => {
    e.preventDefault()
    if (editId) {
      setEntries(prev => prev.map(e => e.id === editId ? { ...e, ...form } : e))
      setEditId(null)
    } else {
      setEntries(prev => [{ id: Date.now(), ...form, createdAt: new Date().toISOString() }, ...prev])
    }
    setForm({ title: '', content: '', mood: '', date: new Date().toISOString().slice(0, 10) })
    setSaved(true); setTimeout(() => setSaved(false), 2000)
    setView('list')
  }

  const edit = entry => { setForm({ title: entry.title, content: entry.content, mood: entry.mood, date: entry.date }); setEditId(entry.id); setView('write') }
  const del = id => { if (confirm('Delete this entry?')) setEntries(prev => prev.filter(e => e.id !== id)) }

  const filtered = entries.filter(e => e.title?.toLowerCase().includes(search.toLowerCase()) || e.content?.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">📝 Personal Journal</h1>
          <p className="text-gray-500 mt-1">Your private, secure space to express yourself</p>
        </div>
        <button onClick={() => { setView(view === 'write' ? 'list' : 'write'); setEditId(null); setForm({ title: '', content: '', mood: '', date: new Date().toISOString().slice(0, 10) }) }}
          className="btn-primary flex items-center gap-2">
          {view === 'write' ? '← Back' : '+ New Entry'}
        </button>
      </div>

      {view === 'write' ? (
        <div className="card">
          <h2 className="font-bold text-gray-900 mb-5">{editId ? 'Edit Entry' : 'New Journal Entry'}</h2>
          {saved && <div className="bg-green-50 border border-green-200 text-green-700 text-sm px-4 py-2 rounded-xl mb-4">✓ Entry saved!</div>}
          <form onSubmit={save} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Title</label>
                <input className="input-field" placeholder="What's on your mind?" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Date</label>
                <input type="date" className="input-field" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Mood Tag</label>
              <div className="flex flex-wrap gap-2">
                {MOOD_TAGS.map(m => (
                  <button type="button" key={m} onClick={() => setForm({ ...form, mood: m })}
                    className={`px-3 py-1.5 rounded-xl text-sm font-medium border-2 transition-all ${form.mood === m ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-gray-200 hover:border-gray-300 text-gray-600'}`}>
                    {m}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Write your thoughts</label>
              <textarea className="input-field resize-none" rows={8} placeholder="Express yourself freely. This is your safe space..." value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} required />
            </div>
            <div className="flex gap-3">
              <button type="submit" className="btn-primary flex-1">{editId ? 'Update Entry' : 'Save Entry'}</button>
              <button type="button" onClick={() => { setView('list'); setEditId(null) }} className="btn-secondary">Cancel</button>
            </div>
          </form>
        </div>
      ) : (
        <div>
          <div className="relative mb-6">
            <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            <input className="input-field pl-10" placeholder="Search entries..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          {filtered.length === 0 ? (
            <div className="text-center py-20 card">
              <span className="text-5xl mb-4 block">📓</span>
              <p className="text-gray-500 font-medium mb-2">{search ? 'No entries found' : 'No journal entries yet'}</p>
              <p className="text-gray-400 text-sm mb-4">Start writing your first entry</p>
              <button onClick={() => setView('write')} className="btn-primary text-sm">Write First Entry</button>
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map(entry => (
                <div key={entry.id} className="card hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-gray-900">{entry.title}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-gray-400">{new Date(entry.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        {entry.mood && <span className="badge bg-primary-50 text-primary-700">{entry.mood}</span>}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => edit(entry)} className="p-1.5 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                      </button>
                      <button onClick={() => del(entry.id)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed">{entry.content}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
