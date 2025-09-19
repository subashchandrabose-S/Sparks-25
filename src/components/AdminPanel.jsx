import { useState } from 'react'
import { FaUsers, FaChartBar, FaCog, FaBell } from 'react-icons/fa'

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('dashboard')

  return (
    <section className="admin-panel">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <p>Manage your application settings and data</p>
      </div>
      
      <div className="admin-content">
        <div className="admin-sidebar">
          <div 
            className={`sidebar-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <FaChartBar /> Dashboard
          </div>
          
          
        </div>
        
        <div className="admin-main">
          {activeTab === 'dashboard' && (
            <div className="tab-content">
              <h2>Dashboard Overview</h2>
              <div className="stats-grid">
                <div className="stat-card">
                  <h3>Track 1</h3>
                  <p className="stat-number">1,254</p>
                  <p className="stat-change">+12% this month</p>
                </div>
                <div className="stat-card">
                  <h3>Track 2</h3>
                  <p className="stat-number">$42.5K</p>
                  <a href="https://docs.google.com/spreadsheets/d/17SR0INZLE09k62RRx_HVMEbie4PzWt--yGEQcHQBIXk/edit?usp=drivesdk" className="stat-change">+8% this month</a>
                </div>
               
              </div>
            </div>
          )}
          
          {activeTab === 'users' && (
            <div className="tab-content">
              <h2>User Management</h2>
              <p>Manage your users and permissions here.</p>
            </div>
          )}
          
          {activeTab === 'notifications' && (
            <div className="tab-content">
              <h2>Notification Center</h2>
              <p>Send and manage notifications to your users.</p>
            </div>
          )}
          
          {activeTab === 'settings' && (
            <div className="tab-content">
              <h2>System Settings</h2>
              <p>Configure your application settings.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default AdminPanel