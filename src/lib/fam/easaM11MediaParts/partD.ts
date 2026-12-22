// src/lib/fam/easaM11MediaParts/partD.ts
//
// Media das lições dos Módulos 12–15 do curso EASA Module 11
// (easa-m11) que ficam com diagrama: cada lição tem UM diagrama exacto
// desenhado pela casa a partir dos Key terms da própria lição.
// Em dúvida sobre direitos, a imagem não entra (regra da casa) — aqui
// são só diagramas de texto da casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_D: Record<string, Hf1MediaEntry> = {
  '12.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Phosphate-ester fluid",
          "lines": [
            "The fire-resistant hydraulic fluid of modern",
            "transport aircraft, demanding compatible seals and",
            "careful handling."
          ]
        },
        {
          "title": "Reservoir",
          "lines": [
            "The tank holding hydraulic fluid, pressurised to",
            "feed the pumps and fitted with quantity indication",
            "and standpipes."
          ]
        },
        {
          "title": "Accumulator",
          "lines": [
            "A gas-charged vessel storing hydraulic pressure",
            "energy for damping and emergency services such as",
            "brakes."
          ]
        },
        {
          "title": "Standpipe",
          "lines": [
            "A raised outlet in a reservoir reserving fluid for",
            "an emergency pump when the level falls."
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
          "title": "Variable-displacement pump",
          "lines": [
            "A pump that varies its output to match demand while",
            "holding system pressure constant."
          ]
        },
        {
          "title": "Power transfer unit (PTU)",
          "lines": [
            "A motor-pump pair transferring power between",
            "hydraulic systems without transferring fluid."
          ]
        },
        {
          "title": "Priority valve",
          "lines": [
            "A valve that restricts supply to non-essential",
            "services to preserve pressure for essential ones."
          ]
        },
        {
          "title": "Relief valve",
          "lines": [
            "A valve limiting system pressure by returning fluid",
            "to the reservoir at a set pressure."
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
          "title": "Air-driven pump",
          "lines": [
            "A hydraulic pump powered by bleed air, independent",
            "of engine-driven and electric pumps."
          ]
        },
        {
          "title": "Ram air turbine (hydraulic)",
          "lines": [
            "The emergency turbine driving a hydraulic pump to",
            "keep primary flight controls powered."
          ]
        },
        {
          "title": "Filter clogging indicator",
          "lines": [
            "A device showing that a filter element is bypassing",
            "due to contamination."
          ]
        },
        {
          "title": "Fluid cleanliness",
          "lines": [
            "The control of particulate contamination in",
            "hydraulic fluid and components, essential at fine",
            "clearances."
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
          "title": "Actuator (jack)",
          "lines": [
            "A hydraulic cylinder converting pressure into linear",
            "force and movement."
          ]
        },
        {
          "title": "Servo valve",
          "lines": [
            "The valve metering hydraulic power to an actuator in",
            "proportion to an input signal."
          ]
        },
        {
          "title": "Dynamic seal",
          "lines": [
            "A seal at a moving interface, such as a piston rod,",
            "sealing under relative motion."
          ]
        },
        {
          "title": "Internal bypass (actuator)",
          "lines": [
            "Leakage past an actuator's piston seals, causing",
            "creep under load."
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
          "title": "Supercooled droplet",
          "lines": [
            "A cloud droplet remaining liquid below 0 °C,",
            "freezing on impact with the airframe."
          ]
        },
        {
          "title": "Rime ice",
          "lines": [
            "Milky, brittle ice formed by instant freezing of",
            "small supercooled droplets."
          ]
        },
        {
          "title": "Clear (glaze) ice",
          "lines": [
            "Dense, transparent ice formed when larger droplets",
            "flow back before freezing; heavy and tenacious."
          ]
        },
        {
          "title": "Ice detector",
          "lines": [
            "A sensor that detects ice accretion and annunciates",
            "icing to the crew."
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
          "title": "Pneumatic boot",
          "lines": [
            "A rubber leading-edge chamber inflated in sequence",
            "to crack and shed accreted ice."
          ]
        },
        {
          "title": "Distributor valve",
          "lines": [
            "The valve sequencing boot inflation and vacuum hold",
            "in a pneumatic de-icing system."
          ]
        },
        {
          "title": "Holdover time",
          "lines": [
            "The estimated time an anti-icing fluid protects a",
            "surface before re-inspection or re-treatment is",
            "required."
          ]
        },
        {
          "title": "Clean aircraft concept",
          "lines": [
            "The rule that an aircraft must not take off with",
            "contamination adhering to its critical surfaces."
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
          "title": "Thermal anti-icing",
          "lines": [
            "Continuous heating of leading edges and intakes with",
            "bleed air to prevent ice forming."
          ]
        },
        {
          "title": "Piccolo tube",
          "lines": [
            "A duct inside a leading edge with holes jetting hot",
            "air against the inner skin."
          ]
        },
        {
          "title": "Weeping wing",
          "lines": [
            "A fluid anti-icing system pumping fluid through a",
            "porous leading-edge panel over the surface."
          ]
        },
        {
          "title": "Anti-icing fluid (in-flight)",
          "lines": [
            "The fluid distributed by a weeping-wing system to",
            "prevent accretion for a limited endurance."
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
          "title": "Windshield wiper system",
          "lines": [
            "The motor-driven wiper clearing each pilot's panel,",
            "with speed selection and a parked position."
          ]
        },
        {
          "title": "Rain repellent",
          "lines": [
            "A fluid applied to the windshield causing rain to",
            "bead and blow clear."
          ]
        },
        {
          "title": "Hydrophobic coating",
          "lines": [
            "A permanent water-repellent coating applied to",
            "windshield panels and renewed in maintenance."
          ]
        },
        {
          "title": "Park position",
          "lines": [
            "The stowed position of a wiper blade, clear of the",
            "airflow and the pilot's view."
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
          "title": "Oleo-pneumatic strut",
          "lines": [
            "A shock strut absorbing energy by oil metered",
            "through an orifice compressing a gas charge."
          ]
        },
        {
          "title": "Torque links",
          "lines": [
            "The hinged links keeping a strut's piston aligned",
            "with its barrel while allowing it to stroke."
          ]
        },
        {
          "title": "Fusible plug",
          "lines": [
            "A wheel plug that melts at a set temperature to",
            "deflate the tyre safely before it can burst."
          ]
        },
        {
          "title": "Carbon brake",
          "lines": [
            "A brake whose disc pack is carbon composite, light",
            "and heat-tolerant, with its own wear and oxidation",
            "care."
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
            "The locking mechanism holding a gear leg extended,",
            "usually over-centre geometry with lock links."
          ]
        },
        {
          "title": "Uplock",
          "lines": [
            "The lock holding a retracted gear in its bay."
          ]
        },
        {
          "title": "Free-fall extension",
          "lines": [
            "Emergency extension in which released gears fall",
            "into downlock under gravity and air loads."
          ]
        },
        {
          "title": "Gear warning",
          "lines": [
            "The horn and indications warning that the aircraft",
            "is landing-configured with a gear not down and",
            "locked."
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
          "title": "Weight-on-wheels (squat) switch",
          "lines": [
            "A switch or sensor operated by gear strut",
            "compression, signalling that the aircraft is on the",
            "ground."
          ]
        },
        {
          "title": "Air-ground logic",
          "lines": [
            "The voted determination of the aircraft's state —",
            "air or ground — distributed to many systems."
          ]
        },
        {
          "title": "Proximity sensor",
          "lines": [
            "A non-contact sensor detecting a target's position,",
            "used for gear and air-ground sensing."
          ]
        },
        {
          "title": "Ground spoiler interlock",
          "lines": [
            "The prevention of ground spoiler deployment unless",
            "the air-ground logic confirms the ground state."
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
          "title": "Tail skid",
          "lines": [
            "A sacrificial shoe or bumper at the aft fuselage",
            "that contacts the runway first in a tail strike."
          ]
        },
        {
          "title": "Tail strike",
          "lines": [
            "Contact of the aft fuselage with the runway during",
            "rotation or landing."
          ]
        },
        {
          "title": "Tail strike indication",
          "lines": [
            "The flight-deck indication that a tail strike has",
            "occurred, triggering structural inspection."
          ]
        },
        {
          "title": "Crushable cartridge",
          "lines": [
            "A sacrificial element in a tail skid designed to",
            "absorb a strike by deforming."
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
            "The position lights: red (port/left), green",
            "(starboard/right) and white (tail), marking the",
            "aircraft's extent and orientation."
          ]
        },
        {
          "title": "Anti-collision beacon",
          "lines": [
            "The red rotating or flashing light signalling",
            "engines running or aircraft movement."
          ]
        },
        {
          "title": "Strobe light",
          "lines": [
            "A high-intensity flashing white light at wingtips",
            "and tail for collision avoidance."
          ]
        },
        {
          "title": "Landing light",
          "lines": [
            "A high-intensity fixed or retractable light",
            "illuminating the runway for landing."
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
          "title": "Passenger service unit",
          "lines": [
            "The overhead unit at each seat row with reading",
            "lights, gaspers, oxygen masks and signs."
          ]
        },
        {
          "title": "Cabin signs",
          "lines": [
            "The illuminated regulatory signs — seat belts and",
            "others — controlled by the crew."
          ]
        },
        {
          "title": "Integral lighting",
          "lines": [
            "Instrument lighting built into the instrument or",
            "panel itself."
          ]
        },
        {
          "title": "Dome light",
          "lines": [
            "The cockpit overhead flood light for general",
            "illumination."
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
            "The independent lighting system guiding evacuation",
            "when main power fails: exits, paths and slides."
          ]
        },
        {
          "title": "Floor proximity marking",
          "lines": [
            "The low-level escape path marking guiding occupants",
            "beneath smoke to the exits."
          ]
        },
        {
          "title": "Photoluminescent marking",
          "lines": [
            "Escape path marking that stores light from cabin",
            "lighting and glows without power."
          ]
        },
        {
          "title": "Exit locator",
          "lines": [
            "The sign marking the position of an exit so it can",
            "be found in smoke or darkness."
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
          "title": "MEL (minimum equipment list)",
          "lines": [
            "The approved list of equipment that may be",
            "unserviceable for flight, with conditions."
          ]
        },
        {
          "title": "Lighting control panel",
          "lines": [
            "The flight-deck panel controlling exterior lights,",
            "with their interlocks."
          ]
        },
        {
          "title": "Flash rate",
          "lines": [
            "The frequency of strobe or beacon flashing, a",
            "checkable parameter of the unit."
          ]
        },
        {
          "title": "Alignment (landing light)",
          "lines": [
            "The aiming of a landing or taxi light to its",
            "specified pattern."
          ]
        }
      ]
    }
  }
};
