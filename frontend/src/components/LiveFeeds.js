import React, { useState, useEffect } from 'react';
import { Camera, Satellite, Play, Pause, Maximize2, Volume2, VolumeX } from 'lucide-react';

const LiveFeeds = () => {
  const [activeFeed, setActiveFeed] = useState('perseverance-main');
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [feeds, setFeeds] = useState([]);

  useEffect(() => {
    // Initialize feed data
    const feedData = [
      // External NASA Feeds
      {
        id: 'perseverance-main',
        name: 'Perseverance - Jezero Crater',
        type: 'external',
        source: 'NASA/JPL',
        status: 'live',
        url: 'https://images.nasa.gov/details/JPL-20211221-M2020f-0001-Explore_Mars_Jezero_Crater_with_NASAs_Perseverance_Rover',
        thumbnail: 'https://images-assets.nasa.gov/image/JPL-20211221-M2020f-0001/JPL-20211221-M2020f-0001~thumb.jpg',
        description: 'Explore Mars Jezero Crater with NASA\'s Perseverance Rover - Official NASA/JPL Video',
        location: { lat: 18.4447, lon: 77.4508 },
        lastUpdate: new Date().toISOString()
      },
      {
        id: 'maep-001-external',
        name: 'MAEP-001 External Camera',
        type: 'internal',
        source: 'MAEP Pod',
        status: 'live',
        podId: 'MAEP-001',
        thumbnail: '/api/placeholder/320/240',
        description: 'External view of debris processing operations',
        location: { lat: 4.5, lon: 137.4 },
        lastUpdate: new Date().toISOString()
      },
      {
        id: 'efs-pod-001-biome',
        name: 'EFS-POD-001 Biome Interior',
        type: 'biome',
        source: 'Exo Flora Smart Pod',
        status: 'active',
        podId: 'EFS-POD-001',
        thumbnail: '/api/placeholder/320/240',
        url: '/Video_1.mov',
        description: 'Interior view of biome reactor dome',
        location: { lat: 4.5, lon: 137.4 },
        lastUpdate: new Date().toISOString()
      },
      {
        id: 'efs-pod-002-orbit',
        name: 'EFS-POD-002 Orbital View',
        type: 'orbital',
        source: 'Exo Flora Smart Pod',
        status: 'active',
        podId: 'EFS-POD-002',
        thumbnail: '/api/placeholder/320/240',
        description: 'Low Mars orbit perspective',
        location: { lat: 0, lon: 0, altitude: 400 },
        lastUpdate: new Date().toISOString()
      },
      {
        id: 'efs-pod-003-processing',
        name: 'EFS-POD-003 Recycling Module',
        type: 'processing',
        source: 'Exo Flora Smart Pod',
        status: 'active',
        podId: 'EFS-POD-003',
        thumbnail: '/api/placeholder/320/240',
        description: 'Debris recycling operations in progress',
        location: { lat: -14.6, lon: 175.9 },
        lastUpdate: new Date().toISOString()
      }
    ];
    
    setFeeds(feedData);
  }, []);

  const activeFeedData = feeds.find(feed => feed.id === activeFeed);

  const getStatusColor = (status) => {
    switch (status) {
      case 'live': return '#10b981';
      case 'offline': return '#ef4444';
      case 'maintenance': return '#f59e0b';
      default: return '#6b7280';
    }
  };

  const formatLastUpdate = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMinutes = Math.floor((now - date) / 60000);
    
    if (diffMinutes < 1) return 'Just now';
    if (diffMinutes < 60) return `${diffMinutes}m ago`;
    if (diffMinutes < 1440) return `${Math.floor(diffMinutes / 60)}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Live Mars Feeds</h1>
        <p>Real-time visual data from NASA rovers and Exo Flora Smart Pod operations</p>
      </div>

      {/* Main Video Feed */}
      <div className="card" style={{ gridColumn: '1 / -1' }}>
        <div className="card-header">
          <h3 className="card-title">
            {activeFeedData?.name || 'Select a feed'}
          </h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem',
              padding: '0.25rem 0.75rem',
              background: `rgba(${activeFeedData?.status === 'live' ? '16, 185, 129' : '107, 114, 128'}, 0.2)`,
              borderRadius: '12px',
              border: `1px solid rgba(${activeFeedData?.status === 'live' ? '16, 185, 129' : '107, 114, 128'}, 0.3)`
            }}>
              <div 
                style={{ 
                  width: '6px', 
                  height: '6px', 
                  borderRadius: '50%', 
                  background: getStatusColor(activeFeedData?.status),
                  animation: activeFeedData?.status === 'live' ? 'pulse 2s infinite' : 'none'
                }}
              ></div>
              <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: '600' }}>
                {activeFeedData?.status || 'Unknown'}
              </span>
            </div>
            <Camera className="card-icon" />
          </div>
        </div>

        {/* Video Player Area */}
        <div style={{ 
          position: 'relative',
          background: '#000',
          borderRadius: '8px',
          overflow: 'hidden',
          aspectRatio: '16/9',
          minHeight: '400px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          {activeFeedData ? (
            <>
              {/* Real Video Feeds */}
              {activeFeedData.id === 'perseverance-main' ? (
                <video
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                  controls
                  autoPlay={isPlaying}
                  muted={isMuted}
                  loop
                  poster="https://images-assets.nasa.gov/image/JPL-20211221-M2020f-0001/JPL-20211221-M2020f-0001~thumb.jpg"
                >
                  <source 
                    src="https://images-assets.nasa.gov/video/JPL-20211221-M2020f-0001-Explore_Mars_Jezero_Crater_with_NASAs_Perseverance_Rover/JPL-20211221-M2020f-0001-Explore_Mars_Jezero_Crater_with_NASAs_Perseverance_Rover~medium.mp4" 
                    type="video/mp4" 
                  />
                  Your browser does not support the video tag.
                </video>
              ) : activeFeedData.id === 'efs-pod-001-biome' ? (
                <div style={{ width: '100%', height: '100%', position: 'relative' }}>
                  <video
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                    controls
                    autoPlay={isPlaying}
                    muted={isMuted}
                    loop
                    onError={(e) => console.error('Video error:', e)}
                    onLoadStart={() => console.log('Video loading started')}
                    onCanPlay={() => console.log('Video can play')}
                  >
                    <source 
                      src="/Video_2.mov"
                      type="video/quicktime" 
                    />
                    <source 
                      src="/Video.mov"
                      type="video/quicktime" 
                    />
                    <source 
                      src="/Video_2.mov"
                      type="video/quicktime" 
                    />
                    Your browser does not support the video tag or the video format.
                  </video>
                  
                  {/* Fallback message */}
                  <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    textAlign: 'center',
                    color: 'rgba(255,255,255,0.7)',
                    fontSize: '0.875rem',
                    display: 'none'
                  }} id="video-fallback">
                    <Camera size={48} style={{ marginBottom: '1rem', opacity: 0.6 }} />
                    <p>Loading Exo Flora biome feed...</p>
                    <p style={{ fontSize: '0.75rem', marginTop: '0.5rem' }}>
                      Video: {`${process.env.PUBLIC_URL}/Video_1.mov`}
                    </p>
                  </div>
                </div>
              ) : (
                /* Simulated Feed for Other Cameras */
                <div style={{
                  width: '100%',
                  height: '100%',
                  background: activeFeedData.type === 'external' 
                    ? 'linear-gradient(45deg, #8B4513, #CD853F, #D2691E)' 
                    : 'linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative'
                }}>
                  {/* Simulated Mars Surface/Pod View */}
                  <div style={{ 
                    textAlign: 'center', 
                    color: 'rgba(255,255,255,0.8)',
                    zIndex: 2
                  }}>
                    <Camera size={64} style={{ marginBottom: '1rem', opacity: 0.6 }} />
                    <h3 style={{ marginBottom: '0.5rem' }}>{activeFeedData.name}</h3>
                    <p style={{ fontSize: '0.875rem', opacity: 0.8 }}>
                      {activeFeedData.description}
                    </p>
                    <div style={{ 
                      marginTop: '1rem', 
                      fontSize: '0.75rem',
                      background: 'rgba(0,0,0,0.5)',
                      padding: '0.5rem 1rem',
                      borderRadius: '4px',
                      display: 'inline-block'
                    }}>
                      {activeFeedData.type === 'external' ? 'NASA/JPL Feed' : 'Exo Flora Pod Camera'}
                    </div>
                  </div>
                </div>
              )}

              {/* Simulated Data Overlay */}
              <div style={{
                position: 'absolute',
                top: '1rem',
                left: '1rem',
                background: 'rgba(0,0,0,0.7)',
                padding: '0.5rem',
                borderRadius: '4px',
                fontSize: '0.75rem',
                fontFamily: 'monospace'
              }}>
                <div>LAT: {activeFeedData.location.lat.toFixed(4)}°</div>
                <div>LON: {activeFeedData.location.lon.toFixed(4)}°</div>
                {activeFeedData.location.altitude && (
                  <div>ALT: {activeFeedData.location.altitude}km</div>
                )}
              </div>

              {/* Timestamp Overlay */}
              <div style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'rgba(0,0,0,0.7)',
                padding: '0.5rem',
                borderRadius: '4px',
                fontSize: '0.75rem',
                fontFamily: 'monospace'
              }}>
                {new Date().toLocaleTimeString()} UTC
              </div>

              {/* Video Controls */}
              <div style={{
                position: 'absolute',
                bottom: '1rem',
                left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex',
                gap: '0.5rem',
                background: 'rgba(0,0,0,0.7)',
                padding: '0.5rem',
                borderRadius: '8px'
              }}>
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#ffffff',
                    cursor: 'pointer',
                    padding: '0.5rem',
                    borderRadius: '4px'
                  }}
                >
                  {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                </button>
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#ffffff',
                    cursor: 'pointer',
                    padding: '0.5rem',
                    borderRadius: '4px'
                  }}
                >
                  {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </button>
                <button
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#ffffff',
                    cursor: 'pointer',
                    padding: '0.5rem',
                    borderRadius: '4px'
                  }}
                >
                  <Maximize2 size={20} />
                </button>
              </div>
            </>
          ) : (
            <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.6)' }}>
              <Camera size={64} style={{ marginBottom: '1rem', opacity: 0.3 }} />
              <p>Select a feed to view</p>
            </div>
          )}
        </div>

        {/* Feed Information */}
        {activeFeedData && (
          <div style={{ 
            marginTop: '1rem',
            padding: '1rem',
            background: 'rgba(255,255,255,0.05)',
            borderRadius: '8px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem'
          }}>
            <div>
              <strong style={{ fontSize: '0.875rem' }}>Source:</strong>
              <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', marginTop: '0.25rem' }}>
                {activeFeedData.source}
              </p>
            </div>
            <div>
              <strong style={{ fontSize: '0.875rem' }}>Location:</strong>
              <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', marginTop: '0.25rem' }}>
                {activeFeedData.location.lat.toFixed(2)}°, {activeFeedData.location.lon.toFixed(2)}°
              </p>
            </div>
            <div>
              <strong style={{ fontSize: '0.875rem' }}>Last Update:</strong>
              <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', marginTop: '0.25rem' }}>
                {formatLastUpdate(activeFeedData.lastUpdate)}
              </p>
            </div>
            {activeFeedData.type === 'external' && (
              <div>
                <strong style={{ fontSize: '0.875rem' }}>NASA Source:</strong>
                <a 
                  href={activeFeedData.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ 
                    fontSize: '0.8rem', 
                    color: '#ff6b35',
                    textDecoration: 'none',
                    display: 'block',
                    marginTop: '0.25rem'
                  }}
                >
                  View original NASA data →
                </a>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Feed Grid */}
      <div style={{ gridColumn: '1 / -1', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
        {feeds.map((feed) => (
          <div 
            key={feed.id}
            onClick={() => setActiveFeed(feed.id)}
            style={{
              background: activeFeed === feed.id ? 'rgba(255, 107, 53, 0.1)' : 'rgba(30, 30, 45, 0.8)',
              border: `1px solid ${activeFeed === feed.id ? 'rgba(255, 107, 53, 0.3)' : 'rgba(255, 255, 255, 0.1)'}`,
              borderRadius: '8px',
              padding: '1rem',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
              {feed.type === 'external' ? (
                <Satellite size={20} color="#3b82f6" />
              ) : (
                <Camera size={20} color="#ff6b35" />
              )}
              <div>
                <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.25rem' }}>
                  {feed.name}
                </h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div 
                    style={{ 
                      width: '6px', 
                      height: '6px', 
                      borderRadius: '50%', 
                      background: getStatusColor(feed.status)
                    }}
                  ></div>
                  <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.7)' }}>
                    {feed.status}
                  </span>
                </div>
              </div>
            </div>
            
            <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', marginBottom: '0.75rem' }}>
              {feed.description}
            </p>
            
            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)' }}>
              Last update: {formatLastUpdate(feed.lastUpdate)}
            </div>
            
            {feed.podId && (
              <div style={{ 
                marginTop: '0.5rem',
                fontSize: '0.75rem',
                color: '#ff6b35',
                background: 'rgba(255, 107, 53, 0.1)',
                padding: '0.25rem 0.5rem',
                borderRadius: '4px',
                display: 'inline-block'
              }}>
                Pod: {feed.podId}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LiveFeeds;