import Navbar from './Navbar.tsx'
import Footer from './Footer.tsx'
import screenshot from './assets/crai-screenshot.png'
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
            <img className="screenshot" src={screenshot} alt="screenshot" />
          </div>
        </div>
        <div className="how-it-works">
          <div className="how-it-works-top">
            <p className="hiw-tag">// HOW IT WORKS</p>
            <p className="hiw-header">Inside the neural network.</p>
            <p className="hiw-description">There are no hard coded strategies nor is there any rule-based deck logic. The same neural network which learnt from its past games is the one that decides every action in a live game.</p>
          </div>
          <div className="how-it-works-bottom">
            <div className="hiw-box">
              <div className="top-container">
                <h2 className="hiw-box-header">Observe</h2>
                <p className="hiw-box-number">01</p>
              </div>
              <p className="hiw-box-description">Every frame, the network sees the full game (the towers and their HP, elixir, the current hand and all the positions.) as a compact tensor.</p>
            </div>
            <div className="hiw-box">
              <div className="top-container">
                <h2 className="hiw-box-header">Act</h2>
                <p className="hiw-box-number">02</p>
              </div>
              <p className="hiw-box-description">The network outputs an action every one-tenth of a second. It decides which card to deploy and where on the grid, balancing pushes, defending towers and resourcefully spending elixir in real time.</p>
            </div>
            <div className="hiw-box">
              <div className="top-container">
                <h2 className="hiw-box-header">Learn</h2>
                <p className="hiw-box-number">03</p>
              </div>
              <p className="hiw-box-description">The environment rewards tower damage, positive elixir trades and winning. No parameter of the neural network is tuned by hand, it simply plays and learns from each win and loss.</p>
            </div>
          </div>
        </div>
        <div className="roadmap">
          <p className="hiw-tag">// ROADMAP</p>
          <p className="hiw-header">Where it's heading.</p>
          <p className="hiw-description">Three milestones, progress report updated as soon as my GitHub project makes progress.</p>
          <div className="milestones">
            <div className="milestone">
              <p className="milestone-timestamp">NOW</p>
              <p className="milestone-header">Clash Royale Simulator</p>
              <p className="milestone-description">Default deck only with controller compatible with a neural network.</p>
            </div>
            <div className="milestone">
              <p className="milestone-timestamp">NEXT</p>
              <p className="milestone-header">Neural Network Integration</p>
              <p className="milestone-description">Reinforcement learning with PPO self-play.</p>
            </div>
            <div className="milestone">
              <p className="milestone-timestamp">LATER</p>
              <p className="milestone-header">OpenCV Game State Translator</p>
              <p className="milestone-description">Parse the real Clash Royale and convert it into a game state the neural network understands.</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}

export default App
