import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { Activity, Satellite, Settings, AlertCircle, Home, BarChart3, Microscope, Camera } from 'lucide-react';
import Dashboard from './components/Dashboard';
import PodDetail from './components/PodDetail';
import Analytics from './components/Analytics';
import Alerts from './components/Alerts';
import MarsSoilAnalysis from './components/MarsSoilAnalysis';
import LiveFeeds from './components/LiveFeeds';
import './App.css';

function App() {
  const [pods, setPods] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // Fetch initial pod list
    fetchPods();
    
    // Set up WebSocket connections for real-time updates
    setupWebSockets();
    
    // Clean up on unmount
    return () => {
      // WebSocket cleanup would go here
    };
  }, []);

  const fetchPods = async () => {
    try {
      const response = await fetch('/api/maep/pods');
      const podList = await response.json();
      setPods(podList);
    } catch (error) {
      console.error('Failed to fetch pods:', error);
    }
  };

  const setupWebSockets = () => {
    // In a real implementation, we would set up Socket.IO connections here
    // For demo purposes, we'll simulate the connection status
    setIsConnected(true);
  };

  return (
    <Router>
      <div className="App">
        <nav className="sidebar">
          <div className="nav-header">
            <div className="logo">
              <img src="/exo-flora-icon.svg" alt="Exo Flora" className="logo-icon" />
              <span>Exo Flora Control</span>
            </div>
            <div className={`connection-status ${isConnected ? 'connected' : 'disconnected'}`}>
              <div className="status-indicator"></div>
              <span>{isConnected ? 'Connected' : 'Disconnected'}</span>
            </div>
          </div>
          
          <ul className="nav-menu">
            <li>
              <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>
                <Home size={18} />
                <span>Dashboard</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/analytics" className={({ isActive }) => isActive ? 'active' : ''}>
                <BarChart3 size={18} />
                <span>Analytics</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/soil-analysis" className={({ isActive }) => isActive ? 'active' : ''}>
                <Microscope size={18} />
                <span>Mars Soil Analysis</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/live-feeds" className={({ isActive }) => isActive ? 'active' : ''}>
                <Camera size={18} />
                <span>Live Feeds</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/alerts" className={({ isActive }) => isActive ? 'active' : ''}>
                <AlertCircle size={18} />
                <span>Alerts</span>
              </NavLink>
            </li>
          </ul>

          <div className="pod-list">
            <h3>Active Pods</h3>
            {pods.map(podId => (
              <NavLink 
                key={podId} 
                to={`/pod/${podId}`}
                className={({ isActive }) => `pod-link ${isActive ? 'active' : ''}`}
              >
                <Activity size={16} />
                <span>{podId}</span>
              </NavLink>
            ))}
          </div>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/pod/:podId" element={<PodDetail />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/soil-analysis" element={<MarsSoilAnalysis />} />
            <Route path="/live-feeds" element={<LiveFeeds />} />
            <Route path="/alerts" element={<Alerts />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;