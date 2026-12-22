// src/lib/fam/easaM13MediaParts/partA.ts
//
// Media das lições do curso EASA Module 13 (easa-m13) que ficam
// com diagrama: cada lição tem UM diagrama exacto desenhado pela
// casa a partir dos Key terms da própria lição. Em dúvida sobre
// direitos, a imagem não entra (regra da casa) — aqui são só
// diagramas de texto da casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_A: Record<string, Hf1MediaEntry> = {
  '0.1': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Module 13",
                  "lines": [
                      "The Aircraft Aerodynamics, Structures and",
                      "Systems module of the Part-66 basic knowledge",
                      "requirements in Appendix I, taken by Category",
                      "B2 and B2L candidates."
                  ]
              },
              {
                  "title": "Avionics",
                  "lines": [
                      "The aircraft's electrical and electronic",
                      "systems: communication, navigation,",
                      "autoflight, instruments, electrical power and",
                      "their computers and buses."
                  ]
              },
              {
                  "title": "ATA chapter",
                  "lines": [
                      "The standard chapter numbering by which",
                      "aircraft systems are organised in manuals —",
                      "for example ATA 22 autoflight, ATA 24",
                      "electrical power, ATA 31 instruments."
                  ]
              },
              {
                  "title": "Line-replaceable unit (LRU)",
                  "lines": [
                      "A unit designed to be removed and replaced on",
                      "the line, with repair carried out in the",
                      "workshop."
                  ]
              }
          ]
      }
  },
  '0.2': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Appendix I to Part-66",
                  "lines": [
                      "The appendix containing the basic knowledge",
                      "requirements, organised in modules, including",
                      "Module 13."
                  ]
              },
              {
                  "title": "Regulation (EU) 2023/989",
                  "lines": [
                      "The implementing regulation that replaced the",
                      "Part-66 modules with the current syllabi,",
                      "including the current Module 13."
                  ]
              },
              {
                  "title": "Regulation (EU) 2025/111",
                  "lines": [
                      "The later amendment on electric, hybrid and",
                      "non-conventional aircraft; it created",
                      "subcategory B1.E and Module 18 and amended",
                      "Module 11, but did not amend Module 13."
                  ]
              },
              {
                  "title": "AMC1 to Appendix I",
                  "lines": [
                      "The acceptable means of compliance carrying",
                      "the detailed topic list for each sub-module."
                  ]
              }
          ]
      }
  },
  '0.3': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Quick test",
                  "lines": [
                      "The three course questions attached to each",
                      "lesson, checking comprehension of that lesson."
                  ]
              },
              {
                  "title": "Module 13 bank",
                  "lines": [
                      "The separate exam-style question set on this",
                      "site that rehearses the Part-66 Module 13",
                      "examination."
                  ]
              },
              {
                  "title": "Glossary",
                  "lines": [
                      "The table at the end of each module fixing the",
                      "meaning of the terms the module uses."
                  ]
              },
              {
                  "title": "Syllabus",
                  "lines": [
                      "The set of sub-modules and knowledge levels in",
                      "Appendix I to Part-66 for which a Module 13",
                      "candidate is responsible."
                  ]
              }
          ]
      }
  },
  '0.4': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Appendix II to Part-66",
                  "lines": [
                      "The Basic Examination Standard, fixing",
                      "question form, number, time and pass mark for",
                      "Part-66 module examinations."
                  ]
              },
              {
                  "title": "Multiple-choice question",
                  "lines": [
                      "An examination question with a set of",
                      "alternative answers, of which one is correct."
                  ]
              },
              {
                  "title": "Pass mark",
                  "lines": [
                      "The minimum result required to pass a Part-66",
                      "module examination: 75 percent."
                  ]
              },
              {
                  "title": "System rating (B2L)",
                  "lines": [
                      "One of the B2L endorsements — Basic,",
                      "Communication/Navigation, Instruments,",
                      "Autoflight, Surveillance, Airframe Systems —",
                      "each with its own Module 13 paper."
                  ]
              }
          ]
      }
  },
  '1.1': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Aerofoil",
                  "lines": [
                      "The cross-sectional shape of a wing, designed",
                      "to produce lift efficiently from the airflow",
                      "over it."
                  ]
              },
              {
                  "title": "Angle of attack",
                  "lines": [
                      "The angle between the aerofoil's chord line",
                      "and the relative airflow; lift rises with it",
                      "up to the stall."
                  ]
              },
              {
                  "title": "Stall",
                  "lines": [
                      "The breakdown of smooth airflow over the wing",
                      "beyond the critical angle of attack, with loss",
                      "of lift and rise in drag."
                  ]
              },
              {
                  "title": "Induced drag",
                  "lines": [
                      "The drag that is the by-product of producing",
                      "lift, greatest at low speed and high angle of",
                      "attack."
                  ]
              }
          ]
      }
  },
  '1.2': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Aileron",
                  "lines": [
                      "The primary roll control surface, normally at",
                      "the wing trailing edge toward the tip."
                  ]
              },
              {
                  "title": "Spoiler",
                  "lines": [
                      "A surface that spoils lift and adds drag; used",
                      "for roll assistance, speed braking and lift",
                      "dumping on the ground."
                  ]
              },
              {
                  "title": "Lift augmentation",
                  "lines": [
                      "Devices — flaps, slats and slots — that",
                      "increase the wing's maximum lift for take-off",
                      "and landing."
                  ]
              },
              {
                  "title": "Trim tab",
                  "lines": [
                      "A small surface that aerodynamically unloads a",
                      "primary control, holding it in position",
                      "without pilot force."
                  ]
              }
          ]
      }
  },
  '1.3': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Mach number",
                  "lines": [
                      "The ratio of the aircraft's true airspeed to",
                      "the local speed of sound."
                  ]
              },
              {
                  "title": "Critical Mach number",
                  "lines": [
                      "The flight Mach number at which airflow first",
                      "reaches sonic speed somewhere on the aircraft."
                  ]
              },
              {
                  "title": "Compressibility buffet",
                  "lines": [
                      "The vibration caused by shock-induced airflow",
                      "separation at high Mach numbers."
                  ]
              },
              {
                  "title": "Static stability",
                  "lines": [
                      "The initial tendency of an aircraft to return",
                      "toward its trimmed condition after a",
                      "disturbance."
                  ]
              }
          ]
      }
  },
  '1.4': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Collective",
                  "lines": [
                      "The helicopter control that changes the pitch",
                      "of all main-rotor blades together, controlling",
                      "lift."
                  ]
              },
              {
                  "title": "Cyclic",
                  "lines": [
                      "The helicopter control that tilts the rotor",
                      "disc, directing the lift vector for horizontal",
                      "movement."
                  ]
              },
              {
                  "title": "Torque reaction",
                  "lines": [
                      "The fuselage's tendency to rotate opposite to",
                      "the main rotor, countered by the anti-torque",
                      "system."
                  ]
              },
              {
                  "title": "Gyroscopic precession",
                  "lines": [
                      "The property by which a force applied to a",
                      "rotating disc takes effect 90° later in the",
                      "plane of rotation."
                  ]
              }
          ]
      }
  },
  '2.1': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Primary structure",
                  "lines": [
                      "Structure carrying the main flight and ground",
                      "loads, whose failure would be catastrophic."
                  ]
              },
              {
                  "title": "Fail-safe",
                  "lines": [
                      "A design philosophy in which the failure of",
                      "one structural element is survived by",
                      "redistribution of load to remaining elements."
                  ]
              },
              {
                  "title": "Damage tolerance",
                  "lines": [
                      "A design philosophy assuming cracks exist and",
                      "grow slowly and detectably, with inspections",
                      "set to find them before they become critical."
                  ]
              },
              {
                  "title": "Safe-life",
                  "lines": [
                      "A design philosophy in which a component is",
                      "retired at a calculated life before fatigue",
                      "failure is expected."
                  ]
              }
          ]
      }
  },
  '2.2': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Station",
                  "lines": [
                      "A measured position on the airframe from a",
                      "datum, used to locate structure and equipment",
                      "precisely."
                  ]
              },
              {
                  "title": "Zone",
                  "lines": [
                      "A numbered division of the aircraft (ATA",
                      "zoning) used to organise access, inspection",
                      "and documentation."
                  ]
              },
              {
                  "title": "Datum",
                  "lines": [
                      "The reference point or plane from which",
                      "station measurements are made."
                  ]
              },
              {
                  "title": "Zonal inspection",
                  "lines": [
                      "A general visual inspection of a zone for",
                      "condition and security, forming part of the",
                      "maintenance programme."
                  ]
              }
          ]
      }
  },
  '2.3': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Semi-monocoque",
                  "lines": [
                      "A structure in which skin, frames and",
                      "stringers share the loads together."
                  ]
              },
              {
                  "title": "Torsion box",
                  "lines": [
                      "The closed structural box (e.g. spars, ribs",
                      "and skin of a wing) that resists twisting",
                      "loads."
                  ]
              },
              {
                  "title": "Plug-type door",
                  "lines": [
                      "A door larger than its opening that cabin",
                      "pressure seats against its frame, preventing",
                      "opening in flight."
                  ]
              },
              {
                  "title": "Windshield heating",
                  "lines": [
                      "The electrical heating of the windshield",
                      "transparency for anti-icing and structural",
                      "strength, with its power and temperature",
                      "control."
                  ]
              }
          ]
      }
  },
  '2.4': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Electrical bonding",
                  "lines": [
                      "The deliberate conductive interconnection of",
                      "the aircraft's metal parts into a single",
                      "electrical whole."
                  ]
              },
              {
                  "title": "Bonding strap (jumper)",
                  "lines": [
                      "A flexible conductor bridging two parts to",
                      "guarantee their electrical connection across a",
                      "joint."
                  ]
              },
              {
                  "title": "Static discharge",
                  "lines": [
                      "The release of accumulated static charge,",
                      "controlled by bonding and static wicks to",
                      "protect against sparks and radio interference."
                  ]
              },
              {
                  "title": "Lightning diverter strip",
                  "lines": [
                      "A segmented conductor on a non-conductive",
                      "surface (e.g. a radome) that carries lightning",
                      "current without blocking radio signals."
                  ]
              }
          ]
      }
  },
  '3.1': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Closed loop",
                  "lines": [
                      "A control system that measures its own output",
                      "and corrects itself toward the commanded",
                      "state."
                  ]
              },
              {
                  "title": "Inner loop",
                  "lines": [
                      "The fast attitude-holding loop of the",
                      "autopilot, acting through the control servos."
                  ]
              },
              {
                  "title": "Outer loop",
                  "lines": [
                      "The slower guidance loop that commands the",
                      "inner loop to follow a flight path (heading,",
                      "altitude, navigation)."
                  ]
              },
              {
                  "title": "Servomotor",
                  "lines": [
                      "The actuator — electric or hydraulic — by",
                      "which the autopilot moves a flight control."
                  ]
              }
          ]
      }
  },
  '3.2': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Flight director",
                  "lines": [
                      "The system that displays computed steering",
                      "commands (command bars) for the pilot to",
                      "follow manually."
                  ]
              },
              {
                  "title": "Flight mode annunciator",
                  "lines": [
                      "The display of the active and armed autoflight",
                      "modes, the crew's window into the system's",
                      "logic."
                  ]
              },
              {
                  "title": "Command bars",
                  "lines": [
                      "The director's steering symbols on the",
                      "attitude display, centred when the aircraft",
                      "follows the computed command."
                  ]
              },
              {
                  "title": "Automatic trim",
                  "lines": [
                      "The autopilot's trimming of the aircraft so it",
                      "remains in trim at autopilot disconnect."
                  ]
              }
          ]
      }
  },
  '3.3': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Yaw damper",
                  "lines": [
                      "The system that damps Dutch roll by applying",
                      "small rudder movements from a yaw-rate sensor,",
                      "without opposing the pilot."
                  ]
              },
              {
                  "title": "Dutch roll",
                  "lines": [
                      "The coupled rolling and yawing oscillation",
                      "characteristic of swept-wing aircraft."
                  ]
              },
              {
                  "title": "Stability augmentation system (SAS)",
                  "lines": [
                      "A system giving an aircraft (typically a",
                      "helicopter) artificial stability through",
                      "limited-authority series actuators."
                  ]
              },
              {
                  "title": "Series actuator",
                  "lines": [
                      "An actuator in series with the pilot's control",
                      "that adds its movement to the pilot's without",
                      "moving the pilot's controls."
                  ]
              }
          ]
      }
  },
  '3.4': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Autothrottle",
                  "lines": [
                      "The system that controls thrust automatically",
                      "to hold a selected speed, Mach or thrust",
                      "rating."
                  ]
              },
              {
                  "title": "Fail-passive",
                  "lines": [
                      "An automatic landing philosophy in which a",
                      "failure causes no significant out-of-trim",
                      "condition and the pilot takes over."
                  ]
              },
              {
                  "title": "Fail-operational",
                  "lines": [
                      "An automatic landing philosophy in which the",
                      "landing is completed automatically despite a",
                      "failure below alert height."
                  ]
              },
              {
                  "title": "Alert height",
                  "lines": [
                      "The height below which a fail-operational",
                      "autoland continues despite a failure, rather",
                      "than going around."
                  ]
              }
          ]
      }
  },
  '4.1': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "VHF communication",
                  "lines": [
                      "Airband voice radio in the 118–137 MHz band,",
                      "propagated by line of sight, channelled at",
                      "8.33 kHz in Europe."
                  ]
              },
              {
                  "title": "HF communication",
                  "lines": [
                      "Long-range radio (approx. 3–30 MHz) using",
                      "ionospheric reflection, worked in single",
                      "sideband for oceanic and polar communication."
                  ]
              },
              {
                  "title": "Single sideband (SSB)",
                  "lines": [
                      "A modulation that transmits one sideband only,",
                      "concentrating HF power in the information and",
                      "suppressing the carrier."
                  ]
              },
              {
                  "title": "SELCAL",
                  "lines": [
                      "The selective calling system that alerts a",
                      "specific aircraft on HF/VHF by coded tones,",
                      "freeing the crew from a continuous listening",
                      "watch."
                  ]
              }
          ]
      }
  },
  '4.2': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "SATCOM",
                  "lines": [
                      "Satellite communication providing voice and",
                      "data services beyond line of sight, via an",
                      "aircraft satellite data unit and antenna."
                  ]
              },
              {
                  "title": "Flight interphone",
                  "lines": [
                      "The internal communication system between",
                      "flight crew positions and ground mechanic",
                      "stations."
                  ]
              },
              {
                  "title": "Passenger address",
                  "lines": [
                      "The system by which crew announcements are",
                      "made to the cabin, with priority over",
                      "entertainment audio."
                  ]
              },
              {
                  "title": "Cockpit voice recorder (CVR)",
                  "lines": [
                      "The crash-protected recorder of flight-deck",
                      "audio, recording on a continuous loop with an",
                      "underwater locator beacon."
                  ]
              }
          ]
      }
  },
  '4.3': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "VOR",
                  "lines": [
                      "The VHF omnidirectional range: a ground beacon",
                      "from which the aircraft derives its bearing",
                      "(radial) by phase comparison."
                  ]
              },
              {
                  "title": "ADF",
                  "lines": [
                      "The automatic direction finder, pointing to a",
                      "non-directional beacon and displaying relative",
                      "bearing."
                  ]
              },
              {
                  "title": "ILS localiser",
                  "lines": [
                      "The ILS beam defining the runway centreline in",
                      "azimuth for approach guidance."
                  ]
              },
              {
                  "title": "ILS glideslope",
                  "lines": [
                      "The ILS beam defining the approach descent",
                      "path, conventionally 3°."
                  ]
              }
          ]
      }
  },
  '4.4': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Inertial reference system (IRS)",
                  "lines": [
                      "A self-contained navigation and attitude",
                      "system integrating gyro and accelerometer",
                      "outputs into position, velocity and attitude."
                  ]
              },
              {
                  "title": "GNSS",
                  "lines": [
                      "Global navigation satellite systems (GPS and",
                      "siblings), providing satellite-based position,",
                      "augmented by SBAS/GBAS and monitored by RAIM."
                  ]
              },
              {
                  "title": "RAIM",
                  "lines": [
                      "Receiver autonomous integrity monitoring: the",
                      "GNSS receiver's own check that the satellite",
                      "solution is trustworthy."
                  ]
              },
              {
                  "title": "Flight management system (FMS)",
                  "lines": [
                      "The computer system managing route,",
                      "performance and guidance, integrating the",
                      "navigation sensors into one flight path",
                      "solution."
                  ]
              }
          ]
      }
  },
  '5.1': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "Secondary surveillance radar (SSR)",
                  "lines": [
                      "The radar system in which a ground",
                      "interrogator triggers coded replies from the",
                      "aircraft's transponder."
                  ]
              },
              {
                  "title": "Mode A",
                  "lines": [
                      "The transponder mode replying with the",
                      "selected four-digit identity code."
                  ]
              },
              {
                  "title": "Mode C",
                  "lines": [
                      "The transponder mode replying with identity",
                      "and pressure altitude."
                  ]
              },
              {
                  "title": "Mode S",
                  "lines": [
                      "The selective transponder mode using a unique",
                      "24-bit aircraft address, supporting addressed",
                      "replies and data exchange."
                  ]
              }
          ]
      }
  },
  '5.2': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "ADS-B",
                  "lines": [
                      "Automatic Dependent Surveillance–Broadcast:",
                      "the periodic broadcast of the aircraft's",
                      "GNSS-derived position, identity and velocity",
                      "for ATC and other aircraft."
                  ]
              },
              {
                  "title": "Extended squitter",
                  "lines": [
                      "The unsolicited Mode S broadcast message",
                      "carrying ADS-B position and other data on 1090",
                      "MHz."
                  ]
              },
              {
                  "title": "Multilateration",
                  "lines": [
                      "Position determination from the time",
                      "difference of arrival of one transponder",
                      "signal at several ground receivers."
                  ]
              },
              {
                  "title": "Position integrity",
                  "lines": [
                      "The measure of trust in a broadcast position,",
                      "carried in the ADS-B message so users can",
                      "judge it."
                  ]
              }
          ]
      }
  },
  '5.3': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "TCAS/ACAS",
                  "lines": [
                      "The airborne collision avoidance system that",
                      "tracks transponder-equipped traffic and issues",
                      "traffic and resolution advisories."
                  ]
              },
              {
                  "title": "Traffic advisory (TA)",
                  "lines": [
                      "The TCAS alert warning of traffic that may",
                      "become a threat, preparing the crew for a",
                      "possible RA."
                  ]
              },
              {
                  "title": "Resolution advisory (RA)",
                  "lines": [
                      "The TCAS command to climb or descend to",
                      "resolve a predicted collision, coordinated",
                      "between the two aircraft via Mode S."
                  ]
              },
              {
                  "title": "Sensitivity level",
                  "lines": [
                      "The altitude-dependent setting of TCAS",
                      "protection volumes and advisory thresholds."
                  ]
              }
          ]
      }
  },
  '5.4': {
      "kind": "diagram",
      "diagram": {
          "kind": "cols",
          "cols": [
              {
                  "title": "TAWS",
                  "lines": [
                      "The terrain awareness and warning system",
                      "alerting the crew to dangerous proximity to",
                      "terrain and obstacles."
                  ]
              },
              {
                  "title": "EGPWS",
                  "lines": [
                      "Enhanced GPWS: TAWS with a terrain/obstacle",
                      "database and position input, giving look-ahead",
                      "alerting and terrain display."
                  ]
              },
              {
                  "title": "GPWS modes",
                  "lines": [
                      "The classic warning modes based on radio",
                      "altitude, descent rate, configuration and",
                      "glideslope."
                  ]
              },
              {
                  "title": "Terrain database",
                  "lines": [
                      "The stored terrain and obstacle data from",
                      "which EGPWS computes its look-ahead warnings",
                      "and display."
                  ]
              }
          ]
      }
  },
};
