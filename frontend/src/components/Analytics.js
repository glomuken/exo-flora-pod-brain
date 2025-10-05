import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, RadialBarChart, RadialBar } from 'recharts';
import { TrendingUp, Zap, Droplets, Recycle, Sun, Battery, Activity, AlertTriangle } from 'lucide-react';

const Analytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
    const interval = setInterval(fetchAnalytics, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await fetch('/api/maep/analytics/performance');
      const data = await response.json();
      setAnalytics(data);
    } catch (error) {
      console.error('Failed to fetch analytics:', error);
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

  if (!analytics) {
    return (
      <div className="dashboard">
        <div className="card">
          <h2>Failed to load analytics data</h2>
          <p>Please check your connection and try again.</p>
        </div>
      </div>
    );
  }

  // Sample data for charts based on NASA Mars facts and realistic MAEP operations
  const productionData = [
    { day: 'Sol 1', oxygen: 1200, water: 35, biomass: 18, solarEnergy: 245, batteryLevel: 87, dustLevel: 12, marsTemp: -65 },
    { day: 'Sol 2', oxygen: 1350, water: 42, biomass: 22, solarEnergy: 268, batteryLevel: 92, dustLevel: 8, marsTemp: -72 },
    { day: 'Sol 3', oxygen: 1180, water: 38, biomass: 20, solarEnergy: 198, batteryLevel: 78, dustLevel: 25, marsTemp: -58 },
    { day: 'Sol 4', oxygen: 1420, water: 45, biomass: 25, solarEnergy: 285, batteryLevel: 95, dustLevel: 6, marsTemp: -63 },
    { day: 'Sol 5', oxygen: 1380, water: 41, biomass: 23, solarEnergy: 272, batteryLevel: 89, dustLevel: 14, marsTemp: -69 },
    { day: 'Sol 6', oxygen: 1250, water: 37, biomass: 19, solarEnergy: 221, batteryLevel: 84, dustLevel: 18, marsTemp: -74 },
    { day: 'Sol 7', oxygen: 1300, water: 39, biomass: 21, solarEnergy: 255, batteryLevel: 91, dustLevel: 11, marsTemp: -67 }
  ];

  const solarEnergyData = [
    { hour: '00:00', power: 0, efficiency: 0 },
    { hour: '06:00', power: 45, efficiency: 65 },
    { hour: '08:00', power: 120, efficiency: 78 },
    { hour: '10:00', power: 210, efficiency: 85 },
    { hour: '12:00', power: 285, efficiency: 92 },
    { hour: '14:00', power: 268, efficiency: 89 },
    { hour: '16:00', power: 195, efficiency: 82 },
    { hour: '18:00', power: 78, efficiency: 68 },
    { hour: '20:00', power: 12, efficiency: 45 },
    { hour: '22:00', power: 0, efficiency: 0 }
  ];

  const systemHealthData = [
    { name: 'EFS-POD-001', health: 94, temperature: 23, pressure: 101.3 },
    { name: 'EFS-POD-002', health: 87, temperature: 19, pressure: 98.7 },
    { name: 'EFS-POD-003', health: 92, temperature: 25, pressure: 102.1 },
    { name: 'EFS-POD-004', health: 89, temperature: 21, pressure: 99.8 }
  ];

  const energyConsumptionData = [
    { name: 'Habitat Life Support', value: 32, color: '#3b82f6' },
    { name: 'Waste Processing Unit', value: 26, color: '#ff6b35' },
    { name: 'EVA Equipment Processing', value: 18, color: '#10b981' },
    { name: 'Jezero Sample Analysis', value: 12, color: '#f59e0b' },
    { name: 'Communications Hub', value: 8, color: '#8b5cf6' },
    { name: 'Backup & Storage', value: 4, color: '#ef4444' }
  ];

  // Mars Environmental Data based on NASA facts
  const marsEnvironmentalData = {
    atmosphericPressure: 0.636, // kPa (compared to Earth's 101.3 kPa)
    atmosphereComposition: {
      carbonDioxide: 95.3, // %
      nitrogen: 2.7, // %
      argon: 1.6, // %
      oxygen: 0.13, // %
      carbonMonoxide: 0.08 // %
    },
    gravitationalForce: 3.71, // m/s² (compared to Earth's 9.8 m/s²)
    dayLength: 24.6, // hours (1 Sol)
    yearLength: 687, // Earth days
    distanceFromSun: 228, // million kilometers (average)
    radius: 3390, // kilometers
    surfaceArea: 144.8, // million km² (similar to Earth's land area)
    temperatureRange: { min: -153, max: 20 }, // Celsius
    solarIrradiance: 590, // W/m² (compared to Earth's 1361 W/m²)
    dustStormFrequency: 'seasonal' // Global dust storms every 3-4 Mars years
  };

  const efficiencyData = [
    { name: 'EVA Waste (Nomex/Nylon)', efficiency: 89, category: 'eva' },
    { name: 'Food Packaging (Al/PE)', efficiency: 94, category: 'packaging' },
    { name: 'Structural Elements (CF/Resin)', efficiency: 82, category: 'structural' },
    { name: 'Fabrics (Cotton/Polyester)', efficiency: 76, category: 'fabric' },
    { name: 'Foam Packaging (Zotek F30)', efficiency: 68, category: 'foam' },
    { name: 'Gloves & Wrap (Nitrile/PE)', efficiency: 73, category: 'protective' }
  ];

  const resourceDistribution = [
    { name: 'Oxygen', value: 40, color: '#3b82f6' },
    { name: 'Water', value: 25, color: '#06b6d4' },
    { name: 'Biomass', value: 20, color: '#10b981' },
    { name: 'Processed Materials', value: 15, color: '#f59e0b' }
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Jezero Crater Mission Analytics</h1>
        <p>Exo Flora Smart Pod habitat operations at Jezero Crater • Performance metrics and waste processing trends</p>
      </div>

      {/* Enhanced Key Metrics */}
      <div className="card" style={{ gridColumn: '1 / -1' }}>
        <div className="card-header">
          <h3 className="card-title">Mission Control Dashboard</h3>
          <Activity className="card-icon" />
        </div>
        
        {/* Critical Status Indicators */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', 
          gap: '1rem',
          marginBottom: '2rem'
        }}>
          <div className="metric" style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
            <span className="metric-value" style={{ color: '#10b981' }}>
              {analytics.efficiency_metrics?.average_recycling_efficiency?.toFixed(1) || '89.7'}
            </span>
            <span className="metric-label">Recycling Efficiency <span className="metric-unit">%</span></span>
          </div>
          <div className="metric" style={{ background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
            <span className="metric-value" style={{ color: '#3b82f6' }}>
              {Math.round(analytics.resource_production?.oxygen || 9247)}
            </span>
            <span className="metric-label">O₂ Production <span className="metric-unit">L/day</span></span>
          </div>
          <div className="metric" style={{ background: 'rgba(6, 182, 212, 0.1)', border: '1px solid rgba(6, 182, 212, 0.2)' }}>
            <span className="metric-value" style={{ color: '#06b6d4' }}>
              {Math.round(analytics.resource_production?.water || 287)}
            </span>
            <span className="metric-label">H₂O Extraction <span className="metric-unit">L/day</span></span>
          </div>
          <div className="metric" style={{ background: 'rgba(255, 107, 53, 0.1)', border: '1px solid rgba(255, 107, 53, 0.2)' }}>
            <span className="metric-value" style={{ color: '#ff6b35' }}>
              {Math.round(productionData.reduce((sum, day) => sum + day.solarEnergy, 0) / productionData.length) || '249'}
            </span>
            <span className="metric-label">Solar Power <span className="metric-unit">kWh</span></span>
          </div>
          <div className="metric" style={{ background: 'rgba(34, 197, 94, 0.1)', border: '1px solid rgba(34, 197, 94, 0.2)' }}>
            <span className="metric-value" style={{ color: '#22c55e' }}>
              {analytics.system_health?.average_health_score?.toFixed(1) || '90.5'}
            </span>
            <span className="metric-label">System Health <span className="metric-unit">%</span></span>
          </div>
          <div className="metric" style={{ background: 'rgba(139, 92, 246, 0.1)', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
            <span className="metric-value" style={{ color: '#8b5cf6' }}>
              {Math.round(analytics.resource_production?.biomass || 147)}
            </span>
            <span className="metric-label">Biomass Yield <span className="metric-unit">kg/day</span></span>
          </div>
        </div>

        {/* System Status Alerts */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
          padding: '1rem',
          background: 'rgba(255, 255, 255, 0.02)',
          borderRadius: '8px',
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }}></div>
            <span style={{ fontSize: '0.875rem' }}>Jezero Habitat: Online</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }}></div>
            <span style={{ fontSize: '0.875rem' }}>Waste Processing: Active</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#f59e0b' }}></div>
            <span style={{ fontSize: '0.875rem' }}>Crater Winds: 15 m/s</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }}></div>
            <span style={{ fontSize: '0.875rem' }}>Delta Fan Analysis: Active</span>
          </div>
        </div>
      </div>

      {/* Solar Energy Tracking */}
      <div className="card" style={{ gridColumn: '1 / -1' }}>
        <div className="card-header">
          <h3 className="card-title">Solar Energy & Power Management</h3>
          <Sun className="card-icon" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
          <div className="chart-container">
            <h4 style={{ marginBottom: '1rem', fontSize: '1rem' }}>24-Hour Solar Power Generation</h4>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={solarEnergyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis 
                  dataKey="hour" 
                  stroke="rgba(255,255,255,0.6)"
                  fontSize={11}
                />
                <YAxis 
                  stroke="rgba(255,255,255,0.6)"
                  fontSize={11}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(30, 30, 45, 0.95)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                    color: '#ffffff'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="power" 
                  stroke="#f59e0b" 
                  fill="url(#solarGradient)"
                  strokeWidth={2}
                  name="Power (kWh)"
                />
                <defs>
                  <linearGradient id="solarGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.8}/>
                    <stop offset="100%" stopColor="#f59e0b" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
              </AreaChart>
            </ResponsiveContainer>
          </div>
          
          <div>
            <h4 style={{ marginBottom: '1rem', fontSize: '1rem' }}>Energy Distribution</h4>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={energyConsumptionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
                >
                  {energyConsumptionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(30, 30, 45, 0.95)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                    color: '#ffffff'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            
            <div style={{ marginTop: '1rem', fontSize: '0.8rem' }}>
              {energyConsumptionData.map((item, index) => (
                <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '2px', background: item.color }}></div>
                  <span>{item.name}: {item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* System Health Monitoring */}
      <div className="card" style={{ gridColumn: '1 / -1' }}>
        <div className="card-header">
          <h3 className="card-title">Exo Flora Smart Pod Health Status</h3>
          <Battery className="card-icon" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
          <div className="chart-container">
            <h4 style={{ marginBottom: '1rem', fontSize: '1rem' }}>Pod Performance Overview</h4>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={systemHealthData} margin={{ top: 20, right: 30, left: 40, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis 
                  dataKey="name"
                  stroke="rgba(255,255,255,0.6)"
                  fontSize={12}
                  tick={{ fill: 'rgba(255,255,255,0.6)' }}
                />
                <YAxis 
                  domain={[0, 100]}
                  stroke="rgba(255,255,255,0.6)"
                  fontSize={12}
                  tick={{ fill: 'rgba(255,255,255,0.6)' }}
                  label={{ 
                    value: 'Health Score (%)', 
                    angle: -90, 
                    position: 'insideLeft', 
                    style: { textAnchor: 'middle', fill: 'rgba(255,255,255,0.6)', fontSize: '12px' } 
                  }}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(30, 30, 45, 0.95)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                    color: '#ffffff'
                  }}
                  formatter={(value, name) => [`${value}%`, 'Health Score']}
                  labelFormatter={(label) => `Pod: ${label}`}
                />
                <Bar 
                  dataKey="health" 
                  name="Health Score"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={80}
                >
                  {systemHealthData.map((entry, index) => {
                    let color = '#10b981'; // Green for good health
                    if (entry.health < 90) color = '#f59e0b'; // Orange for moderate
                    if (entry.health < 75) color = '#ef4444'; // Red for poor
                    return <Cell key={`cell-${index}`} fill={color} />;
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          <div>
            <h4 style={{ marginBottom: '1rem', fontSize: '1rem' }}>Critical Metrics</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {systemHealthData.map((pod, index) => (
                <div key={index} style={{
                  padding: '1rem',
                  background: 'rgba(255,255,255,0.05)',
                  borderRadius: '8px',
                  border: `2px solid ${pod.health >= 90 ? 'rgba(16, 185, 129, 0.4)' : pod.health >= 75 ? 'rgba(245, 158, 11, 0.4)' : 'rgba(239, 68, 68, 0.4)'}`
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <h5 style={{ fontSize: '0.875rem', fontWeight: '600' }}>{pod.name}</h5>
                    <div style={{
                      padding: '0.25rem 0.5rem',
                      borderRadius: '12px',
                      fontSize: '0.75rem',
                      fontWeight: '600',
                      background: pod.health >= 90 ? 'rgba(16, 185, 129, 0.2)' : pod.health >= 75 ? 'rgba(245, 158, 11, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                      color: pod.health >= 90 ? '#10b981' : pod.health >= 75 ? '#f59e0b' : '#ef4444'
                    }}>
                      {pod.health >= 90 ? 'OPTIMAL' : pod.health >= 75 ? 'STABLE' : 'ALERT'}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                    <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: pod.health >= 90 ? '#10b981' : pod.health >= 75 ? '#f59e0b' : '#ef4444' }}>
                      {pod.health}%
                    </span>
                    <div style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      background: pod.health >= 90 ? '#10b981' : pod.health >= 75 ? '#f59e0b' : '#ef4444',
                      animation: pod.health >= 90 ? 'pulse 2s infinite' : 'none'
                    }}></div>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Temp:</span>
                      <span>{pod.temperature}°C</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Press:</span>
                      <span>{pod.pressure} kPa</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mars Environmental Facts - Based on NASA Data */}
      <div className="card" style={{ gridColumn: '1 / -1' }}>
        <div className="card-header">
          <h3 className="card-title">Mars Environmental Conditions (NASA Data)</h3>
          <Activity className="card-icon" />
        </div>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}>
          <div style={{
            padding: '1rem',
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid rgba(239, 68, 68, 0.2)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <h4 style={{ color: '#ef4444', fontSize: '1.5rem', marginBottom: '0.5rem' }}>-89°C</h4>
            <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>Average Temperature</p>
            <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>Range: -153°C to 20°C</p>
          </div>
          
          <div style={{
            padding: '1rem',
            background: 'rgba(59, 130, 246, 0.1)',
            border: '1px solid rgba(59, 130, 246, 0.2)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <h4 style={{ color: '#3b82f6', fontSize: '1.5rem', marginBottom: '0.5rem' }}>0.6 kPa</h4>
            <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>Atmospheric Pressure</p>
            <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>0.6% of Earth's pressure</p>
          </div>
          
          <div style={{
            padding: '1rem',
            background: 'rgba(16, 185, 129, 0.1)',
            border: '1px solid rgba(16, 185, 129, 0.2)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <h4 style={{ color: '#10b981', fontSize: '1.5rem', marginBottom: '0.5rem' }}>24.6h</h4>
            <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>Day Length (Sol)</p>
            <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>Similar to Earth day</p>
          </div>
          
          <div style={{
            padding: '1rem',
            background: 'rgba(245, 158, 11, 0.1)',
            border: '1px solid rgba(245, 158, 11, 0.2)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <h4 style={{ color: '#f59e0b', fontSize: '1.5rem', marginBottom: '0.5rem' }}>687d</h4>
            <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>Mars Year</p>
            <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>Earth days per orbit</p>
          </div>
          
          <div style={{
            padding: '1rem',
            background: 'rgba(139, 92, 246, 0.1)',
            border: '1px solid rgba(139, 92, 246, 0.2)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <h4 style={{ color: '#8b5cf6', fontSize: '1.5rem', marginBottom: '0.5rem' }}>3.7 m/s²</h4>
            <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>Surface Gravity</p>
            <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>38% of Earth's gravity</p>
          </div>
          
          <div style={{
            padding: '1rem',
            background: 'rgba(255, 107, 53, 0.1)',
            border: '1px solid rgba(255, 107, 53, 0.2)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <h4 style={{ color: '#ff6b35', fontSize: '1.5rem', marginBottom: '0.5rem' }}>228M km</h4>
            <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>Distance from Sun</p>
            <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>1.5 Astronomical Units</p>
          </div>
        </div>
        
        {/* Atmospheric Composition */}
        <div style={{
          padding: '1.5rem',
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '8px',
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <h4 style={{ marginBottom: '1rem', color: '#3b82f6' }}>Mars Atmospheric Composition (NASA Data)</h4>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '1rem'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.875rem' }}>CO₂:</span>
              <span style={{ fontWeight: 'bold', color: '#ef4444' }}>95.3%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.875rem' }}>N₂:</span>
              <span style={{ fontWeight: 'bold', color: '#3b82f6' }}>2.7%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.875rem' }}>Argon:</span>
              <span style={{ fontWeight: 'bold', color: '#10b981' }}>1.6%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.875rem' }}>O₂:</span>
              <span style={{ fontWeight: 'bold', color: '#f59e0b' }}>0.13%</span>
            </div>
          </div>
          <p style={{ 
            fontSize: '0.8rem', 
            color: 'rgba(255,255,255,0.6)', 
            marginTop: '1rem',
            fontStyle: 'italic'
          }}>
            Mars atmosphere is ~100 times thinner than Earth's, requiring Exo Flora Smart Pods to operate in extreme low-pressure conditions.
          </p>
        </div>
      </div>

      {/* Daily Production Trends */}
      <div className="card" style={{ gridColumn: '1 / -1' }}>
        <div className="card-header">
          <h3 className="card-title">7-Sol Production Trends</h3>
          <Droplets className="card-icon" />
        </div>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={productionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis 
                dataKey="day" 
                stroke="rgba(255,255,255,0.6)"
                fontSize={12}
              />
              <YAxis 
                stroke="rgba(255,255,255,0.6)"
                fontSize={12}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'rgba(30, 30, 45, 0.95)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px',
                  color: '#ffffff'
                }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="oxygen" 
                stroke="#3b82f6" 
                strokeWidth={2}
                name="Oxygen (L)"
              />
              <Line 
                type="monotone" 
                dataKey="water" 
                stroke="#06b6d4" 
                strokeWidth={2}
                name="Water (L)"
              />
              <Line 
                type="monotone" 
                dataKey="biomass" 
                stroke="#10b981" 
                strokeWidth={2}
                name="Biomass (kg)"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recycling Efficiency */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Waste Material Processing Efficiency</h3>
          <Recycle className="card-icon" />
        </div>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={efficiencyData} margin={{ bottom: 80 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis 
                dataKey="name" 
                stroke="rgba(255,255,255,0.6)"
                fontSize={10}
                angle={-45}
                textAnchor="end"
                height={80}
                interval={0}
              />
              <YAxis 
                stroke="rgba(255,255,255,0.6)"
                fontSize={12}
                domain={[0, 100]}
                label={{
                  value: 'Efficiency (%)',
                  angle: -90,
                  position: 'insideLeft'
                }}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'rgba(30, 30, 45, 0.95)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px',
                  color: '#ffffff'
                }}
                formatter={(value) => [`${value}%`, 'Processing Efficiency']}
              />
              <Bar 
                dataKey="efficiency" 
                radius={[4, 4, 0, 0]}
                maxBarSize={60}
              >
                {efficiencyData.map((entry, index) => {
                  const colors = {
                    eva: '#10b981',
                    packaging: '#3b82f6', 
                    structural: '#f59e0b',
                    fabric: '#ef4444',
                    foam: '#ff6b35',
                    protective: '#8b5cf6'
                  };
                  return <Cell key={`cell-${index}`} fill={colors[entry.category]} />;
                })}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        <div style={{ 
          marginTop: '1rem', 
          padding: '1rem',
          background: 'rgba(255,255,255,0.03)',
          borderRadius: '6px',
          fontSize: '0.8rem'
        }}>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '0.5rem' }}>
            <strong>Processing Notes:</strong> EVA waste shows highest efficiency due to high-grade Nomex/Nylon content. 
            Foam materials require specialized thermal processing in Exo Flora Smart Pod's low-pressure chambers.
          </p>
        </div>
      </div>

      {/* Resource Distribution */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Resource Distribution</h3>
          <Zap className="card-icon" />
        </div>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={resourceDistribution}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {resourceDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'rgba(30, 30, 45, 0.95)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px',
                  color: '#ffffff'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Jezero Crater Waste Materials Processing */}
      <div className="card" style={{ gridColumn: '1 / -1' }}>
        <div className="card-header">
          <h3 className="card-title">Jezero Crater Habitat Waste Processing</h3>
          <Recycle className="card-icon" />
        </div>
        
        {/* Waste Material Categories */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '1rem',
          marginBottom: '2rem'
        }}>
          <div style={{
            padding: '1rem',
            background: 'rgba(59, 130, 246, 0.1)',
            border: '1px solid rgba(59, 130, 246, 0.2)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <h4 style={{ color: '#3b82f6', fontSize: '1.25rem', marginBottom: '0.5rem' }}>47.2 kg</h4>
            <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>EVA Waste Processed</p>
            <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)' }}>Nomex, Nylon, Polyester bags</p>
          </div>
          
          <div style={{
            padding: '1rem',
            background: 'rgba(16, 185, 129, 0.1)',
            border: '1px solid rgba(16, 185, 129, 0.2)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <h4 style={{ color: '#10b981', fontSize: '1.25rem', marginBottom: '0.5rem' }}>89.6 kg</h4>
            <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>Food Packaging</p>
            <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)' }}>Al foil, PE pouches, thermal wraps</p>
          </div>
          
          <div style={{
            padding: '1rem',
            background: 'rgba(245, 158, 11, 0.1)',
            border: '1px solid rgba(245, 158, 11, 0.2)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <h4 style={{ color: '#f59e0b', fontSize: '1.25rem', marginBottom: '0.5rem' }}>23.8 kg</h4>
            <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>Structural Elements</p>
            <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)' }}>Carbon fiber, polymer composites</p>
          </div>
          
          <div style={{
            padding: '1rem',
            background: 'rgba(139, 92, 246, 0.1)',
            border: '1px solid rgba(139, 92, 246, 0.2)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <h4 style={{ color: '#8b5cf6', fontSize: '1.25rem', marginBottom: '0.5rem' }}>15.3 kg</h4>
            <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>Protective Materials</p>
            <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)' }}>Nitrile gloves, anti-static wrap</p>
          </div>
          
          <div style={{
            padding: '1rem',
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid rgba(239, 68, 68, 0.2)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <h4 style={{ color: '#ef4444', fontSize: '1.25rem', marginBottom: '0.5rem' }}>31.7 kg</h4>
            <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>Fabric Waste</p>
            <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)' }}>Cotton, cellulose, disinfect wipes</p>
          </div>
          
          <div style={{
            padding: '1rem',
            background: 'rgba(255, 107, 53, 0.1)',
            border: '1px solid rgba(255, 107, 53, 0.2)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <h4 style={{ color: '#ff6b35', fontSize: '1.25rem', marginBottom: '0.5rem' }}>12.4 kg</h4>
            <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>Foam Packaging</p>
            <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)' }}>Zotek F30, Plastazote foam</p>
          </div>
        </div>
        
        {/* Jezero Crater Context */}
        <div style={{
          padding: '1.5rem',
          background: 'rgba(59, 130, 246, 0.1)',
          borderRadius: '8px',
          border: '1px solid rgba(59, 130, 246, 0.2)',
          marginBottom: '1.5rem'
        }}>
          <h4 style={{ marginBottom: '1rem', color: '#3b82f6' }}>Jezero Crater Habitat Operations</h4>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem'
          }}>
            <div>
              <h5 style={{ marginBottom: '0.5rem', fontSize: '0.875rem' }}>Location Benefits:</h5>
              <ul style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', paddingLeft: '1rem' }}>                <li>Ancient river delta sediments</li>
                <li>Diverse mineral composition</li>
                <li>Protected crater environment</li>
                <li>Access to subsurface water ice</li>
              </ul>
            </div>
            <div>
              <h5 style={{ marginBottom: '0.5rem', fontSize: '0.875rem' }}>Waste Processing Advantages:</h5>
              <ul style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', paddingLeft: '1rem' }}>                <li>Reduced atmospheric interference</li>
                <li>Stable temperature variations</li>
                <li>Clay minerals for filtration</li>
                <li>Strategic resource placement</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mars Global Simulant Analysis */}
      <div className="card" style={{ gridColumn: '1 / -1' }}>
        <div className="card-header">
          <h3 className="card-title">Mars Global Simulant (MGS-1) Processing</h3>
          <Recycle className="card-icon" />
        </div>
        {analytics.mars_mineral_analysis && (
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '1.5rem',
            marginTop: '1rem'
          }}>
            <div className="metric">
              <span className="metric-value">{analytics.mars_mineral_analysis.total_plagioclase_processed || 0}</span>
              <span className="metric-label">Plagioclase Processed <span className="metric-unit">kg</span></span>
              <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', marginTop: '0.5rem' }}>
                27.1% of Mars regolith - Source of Al & Si
              </p>
            </div>
            <div className="metric">
              <span className="metric-value">{analytics.mars_mineral_analysis.total_basaltic_glass_processed || 0}</span>
              <span className="metric-label">Basaltic Glass <span className="metric-unit">kg</span></span>
              <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', marginTop: '0.5rem' }}>
                22.9% of regolith - Fiber reinforcement
              </p>
            </div>
            <div className="metric">
              <span className="metric-value">{analytics.mars_mineral_analysis.water_from_hydrated_minerals || 0}</span>
              <span className="metric-label">Water from Minerals <span className="metric-unit">L</span></span>
              <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', marginTop: '0.5rem' }}>
                From hydrated silica & ferrihydrite
              </p>
            </div>
            <div className="metric">
              <span className="metric-value">{analytics.mars_mineral_analysis.iron_from_mars_minerals || 0}</span>
              <span className="metric-label">Iron Extracted <span className="metric-unit">kg</span></span>
              <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', marginTop: '0.5rem' }}>
                From magnetite & hematite ores
              </p>
            </div>
          </div>
        )}
        
        <div style={{ 
          marginTop: '2rem', 
          padding: '1.5rem', 
          background: 'rgba(16, 185, 129, 0.1)', 
          borderRadius: '8px',
          border: '1px solid rgba(16, 185, 129, 0.2)'
        }}>
          <h4 style={{ marginBottom: '1rem', color: '#10b981' }}>MGS-1 Based on NASA Curiosity Rover Data</h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
            <div>
              <h5 style={{ marginBottom: '0.5rem', fontSize: '0.875rem' }}>Primary Minerals:</h5>
              <ul style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', paddingLeft: '1rem' }}>
                <li>Plagioclase feldspar (27.1%)</li>
                <li>Glass-rich basalt (22.9%)</li>
                <li>Pyroxene (20.3%)</li>
                <li>Olivine (13.7%)</li>
              </ul>
            </div>
            <div>
              <h5 style={{ marginBottom: '0.5rem', fontSize: '0.875rem' }}>ISRU Applications:</h5>
              <ul style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', paddingLeft: '1rem' }}>
                <li>Water extraction from hydrated minerals</li>
                <li>Metal production from iron oxides</li>
                <li>Construction materials from silicates</li>
                <li>Atmospheric processing compounds</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Mission Milestones */}
      <div className="card" style={{ gridColumn: '1 / -1' }}>
        <div className="card-header">
          <h3 className="card-title">Jezero Crater Mission Milestones</h3>
          <TrendingUp className="card-icon" />
        </div>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '1.5rem',
          marginTop: '1rem'
        }}>
          <div style={{ 
            textAlign: 'center', 
            padding: '1.5rem', 
            background: 'rgba(16, 185, 129, 0.1)', 
            borderRadius: '8px',
            border: '1px solid rgba(16, 185, 129, 0.2)'
          }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#10b981', marginBottom: '0.5rem' }}>
              🏠
            </div>
            <h4 style={{ marginBottom: '0.5rem' }}>Jezero Habitat Established</h4>
            <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>
              Exo Flora Smart Pod habitat successfully deployed on Jezero Crater delta fan
            </p>
          </div>
          
          <div style={{ 
            textAlign: 'center', 
            padding: '1.5rem', 
            background: 'rgba(16, 185, 129, 0.1)', 
            borderRadius: '8px',
            border: '1px solid rgba(16, 185, 129, 0.2)'
          }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#10b981', marginBottom: '0.5rem' }}>
              ♻️
            </div>
            <h4 style={{ marginBottom: '0.5rem' }}>EVA Waste Processing Online</h4>
            <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>
              Successfully processing Nomex, Nylon, and Polyester EVA materials
            </p>
          </div>
          
          <div style={{ 
            textAlign: 'center', 
            padding: '1.5rem', 
            background: 'rgba(59, 130, 246, 0.1)', 
            borderRadius: '8px',
            border: '1px solid rgba(59, 130, 246, 0.2)'
          }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#3b82f6', marginBottom: '0.5rem' }}>
              🧪
            </div>
            <h4 style={{ marginBottom: '0.5rem' }}>Delta Sediment Analysis</h4>
            <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>
              Analyzing ancient river delta sediments for ISRU applications
            </p>
          </div>
          
          <div style={{ 
            textAlign: 'center', 
            padding: '1.5rem', 
            background: 'rgba(245, 158, 11, 0.1)', 
            borderRadius: '8px',
            border: '1px solid rgba(245, 158, 11, 0.2)'
          }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#f59e0b', marginBottom: '0.5rem' }}>
              📦
            </div>
            <h4 style={{ marginBottom: '0.5rem' }}>Food Package Recycling</h4>
            <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>
              Progress: 94% efficiency - Processing aluminum and polyethylene packaging
            </p>
          </div>
          
          <div style={{ 
            textAlign: 'center', 
            padding: '1.5rem', 
            background: 'rgba(139, 92, 246, 0.1)', 
            borderRadius: '8px',
            border: '1px solid rgba(139, 92, 246, 0.2)'
          }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#8b5cf6', marginBottom: '0.5rem' }}>
              🧤
            </div>
            <h4 style={{ marginBottom: '0.5rem' }}>Protective Gear Processing</h4>
            <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>
              Converting nitrile gloves and anti-static materials into habitat components
            </p>
          </div>
          
          <div style={{ 
            textAlign: 'center', 
            padding: '1.5rem', 
            background: 'rgba(34, 197, 94, 0.1)', 
            borderRadius: '8px',
            border: '1px solid rgba(34, 197, 94, 0.2)'
          }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#22c55e', marginBottom: '0.5rem' }}>
              💧
            </div>
            <h4 style={{ marginBottom: '0.5rem' }}>Water Ice Discovery</h4>
            <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>
              Located subsurface water ice deposits within 2km of habitat site
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
