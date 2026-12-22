// src/lib/fam/easaM13MediaParts/partD.ts
//
// Media das lições do curso EASA Module 13 (easa-m13) que ficam
// com diagrama: cada lição tem UM diagrama exacto desenhado pela
// casa a partir dos Key terms da própria lição. Em dúvida sobre
// direitos, a imagem não entra (regra da casa) — aqui são só
// diagramas de texto da casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_D: Record<string, Hf1MediaEntry> = {
  '18.1': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Diluter-demand mask",
                  "lines": [
                      "A crew mask mixing cabin air with oxygen on",
                      "the wearer's demand, the proportion rising",
                      "with altitude."
                  ]
              },
              {
                  "title": "Pressure-demand mask",
                  "lines": [
                      "A mask delivering oxygen under pressure,",
                      "required at altitudes where demand breathing",
                      "is insufficient."
                  ]
              },
              {
                  "title": "Quick-donning mask",
                  "lines": [
                      "A crew oxygen mask designed to be donned",
                      "within five seconds with one hand."
                  ]
              },
              {
                  "title": "Chemical oxygen generator",
                  "lines": [
                      "A device producing oxygen by chemical reaction",
                      "(chlorate candle) once activated, for a fixed",
                      "duration."
                  ]
              }
          ]
      }
  },
  '18.2': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Aviation breathing oxygen",
                  "lines": [
                      "Oxygen of the specified purity and dryness for",
                      "aircraft systems (moisture-controlled)."
                  ]
              },
              {
                  "title": "Pressure reducer",
                  "lines": [
                      "The regulator dropping cylinder pressure to",
                      "distribution pressure."
                  ]
              },
              {
                  "title": "Oxygen servicing panel",
                  "lines": [
                      "The ground connection point for charging the",
                      "aircraft's oxygen cylinders."
                  ]
              },
              {
                  "title": "Oxygen-clean",
                  "lines": [
                      "The state of components cleaned and kept free",
                      "of hydrocarbons for oxygen service."
                  ]
              }
          ]
      }
  },
  '18.3': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "PASS OXY ON indication",
                  "lines": [
                      "The annunciation that passenger oxygen",
                      "deployment has been commanded/activated."
                  ]
              },
              {
                  "title": "Flow indicator (blinker)",
                  "lines": [
                      "The mask's visual indicator showing oxygen",
                      "flow with each breath."
                  ]
              },
              {
                  "title": "Hydrostatic test date",
                  "lines": [
                      "The periodic pressure-test date marked on an",
                      "oxygen cylinder, limiting its service."
                  ]
              },
              {
                  "title": "Deployment door",
                  "lines": [
                      "The PSU door retaining the passenger masks,",
                      "released electrically/by pressure switch on",
                      "deployment."
                  ]
              }
          ]
      }
  },
  '18.4': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Portable oxygen bottle",
                  "lines": [
                      "A carried oxygen bottle for first aid and crew",
                      "mobility, with its own mask and regulator."
                  ]
              },
              {
                  "title": "Oxygen segregation",
                  "lines": [
                      "The storage rule keeping oxygen equipment away",
                      "from oils, greases and fuels."
                  ]
              },
              {
                  "title": "Spent generator",
                  "lines": [
                      "A fired chemical oxygen generator, handled as",
                      "hot waste after use."
                  ]
              },
              {
                  "title": "Leak detection fluid",
                  "lines": [
                      "The approved solution used to test oxygen",
                      "joints for leaks."
                  ]
              }
          ]
      }
  },
  '19.1': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Pneumatic manifold",
                  "lines": [
                      "The duct system distributing bleed air to the",
                      "aircraft's pneumatic consumers."
                  ]
              },
              {
                  "title": "PRSOV",
                  "lines": [
                      "The pressure regulating and shut-off valve",
                      "controlling an engine's bleed supply."
                  ]
              },
              {
                  "title": "High-pressure valve",
                  "lines": [
                      "The valve selecting the high-pressure",
                      "compressor tapping at low engine speeds."
                  ]
              },
              {
                  "title": "Cross-bleed valve",
                  "lines": [
                      "The valve joining the left and right pneumatic",
                      "manifolds."
                  ]
              }
          ]
      }
  },
  '19.2': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Air turbine starter",
                  "lines": [
                      "The pneumatic motor starting the engine,",
                      "driven by manifold air through its start",
                      "valve."
                  ]
              },
              {
                  "title": "Bleed trip-off",
                  "lines": [
                      "The automatic shut-down of a bleed source on",
                      "over-temperature or over-pressure."
                  ]
              },
              {
                  "title": "Valve disagreement",
                  "lines": [
                      "The fault state where a valve's sensed",
                      "position contradicts its commanded position."
                  ]
              },
              {
                  "title": "Duct leak detection",
                  "lines": [
                      "The loop system detecting hot-air leaks from",
                      "the pneumatic ducts (see 13.11)."
                  ]
              }
          ]
      }
  },
  '19.3': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Vacuum pump",
                  "lines": [
                      "The engine-driven dry pump generating suction",
                      "for pneumatic gyro instruments."
                  ]
              },
              {
                  "title": "Suction relief valve",
                  "lines": [
                      "The regulator holding gyro system vacuum",
                      "within its specified band."
                  ]
              },
              {
                  "title": "Suction gauge",
                  "lines": [
                      "The instrument displaying gyro system vacuum",
                      "to the crew."
                  ]
              },
              {
                  "title": "Dry (carbon vane) pump",
                  "lines": [
                      "An oil-free vacuum pump with carbon vanes,",
                      "life-limited and rotation-sensitive."
                  ]
              }
          ]
      }
  },
  '19.4': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Cabin air compressor",
                  "lines": [
                      "The electrically driven compressor supplying",
                      "cabin air in bleedless architectures."
                  ]
              },
              {
                  "title": "Shear coupling",
                  "lines": [
                      "The designed weak link in a pump drive,",
                      "failing to protect the drive when the pump",
                      "seizes."
                  ]
              },
              {
                  "title": "Ground pneumatic supply",
                  "lines": [
                      "External air (cart) feeding the manifold for",
                      "ground operation and starts."
                  ]
              },
              {
                  "title": "Pneumatic consumer",
                  "lines": [
                      "Any system fed by the manifold: packs,",
                      "anti-icing, starters, pressurisation services."
                  ]
              }
          ]
      }
  },
  '20.1': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Potable water system",
                  "lines": [
                      "The system storing and distributing",
                      "drinking-quality water to galleys and",
                      "lavatories."
                  ]
              },
              {
                  "title": "Water service panel",
                  "lines": [
                      "The external panel for filling, draining and",
                      "gauging the potable water system."
                  ]
              },
              {
                  "title": "Water pressurisation",
                  "lines": [
                      "The bleed-air or electric pressure driving",
                      "water distribution."
                  ]
              },
              {
                  "title": "Line heating (water)",
                  "lines": [
                      "The electrical heating of water lines against",
                      "freezing in cold areas."
                  ]
              }
          ]
      }
  },
  '20.2': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Vacuum waste system",
                  "lines": [
                      "A waste system using vacuum/differential",
                      "pressure to transport flush waste to a holding",
                      "tank with minimal water."
                  ]
              },
              {
                  "title": "Waste tank",
                  "lines": [
                      "The holding tank for toilet waste, serviced at",
                      "the waste service panel."
                  ]
              },
              {
                  "title": "Flush control unit",
                  "lines": [
                      "The per-toilet controller timing flush valve",
                      "and water/vacuum sequencing."
                  ]
              },
              {
                  "title": "Blue ice",
                  "lines": [
                      "Frozen leaked waste fluid accreting on the",
                      "fuselage from a leaking drain valve."
                  ]
              }
          ]
      }
  },
  '20.3': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Bilge",
                  "lines": [
                      "The lowest internal area of the fuselage where",
                      "leaked fluids collect."
                  ]
              },
              {
                  "title": "Corrosion (water/waste)",
                  "lines": [
                      "The chemical attack of structure and wiring by",
                      "leaked water, waste and galley fluids."
                  ]
              },
              {
                  "title": "Drain mast",
                  "lines": [
                      "The heated overboard drain for galley/lavatory",
                      "grey water."
                  ]
              },
              {
                  "title": "Leak path",
                  "lines": [
                      "The route a leak takes through the structure,",
                      "determining what it damages."
                  ]
              }
          ]
      }
  },
  '20.4': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Water quantity indication",
                  "lines": [
                      "The gauging of potable water quantity at the",
                      "panel and cabin system."
                  ]
              },
              {
                  "title": "Water heater protection",
                  "lines": [
                      "The thermostat and overheat cut-out protecting",
                      "a water heater against dry running."
                  ]
              },
              {
                  "title": "Waste level sensor",
                  "lines": [
                      "The point/continuous sensors reporting waste",
                      "tank level, prone to fouling by scale",
                      "deposits."
                  ]
              },
              {
                  "title": "Service panel state",
                  "lines": [
                      "The post-servicing condition of panels: valves",
                      "closed, caps fitted, latches flush."
                  ]
              }
          ]
      }
  },
  '21.1': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Integrated modular avionics (IMA)",
                  "lines": [
                      "The architecture hosting many avionics",
                      "functions as software applications on shared",
                      "computing and I/O resources."
                  ]
              },
              {
                  "title": "Federated architecture",
                  "lines": [
                      "The classical arrangement of one dedicated box",
                      "per function."
                  ]
              },
              {
                  "title": "Partitioning (ARINC 653)",
                  "lines": [
                      "The protected separation of applications in",
                      "space (memory) and time (scheduling) on a",
                      "shared module."
                  ]
              },
              {
                  "title": "AFDX (ARINC 664)",
                  "lines": [
                      "The deterministic switched-Ethernet avionics",
                      "network carrying data between IMA resources."
                  ]
              }
          ]
      }
  },
  '21.2': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Line-replaceable module (LRM)",
                  "lines": [
                      "A module of an IMA cabinet removable on the",
                      "line (processor, I/O, switch, power)."
                  ]
              },
              {
                  "title": "Remote data concentrator",
                  "lines": [
                      "A unit gathering local analogue/discrete",
                      "signals onto the avionics network."
                  ]
              },
              {
                  "title": "Virtual link",
                  "lines": [
                      "A configured, bandwidth-guaranteed data path",
                      "within the AFDX network definition."
                  ]
              },
              {
                  "title": "IMA cabinet",
                  "lines": [
                      "The rack installation housing the shared",
                      "modules, power and cooling of the platform."
                  ]
              }
          ]
      }
  },
  '21.3': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "IMA configuration report",
                  "lines": [
                      "The platform's listing of installed modules,",
                      "applications and data with their part",
                      "numbers/standards."
                  ]
              },
              {
                  "title": "Configuration mismatch",
                  "lines": [
                      "The state where a load's standard is",
                      "incompatible with its host or with the",
                      "aircraft's configuration."
                  ]
              },
              {
                  "title": "Resource health",
                  "lines": [
                      "The platform's monitored state of its modules,",
                      "networks and power/cooling resources."
                  ]
              },
              {
                  "title": "Virtual link fault",
                  "lines": [
                      "A data-flow failure caused by network",
                      "configuration, with healthy hardware."
                  ]
              }
          ]
      }
  },
  '21.4': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Electrical load management (IMA)",
                  "lines": [
                      "The centralised computation of load shedding",
                      "and power distribution logic as a hosted",
                      "function."
                  ]
              },
              {
                  "title": "Circuit-breaker monitoring",
                  "lines": [
                      "The reporting of electronic circuit-breaker",
                      "states by the electrical system/platform."
                  ]
              },
              {
                  "title": "Hosted function",
                  "lines": [
                      "An aircraft function implemented as an",
                      "application on the IMA platform."
                  ]
              },
              {
                  "title": "Air management system",
                  "lines": [
                      "The integrated control of bleed,",
                      "pressurisation and conditioning functions."
                  ]
              }
          ]
      }
  },
  '22.1': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Cabin intercommunication data system (CIDS)",
                  "lines": [
                      "The cabin management system networking calls,",
                      "PA, signs, lights, doors and attendant panels."
                  ]
              },
              {
                  "title": "Director",
                  "lines": [
                      "The central computer of the cabin management",
                      "system."
                  ]
              },
              {
                  "title": "Decoder/encoder unit",
                  "lines": [
                      "The cabin system's area unit serving a",
                      "door/station zone's devices."
                  ]
              },
              {
                  "title": "Cabin network server",
                  "lines": [
                      "The server hosting cabin data services,",
                      "content and the cabin logbook functions."
                  ]
              }
          ]
      }
  },
  '22.2': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Cabin video monitoring",
                  "lines": [
                      "The camera system giving crew views of cabin,",
                      "doors and cargo areas for security and",
                      "awareness."
                  ]
              },
              {
                  "title": "Door and slide management",
                  "lines": [
                      "The monitoring and presentation of door locked",
                      "states and slide arming to the crews."
                  ]
              },
              {
                  "title": "Fuel camera system",
                  "lines": [
                      "The camera installation monitoring the",
                      "refuelling area/process on equipped types."
                  ]
              },
              {
                  "title": "Cockpit door surveillance",
                  "lines": [
                      "The system allowing the flight crew to",
                      "identify persons requesting entry."
                  ]
              }
          ]
      }
  },
  '22.3': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "In-flight entertainment (IFE)",
                  "lines": [
                      "The system delivering audio/video content and",
                      "services to the passengers, by seat displays",
                      "or personal devices."
                  ]
              },
              {
                  "title": "Seat electronic box (SEB)",
                  "lines": [
                      "The seat unit powering and networking the",
                      "IFE/power services at a seat group."
                  ]
              },
              {
                  "title": "Connectivity system",
                  "lines": [
                      "The satellite/air-to-ground installation",
                      "providing external data links for cabin and",
                      "operations."
                  ]
              },
              {
                  "title": "Domain segregation",
                  "lines": [
                      "The certified separation between cabin",
                      "(passenger) networks and flight-critical",
                      "aircraft domains."
                  ]
              }
          ]
      }
  },
  '22.4': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Departure information system",
                  "lines": [
                      "The system presenting flight, connection and",
                      "destination information to cabin displays and",
                      "panels."
                  ]
              },
              {
                  "title": "Cabin environment control",
                  "lines": [
                      "The attendant interface commanding lighting,",
                      "temperature demands and cabin ambience."
                  ]
              },
              {
                  "title": "Cabin temperature demand",
                  "lines": [
                      "The zone temperature requests passed from the",
                      "cabin system to the air conditioning",
                      "controllers."
                  ]
              },
              {
                  "title": "Attendant panel",
                  "lines": [
                      "The cabin crew's control and indication panel",
                      "for the cabin systems."
                  ]
              }
          ]
      }
  },
  '23.1': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Information systems (ATA 46)",
                  "lines": [
                      "The systems storing, updating and retrieving",
                      "the digital information traditionally provided",
                      "on paper."
                  ]
              },
              {
                  "title": "Electronic library system",
                  "lines": [
                      "The on-board library of manuals, charts and",
                      "documents served to crew and maintenance."
                  ]
              },
              {
                  "title": "Network server system",
                  "lines": [
                      "The aircraft server hosting information",
                      "services and data for client displays."
                  ]
              },
              {
                  "title": "Operational performance data",
                  "lines": [
                      "The computed take-off/landing performance for",
                      "the day's conditions, replacing paper graph",
                      "interpolation."
                  ]
              }
          ]
      }
  },
  '23.2': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "ACARS",
                  "lines": [
                      "The Aircraft Communications Addressing and",
                      "Reporting System: the VHF/HF/satellite",
                      "datalink of the operation."
                  ]
              },
              {
                  "title": "Management unit (ACARS MU)",
                  "lines": [
                      "The unit routing ACARS messages between the",
                      "bearers and the aircraft's systems."
                  ]
              },
              {
                  "title": "OOOI events",
                  "lines": [
                      "The out/off/on/in gate and flight events",
                      "automatically reported by ACARS."
                  ]
              },
              {
                  "title": "Downlink",
                  "lines": [
                      "A message transmitted from the aircraft to the",
                      "ground."
                  ]
              }
          ]
      }
  },
  '23.3': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Electronic flight bag (EFB)",
                  "lines": [
                      "The flight-deck information device/system",
                      "carrying charts, manuals and performance",
                      "applications."
                  ]
              },
              {
                  "title": "EFB application criticality",
                  "lines": [
                      "The grading of EFB software by the effect of",
                      "its failure, governing its approval and data",
                      "standards."
                  ]
              },
              {
                  "title": "Chart database cycle",
                  "lines": [
                      "The regulated update cycle of the EFB's",
                      "aeronautical chart data."
                  ]
              },
              {
                  "title": "Installed EFB",
                  "lines": [
                      "An EFB integrated with the aircraft (mount,",
                      "power, data) as a certified installation."
                  ]
              }
          ]
      }
  },
  '23.4': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Maintenance information system",
                  "lines": [
                      "The information systems serving maintenance",
                      "users (terminals, CMC interfaces,",
                      "documentation)."
                  ]
              },
              {
                  "title": "Configuration control (data)",
                  "lines": [
                      "The discipline governing data and software",
                      "standards as certified aircraft configuration."
                  ]
              },
              {
                  "title": "Aircraft general information system",
                  "lines": [
                      "The operator-facing information system family",
                      "of ATA 46."
                  ]
              },
              {
                  "title": "Segregation (information)",
                  "lines": [
                      "The protection of flight-critical domains from",
                      "information/cabin domains."
                  ]
              }
          ]
      }
  },
};
