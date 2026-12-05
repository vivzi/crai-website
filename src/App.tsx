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
                <span className="tag">v0.3</span>
              </div>
          </div>
          <div className="hero-right">

          </div>
        </div>
      </div>
    </main>
  )
}

export default App
