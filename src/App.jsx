import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AdminLogin from './components/AdminLogin'
import AdminPanel from './components/AdminPanel'
import SparkBackground from './components/SparkBackground'
import './App.css'

function App() {
  const [isAdmin, setIsAdmin] = useState(false)
  const [showLogin, setShowLogin] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLogin = (status) => {
    setIsAdmin(status)
    setShowLogin(false)
  }

  const handleLogout = () => {
    setIsAdmin(false)
  }

  return (
    <div className="app">
      <SparkBackground />
      <Navbar 
        isAdmin={isAdmin} 
        onAdminLogin={() => setShowLogin(true)} 
        onAdminLogout={handleLogout}
        isScrolled={isScrolled}
      />
      
      {!isAdmin && !showLogin && <Hero />}
      
      {showLogin && (
        <AdminLogin 
          onLogin={handleLogin} 
          onCancel={() => setShowLogin(false)} 
        />
      )}
      
      {isAdmin && <AdminPanel />}
    </div>
  )
}

export default App