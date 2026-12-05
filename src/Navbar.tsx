import './App.css'
import logo from './assets/logo.png'

function Navbar() {
    return (
        <nav>
            <div className="left-container">
                <img src={logo} alt="logo" width="100" height="100" />
                crai
            </div>
            <div className="middle-container">
                <button className="nav-primary-button">Download</button>
                <button className="nav-secondary-button">Support</button>
            </div>
            <div className="right-container">
                <button className="nav-secondary-button">GitHub</button>
            </div>
        </nav>
    )
}

export default Navbar