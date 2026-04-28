import { useState, useRef, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'

const COUNSELORS = [
  { id: 1, name: 'Dr. Sarah Johnson', specialty: 'Anxiety & Depression', status: 'online', avatar: 'SJ' },
  { id: 2, name: 'Dr. Michael Chen', specialty: 'Stress & Trauma', status: 'online', avatar: 'MC' },
  { id: 3, name: 'Dr. Priya Patel', specialty: 'Mindfulness & CBT', status: 'away', avatar: 'PP' },
  { id: 4, name: 'Support Bot', specialty: '24/7 Automated Support', status: 'online', avatar: '🤖', isBot: true },
]

const BOT_RESPONSES = [
  "I hear you. It takes courage to reach out. Can you tell me more about what you're experiencing?",
  "That sounds really difficult. You're not alone in feeling this way. What has been helping you cope?",
  "Thank you for sharing that with me. Your feelings are completely valid. Have you been able to talk to anyone about this?",
  "I understand. Sometimes just expressing our feelings can bring some relief. Would you like me to suggest some coping strategies?",
  "You're doing the right thing by seeking support. Remember, it's okay to ask for help. Would you like to book a session with a therapist?",
  "I'm here to listen. Take your time. What's been on your mind the most lately?",
]

export default function Chat() {
  const { user } = useAuth()
  const [selected, setSelected] = useState(null)
  const [messages, setMessages] = useState({})
  const [input, setInput] = useState('')
  const [anonymous, setAnonymous] = useState(false)
  const [emergency, setEmergency] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages, selected])

  const send = e => {
    e.preventDefault()
    if (!input.trim() || !selected) return
    const msg = { id: Date.now(), text: input, from: 'user', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
    setMessages(prev => ({ ...prev, [selected.id]: [...(prev[selected.id] || []), msg] }))
    setInput('')
    if (selected.isBot) {
      setTimeout(() => {
        const reply = { id: Date.now() + 1, text: BOT_RESPONSES[Math.floor(Math.random() * BOT_RESPONSES.length)], from: 'counselor', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
        setMessages(prev => ({ ...prev, [selected.id]: [...(prev[selected.id] || []), reply] }))
      }, 1200)
    }
  }

  const currentMsgs = selected ? (messages[selected.id] || []) : []
  const displayName = anonymous ? 'Anonymous User' : (user?.fullName || user?.email || 'You')

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">💬 Chat Support</h1>
        <p className="text-gray-500 mt-1">Connect with counselors for one-on-one support</p>
      </div>

      {/* Emergency Banner */}
      <div className="bg-red-50 border border-red-200 rounded-2xl p-4 mb-6 flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🆘</span>
          <div>
            <p className="font-bold text-red-800">In Crisis? Need Immediate Help?</p>
            <p className="text-sm text-red-600">988 Suicide & Crisis Lifeline — Call or text 988 anytime</p>
          </div>
        </div>
        <button onClick={() => setEmergency(true)} className="bg-red-600 hover:bg-red-700 text-white font-bold px-5 py-2.5 rounded-xl text-sm flex items-center gap-2">
          🚨 Talk Now
        </button>
      </div>

      {emergency && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center shadow-2xl">
            <span className="text-5xl mb-4 block">🆘</span>
            <h2 className="text-2xl font-bold text-red-700 mb-3">Emergency Support</h2>
            <p className="text-gray-600 mb-6">You are not alone. Help is available right now.</p>
            <div className="space-y-3 mb-6">
              <a href="tel:988" className="block bg-red-600 text-white font-bold py-3 rounded-xl hover:bg-red-700">📞 Call 988 — Crisis Lifeline</a>
              <a href="sms:988" className="block bg-orange-500 text-white font-bold py-3 rounded-xl hover:bg-orange-600">💬 Text 988</a>
              <a href="https://suicidepreventionlifeline.org/chat/" target="_blank" rel="noreferrer" className="block bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700">🌐 Online Chat</a>
            </div>
            <button onClick={() => setEmergency(false)} className="btn-secondary w-full">Close</button>
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-6 h-[600px]">
        {/* Counselor List */}
        <div className="card overflow-y-auto">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-900">Counselors</h2>
            <label className="flex items-center gap-2 cursor-pointer">
              <div onClick={() => setAnonymous(!anonymous)} className={`w-10 h-5 rounded-full transition-colors ${anonymous ? 'bg-primary-600' : 'bg-gray-200'} relative`}>
                <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${anonymous ? 'translate-x-5' : 'translate-x-0.5'}`} />
              </div>
              <span className="text-xs text-gray-500">Anonymous</span>
            </label>
          </div>
          {anonymous && <div className="bg-primary-50 text-primary-700 text-xs px-3 py-2 rounded-xl mb-3">🛡️ Anonymous mode on — your identity is hidden</div>}
          <div className="space-y-2">
            {COUNSELORS.map(c => (
              <button key={c.id} onClick={() => setSelected(c)}
                className={`w-full text-left p-3 rounded-xl transition-all ${selected?.id === c.id ? 'bg-primary-50 border-2 border-primary-400' : 'hover:bg-gray-50 border-2 border-transparent'}`}>
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-accent-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {c.isBot ? c.avatar : c.avatar}
                    </div>
                    <span className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${c.status === 'online' ? 'bg-green-500' : 'bg-yellow-400'}`} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-gray-900 text-sm truncate">{c.name}</p>
                    <p className="text-xs text-gray-400 truncate">{c.specialty}</p>
                  </div>
                </div>
                {messages[c.id]?.length > 0 && (
                  <p className="text-xs text-gray-400 mt-1 truncate pl-13">{messages[c.id][messages[c.id].length - 1].text}</p>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Window */}
        <div className="lg:col-span-2 card flex flex-col p-0 overflow-hidden">
          {!selected ? (
            <div className="flex-1 flex items-center justify-center text-center p-8">
              <div>
                <span className="text-5xl mb-4 block">💬</span>
                <p className="text-gray-500 font-medium">Select a counselor to start chatting</p>
                <p className="text-gray-400 text-sm mt-1">Your conversations are private and confidential</p>
              </div>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="flex items-center gap-3 p-4 border-b border-gray-100">
                <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-accent-500 rounded-full flex items-center justify-center text-white font-bold text-sm">{selected.avatar}</div>
                  <span className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${selected.status === 'online' ? 'bg-green-500' : 'bg-yellow-400'}`} />
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-sm">{selected.name}</p>
                  <p className="text-xs text-green-600">{selected.status === 'online' ? '● Online' : '● Away'}</p>
                </div>
                {anonymous && <span className="ml-auto badge bg-primary-100 text-primary-700">🛡️ Anonymous</span>}
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {currentMsgs.length === 0 && (
                  <div className="text-center py-8">
                    <p className="text-gray-400 text-sm">Start the conversation. You're in a safe space. 💙</p>
                  </div>
                )}
                {currentMsgs.map(msg => (
                  <div key={msg.id} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xs lg:max-w-sm px-4 py-2.5 rounded-2xl text-sm ${msg.from === 'user' ? 'bg-primary-600 text-white rounded-br-sm' : 'bg-gray-100 text-gray-800 rounded-bl-sm'}`}>
                      {msg.from === 'user' && <p className="text-xs text-primary-200 mb-0.5">{displayName}</p>}
                      <p>{msg.text}</p>
                      <p className={`text-xs mt-1 ${msg.from === 'user' ? 'text-primary-200' : 'text-gray-400'}`}>{msg.time}</p>
                    </div>
                  </div>
                ))}
                <div ref={bottomRef} />
              </div>

              {/* Input */}
              <form onSubmit={send} className="p-4 border-t border-gray-100 flex gap-2">
                <input className="input-field text-sm" placeholder={`Message ${selected.name}...`} value={input} onChange={e => setInput(e.target.value)} />
                <button type="submit" disabled={!input.trim()} className="btn-primary px-4 flex-shrink-0">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
