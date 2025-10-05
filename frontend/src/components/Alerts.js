import React, { useState, useEffect } from 'react';
import { AlertTriangle, CheckCircle, XCircle, Clock, Bell, BellOff, Filter, Search, Trash2, Eye } from 'lucide-react';

const Alerts = () => {
  const [alerts, setAlerts] = useState([]);
  const [filteredAlerts, setFilteredAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, critical, warning, info, resolved
  const [searchTerm, setSearchTerm] = useState('');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  useEffect(() => {
    fetchAlerts();
    const interval = setInterval(fetchAlerts, 10000); // Update every 10 seconds
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    filterAlerts();
  }, [alerts, filter, searchTerm]);

  const fetchAlerts = async () => {
    try {
      // Simulate API call - in real implementation, this would fetch from backend
      const mockAlerts = generateMockAlerts();
      setAlerts(mockAlerts);
    } catch (error) {
      console.error('Failed to fetch alerts:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateMockAlerts = () => {
    const currentTime = new Date();
    return [
      {
        id: 'ALERT-001',
        type: 'critical',
        title: 'EFS-POD-003 High Temperature Warning',
        description: 'Pod temperature has exceeded safe operating limits (68°C). Initiating emergency cooling protocol.',
        podId: 'EFS-POD-003',
        timestamp: new Date(currentTime.getTime() - 15 * 60000), // 15 minutes ago
        status: 'active',
        source: 'Temperature Monitoring System',
        location: 'Olympia Undae Region',
        severity: 'high',
        actionRequired: true
      },
      {
        id: 'ALERT-002',
        type: 'warning',
        title: 'Solar Panel Efficiency Degradation',
        description: 'EFS-POD-001 solar panel efficiency dropped to 78%. Dust accumulation detected.',
        podId: 'EFS-POD-001',
        timestamp: new Date(currentTime.getTime() - 45 * 60000), // 45 minutes ago
        status: 'acknowledged',
        source: 'Power Management System',
        location: 'Gale Crater Site',
        severity: 'medium',
        actionRequired: true
      },
      {
        id: 'ALERT-003',
        type: 'info',
        title: 'Successful Resource Extraction Milestone',
        description: 'EFS-POD-002 achieved 1000L water extraction milestone. Performance exceeding expectations.',
        podId: 'EFS-POD-002',
        timestamp: new Date(currentTime.getTime() - 2 * 3600000), // 2 hours ago
        status: 'resolved',
        source: 'Resource Production System',
        location: 'Orbital Platform',
        severity: 'low',
        actionRequired: false
      },
      {
        id: 'ALERT-004',
        type: 'critical',
        title: 'Communication Link Intermittent',
        description: 'EFS-POD-004 experiencing intermittent communication drops. Signal strength: 23%',
        podId: 'EFS-POD-004',
        timestamp: new Date(currentTime.getTime() - 5 * 60000), // 5 minutes ago
        status: 'active',
        source: 'Communications Array',
        location: 'Valles Marineris',
        severity: 'high',
        actionRequired: true
      },
      {
        id: 'ALERT-005',
        type: 'warning',
        title: 'Debris Processing Queue Full',
        description: 'EFS-POD-001 processing queue at 95% capacity. Consider increasing processing rate.',
        podId: 'EFS-POD-001',
        timestamp: new Date(currentTime.getTime() - 30 * 60000), // 30 minutes ago
        status: 'active',
        source: 'Debris Management System',
        location: 'Gale Crater Site',
        severity: 'medium',
        actionRequired: false
      },
      {
        id: 'ALERT-006',
        type: 'info',
        title: 'Scheduled Maintenance Complete',
        description: 'EFS-POD-002 routine maintenance cycle completed successfully. All systems nominal.',
        podId: 'EFS-POD-002',
        timestamp: new Date(currentTime.getTime() - 4 * 3600000), // 4 hours ago
        status: 'resolved',
        source: 'Maintenance System',
        location: 'Orbital Platform',
        severity: 'low',
        actionRequired: false
      },
      {
        id: 'ALERT-007',
        type: 'warning',
        title: 'Dust Storm Approaching',
        description: 'Regional dust storm detected 50km northeast. ETA: 6 hours. Prepare protective protocols.',
        podId: 'ALL',
        timestamp: new Date(currentTime.getTime() - 10 * 60000), // 10 minutes ago
        status: 'active',
        source: 'Weather Monitoring System',
        location: 'Regional Weather Station',
        severity: 'medium',
        actionRequired: true
      },
      {
        id: 'ALERT-008',
        type: 'critical',
        title: 'Biome Oxygen Levels Critical',
        description: 'EFS-POD-001 biome dome O2 levels dropped to 18.2%. Immediate attention required.',
        podId: 'EFS-POD-001',
        timestamp: new Date(currentTime.getTime() - 8 * 60000), // 8 minutes ago
        status: 'active',
        source: 'Life Support System',
        location: 'Gale Crater Site',
        severity: 'high',
        actionRequired: true
      }
    ];
  };

  const filterAlerts = () => {
    let filtered = alerts;

    // Filter by type
    if (filter !== 'all') {
      if (filter === 'resolved') {
        filtered = filtered.filter(alert => alert.status === 'resolved');
      } else {
        filtered = filtered.filter(alert => alert.type === filter && alert.status !== 'resolved');
      }
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(alert =>
        alert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alert.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alert.podId.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort by timestamp (newest first)
    filtered.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    setFilteredAlerts(filtered);
  };

  const getAlertIcon = (type, status) => {
    if (status === 'resolved') return <CheckCircle size={20} color="#10b981" />;
    
    switch (type) {
      case 'critical':
        return <XCircle size={20} color="#ef4444" />;
      case 'warning':
        return <AlertTriangle size={20} color="#f59e0b" />;
      case 'info':
        return <CheckCircle size={20} color="#3b82f6" />;
      default:
        return <Clock size={20} color="#6b7280" />;
    }
  };

  const getAlertColor = (type, status) => {
    if (status === 'resolved') return { bg: 'rgba(16, 185, 129, 0.1)', border: 'rgba(16, 185, 129, 0.3)' };
    
    switch (type) {
      case 'critical':
        return { bg: 'rgba(239, 68, 68, 0.1)', border: 'rgba(239, 68, 68, 0.3)' };
      case 'warning':
        return { bg: 'rgba(245, 158, 11, 0.1)', border: 'rgba(245, 158, 11, 0.3)' };
      case 'info':
        return { bg: 'rgba(59, 130, 246, 0.1)', border: 'rgba(59, 130, 246, 0.3)' };
      default:
        return { bg: 'rgba(107, 114, 128, 0.1)', border: 'rgba(107, 114, 128, 0.3)' };
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - new Date(timestamp);
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return 'Just now';
  };

  const acknowledgeAlert = (alertId) => {
    setAlerts(prevAlerts =>
      prevAlerts.map(alert =>
        alert.id === alertId
          ? { ...alert, status: 'acknowledged' }
          : alert
      )
    );
  };

  const resolveAlert = (alertId) => {
    setAlerts(prevAlerts =>
      prevAlerts.map(alert =>
        alert.id === alertId
          ? { ...alert, status: 'resolved' }
          : alert
      )
    );
  };

  const deleteAlert = (alertId) => {
    setAlerts(prevAlerts => prevAlerts.filter(alert => alert.id !== alertId));
  };

  const getFilterCounts = () => {
    const counts = {
      all: alerts.length,
      critical: alerts.filter(a => a.type === 'critical' && a.status !== 'resolved').length,
      warning: alerts.filter(a => a.type === 'warning' && a.status !== 'resolved').length,
      info: alerts.filter(a => a.type === 'info' && a.status !== 'resolved').length,
      resolved: alerts.filter(a => a.status === 'resolved').length
    };
    return counts;
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  const counts = getFilterCounts();

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Mission Alerts & Notifications</h1>
        <p>Real-time monitoring and alert management for Exo Flora Smart Pod operations</p>
      </div>

      {/* Alert Summary */}
      <div className="card" style={{ gridColumn: '1 / -1' }}>
        <div className="card-header">
          <h3 className="card-title">Alert Summary</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button
              onClick={() => setNotificationsEnabled(!notificationsEnabled)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: notificationsEnabled ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                border: `1px solid ${notificationsEnabled ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`,
                color: notificationsEnabled ? '#10b981' : '#ef4444',
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '0.875rem'
              }}
            >
              {notificationsEnabled ? <Bell size={16} /> : <BellOff size={16} />}
              {notificationsEnabled ? 'Notifications On' : 'Notifications Off'}
            </button>
            <AlertTriangle className="card-icon" />
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '1rem',
          marginTop: '1rem'
        }}>
          <div style={{
            padding: '1rem',
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid rgba(239, 68, 68, 0.2)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ef4444' }}>
              {counts.critical}
            </div>
            <div style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>
              Critical Alerts
            </div>
          </div>
          
          <div style={{
            padding: '1rem',
            background: 'rgba(245, 158, 11, 0.1)',
            border: '1px solid rgba(245, 158, 11, 0.2)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#f59e0b' }}>
              {counts.warning}
            </div>
            <div style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>
              Warnings
            </div>
          </div>
          
          <div style={{
            padding: '1rem',
            background: 'rgba(59, 130, 246, 0.1)',
            border: '1px solid rgba(59, 130, 246, 0.2)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#3b82f6' }}>
              {counts.info}
            </div>
            <div style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>
              Information
            </div>
          </div>
          
          <div style={{
            padding: '1rem',
            background: 'rgba(16, 185, 129, 0.1)',
            border: '1px solid rgba(16, 185, 129, 0.2)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#10b981' }}>
              {counts.resolved}
            </div>
            <div style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>
              Resolved
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="card" style={{ gridColumn: '1 / -1' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'auto 1fr auto',
          gap: '1rem',
          alignItems: 'center'
        }}>
          {/* Filter Buttons */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {['all', 'critical', 'warning', 'info', 'resolved'].map(filterType => (
              <button
                key={filterType}
                onClick={() => setFilter(filterType)}
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '6px',
                  border: '1px solid rgba(255,255,255,0.2)',
                  background: filter === filterType ? 'rgba(255, 107, 53, 0.3)' : 'rgba(255,255,255,0.1)',
                  color: filter === filterType ? '#ff6b35' : 'rgba(255,255,255,0.7)',
                  cursor: 'pointer',
                  fontSize: '0.875rem',
                  textTransform: 'capitalize'
                }}
              >
                {filterType} ({counts[filterType]})
              </button>
            ))}
          </div>

          {/* Search */}
          <div style={{ position: 'relative' }}>
            <Search
              size={16}
              style={{
                position: 'absolute',
                left: '0.75rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'rgba(255,255,255,0.5)'
              }}
            />
            <input
              type="text"
              placeholder="Search alerts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '0.5rem 0.5rem 0.5rem 2.5rem',
                borderRadius: '6px',
                border: '1px solid rgba(255,255,255,0.2)',
                background: 'rgba(255,255,255,0.1)',
                color: '#ffffff',
                fontSize: '0.875rem'
              }}
            />
          </div>

          {/* Results Count */}
          <div style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>
            {filteredAlerts.length} alerts
          </div>
        </div>
      </div>

      {/* Alerts List */}
      <div style={{ gridColumn: '1 / -1', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {filteredAlerts.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
            <CheckCircle size={48} style={{ marginBottom: '1rem', opacity: 0.5, color: '#10b981' }} />
            <h3>No alerts match your filters</h3>
            <p style={{ color: 'rgba(255,255,255,0.7)' }}>
              {filter === 'all' ? 'All systems are operating normally.' : `No ${filter} alerts found.`}
            </p>
          </div>
        ) : (
          filteredAlerts.map(alert => {
            const colors = getAlertColor(alert.type, alert.status);
            return (
              <div
                key={alert.id}
                className="card"
                style={{
                  background: colors.bg,
                  border: `1px solid ${colors.border}`,
                  position: 'relative'
                }}
              >
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'auto 1fr auto',
                  gap: '1rem',
                  alignItems: 'flex-start'
                }}>
                  {/* Alert Icon */}
                  <div style={{ paddingTop: '0.25rem' }}>
                    {getAlertIcon(alert.type, alert.status)}
                  </div>

                  {/* Alert Content */}
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                      <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: '600' }}>
                        {alert.title}
                      </h4>
                      <div style={{
                        padding: '0.25rem 0.5rem',
                        borderRadius: '12px',
                        fontSize: '0.75rem',
                        fontWeight: '600',
                        textTransform: 'uppercase',
                        background: alert.type === 'critical' ? 'rgba(239, 68, 68, 0.2)' :
                                   alert.type === 'warning' ? 'rgba(245, 158, 11, 0.2)' :
                                   'rgba(59, 130, 246, 0.2)',
                        color: alert.type === 'critical' ? '#ef4444' :
                               alert.type === 'warning' ? '#f59e0b' : '#3b82f6'
                      }}>
                        {alert.type}
                      </div>
                      {alert.actionRequired && (
                        <div style={{
                          padding: '0.25rem 0.5rem',
                          borderRadius: '12px',
                          fontSize: '0.75rem',
                          fontWeight: '600',
                          background: 'rgba(255, 107, 53, 0.2)',
                          color: '#ff6b35'
                        }}>
                          ACTION REQUIRED
                        </div>
                      )}
                    </div>

                    <p style={{
                      margin: '0 0 0.75rem 0',
                      fontSize: '0.875rem',
                      color: 'rgba(255,255,255,0.8)',
                      lineHeight: '1.5'
                    }}>
                      {alert.description}
                    </p>

                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                      gap: '0.75rem',
                      fontSize: '0.8rem',
                      color: 'rgba(255,255,255,0.6)'
                    }}>
                      <div>
                        <strong>Pod:</strong> {alert.podId}
                      </div>
                      <div>
                        <strong>Source:</strong> {alert.source}
                      </div>
                      <div>
                        <strong>Location:</strong> {alert.location}
                      </div>
                      <div>
                        <strong>Time:</strong> {formatTimeAgo(alert.timestamp)}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {alert.status === 'active' && (
                      <>
                        <button
                          onClick={() => acknowledgeAlert(alert.id)}
                          style={{
                            padding: '0.5rem 1rem',
                            borderRadius: '4px',
                            border: '1px solid rgba(245, 158, 11, 0.5)',
                            background: 'rgba(245, 158, 11, 0.2)',
                            color: '#f59e0b',
                            cursor: 'pointer',
                            fontSize: '0.75rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.25rem'
                          }}
                        >
                          <Eye size={12} />
                          ACK
                        </button>
                        <button
                          onClick={() => resolveAlert(alert.id)}
                          style={{
                            padding: '0.5rem 1rem',
                            borderRadius: '4px',
                            border: '1px solid rgba(16, 185, 129, 0.5)',
                            background: 'rgba(16, 185, 129, 0.2)',
                            color: '#10b981',
                            cursor: 'pointer',
                            fontSize: '0.75rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.25rem'
                          }}
                        >
                          <CheckCircle size={12} />
                          RESOLVE
                        </button>
                      </>
                    )}
                    
                    {alert.status === 'acknowledged' && (
                      <button
                        onClick={() => resolveAlert(alert.id)}
                        style={{
                          padding: '0.5rem 1rem',
                          borderRadius: '4px',
                          border: '1px solid rgba(16, 185, 129, 0.5)',
                          background: 'rgba(16, 185, 129, 0.2)',
                          color: '#10b981',
                          cursor: 'pointer',
                          fontSize: '0.75rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.25rem'
                        }}
                      >
                        <CheckCircle size={12} />
                        RESOLVE
                      </button>
                    )}
                    
                    <button
                      onClick={() => deleteAlert(alert.id)}
                      style={{
                        padding: '0.5rem 1rem',
                        borderRadius: '4px',
                        border: '1px solid rgba(239, 68, 68, 0.5)',
                        background: 'rgba(239, 68, 68, 0.2)',
                        color: '#ef4444',
                        cursor: 'pointer',
                        fontSize: '0.75rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.25rem'
                      }}
                    >
                      <Trash2 size={12} />
                      DELETE
                    </button>
                  </div>
                </div>

                {/* Status Indicator */}
                <div style={{
                  position: 'absolute',
                  top: '0.5rem',
                  right: '0.5rem',
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: alert.status === 'active' ? (alert.type === 'critical' ? '#ef4444' : '#f59e0b') :
                             alert.status === 'acknowledged' ? '#f59e0b' : '#10b981',
                  animation: alert.status === 'active' && alert.type === 'critical' ? 'pulse 2s infinite' : 'none'
                }}></div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Alerts;