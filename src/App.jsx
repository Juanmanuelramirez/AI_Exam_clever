import { useState } from 'react'
import SimulatorView from './components/SimulatorView'

function App() {
  const [view, setView] = useState('home')

  return (
    <div className="app">
      <nav>
        <div className="logo" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
          Agentic <span style={{ color: 'var(--primary)' }}>Exam</span>
        </div>
        <div className="nav-links">
          <button className="btn-primary" onClick={() => setView('home')}>Home</button>
        </div>
      </nav>

      <main className="container">
        {view === 'home' ? (
          <div className="hero" style={{ textAlign: 'center', marginTop: '4rem' }}>
            <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>Master Your Certifications</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginBottom: '2rem' }}>
              Adaptive, AI-powered exam simulations for AWS, Azure, and more.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button 
                className="btn-primary" 
                style={{ fontSize: '1.1rem', padding: '12px 32px' }}
                onClick={() => setView('simulator')}
              >
                Start Practice Exam
              </button>
            </div>
          </div>
        ) : (
          <SimulatorView onExit={() => setView('home')} />
        )}
      </main>
    </div>
  )
}

export default App
