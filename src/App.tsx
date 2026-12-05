import Navbar from './Navbar.tsx'
import './App.css'

function App() {
  return (
    <main>
      <Navbar />
      <div className="landing">
        <div className="hero">
          <div className="hero-left">
              <div className="tags">
                <span className="tag">REINFORCEMENT LEARNING</span>
                <span className="tag">PYTORCH</span>
                <span className="tag">v0.3.1</span>
              </div>
              <h1 className="hero-header">An AI made to play Clash Royale.</h1>
              <p className="hero-description">crai is a neural network trained by reinforcement learning to play to the game 'Clash Royale' developed by Supercell. It reads the game, manages its elixir, and decides every push itself. No scripted strategies, all of the game is through the AI's own instincts.</p>
              <div className="buttons-frame">
                <button className="primary-button">Download latest</button>
                <button className="secondary-button">Watch it play</button>
              </div>
          </div>
          <div className="hero-right">
            <div className="app-navbar">
              <div className="app-navbar-left">
                <div className="app-navbar-red" />
                <div className="app-navbar-yellow" />
                <div className="app-navbar-green" />
              </div>
              <div className="app-navbar-center">
                Clash Royale
              </div>
              <div className="app-navbar-right">
                <div className="invisible-filler-circle" />
                <div className="invisible-filler-circle" />
                <div className="invisible-filler-circle" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default App
