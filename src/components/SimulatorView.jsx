import { useState, useEffect } from 'react'
import QuestionCard from './QuestionCard'
import { ChevronLeft, ChevronRight, CheckCircle, Timer } from 'lucide-react'

const MOCK_QUESTIONS = [
  {
    id: 1,
    question: "Which AWS service is best suited for migration of large amounts of data (petabyte-scale) when network bandwidth is limited?",
    options: ["AWS Direct Connect", "AWS Snowball", "AWS DataSync", "Amazon S3 Transfer Acceleration"],
    correctAnswer: 1,
    explanation: "AWS Snowball is a petabyte-scale data transport solution that uses physical storage devices to transfer large amounts of data into and out of the AWS Cloud."
  },
  {
    id: 2,
    question: "A company needs to store data that is infrequently accessed but requires immediate availability when needed. Which S3 storage class is most cost-effective?",
    options: ["S3 Standard", "S3 Intelligent-Tiering", "S3 Standard-IA", "S3 Glacier Instant Retrieval"],
    correctAnswer: 3,
    explanation: "S3 Glacier Instant Retrieval is the most cost-effective for archive data that is rarely accessed but requires millisecond retrieval."
  }
]

export default function SimulatorView({ onExit }) {
  const [currentIdx, setCurrentIdx] = useState(0)
  const [answers, setAnswers] = useState({})
  const [showResults, setShowResults] = useState(false)
  const [timeLeft, setTimeLeft] = useState(3600) // 1 hour

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleSelect = (optionIdx) => {
    setAnswers({ ...answers, [currentIdx]: optionIdx })
  }

  const calculateScore = () => {
    let correct = 0
    MOCK_QUESTIONS.forEach((q, i) => {
      if (answers[i] === q.correctAnswer) correct++
    })
    return (correct / MOCK_QUESTIONS.length) * 100
  }

  if (showResults) {
    const score = calculateScore()
    return (
      <div className="glass-card" style={{ padding: '3rem', textAlign: 'center' }}>
        <CheckCircle size={64} color="var(--primary)" style={{ marginBottom: '1rem' }} />
        <h2>Exam Completed!</h2>
        <h1 style={{ fontSize: '4rem', margin: '1rem 0' }}>{score.toFixed(0)}%</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          You answered {Object.values(answers).length} questions.
        </p>
        <button className="btn-primary" onClick={onExit}>Back to Home</button>
      </div>
    )
  }

  return (
    <div className="simulator">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div className="glass-card" style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Timer size={18} />
          <span style={{ fontWeight: '500' }}>{formatTime(timeLeft)}</span>
        </div>
        <div style={{ fontWeight: '600' }}>
          Question {currentIdx + 1} of {MOCK_QUESTIONS.length}
        </div>
        <button className="btn-primary" onClick={() => setShowResults(true)}>Finish Exam</button>
      </div>

      <QuestionCard 
        question={MOCK_QUESTIONS[currentIdx]} 
        selectedOption={answers[currentIdx]}
        onSelect={handleSelect}
      />

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
        <button 
          className="btn-primary" 
          disabled={currentIdx === 0}
          onClick={() => setCurrentIdx(prev => prev - 1)}
          style={{ opacity: currentIdx === 0 ? 0.5 : 1 }}
        >
          <ChevronLeft /> Previous
        </button>
        <button 
          className="btn-primary"
          onClick={() => {
            if (currentIdx < MOCK_QUESTIONS.length - 1) {
              setCurrentIdx(prev => prev + 1)
            } else {
              setShowResults(true)
            }
          }}
        >
          {currentIdx === MOCK_QUESTIONS.length - 1 ? 'Finish' : 'Next'} <ChevronRight />
        </button>
      </div>
    </div>
  )
}
