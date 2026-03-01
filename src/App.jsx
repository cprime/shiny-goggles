import { useState } from 'react'
import './App.css'

const DIE_TYPES = [4, 6, 8, 10, 12, 20, 100]

function rollDie(sides) {
  return Math.floor(Math.random() * sides) + 1
}

function App() {
  const [dieType, setDieType] = useState(6)
  const [numDice, setNumDice] = useState(1)
  const [results, setResults] = useState([])

  function handleRoll() {
    const rolls = Array.from({ length: numDice }, () => ({ key: crypto.randomUUID(), value: rollDie(dieType) }))
    setResults(rolls)
  }

  const values = results.map((r) => r.value)
  const sum = values.reduce((a, b) => a + b, 0)
  const max = values.length > 0 ? Math.max(...values) : null
  const min = values.length > 0 ? Math.min(...values) : null

  return (
    <div className="container">
      <div className="card">
        <div className="emoji">🎲</div>
        <h1 className="title">Dice Roller</h1>

        <div className="controls">
          <div className="control-group">
            <label htmlFor="num-dice">Number of Dice</label>
            <input
              id="num-dice"
              type="number"
              min="1"
              max="20"
              value={numDice}
              onChange={(e) => setNumDice(Math.max(1, Math.min(20, Number(e.target.value))))}
            />
          </div>

          <div className="control-group">
            <label>Die Type</label>
            <div className="die-type-group">
              {DIE_TYPES.map((sides) => (
                <button
                  key={sides}
                  className={`die-btn${dieType === sides ? ' selected' : ''}`}
                  onClick={() => setDieType(sides)}
                >
                  d{sides}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button className="roll-btn" onClick={handleRoll}>
          Roll {numDice}d{dieType}
        </button>

        {results.length > 0 && (
          <div className="results">
            <div className="rolls">
              {results.map((roll) => (
                <span key={roll.key} className="roll-result">
                  {roll.value}
                </span>
              ))}
            </div>

            <div className="stats">
              <div className="stat">
                <span className="stat-label">Sum</span>
                <span className="stat-value">{sum}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Max</span>
                <span className="stat-value">{max}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Min</span>
                <span className="stat-value">{min}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
