// src/lib/fam/easaM13MediaParts/partB.ts
//
// Media das lições do curso EASA Module 13 (easa-m13) que ficam
// com diagrama: cada lição tem UM diagrama exacto desenhado pela
// casa a partir dos Key terms da própria lição. Em dúvida sobre
// direitos, a imagem não entra (regra da casa) — aqui são só
// diagramas de texto da casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_B: Record<string, Hf1MediaEntry> = {
  '6.1': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Nickel-cadmium battery",
                  "lines": [
                      "The classic aircraft battery chemistry: high",
                      "power, requiring capacity checks, cell",
                      "balancing and thermal-runaway awareness."
                  ]
              },
              {
                  "title": "Thermal runaway",
                  "lines": [
                      "The self-accelerating overheating of a battery",
                      "(classically NiCd) under charge abuse,",
                      "destroying the battery and endangering the",
                      "bay."
                  ]
              },
              {
                  "title": "Capacity check",
                  "lines": [
                      "The workshop test discharging a battery",
                      "against a defined load to verify the charge it",
                      "actually holds."
                  ]
              },
              {
                  "title": "Battery bus",
                  "lines": [
                      "The bus fed directly by the battery, alive",
                      "whenever the battery is connected, carrying",
                      "the always-on essential loads."
                  ]
              }
          ]
      }
  },
  '6.2': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Integrated drive generator (IDG)",
                  "lines": [
                      "The combined constant-speed drive and AC",
                      "generator supplying constant-frequency 115",
                      "V/400 Hz power."
                  ]
              },
              {
                  "title": "Starter-generator",
                  "lines": [
                      "A DC machine that starts the engine/APU and",
                      "then generates DC power."
                  ]
              },
              {
                  "title": "Ram air turbine (RAT)",
                  "lines": [
                      "The emergency generator (and pump) driven by a",
                      "propeller deployed into the airflow after",
                      "generation failure."
                  ]
              },
              {
                  "title": "Generator control unit (GCU)",
                  "lines": [
                      "The unit regulating a generator's",
                      "voltage/frequency and controlling its",
                      "connection, protection and load sharing."
                  ]
              }
          ]
      }
  },
  '6.3': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Busbar (bus)",
                  "lines": [
                      "A distribution point fed by one or more",
                      "sources and feeding a defined group of loads."
                  ]
              },
              {
                  "title": "Essential bus",
                  "lines": [
                      "The bus carrying loads necessary for safe",
                      "flight, fed by the most protected sources."
                  ]
              },
              {
                  "title": "Bus tie contactor",
                  "lines": [
                      "The contactor connecting bus systems so a",
                      "surviving generator can feed an otherwise dead",
                      "bus."
                  ]
              },
              {
                  "title": "Electrical load analysis",
                  "lines": [
                      "The document accounting all electrical loads",
                      "against sources in every configuration,",
                      "governing modifications."
                  ]
              }
          ]
      }
  },
  '6.4': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Transformer-rectifier unit (TRU)",
                  "lines": [
                      "The converter supplying DC bus power from the",
                      "AC system, often also charging the battery."
                  ]
              },
              {
                  "title": "Inverter",
                  "lines": [
                      "The converter supplying AC power from a DC",
                      "source, classically for standby/emergency AC",
                      "loads."
                  ]
              },
              {
                  "title": "Circuit breaker",
                  "lines": [
                      "A resettable protective device that opens a",
                      "circuit on overcurrent to protect the wiring."
                  ]
              },
              {
                  "title": "Solid-state power controller",
                  "lines": [
                      "An electronic switch/protector that controls a",
                      "load circuit and reports its state to the load",
                      "management system."
                  ]
              }
          ]
      }
  },
  '7.1': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Slide/raft",
                  "lines": [
                      "An evacuation slide that also serves as a life",
                      "raft after ditching."
                  ]
              },
              {
                  "title": "Door and slide management",
                  "lines": [
                      "The system monitoring door state and slide",
                      "arming, presenting it to the crew and cabin",
                      "systems."
                  ]
              },
              {
                  "title": "Emergency equipment list",
                  "lines": [
                      "The aircraft-specific list of required",
                      "emergency items, their locations and",
                      "expiry/inspection states."
                  ]
              },
              {
                  "title": "Hydrostatic release",
                  "lines": [
                      "The water-pressure-activated release freeing a",
                      "life raft or beacon at a set depth."
                  ]
              }
          ]
      }
  },
  '7.2': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Passenger service unit (PSU)",
                  "lines": [
                      "The panel above each seat row carrying reading",
                      "lights, call buttons, oxygen masks and signs",
                      "for that row."
                  ]
              },
              {
                  "title": "LOPA",
                  "lines": [
                      "The layout of passenger accommodation: the",
                      "certified document defining the cabin's",
                      "seating and monuments."
                  ]
              },
              {
                  "title": "Inertia reel",
                  "lines": [
                      "The belt mechanism that pays out freely in",
                      "normal use and locks under rapid deceleration."
                  ]
              },
              {
                  "title": "Galley power",
                  "lines": [
                      "The electrical supply to the galleys — among",
                      "the first loads shed when generation is short."
                  ]
              }
          ]
      }
  },
  '7.3': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Unit load device (ULD)",
                  "lines": [
                      "The standardised container or pallet on which",
                      "air cargo is built up and loaded as one unit."
                  ]
              },
              {
                  "title": "Cargo loading system",
                  "lines": [
                      "The powered system of drive units, rollers and",
                      "latches that moves and secures ULDs in the",
                      "hold."
                  ]
              },
              {
                  "title": "Restraint",
                  "lines": [
                      "The nets, locks and rails that prevent cargo",
                      "movement in flight, along certified load",
                      "paths."
                  ]
              },
              {
                  "title": "Cargo liner",
                  "lines": [
                      "The fire-resistant lining of a cargo",
                      "compartment, part of its fire containment",
                      "design."
                  ]
              }
          ]
      }
  },
  '7.4': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Cabin intercommunication",
                  "lines": [
                      "The system linking flight-deck and cabin crew",
                      "stations for calls and announcements."
                  ]
              },
              {
                  "title": "Call system",
                  "lines": [
                      "The prioritised signalling network of",
                      "passenger, lavatory and crew calls, with",
                      "chimes and indicator lights."
                  ]
              },
              {
                  "title": "Passenger address priority",
                  "lines": [
                      "The rule by which crew announcements override",
                      "all entertainment and cabin audio."
                  ]
              },
              {
                  "title": "Seat electronic box",
                  "lines": [
                      "The seat-installed unit powering and",
                      "controlling in-flight entertainment and power",
                      "at the seat."
                  ]
              }
          ]
      }
  },
  '8.1': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Primary flight controls",
                  "lines": [
                      "The ailerons, elevators and rudder that",
                      "command roll, pitch and yaw."
                  ]
              },
              {
                  "title": "Secondary flight controls",
                  "lines": [
                      "Flaps, slats, spoilers and trims that",
                      "configure the aircraft and assist the primary",
                      "controls."
                  ]
              },
              {
                  "title": "Asymmetry protection",
                  "lines": [
                      "The monitoring that stops a high-lift system",
                      "when left and right surfaces disagree in",
                      "position."
                  ]
              },
              {
                  "title": "Power control unit (PCU)",
                  "lines": [
                      "The actuator unit driving a flight control",
                      "surface or high-lift system, with its motor(s)",
                      "and gearing."
                  ]
              }
          ]
      }
  },
  '8.2': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Artificial feel",
                  "lines": [
                      "The system generating control forces",
                      "proportional to flight condition in a powered",
                      "control system (spring/Q-feel)."
                  ]
              },
              {
                  "title": "Q-feel",
                  "lines": [
                      "Artificial feel varying with dynamic pressure,",
                      "so control forces grow with airspeed."
                  ]
              },
              {
                  "title": "Fly-by-wire",
                  "lines": [
                      "A control system in which pilot demands are",
                      "signalled electrically to computers that",
                      "command the actuators, with no direct",
                      "mechanical path."
                  ]
              },
              {
                  "title": "Rudder limiter",
                  "lines": [
                      "The system restricting rudder travel as",
                      "airspeed rises, protecting the structure from",
                      "excessive yaw loads."
                  ]
              }
          ]
      }
  },
  '8.3': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Normal law",
                  "lines": [
                      "The fly-by-wire control law with full envelope",
                      "protections available."
                  ]
              },
              {
                  "title": "Alternate law",
                  "lines": [
                      "A degraded fly-by-wire law with reduced",
                      "protections, entered after certain failures."
                  ]
              },
              {
                  "title": "Direct law",
                  "lines": [
                      "The most basic fly-by-wire law: surface",
                      "deflection proportional to inceptor input,",
                      "without protections."
                  ]
              },
              {
                  "title": "Electro-hydrostatic actuator (EHA)",
                  "lines": [
                      "An actuator with its own electric motor and",
                      "hydraulic pump, needing only electrical power",
                      "and signal."
                  ]
              }
          ]
      }
  },
  '8.4': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Swashplate",
                  "lines": [
                      "The two-star assembly (non-rotating and",
                      "rotating) transmitting cyclic and collective",
                      "demands to the rotor blades."
                  ]
              },
              {
                  "title": "Mixing unit",
                  "lines": [
                      "The mechanical summing linkage combining",
                      "cyclic, collective and yaw demands so each",
                      "reaches the rotor correctly."
                  ]
              },
              {
                  "title": "Force trim",
                  "lines": [
                      "The helicopter system holding the",
                      "cyclic/collective in the pilot's released",
                      "position by magnetic brake and spring feel."
                  ]
              },
              {
                  "title": "Pitch link",
                  "lines": [
                      "The rod transmitting swashplate movement to",
                      "each blade's pitch horn."
                  ]
              }
          ]
      }
  },
  '9.1': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Pitot pressure",
                  "lines": [
                      "Total pressure: static pressure plus the",
                      "dynamic pressure of motion, sensed by the",
                      "pitot tube."
                  ]
              },
              {
                  "title": "Static port",
                  "lines": [
                      "A flush skin opening sensing the undisturbed",
                      "atmospheric pressure."
                  ]
              },
              {
                  "title": "Air data computer (ADC)",
                  "lines": [
                      "The computer converting pitot, static and",
                      "temperature inputs into digital air data for",
                      "the aircraft's systems."
                  ]
              },
              {
                  "title": "Encoding altimeter",
                  "lines": [
                      "An altimeter reporting the aircraft's pressure",
                      "altitude digitally (to the transponder and",
                      "systems)."
                  ]
              }
          ]
      }
  },
  '9.2': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Rigidity (gyroscopic)",
                  "lines": [
                      "The property of a spinning rotor to hold its",
                      "axis direction in space."
                  ]
              },
              {
                  "title": "Precession",
                  "lines": [
                      "The movement of a gyro's axis at right angles",
                      "to an applied force."
                  ]
              },
              {
                  "title": "Attitude indicator",
                  "lines": [
                      "The instrument displaying pitch and roll",
                      "against a gyro-stabilised horizon reference."
                  ]
              },
              {
                  "title": "Flux valve",
                  "lines": [
                      "The remote magnetic sensor detecting the",
                      "Earth's field direction for a slaved compass",
                      "system."
                  ]
              }
          ]
      }
  },
  '9.3': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Thermocouple",
                  "lines": [
                      "A temperature sensor of two dissimilar-metal",
                      "junctions generating a voltage proportional to",
                      "the temperature difference."
                  ]
              },
              {
                  "title": "Capacitance fuel gauge",
                  "lines": [
                      "A quantity system measuring fuel by the",
                      "dielectric change in tank probes as fuel level",
                      "varies."
                  ]
              },
              {
                  "title": "Exceedance monitoring",
                  "lines": [
                      "The automatic detection and recording of",
                      "engine/system parameters beyond their limits."
                  ]
              },
              {
                  "title": "Tachometer system",
                  "lines": [
                      "The RPM indicating system, classically a",
                      "generator driven by the engine feeding its",
                      "indicator, now digital sensing."
                  ]
              }
          ]
      }
  },
  '9.4': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "EFIS",
                  "lines": [
                      "The electronic flight instrument system",
                      "presenting flight and navigation data on",
                      "electronic displays."
                  ]
              },
              {
                  "title": "Master warning system",
                  "lines": [
                      "The centralised alerting architecture",
                      "classifying failures by urgency with visual",
                      "and aural annunciation."
                  ]
              },
              {
                  "title": "Flight data recorder (FDR)",
                  "lines": [
                      "The crash-protected recorder of mandatory",
                      "flight parameters, fitted with an underwater",
                      "locator beacon."
                  ]
              },
              {
                  "title": "HUMS",
                  "lines": [
                      "Health and usage monitoring system: continuous",
                      "monitoring of rotating machinery condition and",
                      "component usage."
                  ]
              }
          ]
      }
  },
  '10.1': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Navigation lights",
                  "lines": [
                      "The position lights: red (left/port), green",
                      "(right/starboard), white (tail), showing the",
                      "aircraft's orientation."
                  ]
              },
              {
                  "title": "Anti-collision beacon",
                  "lines": [
                      "The red flashing/rotating light(s) operated",
                      "whenever the aircraft is powered, moving or",
                      "engines are running."
                  ]
              },
              {
                  "title": "Strobe lights",
                  "lines": [
                      "High-intensity white flashing lights at",
                      "wingtips/tail for conspicuity in flight."
                  ]
              },
              {
                  "title": "Wing inspection light",
                  "lines": [
                      "The light illuminating the wing leading edge",
                      "so the crew can check for ice at night."
                  ]
              }
          ]
      }
  },
  '10.2': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Integral lighting",
                  "lines": [
                      "Instrument and panel lighting built into the",
                      "panels and controls themselves."
                  ]
              },
              {
                  "title": "Storm light",
                  "lines": [
                      "The bright flight-deck floodlight used in",
                      "lightning to preserve the crew's adaptation",
                      "and readability."
                  ]
              },
              {
                  "title": "Cabin lighting scenes",
                  "lines": [
                      "Pre-set cabin lighting states (boarding,",
                      "cruise, night, service) commanded by the cabin",
                      "system."
                  ]
              },
              {
                  "title": "Addressable light unit",
                  "lines": [
                      "A modern LED cabin light controlled and",
                      "monitored individually over the cabin data",
                      "bus."
                  ]
              }
          ]
      }
  },
  '10.3': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Emergency lighting",
                  "lines": [
                      "The independent lighting system guiding",
                      "evacuation: exit signs, area lights and",
                      "floor-level escape path lighting."
                  ]
              },
              {
                  "title": "Emergency power supply unit (EPSU)",
                  "lines": [
                      "The battery-backed supply that charges from",
                      "the aircraft and powers its emergency lights",
                      "on power loss or command."
                  ]
              },
              {
                  "title": "Escape path lighting",
                  "lines": [
                      "Floor-level lighting (electric or",
                      "photoluminescent) marking the route to the",
                      "exits, visible below smoke."
                  ]
              },
              {
                  "title": "Photoluminescent strip",
                  "lines": [
                      "A light-storing material strip that glows",
                      "after charging, marking escape paths without",
                      "power."
                  ]
              }
          ]
      }
  },
  '10.4': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Dimming bus",
                  "lines": [
                      "The controlled supply varying flight-deck",
                      "lighting brightness in groups."
                  ]
              },
              {
                  "title": "Light test",
                  "lines": [
                      "The built-in or panel test that exercises a",
                      "lighting system to verify its units and logic."
                  ]
              },
              {
                  "title": "NVG-compatible lighting",
                  "lines": [
                      "Lighting designed not to degrade night-vision",
                      "goggle performance, used on military/HEMS",
                      "aircraft."
                  ]
              },
              {
                  "title": "Lamp life (LED)",
                  "lines": [
                      "The long rated life of LED units, whose",
                      "failures are typically electronic (driver)",
                      "rather than emitter wear."
                  ]
              }
          ]
      }
  },
  '11.1': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Central maintenance computer (CMC)",
                  "lines": [
                      "The computer gathering, correlating and",
                      "presenting the BITE fault messages of the",
                      "aircraft's systems."
                  ]
              },
              {
                  "title": "BITE",
                  "lines": [
                      "Built-in test equipment: a system's self-test",
                      "functions — power-up, continuous and",
                      "initiated."
                  ]
              },
              {
                  "title": "Fault correlation",
                  "lines": [
                      "The CMC's linking of related fault messages",
                      "into a root-cause story rather than a list of",
                      "symptoms."
                  ]
              },
              {
                  "title": "Maintenance access terminal",
                  "lines": [
                      "The interface (control/display unit or laptop",
                      "port) through which the mechanic interrogates",
                      "the maintenance system."
                  ]
              }
          ]
      }
  },
  '11.2': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Loadable software part",
                  "lines": [
                      "A software item controlled by part number and",
                      "configuration, installed in an LRU like a",
                      "physical part."
                  ]
              },
              {
                  "title": "Data loader",
                  "lines": [
                      "The equipment (portable or built-in)",
                      "transferring software parts and databases into",
                      "the aircraft's computers."
                  ]
              },
              {
                  "title": "AIRAC cycle",
                  "lines": [
                      "The 28-day regulated cycle on which navigation",
                      "data and databases are updated."
                  ]
              },
              {
                  "title": "Software configuration",
                  "lines": [
                      "The recorded set of software part numbers",
                      "installed in an aircraft, part of its",
                      "configuration state."
                  ]
              }
          ]
      }
  },
  '11.3': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Electronic library system",
                  "lines": [
                      "The on-board system storing and serving the",
                      "aircraft's documentation to crew and",
                      "maintenance."
                  ]
              },
              {
                  "title": "Revision state",
                  "lines": [
                      "The currency status of a document or database",
                      "load against the controlling revision list."
                  ]
              },
              {
                  "title": "Flight-deck printer",
                  "lines": [
                      "The printer producing operational and",
                      "maintenance reports (ACARS, CMC, load data) on",
                      "the flight deck."
                  ]
              },
              {
                  "title": "Document control",
                  "lines": [
                      "The operator's system ensuring only current",
                      "revisions of documentation are in use."
                  ]
              }
          ]
      }
  },
  '11.4': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Structure monitoring",
                  "lines": [
                      "The use of sensors and usage recording to",
                      "monitor structural condition and life",
                      "consumption."
                  ]
              },
              {
                  "title": "Structural health monitoring (SHM)",
                  "lines": [
                      "Sensor systems watching known structural hot",
                      "spots for crack initiation and growth."
                  ]
              },
              {
                  "title": "Usage monitoring",
                  "lines": [
                      "The recording of the loads, cycles and",
                      "environment an individual airframe actually",
                      "experiences."
                  ]
              },
              {
                  "title": "Damage tolerance monitoring",
                  "lines": [
                      "The Appendix I term for structure monitoring",
                      "in the on-board maintenance context."
                  ]
              }
          ]
      }
  },
};
