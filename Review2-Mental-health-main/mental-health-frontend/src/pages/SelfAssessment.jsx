import { useState } from 'react'

const QUIZZES = {
  stress: {
    title: 'Stress Level Assessment',
    emoji: '😰',
    color: 'orange',
    questions: [
      { q: 'How often do you feel overwhelmed by your responsibilities?', opts: ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'] },
      { q: 'How well are you sleeping?', opts: ['Very well', 'Well', 'Okay', 'Poorly', 'Very poorly'] },
      { q: 'How often do you feel irritable or short-tempered?', opts: ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'] },
      { q: 'Do you have difficulty concentrating?', opts: ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'] },
      { q: 'How often do you feel physically tense (headaches, muscle tension)?', opts: ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'] },
    ],
    levels: [
      { max: 8, label: 'Low Stress', color: 'green', msg: 'You\'re managing stress well! Keep up your healthy habits and self-care routines.', suggestions: ['Maintain your current routine', 'Practice preventive mindfulness', 'Stay connected with loved ones'] },
      { max: 15, label: 'Moderate Stress', color: 'yellow', msg: 'You\'re experiencing moderate stress. Some lifestyle adjustments could help.', suggestions: ['Try daily 10-min meditation', 'Exercise 3x per week', 'Limit caffeine intake', 'Practice time management'] },
      { max: 20, label: 'High Stress', color: 'red', msg: 'Your stress levels are high. It\'s important to take action and seek support.', suggestions: ['Consider speaking with a therapist', 'Practice deep breathing daily', 'Reduce workload if possible', 'Book a therapy session'] },
    ]
  },
  anxiety: {
    title: 'Anxiety Assessment (GAD-7)',
    emoji: '😟',
    color: 'purple',
    questions: [
      { q: 'Feeling nervous, anxious, or on edge?', opts: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'] },
      { q: 'Not being able to stop or control worrying?', opts: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'] },
      { q: 'Worrying too much about different things?', opts: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'] },
      { q: 'Trouble relaxing?', opts: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'] },
      { q: 'Being so restless that it\'s hard to sit still?', opts: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'] },
      { q: 'Becoming easily annoyed or irritable?', opts: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'] },
      { q: 'Feeling afraid as if something awful might happen?', opts: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'] },
    ],
    levels: [
      { max: 4, label: 'Minimal Anxiety', color: 'green', msg: 'Your anxiety levels appear minimal. Continue your healthy coping strategies.', suggestions: ['Maintain regular exercise', 'Practice mindfulness', 'Keep a gratitude journal'] },
      { max: 9, label: 'Mild Anxiety', color: 'yellow', msg: 'You have mild anxiety. Self-care strategies can be very effective at this level.', suggestions: ['Try breathing exercises', 'Limit news/social media', 'Establish a sleep routine', 'Talk to a trusted friend'] },
      { max: 14, label: 'Moderate Anxiety', color: 'orange', msg: 'Moderate anxiety detected. Professional support is recommended.', suggestions: ['Book a therapy session', 'Try CBT techniques', 'Practice progressive muscle relaxation', 'Consider a support group'] },
      { max: 21, label: 'Severe Anxiety', color: 'red', msg: 'Severe anxiety detected. Please reach out to a mental health professional.', suggestions: ['Seek professional help immediately', 'Contact a crisis helpline if needed', 'Talk to someone you trust today', 'Book an urgent therapy session'] },
    ]
  },
  mood: {
    title: 'Mood & Depression Screening (PHQ-9)',
    emoji: '😔',
    color: 'blue',
    questions: [
      { q: 'Little interest or pleasure in doing things?', opts: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'] },
      { q: 'Feeling down, depressed, or hopeless?', opts: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'] },
      { q: 'Trouble falling or staying asleep, or sleeping too much?', opts: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'] },
      { q: 'Feeling tired or having little energy?', opts: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'] },
      { q: 'Poor appetite or overeating?', opts: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'] },
      { q: 'Feeling bad about yourself or that you are a failure?', opts: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'] },
      { q: 'Trouble concentrating on things?', opts: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'] },
      { q: 'Moving or speaking so slowly that other people could have noticed?', opts: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'] },
      { q: 'Thoughts that you would be better off dead or of hurting yourself?', opts: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'] },
    ],
    levels: [
      { max: 4, label: 'Minimal', color: 'green', msg: 'Your mood appears stable. Keep nurturing your mental wellbeing.', suggestions: ['Stay socially connected', 'Exercise regularly', 'Practice gratitude daily'] },
      { max: 9, label: 'Mild', color: 'yellow', msg: 'Mild symptoms detected. Self-care and monitoring are recommended.', suggestions: ['Increase physical activity', 'Maintain social connections', 'Consider journaling', 'Talk to someone you trust'] },
      { max: 14, label: 'Moderate', color: 'orange', msg: 'Moderate symptoms. Professional support is strongly recommended.', suggestions: ['Book a therapy session soon', 'Reach out to a trusted person', 'Avoid isolation', 'Practice self-compassion'] },
      { max: 27, label: 'Severe', color: 'red', msg: 'Severe symptoms detected. Please seek professional help immediately.', suggestions: ['Contact a mental health professional today', 'Call a crisis helpline if needed', 'Do not face this alone', 'Emergency: 988 Suicide & Crisis Lifeline'] },
    ]
  }
}

const colorMap = { green: 'bg-green-100 text-green-800 border-green-300', yellow: 'bg-yellow-100 text-yellow-800 border-yellow-300', orange: 'bg-orange-100 text-orange-800 border-orange-300', red: 'bg-red-100 text-red-800 border-red-300', purple: 'bg-purple-100 text-purple-800', blue: 'bg-blue-100 text-blue-800' }

export default function SelfAssessment() {
  const [activeQuiz, setActiveQuiz] = useState(null)
  const [answers, setAnswers] = useState({})
  const [result, setResult] = useState(null)
  const [step, setStep] = useState(0)

  const startQuiz = key => { setActiveQuiz(key); setAnswers({}); setResult(null); setStep(0) }
  const reset = () => { setActiveQuiz(null); setAnswers({}); setResult(null); setStep(0) }

  const answer = (qi, val) => {
    const newAnswers = { ...answers, [qi]: val }
    setAnswers(newAnswers)
    const quiz = QUIZZES[activeQuiz]
    if (qi < quiz.questions.length - 1) {
      setTimeout(() => setStep(qi + 1), 300)
    } else {
      const total = Object.values(newAnswers).reduce((a, b) => a + b, 0)
      const level = quiz.levels.find(l => total <= l.max) || quiz.levels[quiz.levels.length - 1]
      setResult({ total, level, max: quiz.questions.length * (quiz.questions[0].opts.length - 1) })
    }
  }

  if (!activeQuiz) return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">🧠 Self-Assessment Tools</h1>
        <p className="text-gray-500 mt-1">Understand your mental health with evidence-based assessments</p>
      </div>
      <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4 mb-8 text-sm text-yellow-800">
        ⚠️ These assessments are for informational purposes only and do not replace professional diagnosis. If you're in crisis, please call 988 or visit your nearest emergency room.
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {Object.entries(QUIZZES).map(([key, quiz]) => (
          <button key={key} onClick={() => startQuiz(key)} className="card-hover text-left">
            <div className="text-4xl mb-3">{quiz.emoji}</div>
            <h3 className="font-bold text-gray-900 mb-2">{quiz.title}</h3>
            <p className="text-sm text-gray-500 mb-4">{quiz.questions.length} questions · ~2 minutes</p>
            <span className="btn-primary text-sm py-2 px-4 inline-block">Start Assessment</span>
          </button>
        ))}
      </div>
    </div>
  )

  const quiz = QUIZZES[activeQuiz]
  const currentQ = quiz.questions[step]
  const progress = ((step) / quiz.questions.length) * 100

  if (result) return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
      <div className="card text-center">
        <div className="text-5xl mb-4">{quiz.emoji}</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">{quiz.title}</h2>
        <div className={`inline-flex items-center gap-2 px-5 py-2 rounded-full border-2 font-bold text-lg mb-4 ${colorMap[result.level.color]}`}>
          {result.level.label}
        </div>
        <p className="text-gray-600 mb-6 leading-relaxed">{result.level.msg}</p>
        <div className="bg-gray-50 rounded-2xl p-4 mb-6 text-left">
          <h3 className="font-bold text-gray-900 mb-3">💡 Recommendations</h3>
          <ul className="space-y-2">
            {result.level.suggestions.map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <svg className="w-4 h-4 text-primary-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex gap-3">
          <button onClick={reset} className="btn-secondary flex-1">Take Another</button>
          <a href="/therapy" className="btn-primary flex-1 text-center">Book Therapy</a>
        </div>
      </div>
    </div>
  )

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={reset} className="text-gray-400 hover:text-gray-600">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </button>
        <div className="flex-1">
          <div className="flex justify-between text-xs text-gray-500 mb-1"><span>{quiz.title}</span><span>{step + 1}/{quiz.questions.length}</span></div>
          <div className="h-2 bg-gray-200 rounded-full"><div className="h-2 bg-primary-500 rounded-full transition-all" style={{ width: `${progress}%` }} /></div>
        </div>
      </div>
      <div className="card">
        <p className="text-lg font-semibold text-gray-900 mb-6">{currentQ.q}</p>
        <div className="space-y-3">
          {currentQ.opts.map((opt, i) => (
            <button key={i} onClick={() => answer(step, i)}
              className={`w-full text-left px-4 py-3 rounded-xl border-2 font-medium text-sm transition-all hover:border-primary-400 hover:bg-primary-50 ${answers[step] === i ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-gray-200 text-gray-700'}`}>
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
