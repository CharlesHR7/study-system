// src/lib/fam/easaM13MediaParts/partC.ts
//
// Media das lições do curso EASA Module 13 (easa-m13) que ficam
// com diagrama: cada lição tem UM diagrama exacto desenhado pela
// casa a partir dos Key terms da própria lição. Em dúvida sobre
// direitos, a imagem não entra (regra da casa) — aqui são só
// diagramas de texto da casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_C: Record<string, Hf1MediaEntry> = {
  '12.1': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Differential pressure",
                  "lines": [
                      "The difference between cabin pressure and",
                      "ambient pressure, limited by the structure's",
                      "design maximum."
                  ]
              },
              {
                  "title": "Outflow valve",
                  "lines": [
                      "The modulated valve controlling the escape of",
                      "cabin air, by which cabin pressure is",
                      "regulated."
                  ]
              },
              {
                  "title": "Cabin altitude",
                  "lines": [
                      "The pressure altitude equivalent of the",
                      "cabin's pressure, scheduled by the controller."
                  ]
              },
              {
                  "title": "Cabin pressure controller",
                  "lines": [
                      "The (now digital) controller scheduling cabin",
                      "altitude and rate from flight and air data."
                  ]
              }
          ]
      }
  },
  '12.2': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Engine bleed air",
                  "lines": [
                      "Compressor air tapped from the engines to",
                      "supply pressurisation, conditioning and",
                      "pneumatic services."
                  ]
              },
              {
                  "title": "Precooler",
                  "lines": [
                      "The heat exchanger regulating bleed air",
                      "temperature using fan air before delivery."
                  ]
              },
              {
                  "title": "APU bleed",
                  "lines": [
                      "Bleed air supplied by the auxiliary power",
                      "unit, principally for ground and initial climb",
                      "operation."
                  ]
              },
              {
                  "title": "Flow control and shut-off valve",
                  "lines": [
                      "The valve metering air into an air",
                      "conditioning pack and isolating it on command",
                      "or fault."
                  ]
              }
          ]
      }
  },
  '12.3': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Air cycle machine",
                  "lines": [
                      "The bootstrap machine cooling air by",
                      "compression, heat exchange and turbine",
                      "expansion, without refrigerant."
                  ]
              },
              {
                  "title": "Vapour cycle",
                  "lines": [
                      "A refrigerant-based cooling system",
                      "(compressor, condenser, evaporator) used on",
                      "smaller types and for supplementary cooling."
                  ]
              },
              {
                  "title": "Trim air",
                  "lines": [
                      "Hot air added by zone valves to the cold",
                      "conditioned baseline to set each zone's",
                      "temperature."
                  ]
              },
              {
                  "title": "Recirculation fan",
                  "lines": [
                      "The fan returning filtered cabin air to the",
                      "mix manifold, reducing bleed demand."
                  ]
              }
          ]
      }
  },
  '12.4': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Cabin altitude warning",
                  "lines": [
                      "The warning (aural and visual) triggered at a",
                      "cabin altitude of about 10,000 ft, alerting to",
                      "pressurisation failure."
                  ]
              },
              {
                  "title": "Safety valve (pressurisation)",
                  "lines": [
                      "The valve relieving excessive positive",
                      "differential and preventing negative",
                      "differential on the pressure vessel."
                  ]
              },
              {
                  "title": "Negative pressure relief",
                  "lines": [
                      "Protection against the cabin pressure falling",
                      "below ambient (e.g. in a rapid descent), which",
                      "would load the vessel inwards."
                  ]
              },
              {
                  "title": "Duct overheat detection",
                  "lines": [
                      "The sensing that shuts down a",
                      "bleed/conditioning duct run on",
                      "over-temperature before damage occurs."
                  ]
              }
          ]
      }
  },
  '13.1': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Fire detection loop",
                  "lines": [
                      "A continuous sensing element around a fire",
                      "zone detecting overheat/fire along its whole",
                      "length."
                  ]
              },
              {
                  "title": "Dual-loop logic",
                  "lines": [
                      "The voting of two detection loops to",
                      "distinguish a real fire from a single-loop",
                      "fault."
                  ]
              },
              {
                  "title": "Smoke detector (optical)",
                  "lines": [
                      "A detector sensing smoke particles by light",
                      "scatter/absorption in a sampling chamber."
                  ]
              },
              {
                  "title": "Fire zone",
                  "lines": [
                      "A region of the aircraft designated for fire",
                      "detection and extinguishing provision (engine,",
                      "APU, cargo)."
                  ]
              }
          ]
      }
  },
  '13.2': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "High-rate discharge (HRD) bottle",
                  "lines": [
                      "A fire extinguisher bottle discharging its",
                      "agent in seconds for engine/APU fire",
                      "knock-down."
                  ]
              },
              {
                  "title": "Squib",
                  "lines": [
                      "The electrically fired explosive cartridge",
                      "that ruptures the bottle's seal to discharge",
                      "the agent."
                  ]
              },
              {
                  "title": "Fire handle/switch",
                  "lines": [
                      "The crew control that isolates the engine's",
                      "services and arms/fires the extinguishing",
                      "system."
                  ]
              },
              {
                  "title": "Metered discharge",
                  "lines": [
                      "The slow, sustained agent flow maintaining",
                      "extinguishing concentration in a cargo hold",
                      "during diversion."
                  ]
              }
          ]
      }
  },
  '13.3': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Fire test",
                  "lines": [
                      "The built-in test exercising detection,",
                      "warning and indication circuits of the fire",
                      "protection system."
                  ]
              },
              {
                  "title": "Squib circuit test",
                  "lines": [
                      "Continuity testing of firing circuits with",
                      "current-limited equipment that cannot fire the",
                      "cartridge."
                  ]
              },
              {
                  "title": "Detector integrity test",
                  "lines": [
                      "The check of a detection loop's electrical",
                      "integrity against its specified values."
                  ]
              },
              {
                  "title": "Restoration",
                  "lines": [
                      "The return of a system to its fully operative",
                      "state after test or maintenance, verified and",
                      "recorded."
                  ]
              }
          ]
      }
  },
  '13.4': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Portable fire extinguisher",
                  "lines": [
                      "A hand-held extinguisher placed in the",
                      "aircraft for crew use against incipient fires."
                  ]
              },
              {
                  "title": "Fire classes",
                  "lines": [
                      "The classification of fires by fuel (A solids,",
                      "B liquids, C gases/electrical context, D",
                      "metals) matching agent to fire."
                  ]
              },
              {
                  "title": "Clean agent",
                  "lines": [
                      "An extinguishing agent (e.g. halon and its",
                      "replacements) leaving no corrosive residue,",
                      "suited to cabins and avionics."
                  ]
              },
              {
                  "title": "Thermal runaway (battery fire)",
                  "lines": [
                      "The self-sustaining overheating of a lithium",
                      "cell, fought by flame knock-down followed by",
                      "sustained cooling with water."
                  ]
              }
          ]
      }
  },
  '14.1': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Integral tank",
                  "lines": [
                      "A fuel tank formed by the sealed structure of",
                      "the wing itself."
                  ]
              },
              {
                  "title": "Vent system",
                  "lines": [
                      "The system keeping tank pressure near ambient",
                      "and safely disposing of vapour and overflow."
                  ]
              },
              {
                  "title": "Surge tank",
                  "lines": [
                      "The vent-box tank collecting fuel overflow",
                      "from the vent system for return."
                  ]
              },
              {
                  "title": "Collector cell",
                  "lines": [
                      "The baffled region of a tank keeping fuel at",
                      "the boost pumps in all attitudes."
                  ]
              }
          ]
      }
  },
  '14.2': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Boost pump",
                  "lines": [
                      "An electric in-tank pump supplying fuel under",
                      "pressure to the engine feed manifold."
                  ]
              },
              {
                  "title": "Jet pump (ejector)",
                  "lines": [
                      "A pump with no moving electrical parts, using",
                      "motive fuel flow to scavenge or transfer fuel."
                  ]
              },
              {
                  "title": "Crossfeed",
                  "lines": [
                      "The valving arrangement allowing any tank to",
                      "feed any engine through a common manifold."
                  ]
              },
              {
                  "title": "Pressure refuelling",
                  "lines": [
                      "Single-point refuelling under pressure through",
                      "the refuel panel, with automatic shut-off at",
                      "the selected quantity."
                  ]
              }
          ]
      }
  },
  '14.3': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Fuel quantity computer",
                  "lines": [
                      "The computer converting probe capacitances",
                      "into displayed fuel mass with density,",
                      "attitude and tank-shape compensation."
                  ]
              },
              {
                  "title": "Densitometer",
                  "lines": [
                      "The sensor measuring fuel density for the",
                      "quantity computation (mass from volume)."
                  ]
              },
              {
                  "title": "Magnetic level indicator (drip stick)",
                  "lines": [
                      "The mechanical underwing gauge giving an",
                      "independent fuel level check."
                  ]
              },
              {
                  "title": "Fuel temperature indication",
                  "lines": [
                      "Tank fuel temperature sensing, guarding",
                      "against the fuel's low-temperature",
                      "(waxing/freezing) limit."
                  ]
              }
          ]
      }
  },
  '14.4': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Fuel jettison system",
                  "lines": [
                      "The system discharging fuel in flight to",
                      "reduce to maximum landing weight, with rate",
                      "and quantity protections."
                  ]
              },
              {
                  "title": "Inert gas generation (OBIGGS)",
                  "lines": [
                      "The on-board inert gas generating system",
                      "feeding nitrogen-enriched air to the tanks to",
                      "keep vapour non-flammable (ATA 47)."
                  ]
              },
              {
                  "title": "Longitudinal fuel management",
                  "lines": [
                      "The automatic transfer of fuel (typically",
                      "to/from a tail trim tank) to control the",
                      "centre of gravity in flight."
                  ]
              },
              {
                  "title": "Lateral imbalance limit",
                  "lines": [
                      "The maximum permitted fuel quantity difference",
                      "between wing tanks, beyond which",
                      "warning/action is required."
                  ]
              }
          ]
      }
  },
  '15.1': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Phosphate-ester fluid",
                  "lines": [
                      "The fire-resistant synthetic hydraulic fluid",
                      "standard in modern transport systems,",
                      "requiring compatible seals and handling."
                  ]
              },
              {
                  "title": "Accumulator",
                  "lines": [
                      "A gas-charged vessel storing hydraulic energy,",
                      "smoothing pressure and supplying",
                      "peak/emergency demand."
                  ]
              },
              {
                  "title": "Precharge",
                  "lines": [
                      "The nitrogen pressure in an accumulator's gas",
                      "side, checked with the hydraulic side",
                      "depressurised."
                  ]
              },
              {
                  "title": "Reservoir pressurisation",
                  "lines": [
                      "The pressure applied to a hydraulic reservoir",
                      "to ensure positive pump feed at altitude."
                  ]
              }
          ]
      }
  },
  '15.2': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Variable-displacement pump",
                  "lines": [
                      "A pump holding system pressure by varying its",
                      "output (destroking) with demand."
                  ]
              },
              {
                  "title": "Priority valve",
                  "lines": [
                      "A valve that cuts off secondary users to",
                      "preserve pressure for primary services when",
                      "supply is short."
                  ]
              },
              {
                  "title": "Power transfer unit (PTU)",
                  "lines": [
                      "A device transferring power between hydraulic",
                      "systems by motor/pump coupling without",
                      "transferring fluid."
                  ]
              },
              {
                  "title": "Hydraulic indication system",
                  "lines": [
                      "The transducers, switches and displays",
                      "reporting pressure, quantity and temperature",
                      "of each system."
                  ]
              }
          ]
      }
  },
  '15.3': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Ram air turbine (hydraulic)",
                  "lines": [
                      "The RAT-driven pump providing emergency",
                      "hydraulic power after multiple failures."
                  ]
              },
              {
                  "title": "Fluid sampling",
                  "lines": [
                      "The periodic analysis of hydraulic fluid for",
                      "contamination, particles and degradation."
                  ]
              },
              {
                  "title": "Hydraulic injection injury",
                  "lines": [
                      "The injury caused by high-pressure fluid",
                      "penetrating skin — a surgical emergency."
                  ]
              },
              {
                  "title": "Depressurisation",
                  "lines": [
                      "The controlled removal of system and",
                      "accumulator pressure before maintenance."
                  ]
              }
          ]
      }
  },
  '15.4': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Pressure transducer",
                  "lines": [
                      "The sensor converting hydraulic pressure into",
                      "an electrical signal for indication and",
                      "control."
                  ]
              },
              {
                  "title": "Quantity transmitter",
                  "lines": [
                      "The reservoir sensor reporting fluid quantity,",
                      "compensated for temperature effects."
                  ]
              },
              {
                  "title": "Synoptic page",
                  "lines": [
                      "The system display diagram (ECAM/EICAS)",
                      "showing live values and valve/pump states."
                  ]
              },
              {
                  "title": "Solenoid valve",
                  "lines": [
                      "An electrically commanded hydraulic valve, the",
                      "interface between control logic and fluid",
                      "power."
                  ]
              }
          ]
      }
  },
  '16.1': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Rime ice",
                  "lines": [
                      "Milky, brittle ice from small supercooled",
                      "droplets freezing on impact."
                  ]
              },
              {
                  "title": "Clear (glaze) ice",
                  "lines": [
                      "Dense, transparent ice from large droplets",
                      "flowing back before freezing; heavy and",
                      "strongly adherent."
                  ]
              },
              {
                  "title": "Supercooled droplet",
                  "lines": [
                      "A water droplet below 0 °C remaining liquid",
                      "until disturbed by impact, the raw material of",
                      "airframe icing."
                  ]
              },
              {
                  "title": "Ice detector",
                  "lines": [
                      "A sensor annunciating ice accretion (e.g. by a",
                      "vibrating probe's frequency change with ice",
                      "mass)."
                  ]
              }
          ]
      }
  },
  '16.2': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "De-icing boot",
                  "lines": [
                      "An inflatable rubber chamber on a leading edge",
                      "that cracks accreted ice by timed inflation."
                  ]
              },
              {
                  "title": "Electro-thermal de-icing",
                  "lines": [
                      "Cyclic electric heating of zones (e.g.",
                      "propeller blades) to shed ice within a power",
                      "budget."
                  ]
              },
              {
                  "title": "Holdover time",
                  "lines": [
                      "The estimated protection time of an anti-icing",
                      "fluid under given weather conditions, from the",
                      "holdover tables."
                  ]
              },
              {
                  "title": "Clean aircraft concept",
                  "lines": [
                      "The rule prohibiting take-off with frost, ice",
                      "or snow adhering to critical surfaces."
                  ]
              }
          ]
      }
  },
  '16.3': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Anti-icing",
                  "lines": [
                      "The prevention of ice formation by continuous",
                      "heating or fluid, selected before entering",
                      "icing conditions."
                  ]
              },
              {
                  "title": "Piccolo tube",
                  "lines": [
                      "The perforated tube distributing hot air",
                      "inside a leading edge for anti-icing."
                  ]
              },
              {
                  "title": "Weeping wing (TKS)",
                  "lines": [
                      "A fluid anti-icing system pumping fluid",
                      "through porous leading-edge panels."
                  ]
              },
              {
                  "title": "Engine intake anti-icing",
                  "lines": [
                      "Hot-air protection of the engine intake/cowl",
                      "against ice accretion and shedding into the",
                      "engine."
                  ]
              }
          ]
      }
  },
  '16.4': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Windshield wiper system",
                  "lines": [
                      "The electric/hydraulic wiper installation",
                      "clearing the crew's windshield panels."
                  ]
              },
              {
                  "title": "Rain repellent",
                  "lines": [
                      "A chemical agent applied to the windshield to",
                      "shed water for airflow clearing (or a",
                      "permanent hydrophobic coating)."
                  ]
              },
              {
                  "title": "Hydrophobic coating",
                  "lines": [
                      "A durable water-repellent windshield treatment",
                      "replacing applied repellent on many modern",
                      "types."
                  ]
              },
              {
                  "title": "Wiper park position",
                  "lines": [
                      "The stowed position of the wiper clear of the",
                      "airflow and the crew's view."
                  ]
              }
          ]
      }
  },
  '17.1': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Oleo-pneumatic strut",
                  "lines": [
                      "A shock absorber using oil and compressed gas",
                      "to absorb landing energy."
                  ]
              },
              {
                  "title": "Fusible plug",
                  "lines": [
                      "A tyre/wheel plug that melts at high",
                      "temperature to deflate the tyre safely before",
                      "it can burst."
                  ]
              },
              {
                  "title": "Carbon brake",
                  "lines": [
                      "A brake using carbon discs, light and",
                      "heat-tolerant, whose wear and temperature are",
                      "monitored."
                  ]
              },
              {
                  "title": "Anti-skid",
                  "lines": [
                      "The system modulating brake pressure per wheel",
                      "to prevent skidding and maximise braking."
                  ]
              }
          ]
      }
  },
  '17.2': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Downlock",
                  "lines": [
                      "The mechanical lock (overcentre/link) holding",
                      "an extended gear leg in the down position."
                  ]
              },
              {
                  "title": "Uplock",
                  "lines": [
                      "The lock holding a retracted gear in its bay,",
                      "released for extension."
                  ]
              },
              {
                  "title": "Emergency extension",
                  "lines": [
                      "The alternate means (gravity free-fall and/or",
                      "stored energy) of lowering the gear after",
                      "normal system failure."
                  ]
              },
              {
                  "title": "Proximity sensor",
                  "lines": [
                      "A contactless position sensor (target and",
                      "sensor gap) used for lock, door and air–ground",
                      "sensing."
                  ]
              }
          ]
      }
  },
  '17.3': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Brake control unit",
                  "lines": [
                      "The controller metering brake pressure from",
                      "pedal/autobrake demands with anti-skid",
                      "protection."
                  ]
              },
              {
                  "title": "Touchdown protection",
                  "lines": [
                      "Anti-skid logic preventing brake application",
                      "before wheel spin-up after landing."
                  ]
              },
              {
                  "title": "Rejected take-off (RTO) autobrake",
                  "lines": [
                      "The autobrake mode applying maximum braking",
                      "automatically on a high-speed rejected",
                      "take-off."
                  ]
              },
              {
                  "title": "Steering authority limiting",
                  "lines": [
                      "The reduction of nosewheel steering angle",
                      "available as groundspeed rises."
                  ]
              }
          ]
      }
  },
  '17.4': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Air–ground sensing",
                  "lines": [
                      "The sensing (strut compression/proximity) and",
                      "logic determining whether the aircraft is on",
                      "the ground or in flight."
                  ]
              },
              {
                  "title": "Weight-on-wheels (WOW)",
                  "lines": [
                      "The ground state signal derived from strut",
                      "compression or equivalent sensing."
                  ]
              },
              {
                  "title": "Ground logic",
                  "lines": [
                      "The set of system behaviours enabled/disabled",
                      "by the air–ground state."
                  ]
              },
              {
                  "title": "Squat switch",
                  "lines": [
                      "The strut-compression switch, the classical",
                      "air–ground sensor."
                  ]
              }
          ]
      }
  },
};
