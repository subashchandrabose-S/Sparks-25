import { useEffect, useRef } from 'react'
import './SparkBackground.css'

const SparkBackground = () => {
  const particlesRef = useRef(null)
  const animationRef = useRef(null)

  useEffect(() => {
    const particlesContainer = particlesRef.current
    // 
    // Create particles
    const createParticles = () => {
      for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div')
        particle.classList.add('particle')
        
        const size = Math.random() * 20 + 5
        particle.style.width = `${size}px`
        particle.style.height = `${size}px`
        
        particle.style.left = `${Math.random() * 100}vw`
        particle.style.top = `${Math.random() * 100}vh`
        
        particle.style.animationDuration = `${Math.random() * 20 + 10}s`
        particle.style.animationDelay = `${Math.random() * 5}s`
        
        particlesContainer.appendChild(particle)
      }
    }

    // Create sparks
    const createSparks = () => {
      for (let i = 0; i < 5; i++) {
        const spark = document.createElement('div')
        spark.classList.add('spark')
        
        spark.style.setProperty('--random', Math.random())
        spark.style.left = `${Math.random() * 100}vw`
        spark.style.top = `${Math.random() * 100}vh`
        
        spark.style.animationDuration = `${Math.random() * 3 + 3}s`
        spark.style.animationDelay = `${Math.random() * 2}s`
        
        particlesContainer.appendChild(spark)
        
        // Remove spark after animation completes
        setTimeout(() => {
          if (spark.parentNode) {
            spark.remove()
          }
        }, 5000)
      }
      
      animationRef.current = setTimeout(createSparks, 300)
    }

    createParticles()
    createSparks()

    // Cleanup function
    return () => {
      if (animationRef.current) {
        clearTimeout(animationRef.current)
      }
    }
  }, [])

  return (
    <div className="background">
      <div className="particles" ref={particlesRef}></div>
      <div className="wave"></div>
      <div className="wave"></div>
    </div>
  )
}

export default SparkBackground