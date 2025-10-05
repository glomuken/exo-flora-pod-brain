import React from 'react';
import { MapPin, Mountain, Droplets, Wind, Thermometer, Zap } from 'lucide-react';

const JezeroCraterVisualization = ({ style = {} }) => {
  return (
    <div style={{ 
      background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.1) 0%, rgba(245, 158, 11, 0.1) 50%, rgba(139, 92, 246, 0.1) 100%)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '12px',
      padding: '1.5rem',
      position: 'relative',
      overflow: 'hidden',
      ...style
    }}>
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '0.75rem',
        marginBottom: '1.5rem'
      }}>
        <MapPin style={{ color: '#ef4444', fontSize: '1.5rem' }} />
        <div>
          <h3 style={{ 
            fontSize: '1.25rem', 
            fontWeight: 'bold', 
            color: '#ef4444',
            marginBottom: '0.25rem' 
          }}>
            Jezero Crater Habitat
          </h3>
          <p style={{ 
            fontSize: '0.875rem', 
            color: 'rgba(255,255,255,0.7)',
            margin: 0
          }}>
            18.4447°N, 77.4508°E • Elevation: -2,540m
          </p>
        </div>
      </div>

      {/* Crater Visual Representation */}
      <div style={{ 
        position: 'relative',
        height: '120px',
        background: 'linear-gradient(to bottom, rgba(239, 68, 68, 0.2), rgba(245, 158, 11, 0.3))',
        borderRadius: '8px',
        marginBottom: '1rem',
        overflow: 'hidden',
        border: '2px solid rgba(239, 68, 68, 0.3)'
      }}>
        {/* Crater Rim */}
        <div style={{
          position: 'absolute',
          top: '10px',
          left: '20px',
          right: '20px',
          height: '20px',
          background: 'rgba(139, 92, 246, 0.4)',
          borderRadius: '10px',
          border: '1px solid rgba(139, 92, 246, 0.6)'
        }} />
        
        {/* Delta Fan */}
        <div style={{
          position: 'absolute',
          bottom: '15px',
          left: '30px',
          width: '60px',
          height: '30px',
          background: 'linear-gradient(45deg, rgba(16, 185, 129, 0.4), rgba(6, 182, 212, 0.4))',
          borderRadius: '50%',
          border: '1px solid rgba(16, 185, 129, 0.6)',
          transform: 'rotate(-15deg)'
        }} />
        
        {/* Exo Flora Smart Pod Habitat Locations */}
        <div style={{
          position: 'absolute',
          bottom: '25px',
          left: '45px',
          width: '8px',
          height: '8px',
          background: '#10b981',
          borderRadius: '50%',
          border: '2px solid #ffffff',
          boxShadow: '0 0 8px rgba(16, 185, 129, 0.6)'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '35px',
          right: '60px',
          width: '6px',
          height: '6px',
          background: '#3b82f6',
          borderRadius: '50%',
          border: '1px solid #ffffff'
        }} />
        <div style={{
          position: 'absolute',
          top: '45px',
          right: '45px',
          width: '6px',
          height: '6px',
          background: '#f59e0b',
          borderRadius: '50%',
          border: '1px solid #ffffff'
        }} />
        
        {/* Labels */}
        <div style={{
          position: 'absolute',
          top: '5px',
          left: '50%',
          transform: 'translateX(-50%)',
          fontSize: '0.7rem',
          color: 'rgba(255,255,255,0.8)',
          fontWeight: '600'
        }}>
          Crater Rim (28km ⌀)
        </div>
        
        <div style={{
          position: 'absolute',
          bottom: '2px',
          left: '30px',
          fontSize: '0.65rem',
          color: 'rgba(255,255,255,0.7)'
        }}>
          Delta Fan
        </div>
      </div>

      {/* Environmental Conditions */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
        gap: '1rem',
        marginBottom: '1rem'
      }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '0.5rem',
          padding: '0.75rem',
          background: 'rgba(59, 130, 246, 0.1)',
          borderRadius: '6px',
          border: '1px solid rgba(59, 130, 246, 0.2)'
        }}>
          <Thermometer size={16} style={{ color: '#3b82f6' }} />
          <div>
            <div style={{ fontSize: '0.875rem', fontWeight: '600', color: '#3b82f6' }}>
              -67°C
            </div>
            <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)' }}>
              Avg Temp
            </div>
          </div>
        </div>

        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '0.5rem',
          padding: '0.75rem',
          background: 'rgba(16, 185, 129, 0.1)',
          borderRadius: '6px',
          border: '1px solid rgba(16, 185, 129, 0.2)'
        }}>
          <Droplets size={16} style={{ color: '#10b981' }} />
          <div>
            <div style={{ fontSize: '0.875rem', fontWeight: '600', color: '#10b981' }}>
              2.1m
            </div>
            <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)' }}>
              Ice Depth
            </div>
          </div>
        </div>

        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '0.5rem',
          padding: '0.75rem',
          background: 'rgba(245, 158, 11, 0.1)',
          borderRadius: '6px',
          border: '1px solid rgba(245, 158, 11, 0.2)'
        }}>
          <Wind size={16} style={{ color: '#f59e0b' }} />
          <div>
            <div style={{ fontSize: '0.875rem', fontWeight: '600', color: '#f59e0b' }}>
              15 m/s
            </div>
            <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)' }}>
              Wind Speed
            </div>
          </div>
        </div>

        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '0.5rem',
          padding: '0.75rem',
          background: 'rgba(139, 92, 246, 0.1)',
          borderRadius: '6px',
          border: '1px solid rgba(139, 92, 246, 0.2)'
        }}>
          <Zap size={16} style={{ color: '#8b5cf6' }} />
          <div>
            <div style={{ fontSize: '0.875rem', fontWeight: '600', color: '#8b5cf6' }}>
              78%
            </div>
            <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)' }}>
              Protection
            </div>
          </div>
        </div>
      </div>

      {/* Key Features */}
      <div style={{
        padding: '1rem',
        background: 'rgba(255, 255, 255, 0.03)',
        borderRadius: '8px',
        border: '1px solid rgba(255, 255, 255, 0.1)'
      }}>
        <h4 style={{ 
          fontSize: '0.875rem', 
          fontWeight: '600',
          marginBottom: '0.75rem',
          color: 'rgba(255,255,255,0.9)'
        }}>
          Strategic Advantages
        </h4>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '0.5rem',
          fontSize: '0.75rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Mountain size={12} style={{ color: '#ef4444' }} />
            <span style={{ color: 'rgba(255,255,255,0.7)' }}>Ancient river delta</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ 
              width: '8px', 
              height: '8px', 
              borderRadius: '50%', 
              background: '#10b981' 
            }}></div>
            <span style={{ color: 'rgba(255,255,255,0.7)' }}>Clay mineral deposits</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ 
              width: '8px', 
              height: '8px', 
              borderRadius: '50%', 
              background: '#3b82f6' 
            }}></div>
            <span style={{ color: 'rgba(255,255,255,0.7)' }}>Natural wind shelter</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ 
              width: '8px', 
              height: '8px', 
              borderRadius: '50%', 
              background: '#06b6d4' 
            }}></div>
            <span style={{ color: 'rgba(255,255,255,0.7)' }}>Subsurface water ice</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JezeroCraterVisualization;