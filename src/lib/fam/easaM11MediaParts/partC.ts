// src/lib/fam/easaM11MediaParts/partC.ts
//
// Media das lições dos Módulos 8–11 do curso EASA Module 11
// (easa-m11) que ficam com diagrama: cada lição tem UM diagrama exacto
// desenhado pela casa a partir dos Key terms da própria lição.
// Em dúvida sobre direitos, a imagem não entra (regra da casa) — aqui
// são só diagramas de texto da casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_C: Record<string, Hf1MediaEntry> = {
  '8.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Emergency locator transmitter (ELT)",
          "lines": [
            "A beacon that activates on crash forces or manually,",
            "transmitting on the distress frequencies to guide",
            "rescue."
          ]
        },
        {
          "title": "Life raft",
          "lines": [
            "An inflatable raft with survival equipment, carried",
            "for extended overwater operations."
          ]
        },
        {
          "title": "Protective breathing equipment",
          "lines": [
            "Hood or mask equipment protecting crew from smoke",
            "and fumes while fighting a fire."
          ]
        },
        {
          "title": "Survival equipment",
          "lines": [
            "The contents of raft and survival packs supporting",
            "occupants after a ditching or forced landing."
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
          "title": "Inertia reel",
          "lines": [
            "A reel that allows a harness strap to extend freely",
            "in normal use but locks under rapid deceleration."
          ]
        },
        {
          "title": "Dynamic seat test",
          "lines": [
            "The certification test subjecting a seat and",
            "restraint to crash deceleration pulses (16g class)."
          ]
        },
        {
          "title": "Webbing",
          "lines": [
            "The woven strap material of belts and harnesses,",
            "whose strength depends on undamaged fibres."
          ]
        },
        {
          "title": "Seat attachment",
          "lines": [
            "The fittings locking a seat to the seat tracks,",
            "checked for positive engagement."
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
          "title": "Monument",
          "lines": [
            "A major cabin installation such as a galley,",
            "lavatory or partition, attached to structure as an",
            "approved installation."
          ]
        },
        {
          "title": "Flammability requirements",
          "lines": [
            "The certification burn, smoke and toxicity limits",
            "that all cabin materials must meet."
          ]
        },
        {
          "title": "Galley",
          "lines": [
            "The cabin service centre with ovens, boilers and",
            "chillers, drawing electrical load and water",
            "services."
          ]
        },
        {
          "title": "Cabin layout",
          "lines": [
            "The certified arrangement of seats and monuments",
            "against the exits, on which evacuation approval is",
            "based."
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
          "title": "Barrier net",
          "lines": [
            "The net separating a cargo hold from the adjacent",
            "structure, restraining cargo against forward loads."
          ]
        },
        {
          "title": "Tie-down",
          "lines": [
            "A fitting and strap system securing loose cargo to",
            "the hold floor structure."
          ]
        },
        {
          "title": "Cargo retention",
          "lines": [
            "The equipment and arrangements holding cargo in",
            "position under flight and crash loads."
          ]
        },
        {
          "title": "Airstair",
          "lines": [
            "A self-contained stair integral with an aircraft",
            "door, stowed for flight."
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
          "title": "Continuous-loop detector",
          "lines": [
            "A fire detector in the form of a sensing loop whose",
            "pneumatic or electrical properties change with heat",
            "along its length."
          ]
        },
        {
          "title": "Dual-loop system",
          "lines": [
            "A detection arrangement with two independent loops,",
            "so one loop's failure degrades rather than disables",
            "protection."
          ]
        },
        {
          "title": "Smoke detector",
          "lines": [
            "A detector sensing smoke particles or light",
            "obscuration, used in cargo compartments and",
            "lavatories."
          ]
        },
        {
          "title": "Fire warning",
          "lines": [
            "The highest class of flight-deck warning,",
            "annunciating a detected fire."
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
          "title": "Extinguisher bottle",
          "lines": [
            "The charged pressure vessel of extinguishing agent",
            "serving a fire zone."
          ]
        },
        {
          "title": "Squib",
          "lines": [
            "The electrically fired explosive charge that opens",
            "an extinguisher bottle's discharge."
          ]
        },
        {
          "title": "Fire switch (handle)",
          "lines": [
            "The crew control that isolates a fire zone and",
            "arms/fires its extinguishing."
          ]
        },
        {
          "title": "Two-shot system",
          "lines": [
            "An extinguishing installation providing two",
            "discharges for a zone."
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
          "title": "System test (fire protection)",
          "lines": [
            "The scheduled proving of detection, warning and",
            "firing circuits by the manual's methods, without",
            "discharging a bottle."
          ]
        },
        {
          "title": "Hydrostatic test",
          "lines": [
            "The pressure test of an extinguisher bottle at its",
            "overhaul interval."
          ]
        },
        {
          "title": "Firing circuit continuity",
          "lines": [
            "The electrical integrity of the squib circuit,",
            "checked to prove the bottle would fire on command."
          ]
        },
        {
          "title": "BITE",
          "lines": [
            "Built-in test equipment: the self-monitoring and",
            "fault reporting built into a system."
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
          "title": "Portable fire extinguisher",
          "lines": [
            "A hand-held extinguisher carried in the cabin and",
            "flight deck for fires accessible to the crew."
          ]
        },
        {
          "title": "Class A fire",
          "lines": [
            "A fire in ordinary combustible materials such as",
            "furnishings and paper, suited to water",
            "extinguishing."
          ]
        },
        {
          "title": "Clean agent",
          "lines": [
            "A gaseous extinguishing agent (halon or its",
            "replacements) suitable for electrical and mixed",
            "cabin fires."
          ]
        },
        {
          "title": "Weight check",
          "lines": [
            "The verification of an extinguisher's charge by",
            "comparing its weight with the stamped full weight."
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
          "title": "Primary flight controls",
          "lines": [
            "The ailerons, elevator and rudder (and their",
            "assisting spoilers) that manoeuvre the aircraft",
            "continuously."
          ]
        },
        {
          "title": "Secondary flight controls",
          "lines": [
            "The flaps, slats, spoilers in symmetric roles and",
            "trim systems that configure and trim the aircraft."
          ]
        },
        {
          "title": "Asymmetry protection",
          "lines": [
            "The monitoring that stops a high-lift system if left",
            "and right surfaces disagree in position."
          ]
        },
        {
          "title": "Trim system",
          "lines": [
            "A system adjusting the neutral position of a control",
            "axis (for example the trimmable stabiliser) to",
            "relieve sustained control loads."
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
          "title": "Powered control unit",
          "lines": [
            "A hydraulic actuator whose servo valve meters power",
            "to a ram driving a control surface."
          ]
        },
        {
          "title": "Artificial feel",
          "lines": [
            "A system giving the pilot control forces related to",
            "airspeed and manoeuvre where powered controls",
            "provide none."
          ]
        },
        {
          "title": "Yaw damper",
          "lines": [
            "A system making limited rudder inputs to damp the",
            "Dutch roll oscillation."
          ]
        },
        {
          "title": "Mach trim",
          "lines": [
            "Automatic pitch trim compensation for the nose-down",
            "tendency at high Mach number."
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
          "title": "Fly-by-wire",
          "lines": [
            "A control system in which pilot inputs are signalled",
            "electrically to computers that command the surface",
            "actuators."
          ]
        },
        {
          "title": "Control law",
          "lines": [
            "The programmed relationship between pilot input,",
            "aircraft state and surface command, including",
            "envelope protection."
          ]
        },
        {
          "title": "Normal / alternate / direct law",
          "lines": [
            "The descending levels of fly-by-wire computation as",
            "failures accumulate, ending in a near-direct link."
          ]
        },
        {
          "title": "Envelope protection",
          "lines": [
            "Computer limits preventing the aircraft exceeding",
            "bank, pitch, load, angle of attack or speed limits",
            "in normal law."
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
          "title": "Rigging",
          "lines": [
            "The adjustment of a control system so that travels,",
            "tensions, neutral positions and stops match the",
            "manual's values."
          ]
        },
        {
          "title": "Cable tension",
          "lines": [
            "The tightness of a control cable, set from a chart",
            "corrected for temperature and measured with a",
            "tensiometer."
          ]
        },
        {
          "title": "Rigging pin",
          "lines": [
            "A pin inserted at defined points to lock a control",
            "run in its neutral position during adjustment."
          ]
        },
        {
          "title": "Travel",
          "lines": [
            "The total angular or linear movement of a control",
            "surface between its stops."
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
          "title": "Integral tank",
          "lines": [
            "A fuel tank formed by sealing part of the aircraft's",
            "structure, such as the wing torsion box."
          ]
        },
        {
          "title": "Boost pump",
          "lines": [
            "A submerged electric pump in a tank that supplies",
            "fuel under pressure to the feed system."
          ]
        },
        {
          "title": "Jet (ejector) pump",
          "lines": [
            "A pump with no moving parts that uses motive fuel",
            "flow to move or scavenge fuel."
          ]
        },
        {
          "title": "Vent system",
          "lines": [
            "The tank venting that holds tank pressure near",
            "ambient during fuelling, flight and fuel use."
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
          "title": "Pressure refuelling",
          "lines": [
            "Fuelling through a single panel under bowser",
            "pressure, distributed to the tanks by the refuel",
            "manifold."
          ]
        },
        {
          "title": "High-level shut-off",
          "lines": [
            "The tank device that closes its refuel valve",
            "automatically at the set fuel level, preventing",
            "overfill."
          ]
        },
        {
          "title": "Defuelling",
          "lines": [
            "Removing fuel from the aircraft's tanks, by its",
            "pumps or by suction; the fuel is quarantined until",
            "quality is proved."
          ]
        },
        {
          "title": "Water drain check",
          "lines": [
            "The sampling of fuel from tank low points to detect",
            "water and contamination."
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
          "title": "Capacitance probe",
          "lines": [
            "A tank unit measuring fuel level by the change in",
            "capacitance as fuel replaces air between its plates."
          ]
        },
        {
          "title": "Fuel quantity computer",
          "lines": [
            "The unit that processes probe signals, compensating",
            "for density and attitude, to indicate fuel mass."
          ]
        },
        {
          "title": "Magnetic level indicator (drip stick)",
          "lines": [
            "A manual tank gauge read by withdrawing a stick",
            "until its magnet aligns with the tank float."
          ]
        },
        {
          "title": "Low-pressure warning",
          "lines": [
            "The warning of low boost-pump outlet pressure,",
            "indicating pump failure or an empty pickup."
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
          "title": "Crossfeed",
          "lines": [
            "The valved connection allowing any tank to feed any",
            "engine across the left/right manifolds."
          ]
        },
        {
          "title": "Fuel dumping (jettison)",
          "lines": [
            "The discharge of fuel overboard to reduce weight for",
            "an early landing."
          ]
        },
        {
          "title": "Inert gas generation system",
          "lines": [
            "The ATA 47 system feeding nitrogen-enriched air to",
            "the tanks to hold ullage oxygen below ignition",
            "levels."
          ]
        },
        {
          "title": "Ullage",
          "lines": [
            "The vapour space above the fuel in a tank."
          ]
        }
      ]
    }
  }
};
