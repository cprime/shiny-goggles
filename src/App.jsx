import { useState } from 'react'
import './App.css'

function App() {
  const [liked, setLiked] = useState(false)

  return (
    <div className="container">
      <div className="card">
        <div className="emoji">👋</div>
        <h1 className="title">Hello, World!</h1>
        <p className="subtitle">
          Welcome to <strong>Shiny Goggles</strong> — a React app hosted on GitHub Pages.
        </p>
        <button
          className={`like-btn${liked ? ' liked' : ''}`}
          onClick={() => setLiked((prev) => !prev)}
        >
          {liked ? '❤️ Liked!' : '🤍 Like this page'}
        </button>
      </div>
    </div>
  )
}

export default App
