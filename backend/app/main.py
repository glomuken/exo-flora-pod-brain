from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import json
import asyncio
from typing import List
from datetime import datetime

from .routers.maep_router import router as maep_router
from .services.maep_simulator import maep_simulator

app = FastAPI(
    title="Mars Mission Control System",
    description="Real-time monitoring and control system for Exo Flora Smart Pods (EFS)",
    version="1.0.0"
)

# CORS middleware for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:8080"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static files for production
import os
if os.path.exists("../frontend/build"):
    app.mount("/static", StaticFiles(directory="../frontend/build/static"), name="static")
    app.mount("/", StaticFiles(directory="../frontend/build", html=True), name="frontend")

# Include routers
app.include_router(maep_router)

# WebSocket connection manager for real-time data
class ConnectionManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)

    async def broadcast(self, message: dict):
        for connection in self.active_connections:
            try:
                await connection.send_text(json.dumps(message, default=str))
            except:
                # Connection might be closed
                pass

manager = ConnectionManager()


@app.websocket("/ws/telemetry")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            # Send telemetry data for all pods every 5 seconds
            telemetry_data = {}
            for pod_id in maep_simulator.pods:
                telemetry = maep_simulator.generate_telemetry(pod_id)
                telemetry_data[pod_id] = telemetry.dict()
            
            await websocket.send_text(json.dumps({
                "type": "telemetry_update",
                "timestamp": datetime.utcnow().isoformat(),
                "data": telemetry_data
            }, default=str))
            
            await asyncio.sleep(5)  # Update every 5 seconds
            
    except WebSocketDisconnect:
        manager.disconnect(websocket)


@app.websocket("/ws/alerts")
async def alert_websocket(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            # Check for new alerts every 10 seconds
            new_alerts = []
            for pod_id in maep_simulator.pods:
                alert = maep_simulator.generate_alert(pod_id)
                if alert:
                    new_alerts.append(alert.dict())
            
            if new_alerts:
                await websocket.send_text(json.dumps({
                    "type": "new_alerts",
                    "timestamp": datetime.utcnow().isoformat(),
                    "alerts": new_alerts
                }, default=str))
            
            await asyncio.sleep(10)  # Check every 10 seconds
            
    except WebSocketDisconnect:
        manager.disconnect(websocket)


@app.get("/")
async def root():
    return {
        "message": "Mars Mission Control System API",
        "status": "operational",
        "active_pods": len(maep_simulator.pods),
        "documentation": "/docs"
    }


@app.get("/health")
async def health_check():
    """Health check endpoint for monitoring"""
    return {
        "status": "healthy",
        "timestamp": datetime.utcnow().isoformat(),
        "version": "1.0.0",
        "pods_monitoring": len(maep_simulator.pods)
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)