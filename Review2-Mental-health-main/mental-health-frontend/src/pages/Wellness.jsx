import { useState, useEffect, useRef } from 'react'

const BREATHING = [
  { name: 'Box Breathing', desc: 'Inhale 4s → Hold 4s → Exhale 4s → Hold 4s', phases: ['Inhale', 'Hold', 'Exhale', 'Hold'], duration: 4, color: 'from-blue-400 to-blue-600' },
  { name: '4-7-8 Breathing', desc: 'Inhale 4s → Hold 7s → Exhale 8s', phases: ['Inhale', 'Hold', 'Exhale'], duration: [4, 7, 8], color: 'from-purple-400 to-purple-600' },
  { name: 'Deep Breathing', desc: 'Inhale 5s → Exhale 5s', phases: ['Inhale', 'Exhale'], duration: 5, color: 'from-primary-400 to-primary-600' },
]

const MEDITATIONS = [
  { title: 'Morning Mindfulness', duration: '5 min', desc: 'Start your day with clarity and intention', emoji: '🌅', url: 'https://www.youtube.com/watch?v=inpok4MKVLM' },
  { title: 'Stress Relief', duration: '10 min', desc: 'Release tension and find inner calm', emoji: '🌿', url: 'https://www.youtube.com/watch?v=z6X5oEIg6Ak' },
  { title: 'Sleep Meditation', duration: '15 min', desc: 'Drift into peaceful, restful sleep', emoji: '🌙', url: 'https://www.youtube.com/watch?v=aEqlQvczMJQ' },
  { title: 'Anxiety Relief', duration: '8 min', desc: 'Calm anxious thoughts and ground yourself', emoji: '💙', url: 'https://www.youtube.com/watch?v=O-6f5wQXSu8' },
]

const TIPS = [
  { tip: 'Drink a glass of water first thing in the morning', category: 'Physical' },
  { tip: 'Take 3 deep breaths before responding to stressful situations', category: 'Mental' },
  { tip: 'Spend 10 minutes in nature today', category: 'Wellness' },
  { tip: 'Write down 3 things you\'re grateful for', category: 'Mindfulness' },
  { tip: 'Limit screen time 1 hour before bed', category: 'Sleep' },
  { tip: 'Reach out to a friend or family member today', category: 'Social' },
  { tip: 'Take a 5-minute stretch break every hour', category: 'Physical' },
  { tip: 'Practice saying "no" to protect your energy', category: 'Boundaries' },
]

export default function Wellness() {
  const [activeBreath, setActiveBreath] = useState(null)
  const [phase, setPhase] = useState(0)
  const [count, setCount] = useState(0)
  const [running, setRunning] = useState(false)
  const [cycles, setCycles] = useState(0)
  const [tab, setTab] = useState('breathing')
  const [todayTip] = useState(TIPS[new Date().getDay() % TIPS.length])
  const intervalRef = useRef(null)

  const startBreath = ex => { setActiveBreath(ex); setPhase(0); setCount(0); setCycles(0); setRunning(false) }

  useEffect(() => {
    if (!running || !activeBreath) return
    const dur = Array.isArray(activeBreath.duration) ? activeBreath.duration[phase] : activeBreath.duration
    intervalRef.current = setInterval(() => {
      setCount(c => {
        if (c + 1 >= dur) {
          clearInterval(intervalRef.current)
          const nextPhase = (phase + 1) % activeBreath.phases.length
          setPhase(nextPhase)
          if (nextPhase === 0) setCycles(cy => cy + 1)
          setCount(0)
          return 0
        }
        return c + 1
      })
    }, 1000)
    return () => clearInterval(intervalRef.current)
  }, [running, phase, activeBreath])

  const dur = activeBreath ? (Array.isArray(activeBreath.duration) ? activeBreath.duration[phase] : activeBreath.duration) : 1
  const progress = (count / dur) * 100

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">🧘 Wellness Activities</h1>
        <p className="text-gray-500 mt-1">Guided exercises to support your mental and physical wellbeing</p>
      </div>

      {/* Daily Tip Banner */}
      <div className="card bg-gradient-to-r from-primary-500 to-accent-600 text-white mb-8">
        <div className="flex items-center gap-3">
          <span className="text-3xl">💡</span>
          <div>
            <p className="text-xs font-semibold text-primary-100 uppercase tracking-wide">Today's Wellness Tip</p>
            <p className="font-semibold mt-0.5">{todayTip.tip}</p>
            <span className="badge bg-white/20 text-white text-xs mt-1">{todayTip.category}</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit mb-8">
        {[{ id: 'breathing', label: '🫁 Breathing' }, { id: 'meditation', label: '🧘 Meditation' }, { id: 'tips', label: '💡 Daily Tips' }].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${tab === t.id ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Breathing */}
      {tab === 'breathing' && (
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-3">
            {BREATHING.map(ex => (
              <button key={ex.name} onClick={() => startBreath(ex)}
                className={`w-full text-left card-hover ${activeBreath?.name === ex.name ? 'border-primary-400 border-2' : ''}`}>
                <div className={`w-10 h-10 bg-gradient-to-br ${ex.color} rounded-xl flex items-center justify-center text-white text-lg mb-2`}>🫁</div>
                <h3 className="font-bold text-gray-900">{ex.name}</h3>
                <p className="text-sm text-gray-500">{ex.desc}</p>
              </button>
            ))}
          </div>

          {activeBreath ? (
            <div className="card text-center">
              <h3 className="font-bold text-gray-900 mb-1">{activeBreath.name}</h3>
              <p className="text-sm text-gray-400 mb-6">Cycles completed: {cycles}</p>
              <div className="relative w-40 h-40 mx-auto mb-6">
                <svg className="w-40 h-40 -rotate-90" viewBox="0 0 160 160">
                  <circle cx="80" cy="80" r="70" fill="none" stroke="#e5e7eb" strokeWidth="8" />
                  <circle cx="80" cy="80" r="70" fill="none" stroke="#0d9488" strokeWidth="8"
                    strokeDasharray={`${2 * Math.PI * 70}`}
                    strokeDashoffset={`${2 * Math.PI * 70 * (1 - progress / 100)}`}
                    strokeLinecap="round" className="transition-all duration-1000" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <p className="text-3xl font-bold text-gray-900">{dur - count}</p>
                  <p className="text-sm font-semibold text-primary-600">{activeBreath.phases[phase]}</p>
                </div>
              </div>
              <button onClick={() => setRunning(!running)}
                className={`btn-primary w-full mb-3 ${running ? 'bg-orange-500 hover:bg-orange-600' : ''}`}>
                {running ? '⏸ Pause' : '▶ Start'}
              </button>
              <button onClick={() => { setRunning(false); setActiveBreath(null) }} className="btn-secondary w-full text-sm">Stop</button>
            </div>
          ) : (
            <div className="card flex items-center justify-center text-center py-16">
              <div>
                <span className="text-5xl mb-4 block">🫁</span>
                <p className="text-gray-500 font-medium">Select a breathing exercise</p>
                <p className="text-gray-400 text-sm mt-1">to begin your session</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Meditation */}
      {tab === 'meditation' && (
        <div className="grid sm:grid-cols-2 gap-5">
          {MEDITATIONS.map(m => (
            <div key={m.title} className="card-hover">
              <div className="flex items-start gap-4">
                <span className="text-4xl">{m.emoji}</span>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900">{m.title}</h3>
                  <p className="text-sm text-gray-500 mt-0.5">{m.desc}</p>
                  <span className="badge bg-primary-50 text-primary-700 mt-2">{m.duration}</span>
                </div>
              </div>
              <a href={m.url} target="_blank" rel="noreferrer"
                className="btn-primary w-full text-center mt-4 flex items-center justify-center gap-2 text-sm">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                Start Meditation
              </a>
            </div>
          ))}
        </div>
      )}

      {/* Tips */}
      {tab === 'tips' && (
        <div className="grid sm:grid-cols-2 gap-4">
          {TIPS.map((t, i) => (
            <div key={i} className="card flex items-start gap-3">
              <div className="w-8 h-8 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600 font-bold text-sm flex-shrink-0">{i + 1}</div>
              <div>
                <p className="text-sm font-medium text-gray-800">{t.tip}</p>
                <span className="badge bg-gray-100 text-gray-600 mt-1">{t.category}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
