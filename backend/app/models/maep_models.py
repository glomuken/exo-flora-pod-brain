from datetime import datetime
from enum import Enum
from typing import Optional, Dict, List
from pydantic import BaseModel, Field
import uuid


class PodStatus(str, Enum):
    ACTIVE = "active"
    MAINTENANCE = "maintenance"
    ERROR = "error"
    OFFLINE = "offline"


class ResourceType(str, Enum):
    OXYGEN = "oxygen"
    WATER = "water"
    BIOMASS = "biomass"
    POWER = "power"
    CO2 = "co2"
    HYDROGEN = "hydrogen"


class AlertLevel(str, Enum):
    INFO = "info"
    WARNING = "warning"
    CRITICAL = "critical"
    EMERGENCY = "emergency"


class MAEPTelemetry(BaseModel):
    """Telemetry data from an Exo Flora Smart Pod"""
    pod_id: str = Field(..., description="Unique identifier for the Exo Flora Smart Pod")
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    
    # Environmental Data
    internal_temp: float = Field(..., description="Internal temperature in Celsius")
    external_temp: float = Field(..., description="External Mars temperature in Celsius")
    atmospheric_pressure: float = Field(..., description="Atmospheric pressure in Pa")
    radiation_level: float = Field(..., description="Radiation level in mSv/h")
    dust_storm_intensity: float = Field(0.0, description="Dust storm intensity (0-10 scale)")
    
    # Biome Status
    oxygen_level: float = Field(..., description="O2 concentration in ppm")
    co2_level: float = Field(..., description="CO2 concentration in ppm")
    humidity: float = Field(..., description="Humidity percentage")
    ph_level: float = Field(..., description="Soil/water pH level")
    microbial_activity: float = Field(..., description="Microbial activity index (0-100)")
    
    # Power Systems
    solar_power_generation: float = Field(..., description="Current power generation in kW")
    battery_charge: float = Field(..., description="Battery charge percentage")
    power_consumption: float = Field(..., description="Current power consumption in kW")
    
    # Resource Processing
    debris_processed_today: float = Field(0.0, description="Kg of debris processed today")
    water_extracted_today: float = Field(0.0, description="Liters of water extracted today")
    oxygen_produced_today: float = Field(0.0, description="Liters of oxygen produced today")
    biomass_grown_today: float = Field(0.0, description="Kg of biomass grown today")
    
    # System Health
    status: PodStatus = Field(default=PodStatus.ACTIVE)
    system_health_score: float = Field(..., description="Overall system health (0-100)")
    
    class Config:
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }


class ResourceInventory(BaseModel):
    """Resource inventory for an Exo Flora Smart Pod"""
    pod_id: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    
    oxygen_stored: float = Field(..., description="Oxygen stored in liters")
    water_stored: float = Field(..., description="Water stored in liters")
    biomass_stored: float = Field(..., description="Biomass stored in kg")
    processed_materials: Dict[str, float] = Field(default_factory=dict, description="Processed materials by type")
    
    # Recycling metrics
    total_debris_processed: float = Field(0.0, description="Total debris processed in kg")
    recycling_efficiency: float = Field(..., description="Recycling efficiency percentage")


class SystemAlert(BaseModel):
    """System alert from Exo Flora Smart Pod"""
    alert_id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    pod_id: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    level: AlertLevel
    message: str
    component: Optional[str] = None
    resolved: bool = False
    resolution_timestamp: Optional[datetime] = None


class GaiaCoreStatus(BaseModel):
    """Status of the Gaia Core AI system"""
    pod_id: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    
    ai_status: str = Field(..., description="AI system status")
    learning_progress: float = Field(..., description="Learning progress percentage")
    optimization_cycles: int = Field(..., description="Number of optimization cycles completed")
    decision_confidence: float = Field(..., description="AI decision confidence (0-100)")
    
    # AI-managed parameters
    optimal_temp_setpoint: float = Field(..., description="AI-calculated optimal temperature")
    optimal_humidity_setpoint: float = Field(..., description="AI-calculated optimal humidity")
    resource_allocation: Dict[str, float] = Field(default_factory=dict, description="AI resource allocation strategy")


class DebrisProcessingLog(BaseModel):
    """Log entry for debris processing operations"""
    log_id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    pod_id: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    
    debris_type: str = Field(..., description="Type of debris processed")
    input_mass: float = Field(..., description="Input mass in kg")
    output_materials: Dict[str, float] = Field(..., description="Output materials by type and mass")
    processing_duration: float = Field(..., description="Processing duration in hours")
    energy_consumed: float = Field(..., description="Energy consumed in kWh")
    efficiency_rating: float = Field(..., description="Processing efficiency (0-100)")
    
    # NASA-inspired processing methods
    processing_method: str = Field(..., description="Method used: pyrolysis, plasma_gasification, mechanical_shredding, chemical_breakdown")
    contamination_level: float = Field(..., description="Contamination level of input material (0-100)")
    mars_regolith_mixed: bool = Field(default=False, description="Whether Mars regolith was used as additive")
    
    # Space-specific material categories
    material_categories: Dict[str, float] = Field(default_factory=dict, description="Categorized materials: metals, polymers, ceramics, composites")


class OrbitPosition(BaseModel):
    """Orbital position data for pods in Low Mars Orbit"""
    pod_id: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    
    altitude: float = Field(..., description="Altitude above Mars surface in km")
    latitude: float = Field(..., description="Latitude position")
    longitude: float = Field(..., description="Longitude position")
    velocity: float = Field(..., description="Orbital velocity in km/s")
    solar_exposure: float = Field(..., description="Solar exposure percentage")
    communication_delay: float = Field(..., description="Communication delay to Earth in minutes")


class MissionControlCommand(BaseModel):
    """Command sent from mission control to Exo Flora Smart Pod"""
    command_id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    pod_id: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    
    command_type: str = Field(..., description="Type of command")
    parameters: Dict = Field(default_factory=dict, description="Command parameters")
    priority: str = Field(default="normal", description="Command priority: low, normal, high, emergency")
    executed: bool = False
    execution_timestamp: Optional[datetime] = None
    result: Optional[str] = None