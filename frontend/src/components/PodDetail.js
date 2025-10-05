import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { 
  Thermometer, Battery, Zap, Droplets, Wind, Activity, 
  Brain, Recycle, Satellite, AlertTriangle 
} from 'lucide-react';

const PodDetail = () => {
  const { podId } = useParams();
  const [telemetry, setTelemetry] = useState(null);
  const [inventory, setInventory] = useState(null);
  const [gaiaStatus, setGaiaStatus] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPodData();
    const interval = setInterval(fetchPodData, 5000); // Update every 5 seconds
    return () => clearInterval(interval);
  }, [podId]);

  const fetchPodData = async () => {
    try {
      const [telemetryRes, inventoryRes, gaiaRes, alertsRes] = await Promise.all([
        fetch(`/api/maep/pods/${podId}/telemetry`),
        fetch(`/api/maep/pods/${podId}/inventory`),
        fetch(`/api/maep/pods/${podId}/gaia-status`),
        fetch(`/api/maep/pods/${podId}/alerts`)
      ]);

      const [telemetryData, inventoryData, gaiaData, alertsData] = await Promise.all([
        telemetryRes.json(),
        inventoryRes.json(),
        gaiaRes.json(),
        alertsRes.json()
      ]);

      setTelemetry(telemetryData);
      setInventory(inventoryData);
      setGaiaStatus(gaiaData);
      setAlerts(alertsData);
    } catch (error) {
      console.error('Failed to fetch pod data:', error);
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

  if (!telemetry) {
    return (
      <div className="dashboard">
        <div className="card">
          <h2>Pod {podId} not found</h2>
          <p>Please check the pod ID and try again.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>{podId} - Detailed Monitoring</h1>
        <p>Real-time telemetry and system status</p>
        <div className={`status-badge status-${telemetry.status}`}>
          {telemetry.status.toUpperCase()}
        </div>
      </div>

      {/* Environmental Conditions */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Environmental Conditions</h3>
          <Thermometer className="card-icon" />
        </div>
        <div className="metric-grid">
          <div className="metric">
            <span className="metric-value">{telemetry.internal_temp.toFixed(1)}</span>
            <span className="metric-label">Internal Temp <span className="metric-unit">°C</span></span>
          </div>
          <div className="metric">
            <span className="metric-value">{telemetry.external_temp.toFixed(1)}</span>
            <span className="metric-label">External Temp <span className="metric-unit">°C</span></span>
          </div>
          <div className="metric">
            <span className="metric-value">{Math.round(telemetry.atmospheric_pressure)}</span>
            <span className="metric-label">Pressure <span className="metric-unit">Pa</span></span>
          </div>
          <div className="metric">
            <span className="metric-value">{telemetry.radiation_level.toFixed(2)}</span>
            <span className="metric-label">Radiation <span className="metric-unit">mSv/h</span></span>
          </div>
        </div>
      </div>

      {/* Biome Status */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Biome Reactor Status</h3>
          <Activity className="card-icon" />
        </div>
        <div className="metric-grid">
          <div className="metric">
            <span className="metric-value">{Math.round(telemetry.oxygen_level)}</span>
            <span className="metric-label">Oxygen <span className="metric-unit">ppm</span></span>
          </div>
          <div className="metric">
            <span className="metric-value">{Math.round(telemetry.co2_level)}</span>
            <span className="metric-label">CO₂ <span className="metric-unit">ppm</span></span>
          </div>
          <div className="metric">
            <span className="metric-value">{telemetry.humidity.toFixed(1)}</span>
            <span className="metric-label">Humidity <span className="metric-unit">%</span></span>
          </div>
          <div className="metric">
            <span className="metric-value">{telemetry.ph_level.toFixed(1)}</span>
            <span className="metric-label">pH Level</span>
          </div>
        </div>
        
        <div style={{ marginTop: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>
              Microbial Activity
            </span>
            <span style={{ fontSize: '0.875rem', color: '#ff6b35' }}>
              {Math.round(telemetry.microbial_activity)}%
            </span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${telemetry.microbial_activity}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Power Systems */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Power Systems</h3>
          <Battery className="card-icon" />
        </div>
        <div className="metric-grid">
          <div className="metric">
            <span className="metric-value">{telemetry.solar_power_generation.toFixed(1)}</span>
            <span className="metric-label">Solar Generation <span className="metric-unit">kW</span></span>
          </div>
          <div className="metric">
            <span className="metric-value">{telemetry.power_consumption.toFixed(1)}</span>
            <span className="metric-label">Consumption <span className="metric-unit">kW</span></span>
          </div>
          <div className="metric">
            <span className="metric-value">{(telemetry.solar_power_generation - telemetry.power_consumption).toFixed(1)}</span>
            <span className="metric-label">Net Power <span className="metric-unit">kW</span></span>
          </div>
        </div>
        
        <div style={{ marginTop: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>
              Battery Charge
            </span>
            <span style={{ fontSize: '0.875rem', color: '#ff6b35' }}>
              {Math.round(telemetry.battery_charge)}%
            </span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${telemetry.battery_charge}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Resource Production */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Daily Resource Production</h3>
          <Recycle className="card-icon" />
        </div>
        <div className="metric-grid">
          <div className="metric">
            <span className="metric-value">{Math.round(telemetry.debris_processed_today)}</span>
            <span className="metric-label">Debris <span className="metric-unit">kg</span></span>
          </div>
          <div className="metric">
            <span className="metric-value">{Math.round(telemetry.water_extracted_today)}</span>
            <span className="metric-label">Water <span className="metric-unit">L</span></span>
          </div>
          <div className="metric">
            <span className="metric-value">{Math.round(telemetry.oxygen_produced_today)}</span>
            <span className="metric-label">Oxygen <span className="metric-unit">L</span></span>
          </div>
          <div className="metric">
            <span className="metric-value">{Math.round(telemetry.biomass_grown_today)}</span>
            <span className="metric-label">Biomass <span className="metric-unit">kg</span></span>
          </div>
        </div>
      </div>

      {/* Resource Inventory */}
      {inventory && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Resource Inventory</h3>
            <Droplets className="card-icon" />
          </div>
          <div className="metric-grid">
            <div className="metric">
              <span className="metric-value">{Math.round(inventory.oxygen_stored)}</span>
              <span className="metric-label">Oxygen Stored <span className="metric-unit">L</span></span>
            </div>
            <div className="metric">
              <span className="metric-value">{Math.round(inventory.water_stored)}</span>
              <span className="metric-label">Water Stored <span className="metric-unit">L</span></span>
            </div>
            <div className="metric">
              <span className="metric-value">{Math.round(inventory.biomass_stored)}</span>
              <span className="metric-label">Biomass Stored <span className="metric-unit">kg</span></span>
            </div>
            <div className="metric">
              <span className="metric-value">{inventory.recycling_efficiency.toFixed(1)}</span>
              <span className="metric-label">Efficiency <span className="metric-unit">%</span></span>
            </div>
          </div>
        </div>
      )}

      {/* Gaia Core AI Status */}
      {gaiaStatus && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Gaia Core AI</h3>
            <Brain className="card-icon" />
          </div>
          <div className="metric-grid">
            <div className="metric">
              <span className="metric-value">{gaiaStatus.learning_progress.toFixed(1)}</span>
              <span className="metric-label">Learning <span className="metric-unit">%</span></span>
            </div>
            <div className="metric">
              <span className="metric-value">{Math.round(gaiaStatus.optimization_cycles)}</span>
              <span className="metric-label">Opt Cycles</span>
            </div>
            <div className="metric">
              <span className="metric-value">{gaiaStatus.decision_confidence.toFixed(1)}</span>
              <span className="metric-label">Confidence <span className="metric-unit">%</span></span>
            </div>
            <div className="metric">
              <span className="metric-value">{gaiaStatus.optimal_temp_setpoint.toFixed(1)}</span>
              <span className="metric-label">Target Temp <span className="metric-unit">°C</span></span>
            </div>
          </div>
          
          <div style={{ marginTop: '1rem' }}>
            <h4 style={{ fontSize: '0.875rem', marginBottom: '0.5rem', color: 'rgba(255,255,255,0.8)' }}>
              AI Resource Allocation
            </h4>
            {Object.entries(gaiaStatus.resource_allocation).map(([key, value]) => (
              <div key={key} style={{ marginBottom: '0.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
                  <span style={{ color: 'rgba(255,255,255,0.7)' }}>
                    {key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </span>
                  <span style={{ color: '#ff6b35' }}>{(value * 100).toFixed(0)}%</span>
                </div>
                <div className="progress-bar" style={{ height: '4px' }}>
                  <div className="progress-fill" style={{ width: `${value * 100}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* System Health */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">System Health</h3>
          <Activity className="card-icon" />
        </div>
        <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <div style={{ 
            fontSize: '3rem', 
            fontWeight: 'bold', 
            color: telemetry.system_health_score > 80 ? '#10b981' : 
                   telemetry.system_health_score > 60 ? '#f59e0b' : '#ef4444',
            marginBottom: '0.5rem'
          }}>
            {Math.round(telemetry.system_health_score)}
          </div>
          <div style={{ fontSize: '1.125rem', color: 'rgba(255,255,255,0.7)' }}>
            Overall Health Score
          </div>
        </div>
        
        <div className="progress-bar" style={{ height: '12px' }}>
          <div 
            className="progress-fill" 
            style={{ 
              width: `${telemetry.system_health_score}%`,
              background: telemetry.system_health_score > 80 ? 
                'linear-gradient(90deg, #10b981, #34d399)' : 
                telemetry.system_health_score > 60 ? 
                'linear-gradient(90deg, #f59e0b, #fbbf24)' : 
                'linear-gradient(90deg, #ef4444, #f87171)'
            }}
          ></div>
        </div>
      </div>

      {/* Recent Alerts */}
      {alerts.length > 0 && (
        <div className="card" style={{ gridColumn: '1 / -1' }}>
          <div className="card-header">
            <h3 className="card-title">Recent Alerts</h3>
            <AlertTriangle className="card-icon" />
          </div>
          <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
            {alerts.map((alert, index) => (
              <div key={index} className={`alert ${alert.level}`}>
                <AlertTriangle className="alert-icon" size={16} />
                <div className="alert-content">
                  <h4>{alert.component || 'System Alert'}</h4>
                  <p>{alert.message}</p>
                  <div className="alert-time">
                    {new Date(alert.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PodDetail;
