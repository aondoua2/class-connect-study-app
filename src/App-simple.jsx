import React from 'react'

function App() {
  return (
    <div style={{
      background: 'linear-gradient(135deg, #0b1220 0%, #0a0f1b 50%, #070b14 100%)',
      minHeight: '100vh',
      color: 'white',
      padding: '50px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
          🎯 Class Connect
        </h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
          Find your perfect study partners!
        </p>
        <p style={{ fontSize: '1rem', marginBottom: '2rem' }}>
          React is working! This is a simple test page.
        </p>
        <button style={{
          background: 'linear-gradient(45deg, #3b82f6, #8b5cf6)',
          color: 'white',
          padding: '15px 30px',
          border: 'none',
          borderRadius: '8px',
          fontSize: '1.1rem',
          cursor: 'pointer'
        }}>
          Test Button
        </button>
      </div>
    </div>
  )
}

export default App
