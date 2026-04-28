import { useState, useEffect } from 'react'

const MOODS = [
  { emoji: '😄', label: 'Great', value: 5, color: '#22c55e', bg: 'bg-green-100', text: 'text-green-700', border: 'border-green-400' },
  { emoji: '🙂', label: 'Good', value: 4, color: '#3b82f6', bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-400' },
  { emoji: '😐', label: 'Okay', value: 3, color: '#eab308', bg: 'bg-yellow-100', text: 'text-yellow-700', border: 'border-yellow-400' },
  { emoji: '😔', label: 'Low', value: 2, color: '#f97316', bg: 'bg-orange-100', text: 'text-orange-700', border: 'border-orange-400' },
  { emoji: '😢', label: 'Bad', value: 1, color: '#ef4444', bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-400' },
]

export default function MoodTracker() {
  const [logs, setLogs] = useState(() => JSON.parse(localStorage.getItem('mood_logs') || '[]'))
  const [selected, setSelected] = useState(null)
  const [note, setNote] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => { localStorage.setItem('mood_logs', JSON.stringify(logs)) }, [logs])

  const today = new Date().toISOString().slice(0, 10)
  const todayLog = logs.find(l => l.date === today)

  const logMood = () => {
    if (!selected) return
    const entry = { id: Date.now(), date: today, mood: selected, note, time: new Date().toLocaleTimeString() }
    setLogs(prev => [entry, ...prev.filter(l => l.date !== today)])
    setNote('')
    setSaved(true); setTimeout(() => setSaved(false), 2000)
  }

  const del = id => setLogs(prev => prev.filter(l => l.id !== id))

  const last7 = [...Array(7)].map((_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i))
    const dateStr = d.toISOString().slice(0, 10)
    const log = logs.find(l => l.date === dateStr)
    return { date: dateStr, label: d.toLocaleDateString('en-US', { weekday: 'short' }), mood: log ? MOODS.find(m => m.label === log.mood) : null }
  })

  const getMood = label => MOODS.find(m => m.label === label)

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">📊 Mood Tracker</h1>
        <p className="text-gray-500 mt-1">Track your emotional wellbeing every day</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Today's Check-in */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-bold text-gray-900">Today's Check-in</h2>
                <p className="text-xs text-gray-400">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
              </div>
              {todayLog && <span className="badge bg-green-100 text-green-700">✓ Logged today</span>}
            </div>
            <div className="flex gap-3 flex-wrap mb-4">
              {MOODS.map(m => (
                <button key={m.value} onClick={() => setSelected(m.label)}
                  className={`flex flex-col items-center gap-1.5 px-4 py-3 rounded-2xl border-2 transition-all duration-200 ${selected === m.label ? `${m.bg} ${m.border} ${m.text} scale-105 shadow-md` : 'border-gray-100 hover:border-gray-300 bg-gray-50'}`}>
                  <span className="text-2xl">{m.emoji}</span>
                  <span className="text-xs font-semibold">{m.label}</span>
                </button>
              ))}
            </div>
            <textarea className="input-field resize-none mb-3" rows={2} placeholder="Add a note about how you're feeling... (optional)"
              value={note} onChange={e => setNote(e.target.value)} />
            <button onClick={logMood} disabled={!selected} className="btn-primary w-full">
              {saved ? '✓ Mood Logged!' : 'Log My Mood'}
            </button>
          </div>

          {/* 7-Day Chart */}
          <div className="card">
            <h2 className="font-bold text-gray-900 mb-5">7-Day Mood Overview</h2>
            <div className="flex items-end justify-between gap-2 h-32">
              {last7.map(day => (
                <div key={day.date} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full flex items-end justify-center" style={{ height: '80px' }}>
                    {day.mood ? (
                      <div className="w-full rounded-t-xl transition-all"
                        style={{ height: `${(day.mood.value / 5) * 80}px`, backgroundColor: day.mood.color, opacity: 0.8 }}
                        title={`${day.mood.label}`} />
                    ) : (
                      <div className="w-full rounded-t-xl bg-gray-100" style={{ height: '8px' }} />
                    )}
                  </div>
                  <span className="text-xs text-gray-400 font-medium">{day.label}</span>
                  {day.mood && <span className="text-sm">{day.mood.emoji}</span>}
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-4 flex-wrap">
              {MOODS.map(m => (
                <div key={m.label} className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: m.color }} />
                  <span className="text-xs text-gray-500">{m.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* History */}
          <div className="card">
            <h2 className="font-bold text-gray-900 mb-4">Mood History</h2>
            {logs.length === 0 ? (
              <p className="text-gray-400 text-sm text-center py-6">No mood logs yet. Start tracking today!</p>
            ) : (
              <div className="space-y-3 max-h-80 overflow-y-auto">
                {logs.map(log => {
                  const mood = getMood(log.mood)
                  return (
                    <div key={log.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                      <span className="text-2xl">{mood?.emoji}</span>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className={`badge ${mood?.bg} ${mood?.text}`}>{log.mood}</span>
                          <span className="text-xs text-gray-400">{new Date(log.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} · {log.time}</span>
                        </div>
                        {log.note && <p className="text-sm text-gray-600 mt-1">{log.note}</p>}
                      </div>
                      <button onClick={() => del(log.id)} className="text-gray-300 hover:text-red-500 transition-colors">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                      </button>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          <div className="card">
            <h3 className="font-bold text-gray-900 mb-4">Your Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between"><span className="text-sm text-gray-500">Total Logs</span><span className="font-bold">{logs.length}</span></div>
              <div className="flex justify-between"><span className="text-sm text-gray-500">This Week</span><span className="font-bold">{last7.filter(d => d.mood).length}/7</span></div>
              <div className="flex justify-between"><span className="text-sm text-gray-500">Most Common</span>
                <span className="font-bold">
                  {logs.length > 0 ? (() => { const counts = {}; logs.forEach(l => counts[l.mood] = (counts[l.mood] || 0) + 1); return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] })() : '—'}
                </span>
              </div>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-primary-50 to-accent-50">
            <h3 className="font-bold text-gray-900 mb-3">💡 Insight</h3>
            {todayLog ? (
              <p className="text-sm text-gray-600">You're feeling <strong>{todayLog.mood}</strong> today. {todayLog.mood === 'Great' || todayLog.mood === 'Good' ? 'Keep up the positive energy! 🌟' : todayLog.mood === 'Bad' || todayLog.mood === 'Low' ? 'Remember, it\'s okay to have tough days. Consider talking to someone. 💙' : 'A balanced day. Take it one step at a time. 🌿'}</p>
            ) : (
              <p className="text-sm text-gray-600">Log your mood today to get personalized insights about your emotional patterns.</p>
            )}
          </div>

          <div className="card">
            <h3 className="font-bold text-gray-900 mb-3">🧘 Quick Tips</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex gap-2"><span>•</span>Log your mood at the same time daily</li>
              <li className="flex gap-2"><span>•</span>Add notes to understand triggers</li>
              <li className="flex gap-2"><span>•</span>Review weekly patterns</li>
              <li className="flex gap-2"><span>•</span>Share insights with your therapist</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
