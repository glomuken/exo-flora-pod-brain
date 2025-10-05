# Mars Mission Control System

## Quick Start Guide

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm or yarn

### Backend Setup (FastAPI)

```bash
cd backend
pip install -r requirements.txt
python -m app.main
```

The backend will start on `http://localhost:8000`

### Frontend Setup (React)

```bash
cd frontend
npm install
npm start
```

The frontend will start on `http://localhost:3000`

### API Documentation

Visit `http://localhost:8000/docs` for interactive API documentation

### System Architecture

- **Backend**: FastAPI with WebSocket support for real-time telemetry
- **Frontend**: React dashboard with real-time updates
- **Simulation**: Mock MAEP pods with realistic data generation

### Key Features

- Real-time telemetry monitoring
- Resource production tracking  
- Environmental condition monitoring
- Alert management system
- Performance analytics
- Gaia Core AI status tracking

### Demo Pods

The system comes with 4 pre-configured demo pods:
- MAEP-001: Surface pod (Gale Crater area)
- MAEP-002: Orbital pod (Low Mars Orbit)
- MAEP-003: Surface pod (Chryse Planitia)
- MAEP-004: Surface pod (Meridiani Planum)

### Running the Complete System

1. Start the backend: `cd backend && python -m app.main`
2. Start the frontend: `cd frontend && npm start`
3. Visit `http://localhost:3000` to access the mission control dashboard

### Development

The system is designed for easy extension and modification. Add new pod types, sensors, or analytical capabilities by modifying the appropriate modules.

For detailed documentation, see the README.md file.