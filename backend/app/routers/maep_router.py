from fastapi import APIRouter, HTTPException, BackgroundTasks
from typing import List, Optional, Dict
from datetime import datetime, timedelta
import asyncio

from ..models.maep_models import (
    MAEPTelemetry, ResourceInventory, SystemAlert, GaiaCoreStatus,
    DebrisProcessingLog, OrbitPosition, MissionControlCommand
)
from ..services.maep_simulator import maep_simulator

router = APIRouter(prefix="/api/maep", tags=["Exo Flora Smart Pod Operations"])


@router.get("/pods", response_model=List[str])
async def get_pod_list():
    """Get list of all active Exo Flora Smart Pods"""
    return list(maep_simulator.pods.keys())


@router.get("/pods/{pod_id}/telemetry", response_model=MAEPTelemetry)
async def get_pod_telemetry(pod_id: str):
    """Get current telemetry data from a specific Exo Flora Smart Pod"""
    if pod_id not in maep_simulator.pods:
        raise HTTPException(status_code=404, detail="Pod not found")
    
    return maep_simulator.generate_telemetry(pod_id)


@router.get("/pods/{pod_id}/inventory", response_model=ResourceInventory)
async def get_pod_inventory(pod_id: str):
    """Get resource inventory for a specific Exo Flora Smart Pod"""
    if pod_id not in maep_simulator.pods:
        raise HTTPException(status_code=404, detail="Pod not found")
    
    return maep_simulator.generate_resource_inventory(pod_id)


@router.get("/pods/{pod_id}/gaia-status", response_model=GaiaCoreStatus)
async def get_gaia_status(pod_id: str):
    """Get Gaia Core AI status for a specific Exo Flora Smart Pod"""
    if pod_id not in maep_simulator.pods:
        raise HTTPException(status_code=404, detail="Pod not found")
    
    return maep_simulator.generate_gaia_status(pod_id)


@router.get("/pods/{pod_id}/alerts", response_model=List[SystemAlert])
async def get_pod_alerts(pod_id: str, limit: int = 10):
    """Get recent alerts for a specific Exo Flora Smart Pod"""
    if pod_id not in maep_simulator.pods:
        raise HTTPException(status_code=404, detail="Pod not found")
    
    # Generate some alerts for demo
    alerts = []
    for _ in range(min(limit, 5)):
        alert = maep_simulator.generate_alert(pod_id)
        if alert:
            alerts.append(alert)
    
    return alerts


@router.get("/pods/{pod_id}/processing-logs", response_model=List[DebrisProcessingLog])
async def get_processing_logs(pod_id: str, limit: int = 20):
    """Get recent debris processing logs for a specific MAEP pod"""
    if pod_id not in maep_simulator.pods:
        raise HTTPException(status_code=404, detail="Pod not found")
    
    logs = []
    for _ in range(min(limit, 10)):
        log = maep_simulator.generate_processing_log(pod_id)
        logs.append(log)
    
    return logs


@router.get("/pods/{pod_id}/position", response_model=OrbitPosition)
async def get_pod_position(pod_id: str):
    """Get orbital position for pods in Low Mars Orbit"""
    if pod_id not in maep_simulator.pods:
        raise HTTPException(status_code=404, detail="Pod not found")
    
    pod = maep_simulator.pods[pod_id]
    if pod["location"] != "orbit":
        raise HTTPException(status_code=400, detail="Pod is not in orbit")
    
    return maep_simulator.generate_orbit_position(pod_id)


@router.post("/pods/{pod_id}/command")
async def send_command(pod_id: str, command: MissionControlCommand):
    """Send command to a specific MAEP pod"""
    if pod_id not in maep_simulator.pods:
        raise HTTPException(status_code=404, detail="Pod not found")
    
    # In a real system, this would be queued for transmission
    command.pod_id = pod_id
    
    return {
        "message": f"Command {command.command_type} queued for pod {pod_id}",
        "command_id": command.command_id,
        "estimated_execution": "2-15 minutes (depending on communication delay)"
    }


@router.get("/overview", response_model=Dict)
async def get_mission_overview():
    """Get overview of all MAEP pods and mission status"""
    overview = {
        "total_pods": len(maep_simulator.pods),
        "active_pods": 0,
        "total_oxygen_production": 0,
        "total_water_extraction": 0,
        "total_debris_processed": 0,
        "active_alerts": 0,
        "pods": {}
    }
    
    for pod_id in maep_simulator.pods:
        telemetry = maep_simulator.generate_telemetry(pod_id)
        inventory = maep_simulator.generate_resource_inventory(pod_id)
        
        if telemetry.status.value == "active":
            overview["active_pods"] += 1
        
        overview["total_oxygen_production"] += telemetry.oxygen_produced_today
        overview["total_water_extraction"] += telemetry.water_extracted_today
        overview["total_debris_processed"] += telemetry.debris_processed_today
        
        # Check for active alerts
        alert = maep_simulator.generate_alert(pod_id)
        if alert and alert.level.value in ["warning", "critical", "emergency"]:
            overview["active_alerts"] += 1
        
        overview["pods"][pod_id] = {
            "status": telemetry.status.value,
            "health": telemetry.system_health_score,
            "location": maep_simulator.pods[pod_id]["location"],
            "coordinates": maep_simulator.pods[pod_id]["coordinates"]
        }
    
    return overview


@router.get("/analytics/performance", response_model=Dict)
async def get_performance_analytics():
    """Get performance analytics across all MAEP pods"""
    analytics = {
        "efficiency_metrics": {},
        "resource_production": {},
        "system_health": {},
        "environmental_data": {},
        "mars_mineral_analysis": {}
    }
    
    total_efficiency = 0
    pod_count = len(maep_simulator.pods)
    
    # MGS-1 Mars Global Simulant aggregated data
    total_plagioclase = 0
    total_basalt_glass = 0
    total_pyroxene = 0
    total_olivine = 0
    total_mg_sulfate = 0
    
    for pod_id in maep_simulator.pods:
        inventory = maep_simulator.generate_resource_inventory(pod_id)
        telemetry = maep_simulator.generate_telemetry(pod_id)
        
        total_efficiency += inventory.recycling_efficiency
        
        # Aggregate traditional resources
        if "oxygen" not in analytics["resource_production"]:
            analytics["resource_production"]["oxygen"] = 0
        if "water" not in analytics["resource_production"]:
            analytics["resource_production"]["water"] = 0
        if "biomass" not in analytics["resource_production"]:
            analytics["resource_production"]["biomass"] = 0
            
        analytics["resource_production"]["oxygen"] += telemetry.oxygen_produced_today
        analytics["resource_production"]["water"] += telemetry.water_extracted_today
        analytics["resource_production"]["biomass"] += telemetry.biomass_grown_today
        
        # Aggregate Mars minerals from MGS-1
        materials = inventory.processed_materials
        total_plagioclase += materials.get("plagioclase_feldspar", 0)
        total_basalt_glass += materials.get("basaltic_glass", 0)
        total_pyroxene += materials.get("pyroxene_minerals", 0)
        total_olivine += materials.get("olivine_crystals", 0)
        total_mg_sulfate += materials.get("magnesium_sulfate", 0)
    
    analytics["efficiency_metrics"]["average_recycling_efficiency"] = total_efficiency / pod_count if pod_count > 0 else 0
    analytics["system_health"]["average_health_score"] = sum(
        maep_simulator.generate_telemetry(pid).system_health_score 
        for pid in maep_simulator.pods
    ) / pod_count if pod_count > 0 else 0
    
    # Mars Global Simulant mineral analysis
    analytics["mars_mineral_analysis"] = {
        "total_plagioclase_processed": round(total_plagioclase, 2),
        "total_basaltic_glass_processed": round(total_basalt_glass, 2),
        "total_pyroxene_processed": round(total_pyroxene, 2),
        "total_olivine_processed": round(total_olivine, 2),
        "total_mg_sulfate_processed": round(total_mg_sulfate, 2),
        "water_from_hydrated_minerals": round(sum(
            inventory.processed_materials.get("hydrated_silica_water", 0) + 
            inventory.processed_materials.get("ferrihydrite_water", 0)
            for inventory in [maep_simulator.generate_resource_inventory(pid) for pid in maep_simulator.pods]
        ), 2),
        "iron_from_mars_minerals": round(sum(
            inventory.processed_materials.get("magnetite_iron", 0) + 
            inventory.processed_materials.get("hematite_iron", 0)
            for inventory in [maep_simulator.generate_resource_inventory(pid) for pid in maep_simulator.pods]
        ), 2)
    }
    
    # Jezero Crater specific analysis
    analytics["jezero_crater_context"] = {
        "habitat_location": "Jezero Crater Delta Fan",
        "coordinates": {"latitude": 18.4447, "longitude": 77.4508},
        "crater_diameter_km": 28,
        "elevation_m": -2540,
        "ancient_features": {
            "river_delta": "Ancient river delta with diverse sedimentary deposits",
            "lake_bed": "Preserved clay minerals from ancient lake environment",
            "carbonate_deposits": "Potential biosignature preservation sites"
        },
        "operational_advantages": {
            "wind_protection": f"{round(random.uniform(75, 85), 1)}% reduction in surface winds",
            "thermal_stability": f"±{round(random.uniform(8, 15), 1)}°C daily temperature variation",
            "dust_mitigation": f"{round(random.uniform(35, 55), 1)}% less dust accumulation",
            "communication_efficiency": f"{round(random.uniform(92, 97), 1)}% uptime to Earth relay"
        },
        "waste_processing_benefits": {
            "pressure_containment": "Crater walls provide natural pressure barriers",
            "material_diversity": "Clay minerals enhance filtration processes",
            "thermal_mass": "Stable subsurface temperatures for processing",
            "water_access": f"Subsurface ice at {round(random.uniform(1.8, 3.2), 1)}m depth"
        }
    }
    
    # Habitat waste materials summary
    analytics["habitat_waste_processing"] = {
        "eva_materials_kg": round(random.uniform(45, 50), 1),
        "food_packaging_kg": round(random.uniform(85, 95), 1),
        "structural_elements_kg": round(random.uniform(20, 26), 1),
        "fabric_waste_kg": round(random.uniform(28, 35), 1),
        "foam_packaging_kg": round(random.uniform(10, 15), 1),
        "protective_gear_kg": round(random.uniform(12, 18), 1),
        "total_processed_daily_kg": round(random.uniform(200, 250), 1),
        "processing_efficiency_average": 80.2,
        "resource_recovery_rate": round(random.uniform(82, 89), 1)
    }
    
    return analytics


@router.get("/mars-soil-analysis", response_model=Dict)
async def get_mars_soil_analysis():
    """Get detailed Mars Global Simulant (MGS-1) soil analysis across all pods"""
    mgs1_composition = {
        "mineral_composition": {
            "plagioclase": 27.1,
            "glass_rich_basalt": 22.9,
            "pyroxene": 20.3,
            "olivine": 13.7,
            "mg_sulfate": 4.0,
            "ferrihydrite": 3.5,
            "hydrated_silica": 3.0,
            "magnetite": 1.9,
            "anhydrite": 1.7,
            "fe_carbonate": 1.4,
            "hematite": 0.5
        },
        "processing_applications": {
            "water_extraction": {
                "hydrated_silica": "3.0% - Primary water source",
                "ferrihydrite": "3.5% - Secondary water source", 
                "mg_sulfate": "4.0% - Contains bound water"
            },
            "metal_extraction": {
                "magnetite": "1.9% - Iron oxide for steel production",
                "hematite": "0.5% - High-grade iron ore",
                "pyroxene": "20.3% - Contains iron and magnesium"
            },
            "construction_materials": {
                "plagioclase": "27.1% - Aluminum and silicon for concrete",
                "basalt_glass": "22.9% - Fiber reinforcement material",
                "olivine": "13.7% - Refractory material for furnaces"
            },
            "chemical_feedstock": {
                "anhydrite": "1.7% - Sulfur compounds",
                "fe_carbonate": "1.4% - Carbon source",
                "mg_sulfate": "4.0% - Magnesium compounds"
            }
        },
        "isru_potential": {
            "oxygen_production": "Electrolysis of extracted water + CO2 reduction",
            "fuel_production": "Methane from CO2 + extracted hydrogen",
            "metal_production": "Direct reduction of iron oxides",
            "construction": "Sintered regolith bricks and concrete",
            "life_support": "Water reclamation and atmosphere processing"
        }
    }
    
    return mgs1_composition


@router.get("/waste-materials-processing")
async def get_waste_materials_processing():
    """Get detailed waste materials processing data for Jezero Crater habitat"""
    try:
        import random
        
        waste_materials = {
            "eva_waste": {
                "materials": ["Nomex", "Nylon", "Polyester"],
                "source": "Cargo transfer bags, EVA suits",
                "processing_method": "Thermal depolymerization",
                "efficiency_percent": 89,
                "output_products": ["Structural polymers", "Insulation materials", "Fiber reinforcement"],
                "daily_processing_kg": round(random.uniform(2.1, 3.7), 1)
            },
            "food_packaging": {
                "materials": ["Aluminum foil", "Polyethylene", "Polyester", "Nylon overwrap"],
                "source": "Rehydratable pouches, drink containers, thermal pouches",
                "processing_method": "Mechanical separation + chemical recycling",
                "efficiency_percent": 94,
                "output_products": ["Pure aluminum", "PE pellets", "Barrier films", "Structural components"],
                "daily_processing_kg": round(random.uniform(3.8, 6.2), 1)
            },
            "structural_elements": {
                "materials": ["Carbon fiber", "Polymer matrix composites", "Aluminum structures"],
                "source": "Temporary habitat structures, equipment housings",
                "processing_method": "Pyrolysis + metal recovery",
                "efficiency_percent": 82,
                "output_products": ["Reclaimed carbon fiber", "Metal alloys", "Resin compounds"],
                "daily_processing_kg": round(random.uniform(1.2, 2.4), 1)
            },
            "fabrics": {
                "materials": ["Cotton", "Cellulose", "Polyester", "Nylon"],
                "source": "Clothing, washcloths, disinfectant wipes",
                "processing_method": "Biological breakdown + fiber recovery",
                "efficiency_percent": 76,
                "output_products": ["Compost material", "Recovered fibers", "Biogas"],
                "daily_processing_kg": round(random.uniform(1.4, 2.8), 1)
            },
            "foam_packaging": {
                "materials": ["Zotek F30", "Plastazote foam"],
                "source": "Equipment packaging, protective padding",
                "processing_method": "Controlled thermal breakdown",
                "efficiency_percent": 68,
                "output_products": ["Foam pellets", "Chemical feedstock", "Insulation material"],
                "daily_processing_kg": round(random.uniform(0.7, 1.3), 1)
            },
            "protective_materials": {
                "materials": ["Nitrile gloves", "Anti-static bubble wrap", "Resealable bags"],
                "source": "EVA operations, equipment protection, storage",
                "processing_method": "Chemical recycling + material separation",
                "efficiency_percent": 73,
                "output_products": ["Rubber compounds", "PE films", "Antistatic additives"],
                "daily_processing_kg": round(random.uniform(0.9, 1.8), 1)
            }
        }
        
        jezero_context = {
            "habitat_location": "Jezero Crater Delta Fan",
            "coordinates": {"latitude": 18.4447, "longitude": 77.4508},
            "advantages": {
                "crater_protection": "28km diameter crater provides wind shelter",
                "mineral_resources": "Clay-bearing rocks for filtration processes", 
                "water_access": "Subsurface water ice within 2km",
                "ancient_sediments": "River delta provides diverse material sources"
            },
            "processing_challenges": {
                "low_pressure": "0.6 kPa atmospheric pressure affects thermal processes",
                "temperature_variation": "-89°C average with -153°C to 20°C range",
                "dust_storms": "Seasonal global dust storms affect solar power",
                "communication_delays": "4-24 minute delay with Earth"
            }
        }
        
        return {
            "waste_materials": waste_materials,
            "jezero_crater_context": jezero_context,
            "total_daily_processing_kg": sum([material["daily_processing_kg"] for material in waste_materials.values()]),
            "average_efficiency": sum([material["efficiency_percent"] for material in waste_materials.values()]) / len(waste_materials),
            "timestamp": datetime.now().isoformat()
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to generate waste processing data: {str(e)}")