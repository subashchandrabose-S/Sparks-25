import { useState, useEffect } from 'react'
import { FaArrowDown, FaTimes } from 'react-icons/fa'
import './Hero.css' // We'll create this CSS file

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [showCards, setShowCards] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const handleGetStarted = () => {
    setShowCards(true)
  }

  const handleCloseCards = () => {
    setShowCards(false)
  }

  return (
    <section className="hero">
      <div className={`hero-content ${isVisible ? 'fade-in' : ''}`}>
        <h1 className="hero-title">
          Welcome to <span className="gradient-text">Spark</span>
        </h1>
        <p className="hero-description">
          Experience the future of technology with our cutting-edge solutions. 
          We bring innovation and creativity together to build amazing digital experiences.
        </p>
        <div className="hero-buttons">
          <button className="btn primary pulse" onClick={handleGetStarted}>Get Started</button>
        </div>
      </div>
      
      {showCards && (
        <div className="cards-overlay">
          <div className="cards-container">
            <button className="close-cards-btn" onClick={handleCloseCards}>
              <FaTimes />
            </button>
            <h2>Choose Your Event</h2>
            <div className="cards-wrapper">
              <div className="flip-card">
                <div className="flip-card-inner">
                  <div className="flip-card-front">
                    <h3>Track1</h3>
                    <p>Join events as a participant</p>
                    <button className="flip-btn">Learn More</button>
                  </div>
                  <div className="flip-card-back">
                    <h3>Register To Track1</h3>
                    <form className="register-form">
                      <input type="text" placeholder="Full Name" />
                      <input type="email" placeholder="Email Address" />
                      <button type="submit" className="register-btn">Register Now</button>
                    </form>
                  </div>
                </div>
              </div>
              
              <div className="flip-card">
                <div className="flip-card-inner">
                  <div className="flip-card-front">
                    <h3>Track2</h3>
                    <p>Host and manage events</p>
                    <button className="flip-btn">Learn More</button>
                  </div>
                  <div className="flip-card-back">
                    <h3>Register To Track2</h3>
                    <form className="register-form">
                      <input type="text" placeholder="Organization Name" />
                      <input type="email" placeholder="Email Address" />
                      <input type="tel" placeholder="Phone Number" />
                      <button type="submit" className="register-btn">Apply Now</button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      <div className="scroll-indicator">
        <FaArrowDown className="bounce" />
      </div>
    </section>
  )
}

export default Hero