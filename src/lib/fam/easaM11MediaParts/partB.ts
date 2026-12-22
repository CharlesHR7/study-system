// src/lib/fam/easaM11MediaParts/partB.ts
//
// Media das lições dos Módulos 4–7 do curso EASA Module 11
// (easa-m11) que ficam com diagrama: cada lição tem UM diagrama exacto
// desenhado pela casa a partir dos Key terms da própria lição.
// Em dúvida sobre direitos, a imagem não entra (regra da casa) — aqui
// são só diagramas de texto da casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_B: Record<string, Hf1MediaEntry> = {
  '4.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Spar",
          "lines": [
            "The principal spanwise bending member of a wing."
          ]
        },
        {
          "title": "Rib",
          "lines": [
            "A chordwise member giving the wing its aerofoil",
            "shape and supporting the skin."
          ]
        },
        {
          "title": "Torsion box",
          "lines": [
            "The closed structural box of spars, ribs and skin",
            "that resists wing twisting."
          ]
        },
        {
          "title": "Trunnion",
          "lines": [
            "The pivot fitting by which a landing gear leg is",
            "mounted to the structure."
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
          "title": "Trimmable stabiliser",
          "lines": [
            "A horizontal stabiliser whose incidence is adjusted",
            "in flight by a jackscrew, to trim the aircraft in",
            "pitch."
          ]
        },
        {
          "title": "Jackscrew",
          "lines": [
            "The screw actuator that drives a trimmable",
            "stabiliser; a safety-critical single load path."
          ]
        },
        {
          "title": "Stabilator",
          "lines": [
            "A one-piece horizontal surface that provides both",
            "pitch control and trim."
          ]
        },
        {
          "title": "T-tail",
          "lines": [
            "A tail configuration with the horizontal stabiliser",
            "mounted at the top of the fin."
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
          "title": "Free play",
          "lines": [
            "Lost motion at a control surface's trailing edge due",
            "to wear in hinges and linkages, limited by the",
            "manual because of flutter risk."
          ]
        },
        {
          "title": "Balance weight",
          "lines": [
            "Mass fitted ahead of a control surface's hinge line",
            "to achieve the required mass balance."
          ]
        },
        {
          "title": "Hinge line",
          "lines": [
            "The axis about which a control surface rotates."
          ]
        },
        {
          "title": "Composite sandwich",
          "lines": [
            "A construction of two skins bonded to a light core,",
            "giving high stiffness for low weight."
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
          "title": "Pylon",
          "lines": [
            "The structural arm that carries the engine on its",
            "mounts and transfers its loads to the wing or",
            "fuselage."
          ]
        },
        {
          "title": "Nacelle",
          "lines": [
            "The aerodynamic housing around an engine, including",
            "its cowls and intake."
          ]
        },
        {
          "title": "Firewall",
          "lines": [
            "The fireproof bulkhead closing the engine",
            "compartment, containing a fire for the required",
            "time."
          ]
        },
        {
          "title": "Engine mount",
          "lines": [
            "The structure that carries the engine and defines",
            "its position, often with vibration isolation."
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
          "title": "Cabin altitude",
          "lines": [
            "The pressure altitude inside the cabin, held far",
            "below the aircraft's actual altitude by the",
            "pressurisation system."
          ]
        },
        {
          "title": "Pressure differential",
          "lines": [
            "The difference between cabin pressure and ambient",
            "pressure, limited structurally to a maximum value."
          ]
        },
        {
          "title": "Outflow valve",
          "lines": [
            "The modulating valve, commanded by the pressure",
            "controller, that controls the escape of air and so",
            "the cabin pressure."
          ]
        },
        {
          "title": "Cabin pressure controller",
          "lines": [
            "The unit that schedules cabin altitude against",
            "flight altitude and landing elevation, commanding",
            "the outflow valve."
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
          "title": "Bleed air",
          "lines": [
            "Hot, high-pressure air tapped from an engine",
            "compressor stage to power air systems."
          ]
        },
        {
          "title": "Precooler",
          "lines": [
            "A heat exchanger that uses fan air to hold bleed air",
            "temperature within limits."
          ]
        },
        {
          "title": "Crossbleed valve",
          "lines": [
            "A valve allowing one engine's bleed air to supply",
            "systems normally fed by another."
          ]
        },
        {
          "title": "APU bleed",
          "lines": [
            "Bleed air supplied by the auxiliary power unit, on",
            "the ground and within its certified flight envelope."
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
          "title": "Air cycle machine (pack)",
          "lines": [
            "The unit that cools bleed air by compression, heat",
            "exchange and expansion through a turbine."
          ]
        },
        {
          "title": "Vapour cycle system",
          "lines": [
            "A refrigeration system using a compressor,",
            "condenser, expansion valve and evaporator to cool",
            "cabin air."
          ]
        },
        {
          "title": "Water extractor",
          "lines": [
            "The device that removes moisture from pack air",
            "before the turbine so the machine does not ice."
          ]
        },
        {
          "title": "Temperature control",
          "lines": [
            "The zone-by-zone regulation of delivered air",
            "temperature by trim valves and controllers."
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
          "title": "Cabin altitude warning",
          "lines": [
            "The horn and warning that alert the crew when cabin",
            "altitude exceeds its safe limit."
          ]
        },
        {
          "title": "Exhaust heat exchanger",
          "lines": [
            "A shroud around the exhaust muff over which cabin",
            "air passes to be heated on piston aeroplanes."
          ]
        },
        {
          "title": "Carbon monoxide",
          "lines": [
            "The odourless, toxic gas that a cracked exhaust",
            "heater can admit to the cabin."
          ]
        },
        {
          "title": "Combustion heater",
          "lines": [
            "A fuel-fired cabin heater with its own ignition and",
            "overheat protection, used on some piston aeroplanes."
          ]
        }
      ]
    }
  },
  '6.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Pitot pressure",
          "lines": [
            "Total pressure sensed by the pitot tube: static",
            "pressure plus dynamic pressure."
          ]
        },
        {
          "title": "Static port",
          "lines": [
            "A flush opening in the skin sensing the undisturbed",
            "atmospheric (static) pressure."
          ]
        },
        {
          "title": "Altimeter",
          "lines": [
            "An aneroid instrument displaying static pressure as",
            "altitude against a selected subscale setting."
          ]
        },
        {
          "title": "Air data computer",
          "lines": [
            "A computer that converts pitot, static and",
            "temperature inputs into digital air data for",
            "displays and systems."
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
          "title": "Rigidity (gyroscopic)",
          "lines": [
            "The property of a spinning rotor to maintain its",
            "axis direction in space."
          ]
        },
        {
          "title": "Precession",
          "lines": [
            "The movement of a gyro's axis at right angles to an",
            "applied force."
          ]
        },
        {
          "title": "Artificial horizon",
          "lines": [
            "The attitude indicator, showing pitch and roll",
            "against a gyro-held reference."
          ]
        },
        {
          "title": "Flux valve",
          "lines": [
            "A remote magnetic sensor that detects the Earth's",
            "field direction for a slaved compass system."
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
          "title": "Master warning system",
          "lines": [
            "The centralised system classifying and annunciating",
            "failures by urgency, with visual and aural alerts."
          ]
        },
        {
          "title": "GPWS",
          "lines": [
            "The ground proximity warning system, warning of",
            "dangerous closure with terrain or wrong",
            "configuration near the ground."
          ]
        },
        {
          "title": "Flight data recorder",
          "lines": [
            "The crash-protected recorder of mandatory flight",
            "parameters, fitted with an underwater locator",
            "beacon."
          ]
        },
        {
          "title": "EFIS",
          "lines": [
            "The electronic flight instrument system presenting",
            "flight and navigation data on electronic displays."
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
          "title": "Autoflight",
          "lines": [
            "The autopilot, flight director, autothrottle and",
            "flight management functions that command the flight",
            "controls (ATA 22)."
          ]
        },
        {
          "title": "Flight director",
          "lines": [
            "The display guidance showing the commands required",
            "to follow the selected flight path."
          ]
        },
        {
          "title": "Communications systems",
          "lines": [
            "The voice and data radios, interphone, PA and",
            "associated systems of ATA 23."
          ]
        },
        {
          "title": "Navigation systems",
          "lines": [
            "The position-finding systems of ATA 34: inertial,",
            "radio and satellite navigation and their displays."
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
          "title": "Thermal runaway",
          "lines": [
            "The self-accelerating heating of a failing NiCd cell",
            "that can destroy the battery if charging continues."
          ]
        },
        {
          "title": "Starter-generator",
          "lines": [
            "A DC machine that operates as a starter motor for",
            "starting and as a generator once the engine runs."
          ]
        },
        {
          "title": "Capacity (battery)",
          "lines": [
            "The battery's stored energy, rated in ampere-hours,",
            "proven by a timed capacity check."
          ]
        },
        {
          "title": "Reverse current",
          "lines": [
            "Current flowing backwards into a failed generator,",
            "prevented by a reverse-current cut-out or relay."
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
          "title": "Integrated drive generator (IDG)",
          "lines": [
            "A combined constant-speed drive and AC generator in",
            "one unit, delivering constant-frequency power from a",
            "variable-speed engine."
          ]
        },
        {
          "title": "Ram air turbine (RAT)",
          "lines": [
            "An emergency windmill generator deployed into the",
            "airflow when main generation is lost."
          ]
        },
        {
          "title": "Load shedding",
          "lines": [
            "The automatic removal of electrical loads, in a",
            "planned order, to match a reduced generation",
            "capacity."
          ]
        },
        {
          "title": "Constant-speed drive",
          "lines": [
            "The hydromechanical drive that holds a generator at",
            "constant speed as engine speed varies."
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
          "title": "Voltage regulation",
          "lines": [
            "The control of a generator's field or excitation to",
            "hold its output voltage constant under changing",
            "load."
          ]
        },
        {
          "title": "Inverter",
          "lines": [
            "A device converting DC to AC, classically supplying",
            "standby AC from the battery."
          ]
        },
        {
          "title": "Transformer-rectifier unit (TRU)",
          "lines": [
            "A unit that transforms AC voltage and rectifies it",
            "to supply the aircraft's DC system."
          ]
        },
        {
          "title": "Generator control unit",
          "lines": [
            "The unit that regulates a generator and protects it",
            "against overvoltage, overcurrent and other faults."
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
          "title": "Busbar",
          "lines": [
            "A conductor distributing electrical power to a group",
            "of circuits; buses are arranged in a hierarchy for",
            "load management."
          ]
        },
        {
          "title": "Bus tie contactor",
          "lines": [
            "A contactor connecting busbars to reconfigure",
            "distribution when a source fails."
          ]
        },
        {
          "title": "Circuit breaker",
          "lines": [
            "A resettable protective device that opens a circuit",
            "on overcurrent."
          ]
        },
        {
          "title": "Current limiter",
          "lines": [
            "A sacrificial protective device that melts to",
            "protect a high-capacity feeder."
          ]
        }
      ]
    }
  }
};
