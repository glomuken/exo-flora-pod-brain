import React, { useState, useEffect } from 'react';
import { Activity, Thermometer, Battery, Zap, Droplets, Wind, Camera, ExternalLink } from 'lucide-react';
import JezeroCraterVisualization from './JezeroCraterVisualization';

const Dashboard = () => {
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOverview();
    const interval = setInterval(fetchOverview, 10000); // Update every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchOverview = async () => {
    try {
      const response = await fetch('/api/maep/overview');
      const data = await response.json();
      setOverview(data);
    } catch (error) {
      console.error('Failed to fetch overview:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!overview) {
    return (
      <div className="dashboard">
        <div className="card">
          <h2>Failed to load mission data</h2>
          <p>Please check your connection and try again.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Mars Mission Control</h1>
        <p>Monitoring {overview.total_pods} Exo Flora Smart Pods</p>
      </div>

      {/* Mission Overview Cards */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Mission Status</h3>
          <Activity className="card-icon" />
        </div>
        <div className="metric-grid">
          <div className="metric">
            <span className="metric-value">{overview.active_pods}</span>
            <span className="metric-label">Active Pods</span>
          </div>
          <div className="metric">
            <span className="metric-value">{overview.total_pods}</span>
            <span className="metric-label">Total Pods</span>
          </div>
          <div className="metric">
            <span className="metric-value">{overview.active_alerts}</span>
            <span className="metric-label">Active Alerts</span>
          </div>
        </div>
      </div>

      {/* Resource Production */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Daily Production</h3>
          <Droplets className="card-icon" />
        </div>
        <div className="metric-grid">
          <div className="metric">
            <span className="metric-value">{Math.round(overview.total_oxygen_production)}</span>
            <span className="metric-label">Oxygen <span className="metric-unit">L</span></span>
          </div>
          <div className="metric">
            <span className="metric-value">{Math.round(overview.total_water_extraction)}</span>
            <span className="metric-label">Water <span className="metric-unit">L</span></span>
          </div>
          <div className="metric">
            <span className="metric-value">{Math.round(overview.total_debris_processed)}</span>
            <span className="metric-label">Debris <span className="metric-unit">kg</span></span>
          </div>
        </div>
      </div>

      {/* Pod Status Grid */}
      {Object.entries(overview.pods).map(([podId, pod]) => (
        <div key={podId} className="card">
          <div className="card-header">
            <h3 className="card-title">{podId}</h3>
            <div className={`status-badge status-${pod.status}`}>
              {pod.status}
            </div>
          </div>
          
          <div className="metric-grid">
            <div className="metric">
              <span className="metric-value">{Math.round(pod.health)}</span>
              <span className="metric-label">Health Score</span>
            </div>
            <div className="metric">
              <span className="metric-value">{pod.location}</span>
              <span className="metric-label">Location</span>
            </div>
          </div>

          <div style={{ marginTop: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>
                System Health
              </span>
              <span style={{ fontSize: '0.875rem', color: '#ff6b35' }}>
                {Math.round(pod.health)}%
              </span>
            </div>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${pod.health}%` }}
              ></div>
            </div>
          </div>

          {pod.coordinates && (
            <div style={{ marginTop: '1rem', fontSize: '0.875rem', color: 'rgba(255,255,255,0.6)' }}>
              Coordinates: {pod.coordinates[0].toFixed(1)}°, {pod.coordinates[1].toFixed(1)}°
            </div>
          )}
        </div>
      ))}

      {/* Environmental Summary */}
      <div className="card" style={{ gridColumn: '1 / -1' }}>
        <div className="card-header">
          <h3 className="card-title">Mars Environmental Overview</h3>
          <Wind className="card-icon" />
        </div>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '2rem',
          marginTop: '1rem'
        }}>
          <div className="metric">
            <Thermometer size={24} color="#ff6b35" style={{ margin: '0 auto 0.5rem' }} />
            <span className="metric-value">-65°C</span>
            <span className="metric-label">Avg Surface Temp</span>
          </div>
          <div className="metric">
            <Battery size={24} color="#ff6b35" style={{ margin: '0 auto 0.5rem' }} />
            <span className="metric-value">0.6%</span>
            <span className="metric-label">Mars Atmosphere Density</span>
          </div>
          <div className="metric">
            <Zap size={24} color="#ff6b35" style={{ margin: '0 auto 0.5rem' }} />
            <span className="metric-value">43%</span>
            <span className="metric-label">Solar Efficiency</span>
          </div>
          <div className="metric">
            <Wind size={24} color="#ff6b35" style={{ margin: '0 auto 0.5rem' }} />
            <span className="metric-value">Low</span>
            <span className="metric-label">Dust Storm Activity</span>
          </div>
        </div>
        
        <div style={{ 
          marginTop: '2rem', 
          padding: '1rem', 
          background: 'rgba(16, 185, 129, 0.1)', 
          borderRadius: '8px',
          border: '1px solid rgba(16, 185, 129, 0.2)'
        }}>
          <h4 style={{ marginBottom: '0.75rem', color: '#10b981', fontSize: '1rem' }}>
            Mars Global Simulant (MGS-1) Processing Active
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div>
              <strong style={{ fontSize: '0.875rem' }}>Primary Minerals:</strong>
              <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', marginTop: '0.25rem' }}>
                Plagioclase (27%), Basalt Glass (23%), Pyroxene (20%), Olivine (14%)
              </p>
            </div>
            <div>
              <strong style={{ fontSize: '0.875rem' }}>ISRU Applications:</strong>
              <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', marginTop: '0.25rem' }}>
                Water extraction, metal production, construction materials, life support
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Jezero Crater Habitat Visualization */}
      <div className="card" style={{ gridColumn: '1 / -1' }}>
        <div className="card-header">
          <h3 className="card-title">Mission Habitat Location</h3>
          <Activity className="card-icon" />
        </div>
        <JezeroCraterVisualization />
      </div>

      {/* Live Feeds Preview */}
      <div className="card" style={{ gridColumn: '1 / -1' }}>
        <div className="card-header">
          <h3 className="card-title">Live Mars Feeds</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <a 
              href="/live-feeds" 
              style={{ 
                color: '#ff6b35', 
                textDecoration: 'none', 
                fontSize: '0.875rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem'
              }}
            >
              View All <ExternalLink size={14} />
            </a>
            <Camera className="card-icon" />
          </div>
        </div>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '1rem',
          marginTop: '1rem'
        }}>
          {/* NASA Perseverance Feed Preview */}
          <div style={{
            background: 'rgba(59, 130, 246, 0.1)',
            border: '1px solid rgba(59, 130, 246, 0.2)',
            borderRadius: '8px',
            padding: '1rem',
            position: 'relative'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <div style={{ 
                width: '6px', 
                height: '6px', 
                borderRadius: '50%', 
                background: '#10b981',
                animation: 'pulse 2s infinite'
              }}></div>
              <span style={{ fontSize: '0.75rem', fontWeight: '600', color: '#3b82f6' }}>
                NASA LIVE
              </span>
            </div>
            
            <div style={{
              aspectRatio: '16/9',
              background: 'linear-gradient(45deg, #8B4513, #CD853F)',
              borderRadius: '4px',
              marginBottom: '0.75rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Camera size={32} style={{ opacity: 0.6, color: 'white' }} />
            </div>
            
            <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.5rem' }}>
              Perseverance - Jezero Crater
            </h4>
            <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)' }}>
              Real-time exploration feed from NASA's Perseverance rover
            </p>
            
            <div style={{ 
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              background: 'rgba(0,0,0,0.7)',
              color: 'white',
              padding: '0.25rem 0.5rem',
              borderRadius: '4px',
              fontSize: '0.7rem'
            }}>
              18.44°N, 77.45°E
            </div>
          </div>

          {/* Exo Flora Pod Feed Preview */}
          <div style={{
            background: 'rgba(255, 107, 53, 0.1)',
            border: '1px solid rgba(255, 107, 53, 0.2)',
            borderRadius: '8px',
            padding: '1rem',
            position: 'relative'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <div style={{ 
                width: '6px', 
                height: '6px', 
                borderRadius: '50%', 
                background: '#10b981',
                animation: 'pulse 2s infinite'
              }}></div>
              <span style={{ fontSize: '0.75rem', fontWeight: '600', color: '#ff6b35' }}>
                EFS LIVE
              </span>
            </div>
            
            <div style={{
              aspectRatio: '16/9',
              background: 'linear-gradient(135deg, #1a1a2e, #16213e)',
              borderRadius: '4px',
              marginBottom: '0.75rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Camera size={32} style={{ opacity: 0.6, color: '#ff6b35' }} />
            </div>
            
            <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.5rem' }}>
              EFS-POD-001 External View
            </h4>
            <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)' }}>
              Debris processing operations at Gale Crater site
            </p>
            
            <div style={{ 
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              background: 'rgba(255, 107, 53, 0.3)',
              color: 'white',
              padding: '0.25rem 0.5rem',
              borderRadius: '4px',
              fontSize: '0.7rem'
            }}>
              4.50°S, 137.44°E
            </div>
          </div>

          {/* Orbital Feed Preview */}
          <div style={{
            background: 'rgba(16, 185, 129, 0.1)',
            border: '1px solid rgba(16, 185, 129, 0.2)',
            borderRadius: '8px',
            padding: '1rem',
            position: 'relative'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <div style={{ 
                width: '6px', 
                height: '6px', 
                borderRadius: '50%', 
                background: '#10b981',
                animation: 'pulse 2s infinite'
              }}></div>
              <span style={{ fontSize: '0.75rem', fontWeight: '600', color: '#10b981' }}>
                ORBITAL LIVE
              </span>
            </div>
            
            <div style={{
              aspectRatio: '16/9',
              background: 'linear-gradient(180deg, #000011, #8B4513)',
              borderRadius: '4px',
              marginBottom: '0.75rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Activity size={32} style={{ opacity: 0.6, color: '#10b981' }} />
            </div>
            
            <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.5rem' }}>
              EFS-POD-002 Orbital View
            </h4>
            <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)' }}>
              Low Mars orbit perspective and dust collection
            </p>
            
            <div style={{ 
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              background: 'rgba(16, 185, 129, 0.3)',
              color: 'white',
              padding: '0.25rem 0.5rem',
              borderRadius: '4px',
              fontSize: '0.7rem'
            }}>
              400km ALT
            </div>
          </div>
        </div>

        <div style={{ 
          marginTop: '1.5rem', 
          padding: '1rem', 
          background: 'rgba(59, 130, 246, 0.1)', 
          borderRadius: '8px',
          border: '1px solid rgba(59, 130, 246, 0.2)',
          textAlign: 'center'
        }}>
          <h4 style={{ marginBottom: '0.5rem', color: '#3b82f6' }}>
            🔴 Live Mars Operations Feed
          </h4>
          <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)', marginBottom: '1rem' }}>
            Access real-time visual data from NASA rovers and Exo Flora Smart Pod operations across Mars surface and orbital locations.
          </p>
          <a 
            href="/live-feeds" 
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.75rem 1.5rem',
              background: '#3b82f6',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '6px',
              fontSize: '0.875rem',
              fontWeight: '600',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#2563eb';
              e.target.style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = '#3b82f6';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            <Camera size={16} />
            View All Live Feeds
          </a>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;