import { useState } from 'react'
import { FaTimes, FaUserShield } from 'react-icons/fa'

const AdminLogin = ({ onLogin, onCancel }) => {
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  })
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Simple authentication - In a real app, this would connect to a backend
    if (credentials.username === 'admin' && credentials.password === 'admin123') {
      onLogin(true)
    } else {
      setError('Invalid credentials. Try admin/admin123')
    }
  }

  return (
    <div className="admin-login-overlay">
      <div className="admin-login-modal">
        <div className="login-header">
          <h2><FaUserShield /> Admin Access</h2>
          <button className="close-btn" onClick={onCancel}>
            <FaTimes />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="login-form">
          {error && <div className="error-message">{error}</div>}
          
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              value={credentials.username}
              onChange={handleChange}
              placeholder="Enter admin username"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              placeholder="Enter admin password"
            />
          </div>
          
          <button type="submit" className="login-submit-btn">
            Login to Admin Panel
          </button>
        </form>
        
       
      </div>
    </div>
  )
}

export default AdminLogin