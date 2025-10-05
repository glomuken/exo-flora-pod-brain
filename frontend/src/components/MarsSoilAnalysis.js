import React, { useState, useEffect } from 'react';
import { Microscope, Beaker, Zap, Droplets, Hammer, Atom } from 'lucide-react';

const MarsSoilAnalysis = () => {
  const [soilData, setSoilData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSoilAnalysis();
  }, []);

  const fetchSoilAnalysis = async () => {
    try {
      const response = await fetch('/api/maep/mars-soil-analysis');
      const data = await response.json();
      setSoilData(data);
    } catch (error) {
      console.error('Failed to fetch soil analysis:', error);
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

  if (!soilData) {
    return (
      <div className="dashboard">
        <div className="card">
          <h2>Failed to load soil analysis data</h2>
          <p>Please check your connection and try again.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Mars Global Simulant (MGS-1) Analysis</h1>
        <p>Based on NASA Curiosity Rover Rocknest soil composition data</p>
      </div>

      {/* Mineral Composition Overview */}
      <div className="card" style={{ gridColumn: '1 / -1' }}>
        <div className="card-header">
          <h3 className="card-title">Mineral Composition (MGS-1 Standard)</h3>
          <Microscope className="card-icon" />
        </div>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '1rem',
          marginTop: '1rem'
        }}>
          {Object.entries(soilData.mineral_composition).map(([mineral, percentage]) => (
            <div 
              key={mineral}
              style={{
                padding: '1rem',
                background: 'rgba(255, 107, 53, 0.1)',
                border: '1px solid rgba(255, 107, 53, 0.2)',
                borderRadius: '8px',
                textAlign: 'center'
              }}
            >
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#ff6b35', marginBottom: '0.5rem' }}>
                {percentage}%
              </div>
              <div style={{ fontSize: '0.875rem', textTransform: 'capitalize' }}>
                {mineral.replace(/_/g, ' ')}
              </div>
            </div>
          ))}
        </div>
        
        <div style={{ 
          marginTop: '2rem', 
          padding: '1rem', 
          background: 'rgba(59, 130, 246, 0.1)', 
          borderRadius: '8px',
          border: '1px solid rgba(59, 130, 246, 0.2)'
        }}>
          <h4 style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Atom size={16} />
            About MGS-1
          </h4>
          <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)', lineHeight: '1.5' }}>
            Mars Global Simulant (MGS-1) was developed by the University of Central Florida based on quantitative 
            mineralogy from NASA's MSL Curiosity rover analysis of Rocknest windblown soil. This represents a 
            "global" basaltic soil composition found across multiple Mars landing sites.
          </p>
        </div>
      </div>

      {/* Water Extraction Potential */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Water Extraction Applications</h3>
          <Droplets className="card-icon" />
        </div>
        
        <div style={{ display: 'grid', gap: '1rem' }}>
          {Object.entries(soilData.processing_applications.water_extraction).map(([mineral, description]) => (
            <div 
              key={mineral}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0.75rem',
                background: 'rgba(6, 182, 212, 0.1)',
                borderRadius: '6px',
                border: '1px solid rgba(6, 182, 212, 0.2)'
              }}
            >
              <span style={{ fontWeight: '600', textTransform: 'capitalize' }}>
                {mineral.replace(/_/g, ' ')}
              </span>
              <span style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>
                {description}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Metal Extraction */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Metal Extraction</h3>
          <Hammer className="card-icon" />
        </div>
        
        <div style={{ display: 'grid', gap: '1rem' }}>
          {Object.entries(soilData.processing_applications.metal_extraction).map(([mineral, description]) => (
            <div 
              key={mineral}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0.75rem',
                background: 'rgba(245, 158, 11, 0.1)',
                borderRadius: '6px',
                border: '1px solid rgba(245, 158, 11, 0.2)'
              }}
            >
              <span style={{ fontWeight: '600', textTransform: 'capitalize' }}>
                {mineral.replace(/_/g, ' ')}
              </span>
              <span style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>
                {description}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Construction Materials */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Construction Materials</h3>
          <Beaker className="card-icon" />
        </div>
        
        <div style={{ display: 'grid', gap: '1rem' }}>
          {Object.entries(soilData.processing_applications.construction_materials).map(([mineral, description]) => (
            <div 
              key={mineral}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0.75rem',
                background: 'rgba(16, 185, 129, 0.1)',
                borderRadius: '6px',
                border: '1px solid rgba(16, 185, 129, 0.2)'
              }}
            >
              <span style={{ fontWeight: '600', textTransform: 'capitalize' }}>
                {mineral === 'basalt_glass' ? 'Basalt Glass' : mineral.replace(/_/g, ' ')}
              </span>
              <span style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>
                {description}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ISRU Potential */}
      <div className="card" style={{ gridColumn: '1 / -1' }}>
        <div className="card-header">
          <h3 className="card-title">In-Situ Resource Utilization (ISRU) Potential</h3>
          <Zap className="card-icon" />
        </div>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '1.5rem',
          marginTop: '1rem'
        }}>
          {Object.entries(soilData.isru_potential).map(([application, description]) => (
            <div 
              key={application}
              style={{
                padding: '1.5rem',
                background: 'rgba(139, 92, 246, 0.1)',
                border: '1px solid rgba(139, 92, 246, 0.2)',
                borderRadius: '8px'
              }}
            >
              <h4 style={{ 
                marginBottom: '0.75rem', 
                color: '#a78bfa',
                textTransform: 'capitalize',
                fontSize: '1rem'
              }}>
                {application.replace(/_/g, ' ')}
              </h4>
              <p style={{ 
                fontSize: '0.875rem', 
                color: 'rgba(255,255,255,0.7)',
                lineHeight: '1.4'
              }}>
                {description}
              </p>
            </div>
          ))}
        </div>
        
        <div style={{ 
          marginTop: '2rem', 
          padding: '1.5rem', 
          background: 'rgba(239, 68, 68, 0.1)', 
          borderRadius: '8px',
          border: '1px solid rgba(239, 68, 68, 0.2)'
        }}>
          <h4 style={{ marginBottom: '1rem', color: '#ef4444' }}>
            Scientific Foundation
          </h4>
          <p style={{ 
            fontSize: '0.875rem', 
            color: 'rgba(255,255,255,0.7)',
            lineHeight: '1.5',
            marginBottom: '1rem'
          }}>
            This analysis is based on the Mars Global Simulant (MGS-1) developed by UCF's CLASS laboratory, 
            which replicates the mineral composition of Martian regolith as measured by NASA's Curiosity rover 
            at the Rocknest site in Gale Crater.
          </p>
          <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)' }}>
            <strong>Reference:</strong> Cannon, K. M., et al. (2019). Mars Global Simulant MGS-1: A Rocknest-based 
            Open Standard for Basaltic Martian Regolith Simulants. <em>Icarus</em>, 317, 470-478.
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarsSoilAnalysis;