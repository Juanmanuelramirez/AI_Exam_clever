import { motion } from 'framer-motion'

export default function QuestionCard({ question, selectedOption, onSelect }) {
  return (
    <motion.div 
      key={question.id}
      initial={{ x: 20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="glass-card" 
      style={{ padding: '2rem' }}
    >
      <h3 style={{ fontSize: '1.4rem', lineHeight: '1.6', marginBottom: '2rem' }}>
        {question.question}
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {question.options.map((option, idx) => (
          <button
            key={idx}
            onClick={() => onSelect(idx)}
            className="option-btn"
            style={{
              textAlign: 'left',
              padding: '1rem 1.5rem',
              borderRadius: '12px',
              border: `1px solid ${selectedOption === idx ? 'var(--primary)' : 'var(--glass-border)'}`,
              background: selectedOption === idx ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              fontSize: '1.1rem',
              transition: 'all 0.2s ease'
            }}
          >
            <span style={{ 
              display: 'inline-block', 
              width: '28px', 
              height: '28px', 
              borderRadius: '50%', 
              background: selectedOption === idx ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
              textAlign: 'center',
              lineHeight: '28px',
              marginRight: '1rem',
              fontSize: '0.9rem'
            }}>
              {String.fromCharCode(65 + idx)}
            </span>
            {option}
          </button>
        ))}
      </div>

      {selectedOption !== undefined && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ 
            marginTop: '2rem', 
            padding: '1.5rem', 
            background: 'rgba(255,255,255,0.02)', 
            borderRadius: '12px',
            borderLeft: '4px solid var(--primary)'
          }}
        >
          <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary)' }}>Explanation</h4>
          <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: '1.5' }}>
            {question.explanation}
          </p>
        </motion.div>
      )}
    </motion.div>
  )
}
