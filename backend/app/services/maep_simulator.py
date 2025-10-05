from typing import List, Optional, Dict
from datetime import datetime, timedelta
import random
import asyncio
from ..models.maep_models import (
    MAEPTelemetry, ResourceInventory, SystemAlert, GaiaCoreStatus,
    DebrisProcessingLog, OrbitPosition, PodStatus, AlertLevel
)


class MAEPSimulator:
    """Simulates MAEP pod data for testing and demonstration"""
    
    def __init__(self):
        self.pods = {}
        self.running = False
        
    def add_pod(self, pod_id: str, location: str = "surface", coordinates: tuple = (0.0, 0.0)):
        """Add a MAEP pod to the simulation"""
        self.pods[pod_id] = {
            "id": pod_id,
            "location": location,  # "surface" or "orbit"
            "coordinates": coordinates,
            "last_telemetry": None,
            "alerts": [],
            "processing_logs": [],
            "base_values": self._generate_base_values()
        }
        
    def _generate_base_values(self) -> Dict:
        """Generate base values for realistic variation"""
        return {
            "internal_temp": random.uniform(18, 24),
            "external_temp": random.uniform(-80, -40),
            "oxygen_level": random.uniform(180000, 210000),
            "battery_charge": random.uniform(80, 100),
            "system_health": random.uniform(85, 98),
            "microbial_activity": random.uniform(60, 90),
            # Mars Global Simulant (MGS-1) mineral availability
            "plagioclase_available": random.uniform(25, 29),  # 27.1% avg
            "basalt_glass_available": random.uniform(20, 25),  # 22.9% avg
            "pyroxene_available": random.uniform(18, 22),     # 20.3% avg
            "olivine_available": random.uniform(12, 15),      # 13.7% avg
            "mg_sulfate_available": random.uniform(3, 5),     # 4.0% avg
        }
    
    def generate_telemetry(self, pod_id: str) -> MAEPTelemetry:
        """Generate realistic telemetry data for a pod"""
        if pod_id not in self.pods:
            raise ValueError(f"Pod {pod_id} not found")
            
        pod = self.pods[pod_id]
        base = pod["base_values"]
        
        # Add realistic variations
        variation = 0.1  # 10% variation
        
        telemetry = MAEPTelemetry(
            pod_id=pod_id,
            
            # Environmental - vary based on Martian day/night cycle
            internal_temp=base["internal_temp"] + random.uniform(-2, 2),
            external_temp=base["external_temp"] + random.uniform(-20, 20),
            atmospheric_pressure=random.uniform(600, 900),  # Mars atmospheric pressure
            radiation_level=random.uniform(0.1, 0.5),
            dust_storm_intensity=random.uniform(0, 3) if random.random() < 0.1 else 0,
            
            # Biome
            oxygen_level=base["oxygen_level"] + random.uniform(-5000, 5000),
            co2_level=random.uniform(350, 450),
            humidity=random.uniform(40, 70),
            ph_level=random.uniform(6.5, 7.5),
            microbial_activity=base["microbial_activity"] + random.uniform(-10, 10),
            
            # Power
            solar_power_generation=self._calculate_solar_power(pod["location"]),
            battery_charge=max(20, min(100, base["battery_charge"] + random.uniform(-5, 5))),
            power_consumption=random.uniform(2, 6),
            
            # Daily processing
            debris_processed_today=random.uniform(50, 200),
            water_extracted_today=random.uniform(10, 40),
            oxygen_produced_today=random.uniform(500, 1500),
            biomass_grown_today=random.uniform(5, 25),
            
            # System health
            status=self._determine_status(base["system_health"]),
            system_health_score=base["system_health"] + random.uniform(-2, 2)
        )
        
        pod["last_telemetry"] = telemetry
        return telemetry
    
    def _calculate_solar_power(self, location: str) -> float:
        """Calculate solar power based on location and time"""
        if location == "orbit":
            return random.uniform(8, 12)  # Higher power in orbit
        else:
            # Surface power varies with dust and day/night
            base_power = random.uniform(4, 8)
            dust_factor = random.uniform(0.7, 1.0)  # Dust reduces efficiency
            return base_power * dust_factor
    
    def _determine_status(self, health_score: float) -> PodStatus:
        """Determine pod status based on health score"""
        if health_score > 90:
            return PodStatus.ACTIVE
        elif health_score > 70:
            return PodStatus.MAINTENANCE
        elif health_score > 40:
            return PodStatus.ERROR
        else:
            return PodStatus.OFFLINE
    
    def generate_resource_inventory(self, pod_id: str) -> ResourceInventory:
        """Generate resource inventory for a pod with Mars Global Simulant data"""
        pod = self.pods.get(pod_id, {})
        base_values = pod.get("base_values", {})
        
        # Enhanced inventory based on MGS-1 mineral composition
        processed_materials = {
            # Traditional materials
            "iron": random.uniform(50, 200),
            "aluminum": random.uniform(20, 80),
            "carbon_compounds": random.uniform(30, 120),
            "silicon": random.uniform(40, 150),
            
            # MGS-1 derived materials
            "plagioclase_feldspar": base_values.get("plagioclase_available", 25) * random.uniform(0.8, 1.2),
            "basaltic_glass": base_values.get("basalt_glass_available", 20) * random.uniform(0.7, 1.3),
            "pyroxene_minerals": base_values.get("pyroxene_available", 18) * random.uniform(0.9, 1.1),
            "olivine_crystals": base_values.get("olivine_available", 12) * random.uniform(0.8, 1.2),
            "magnesium_sulfate": base_values.get("mg_sulfate_available", 4) * random.uniform(2.0, 3.5),
            
            # Water extraction from hydrated minerals
            "hydrated_silica_water": random.uniform(15, 45),  # 3.0% of MGS-1 is hydrated silica
            "ferrihydrite_water": random.uniform(8, 25),     # 3.5% ferrihydrite content
            
            # Rare but valuable materials from MGS-1
            "magnetite_iron": random.uniform(5, 15),          # 1.9% magnetite
            "hematite_iron": random.uniform(1, 8),            # 0.5% hematite
            "anhydrite_sulfur": random.uniform(3, 12),        # 1.7% anhydrite
            "carbonate_minerals": random.uniform(2, 10),      # 1.4% Fe-carbonate
        }
        
        return ResourceInventory(
            pod_id=pod_id,
            oxygen_stored=random.uniform(5000, 15000),
            water_stored=random.uniform(1000, 5000),
            biomass_stored=random.uniform(100, 500),
            processed_materials=processed_materials,
            total_debris_processed=random.uniform(1000, 5000),
            recycling_efficiency=random.uniform(75, 95)
        )
    
    def generate_gaia_status(self, pod_id: str) -> GaiaCoreStatus:
        """Generate Gaia Core AI status"""
        return GaiaCoreStatus(
            pod_id=pod_id,
            ai_status="operational",
            learning_progress=random.uniform(60, 95),
            optimization_cycles=random.randint(1000, 10000),
            decision_confidence=random.uniform(80, 98),
            optimal_temp_setpoint=random.uniform(20, 24),
            optimal_humidity_setpoint=random.uniform(55, 65),
            resource_allocation={
                "power_to_processing": random.uniform(0.3, 0.5),
                "power_to_life_support": random.uniform(0.4, 0.6),
                "power_to_growth": random.uniform(0.1, 0.3)
            }
        )
    
    def generate_alert(self, pod_id: str) -> Optional[SystemAlert]:
        """Randomly generate system alerts"""
        if random.random() > 0.05:  # 5% chance of alert per check
            return None
            
        alert_messages = [
            ("Dust accumulation detected on solar panels", AlertLevel.WARNING, "solar_system"),
            ("Microbial activity below optimal range", AlertLevel.WARNING, "biome_reactor"),
            ("Battery charge dropping faster than expected", AlertLevel.WARNING, "power_system"),
            ("Debris processing efficiency decreased", AlertLevel.INFO, "recycling_module"),
            ("Temperature fluctuation in biome core", AlertLevel.WARNING, "environmental"),
            ("Communication delay increased", AlertLevel.INFO, "communications"),
            ("Oxygen production rate suboptimal", AlertLevel.WARNING, "life_support"),
            ("Critical system malfunction detected", AlertLevel.CRITICAL, "core_system")
        ]
        
        message, level, component = random.choice(alert_messages)
        
        return SystemAlert(
            pod_id=pod_id,
            level=level,
            message=message,
            component=component
        )
    
    def generate_processing_log(self, pod_id: str) -> DebrisProcessingLog:
        """Generate debris processing log entry with NASA-inspired materials"""
        # Realistic space debris types based on ISS and Mars mission materials
        debris_types = [
            "aluminum_spacecraft_hull", "titanium_structural_components", 
            "polyethylene_packaging", "carbon_fiber_composites",
            "electronic_circuit_boards", "solar_panel_fragments",
            "kevlar_insulation", "stainless_steel_fasteners",
            "multi_layer_insulation_blankets", "ceramic_heat_tiles"
        ]
        
        processing_methods = [
            "plasma_gasification", "pyrolysis_decomposition", 
            "mechanical_shredding", "chemical_solvent_extraction",
            "microwave_assisted_breakdown", "cryogenic_fracturing"
        ]
        
        debris_type = random.choice(debris_types)
        processing_method = random.choice(processing_methods)
        input_mass = random.uniform(5, 150)  # More realistic range
        contamination = random.uniform(5, 40)  # Mars dust contamination
        
        # Processing efficiency based on real space recycling research
        efficiency_map = {
            "aluminum_spacecraft_hull": (0.88, 0.96),
            "titanium_structural_components": (0.92, 0.98),
            "polyethylene_packaging": (0.65, 0.82),
            "carbon_fiber_composites": (0.70, 0.85),
            "electronic_circuit_boards": (0.55, 0.75),
            "solar_panel_fragments": (0.78, 0.88),
            "kevlar_insulation": (0.60, 0.80),
            "stainless_steel_fasteners": (0.90, 0.97),
            "multi_layer_insulation_blankets": (0.50, 0.70),
            "ceramic_heat_tiles": (0.75, 0.90)
        }
        
        min_eff, max_eff = efficiency_map[debris_type]
        efficiency = random.uniform(min_eff, max_eff)
        
        # Adjust efficiency based on processing method and contamination
        method_multipliers = {
            "plasma_gasification": 1.1,
            "pyrolysis_decomposition": 1.05,
            "mechanical_shredding": 0.95,
            "chemical_solvent_extraction": 1.08,
            "microwave_assisted_breakdown": 1.02,
            "cryogenic_fracturing": 0.98
        }
        
        efficiency *= method_multipliers[processing_method]
        efficiency *= (1 - contamination/200)  # Contamination reduces efficiency
        efficiency = max(0.3, min(0.98, efficiency))  # Clamp values
        
        # Generate realistic output materials based on NASA space recycling research
        output_materials = {}
        material_categories = {}
        processing_methods = [
            "plasma_gasification", "pyrolysis_decomposition", 
            "mechanical_shredding", "chemical_solvent_extraction",
            "microwave_assisted_breakdown", "cryogenic_fracturing"
        ]
        processing_method = random.choice(processing_methods)
        contamination = random.uniform(5, 40)  # Mars dust contamination
        
        if "aluminum" in debris_type or "titanium" in debris_type or "steel" in debris_type:
            output_materials = {
                "refined_metal_ingots": input_mass * efficiency * 0.75,
                "metal_oxide_powder": input_mass * efficiency * 0.15,
                "recyclable_alloy_chips": input_mass * efficiency * 0.08,
                "slag_waste": input_mass * (1 - efficiency) * 0.6
            }
            material_categories = {"metals": 0.9, "ceramics": 0.1}
            
        elif "polyethylene" in debris_type or "kevlar" in debris_type or "insulation" in debris_type:
            output_materials = {
                "polymer_pellets": input_mass * efficiency * 0.55,
                "carbon_black": input_mass * efficiency * 0.20,
                "fuel_gas_mixture": input_mass * efficiency * 0.15,
                "char_residue": input_mass * (1 - efficiency) * 0.4
            }
            material_categories = {"polymers": 0.7, "composites": 0.3}
            
        elif "carbon_fiber" in debris_type or "composite" in debris_type:
            output_materials = {
                "recovered_carbon_fiber": input_mass * efficiency * 0.60,
                "resin_derived_fuel": input_mass * efficiency * 0.25,
                "mineral_fillers": input_mass * efficiency * 0.10,
                "ash_waste": input_mass * (1 - efficiency) * 0.3
            }
            material_categories = {"composites": 0.8, "ceramics": 0.2}
            
        elif "electronic" in debris_type or "solar_panel" in debris_type:
            output_materials = {
                "precious_metal_concentrate": input_mass * efficiency * 0.15,
                "silicon_wafer_fragments": input_mass * efficiency * 0.35,
                "copper_wire_recovered": input_mass * efficiency * 0.25,
                "hazardous_waste_isolated": input_mass * (1 - efficiency) * 0.5
            }
            material_categories = {"metals": 0.4, "ceramics": 0.6}
            
        else:  # ceramic or mixed materials
            output_materials = {
                "ceramic_powder": input_mass * efficiency * 0.50,
                "mixed_metal_recovery": input_mass * efficiency * 0.30,
                "inert_aggregate": input_mass * efficiency * 0.15,
                "unprocessed_residue": input_mass * (1 - efficiency) * 0.4
            }
            material_categories = {"ceramics": 0.6, "metals": 0.4}
        
        return DebrisProcessingLog(
            pod_id=pod_id,
            debris_type=debris_type,
            input_mass=input_mass,
            output_materials=output_materials,
            processing_duration=random.uniform(1.5, 12),  # Varies by complexity
            energy_consumed=input_mass * 0.8 * (2 - efficiency),  # More energy for less efficient processes
            efficiency_rating=efficiency * 100,
            processing_method=processing_method,
            contamination_level=contamination,
            mars_regolith_mixed=random.choice([True, False]),
            material_categories=material_categories
        )
    
    def generate_orbit_position(self, pod_id: str) -> OrbitPosition:
        """Generate orbital position data for orbiting pods"""
        return OrbitPosition(
            pod_id=pod_id,
            altitude=random.uniform(300, 500),  # Low Mars orbit
            latitude=random.uniform(-85, 85),
            longitude=random.uniform(-180, 180),
            velocity=random.uniform(3.4, 3.8),  # Mars orbital velocity
            solar_exposure=random.uniform(0.7, 1.0),
            communication_delay=random.uniform(4, 24)  # Earth communication delay
        )


# Global simulator instance
maep_simulator = MAEPSimulator()

# Initialize some demo pods
maep_simulator.add_pod("EFS-POD-001", "surface", (18.4, 77.5))  # Jezero Crater
maep_simulator.add_pod("EFS-POD-002", "surface", (18.6, 77.3))  # Jezero Crater Delta
maep_simulator.add_pod("EFS-POD-003", "surface", (18.2, 77.7))  # Jezero Crater Rim
maep_simulator.add_pod("EFS-POD-004", "surface", (18.5, 77.4))  # Jezero Crater Central