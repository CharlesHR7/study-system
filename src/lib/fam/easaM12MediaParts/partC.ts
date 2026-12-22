// src/lib/fam/easaM12MediaParts/partC.ts
//
// Media das lições dos Módulos 13–18 do curso EASA Module 12
// (easa-m12) que ficam com diagrama: cada lição tem UM diagrama exacto
// desenhado pela casa a partir dos Key terms da própria lição.
// Em dúvida sobre direitos, a imagem não entra (regra da casa) — aqui
// são só diagramas de texto da casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_C: Record<string, Hf1MediaEntry> = {
  '13.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Rime ice",
          "lines": [
            "Milky, rough ice formed by small supercooled",
            "droplets freezing on impact."
          ]
        },
        {
          "title": "Clear ice",
          "lines": [
            "Dense, transparent ice formed by large droplets",
            "flowing over the surface before freezing — heavy and",
            "strongly adherent."
          ]
        },
        {
          "title": "Supercooled droplet",
          "lines": [
            "A water droplet remaining liquid below freezing",
            "point until disturbed by impact, when it freezes."
          ]
        },
        {
          "title": "Ice detector",
          "lines": [
            "A sensor detecting ice accretion and annunciating",
            "it, on equipped types also commanding protection",
            "systems."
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
          "title": "Anti-icing",
          "lines": [
            "Protection that prevents ice forming on a surface,",
            "operated before and during icing exposure."
          ]
        },
        {
          "title": "De-icing",
          "lines": [
            "Protection that allows ice to accrete and removes it",
            "cyclically."
          ]
        },
        {
          "title": "Heater mat",
          "lines": [
            "The electrical heating element in or on a blade",
            "leading edge, energised for anti/de-icing."
          ]
        },
        {
          "title": "Slip ring",
          "lines": [
            "The rotating electrical contact assembly (rings and",
            "brushes) carrying power across to the rotor system."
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
          "title": "Rain repellent",
          "lines": [
            "A chemical windscreen treatment causing rain to bead",
            "and clear aerodynamically, applied as a servicing",
            "task."
          ]
        },
        {
          "title": "Probe heating",
          "lines": [
            "Electrical heating of pitot, static and sensor",
            "probes to prevent icing blockage."
          ]
        },
        {
          "title": "Drain heating",
          "lines": [
            "Heating or protection of drain paths to prevent",
            "freezing blockage and trapped fluid."
          ]
        },
        {
          "title": "Heater element",
          "lines": [
            "The resistive element providing anti-ice heat to a",
            "probe, screen or surface."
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
          "title": "Wiper system",
          "lines": [
            "The motor, converter, arms and blades clearing the",
            "windscreen, with its controls and park positions."
          ]
        },
        {
          "title": "Converter (wiper)",
          "lines": [
            "The gearbox converting motor rotation into the",
            "oscillating motion of the wiper arms."
          ]
        },
        {
          "title": "Park position",
          "lines": [
            "The defined rest position of the wipers, clear of",
            "the crew's view and the screen's working area."
          ]
        },
        {
          "title": "Arm pressure",
          "lines": [
            "The spring force holding the blade against the",
            "screen, set to data for effective clearing without",
            "damage."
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
          "title": "Skid gear",
          "lines": [
            "Fixed landing gear of tubes and cross-tubes whose",
            "flexure absorbs landing loads, with replaceable skid",
            "shoes."
          ]
        },
        {
          "title": "Oleo strut",
          "lines": [
            "A shock-absorbing strut using oil forced through an",
            "orifice over a gas spring to absorb landing energy."
          ]
        },
        {
          "title": "Skid shoe",
          "lines": [
            "The replaceable wear plate on the underside of a",
            "skid."
          ]
        },
        {
          "title": "Extension (oleo)",
          "lines": [
            "The exposed length of an oleo strut, measured as the",
            "indicator of its gas/oil state and the aircraft's",
            "stance."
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
          "title": "Downlock",
          "lines": [
            "The mechanical lock holding an extended gear in the",
            "down position, whose engagement the indication",
            "senses."
          ]
        },
        {
          "title": "Emergency extension",
          "lines": [
            "The alternative means (free-fall, stored gas,",
            "manual) of extending the gear after a normal-system",
            "failure."
          ]
        },
        {
          "title": "Uplock",
          "lines": [
            "The lock retaining the gear in the retracted",
            "position."
          ]
        },
        {
          "title": "Parking brake",
          "lines": [
            "The provision holding the wheel brakes applied for",
            "parking and ground running."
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
          "title": "Cross-tube",
          "lines": [
            "The transverse tube carrying the skids and springing",
            "the skid gear, attached to the fuselage through",
            "saddles/dampers."
          ]
        },
        {
          "title": "Skid damper",
          "lines": [
            "A damper between cross-tube and fuselage controlling",
            "gear movement — part of the ground-resonance",
            "defences."
          ]
        },
        {
          "title": "Slope landing",
          "lines": [
            "A landing on sloping ground, loading the skid gear",
            "asymmetrically — a design and inspection case for",
            "cross-tubes."
          ]
        },
        {
          "title": "Fixed floats",
          "lines": [
            "Permanently fitted flotation gear serving as the",
            "landing gear for water operations."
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
          "title": "Air–ground sensing",
          "lines": [
            "The sensing of whether the aircraft is on the ground",
            "(strut compression/weight-on-wheels), used as logic",
            "by dependent systems."
          ]
        },
        {
          "title": "Proximity sensor",
          "lines": [
            "A non-contact sensor detecting the presence of a",
            "target at a set gap, used for lock and position",
            "sensing."
          ]
        },
        {
          "title": "Gear warning",
          "lines": [
            "The aural/visual warning generated when the aircraft",
            "is configured to land with the gear not locked down."
          ]
        },
        {
          "title": "Weight-on-wheels (WOW)",
          "lines": [
            "The state signalled by air–ground sensors when the",
            "gear carries the aircraft's weight."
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
          "title": "Navigation lights",
          "lines": [
            "The red (left), green (right) and white (tail)",
            "position lights showing the aircraft's aspect at",
            "night, with defined visibility arcs."
          ]
        },
        {
          "title": "Anti-collision light",
          "lines": [
            "The beacon or strobe system warning that the",
            "aircraft is live or engines are running/about to",
            "run."
          ]
        },
        {
          "title": "Landing light",
          "lines": [
            "The high-intensity light illuminating the landing",
            "area ahead of the aircraft."
          ]
        },
        {
          "title": "Searchlight",
          "lines": [
            "A steerable high-intensity light fitted to many",
            "helicopters for confined-area, utility and SAR work."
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
          "title": "Cockpit lighting",
          "lines": [
            "The integral, flood and map lighting of the flight",
            "deck, with dimming for night adaptation."
          ]
        },
        {
          "title": "NVG-compatible lighting",
          "lines": [
            "Lighting designed so its spectrum and intensity do",
            "not degrade night-vision goggle performance."
          ]
        },
        {
          "title": "Cabin lighting",
          "lines": [
            "General and reading illumination of the passenger",
            "cabin, including sign lighting."
          ]
        },
        {
          "title": "Cargo lighting",
          "lines": [
            "Illumination of the cargo compartment for loading",
            "and load inspection."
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
          "title": "Emergency lighting",
          "lines": [
            "The independently powered lighting for evacuation —",
            "cabin/cockpit illumination and exit marking —",
            "operating on loss of normal power."
          ]
        },
        {
          "title": "Exit marking",
          "lines": [
            "The illuminated signs and markings identifying",
            "emergency exits."
          ]
        },
        {
          "title": "Independent power supply",
          "lines": [
            "The battery or dedicated supply that powers",
            "emergency lighting when main power fails."
          ]
        },
        {
          "title": "Armed state",
          "lines": [
            "The selected condition in which emergency lighting",
            "operates automatically on power loss."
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
          "title": "Lighting control",
          "lines": [
            "The switches, panels and logic commanding the",
            "aircraft's lighting systems."
          ]
        },
        {
          "title": "MEL (lighting)",
          "lines": [
            "The Minimum Equipment List provisions defining",
            "required and deferrable lighting by operation."
          ]
        },
        {
          "title": "Functional test (lights)",
          "lines": [
            "The post-maintenance and scheduled operation of",
            "lighting systems proving function, pattern and",
            "control."
          ]
        },
        {
          "title": "Placarding",
          "lines": [
            "The marking of an inoperative control or system as",
            "required by the deferral procedure."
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
          "title": "Reserved (syllabus)",
          "lines": [
            "A sub-module number held by the legislator for",
            "future use, with no current topics or knowledge",
            "levels."
          ]
        },
        {
          "title": "Appendix I",
          "lines": [
            "The Part-66 appendix of basic knowledge requirements",
            "whose current text defines what is examinable."
          ]
        },
        {
          "title": "Syllabus audit",
          "lines": [
            "The recorded check of a course's coverage against",
            "the current official syllabus text."
          ]
        },
        {
          "title": "Knowledge level",
          "lines": [
            "The depth (1, 2 or 3) Appendix I assigns to a sub-",
            "module for a category."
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
          "title": "IMA",
          "lines": [
            "Integrated modular avionics: avionics functions",
            "hosted as software applications on shared modular",
            "computing hardware."
          ]
        },
        {
          "title": "Partitioning",
          "lines": [
            "The guaranteed separation of hosted applications so",
            "a fault in one cannot corrupt another sharing the",
            "same hardware."
          ]
        },
        {
          "title": "Core system",
          "lines": [
            "The IMA platform — cabinet, modules, operating",
            "system and network — on which applications are",
            "hosted."
          ]
        },
        {
          "title": "Software part",
          "lines": [
            "A loadable application or data item controlled by",
            "part number like hardware."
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
          "title": "Real-time operating system",
          "lines": [
            "The IMA platform software scheduling hosted",
            "applications within their partitions and time",
            "guarantees."
          ]
        },
        {
          "title": "AFDX / ARINC 664",
          "lines": [
            "The deterministic switched Ethernet aircraft data",
            "network family used by IMA installations."
          ]
        },
        {
          "title": "End system",
          "lines": [
            "The network interface embedding a hosted function",
            "into the aircraft data network."
          ]
        },
        {
          "title": "Input/output module",
          "lines": [
            "The IMA module interfacing the platform to the",
            "aircraft's sensors, actuators and discrete signals."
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
          "title": "Remote data concentrator",
          "lines": [
            "A unit gathering local sensor/actuator signals and",
            "interfacing them to the IMA network near their",
            "source."
          ]
        },
        {
          "title": "Avionics bay",
          "lines": [
            "The compartment housing the IMA cabinets and",
            "avionics units, with its cooling and installation",
            "provisions."
          ]
        },
        {
          "title": "Redundant host",
          "lines": [
            "The duplicate module/platform element that takes",
            "over a function on failure of its primary."
          ]
        },
        {
          "title": "System layout",
          "lines": [
            "The arrangement diagram of a system's components,",
            "paths and redundancies."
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
          "title": "Central maintenance computer",
          "lines": [
            "The on-board computer collecting and correlating",
            "system fault reports (BITE) for the maintainer."
          ]
        },
        {
          "title": "Fault history",
          "lines": [
            "The recorded, time-stamped log of faults by flight",
            "leg held by the maintenance system."
          ]
        },
        {
          "title": "Correlation",
          "lines": [
            "The linking of simultaneous fault reports to a",
            "common cause by the maintenance system."
          ]
        },
        {
          "title": "Guided troubleshooting",
          "lines": [
            "The CMC's structured fault-isolation guidance from",
            "reported failure to isolating test."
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
          "title": "Data loader",
          "lines": [
            "The equipment (portable or installed) transferring",
            "software and data into the aircraft's systems."
          ]
        },
        {
          "title": "Software part number",
          "lines": [
            "The controlled identification of a software item and",
            "version, part of the aircraft's configuration."
          ]
        },
        {
          "title": "Navigation database",
          "lines": [
            "The periodically updated data (airways, procedures,",
            "terrain by system) loaded into navigation systems."
          ]
        },
        {
          "title": "Load verification",
          "lines": [
            "The post-load proof, on the aircraft's indications,",
            "that the correct software/data is installed and",
            "accepted."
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
          "title": "Electronic library",
          "lines": [
            "The on-board system storing and presenting the",
            "aircraft's technical and operational documentation."
          ]
        },
        {
          "title": "Revision state",
          "lines": [
            "The currency status of a document or library against",
            "its latest approved revision."
          ]
        },
        {
          "title": "On-board maintenance system",
          "lines": [
            "The collective ATA 45 functions: central",
            "maintenance, data loading and electronic library."
          ]
        },
        {
          "title": "Documentation integrity",
          "lines": [
            "The assurance that presented information is",
            "complete, current and uncorrupted."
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
          "title": "Root fault",
          "lines": [
            "The originating failure from which correlated",
            "consequential reports descend."
          ]
        },
        {
          "title": "Consequential fault",
          "lines": [
            "A fault report caused by another failure (e.g., loss",
            "of supply) rather than by the reporting unit itself."
          ]
        },
        {
          "title": "No fault found (NFF)",
          "lines": [
            "The recorded outcome when a reported fault cannot be",
            "reproduced under the tested conditions."
          ]
        },
        {
          "title": "Fault isolation",
          "lines": [
            "The structured process, per approved data, of",
            "identifying the failed element from the reported",
            "symptoms."
          ]
        }
      ]
    }
  },
  '18.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Information system (ATA 46)",
          "lines": [
            "The units furnishing storage, updating and retrieval",
            "of digital information traditionally provided on",
            "paper or film."
          ]
        },
        {
          "title": "Mass storage",
          "lines": [
            "The dedicated storage unit holding the electronic",
            "library and information content."
          ]
        },
        {
          "title": "Electronic library controller",
          "lines": [
            "The unit managing the stored information and its",
            "presentation to users."
          ]
        },
        {
          "title": "Storing, updating, retrieving",
          "lines": [
            "The three functions defining an information system:",
            "holding information, refreshing it, and delivering",
            "it to the user."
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
          "title": "ATIMS",
          "lines": [
            "Air traffic and information management system: a",
            "typical ATA 46 example managing air-traffic and",
            "information data."
          ]
        },
        {
          "title": "Network server",
          "lines": [
            "The unit serving stored information to the",
            "aircraft's user systems over its networks."
          ]
        },
        {
          "title": "Flight deck information system",
          "lines": [
            "The information system serving the crew's manuals,",
            "charts and operational data."
          ]
        },
        {
          "title": "Maintenance information system",
          "lines": [
            "The information system serving maintenance data and",
            "documentation to the maintainer."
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
          "title": "Maintenance information",
          "lines": [
            "The approved technical data as delivered through the",
            "aircraft's information systems to the maintainer."
          ]
        },
        {
          "title": "Database cycle",
          "lines": [
            "The periodic validity window of navigation/chart",
            "data, after which it must be updated."
          ]
        },
        {
          "title": "Content integrity",
          "lines": [
            "The assurance that stored information is complete",
            "and uncorrupted."
          ]
        },
        {
          "title": "Superseded data",
          "lines": [
            "Information replaced by a later revision, which must",
            "no longer be used."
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
          "title": "Module 12",
          "lines": [
            "Helicopter Aerodynamics, Structures and Systems —",
            "the Part-66 module of the complete helicopter, for",
            "A3/A4 and B1.3/B1.4."
          ]
        },
        {
          "title": "Four-question method",
          "lines": [
            "The study and diagnosis habit of this course:",
            "function, construction, operation/indication,",
            "failure/warning/test for every system."
          ]
        },
        {
          "title": "Examination standard",
          "lines": [
            "Appendix II to Part-66: for Module 12, A3/A4 100",
            "questions/125 minutes, B1.3/B1.4 128/160, pass mark",
            "75 percent, no essays."
          ]
        },
        {
          "title": "Type knowledge",
          "lines": [
            "The type-specific approved data and training that",
            "build on the basic knowledge of Module 12."
          ]
        }
      ]
    }
  }
};
