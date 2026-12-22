// src/lib/fam/easaM12MediaParts/partA.ts
//
// Media das lições dos Módulos 0–5 do curso EASA Module 12
// (easa-m12) que ficam com diagrama: cada lição tem UM diagrama exacto
// desenhado pela casa a partir dos Key terms da própria lição.
// Em dúvida sobre direitos, a imagem não entra (regra da casa) — aqui
// são só diagramas de texto da casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_A: Record<string, Hf1MediaEntry> = {
  '0.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Module 12",
          "lines": [
            "The Helicopter Aerodynamics, Structures and Systems",
            "module of the Part-66 basic knowledge requirements",
            "in Appendix I."
          ]
        },
        {
          "title": "Rotor",
          "lines": [
            "The rotating wing of the helicopter: the main rotor",
            "lifts and propels the aircraft, and the tail rotor",
            "(or an equivalent device) counters torque."
          ]
        },
        {
          "title": "ATA chapter",
          "lines": [
            "The standard chapter numbering by which aircraft",
            "systems are organised in manuals — for example ATA",
            "67 rotorcraft flight controls, ATA 18 vibration and",
            "noise analysis."
          ]
        },
        {
          "title": "Airframe",
          "lines": [
            "The structure of the helicopter — fuselage,",
            "tailboom, pylons and their attached structure — as",
            "distinct from its engines and rotors."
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
            "requirements, organised in modules, including Module",
            "12."
          ]
        },
        {
          "title": "Regulation (EU) 2023/989",
          "lines": [
            "The implementing regulation that replaced the",
            "Part-66 modules with the current syllabi, including",
            "the current Module 12."
          ]
        },
        {
          "title": "Regulation (EU) 2025/111",
          "lines": [
            "The later amendment on electric, hybrid and non-",
            "conventional aircraft; it created subcategory B1.E",
            "and Module 18 and amended Module 11, but did not",
            "amend Module 12."
          ]
        },
        {
          "title": "AMC1 to Appendix I",
          "lines": [
            "The acceptable means of compliance carrying the",
            "detailed topic list for each sub-module."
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
            "The three course questions attached to each lesson,",
            "checking comprehension of that lesson."
          ]
        },
        {
          "title": "Module 12 bank",
          "lines": [
            "The separate exam-style question set on this site",
            "that rehearses the Part-66 Module 12 examination."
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
            "Appendix I to Part-66 for which a Module 12",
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
            "The Basic Examination Standard, fixing question",
            "form, number, time and pass mark for Part-66 module",
            "examinations."
          ]
        },
        {
          "title": "Multiple-choice question",
          "lines": [
            "An examination question with a set of alternative",
            "answers, of which one is correct."
          ]
        },
        {
          "title": "Pass mark",
          "lines": [
            "The minimum result required to pass a Part-66 module",
            "examination: 75 percent."
          ]
        },
        {
          "title": "Essay question",
          "lines": [
            "A written examination question requiring an ordered",
            "answer in the candidate's own words; retained only",
            "in Module 7, not set in Module 12."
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
          "title": "Rotor disc",
          "lines": [
            "The circular area swept by the rotating blades."
          ]
        },
        {
          "title": "Tip-path plane",
          "lines": [
            "The plane in which the blade tips travel; it tilts",
            "in response to cyclic control."
          ]
        },
        {
          "title": "Flapping",
          "lines": [
            "The up-and-down movement of a blade about its",
            "flapping hinge, in response to lift variations."
          ]
        },
        {
          "title": "Feathering",
          "lines": [
            "Rotation of a blade about its own longitudinal",
            "(pitch-change) axis, varying its pitch angle."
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
          "title": "Torque reaction",
          "lines": [
            "The tendency of the fuselage to rotate opposite to",
            "the main rotor, in reaction to the torque driving",
            "the rotor."
          ]
        },
        {
          "title": "Tail rotor",
          "lines": [
            "A small rotor at the tail whose variable thrust",
            "counters torque and provides yaw control."
          ]
        },
        {
          "title": "Translating tendency",
          "lines": [
            "The sideways drift of the helicopter caused by tail-",
            "rotor thrust, corrected by built-in rigging or mast",
            "tilt."
          ]
        },
        {
          "title": "Anti-torque control",
          "lines": [
            "The pilot's yaw control (pedals) varying the thrust",
            "of the tail rotor or equivalent device."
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
          "title": "Dissymmetry of lift",
          "lines": [
            "The unequal lift between the advancing and",
            "retreating sides of the disc in forward flight,",
            "compensated by blade flapping."
          ]
        },
        {
          "title": "Advancing blade",
          "lines": [
            "The blade moving forward into the relative airflow,",
            "experiencing rotational speed plus flight speed."
          ]
        },
        {
          "title": "Retreating blade",
          "lines": [
            "The blade moving rearward, experiencing rotational",
            "speed minus flight speed, working at higher angles",
            "of attack."
          ]
        },
        {
          "title": "Blade tip stall",
          "lines": [
            "Stalling of the retreating blade's tip region when",
            "its angle of attack exceeds the stalling angle — the",
            "practical forward-speed limit of the rotor."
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
          "title": "Vortex ring state",
          "lines": [
            "The condition in which a descending rotor",
            "recirculates its own downwash, producing buffet and",
            "a high sink rate that added power worsens; also",
            "called power settling / settling with power."
          ]
        },
        {
          "title": "Overpitching",
          "lines": [
            "Demanding more collective pitch than the power",
            "available can sustain, dragging rotor rpm down."
          ]
        },
        {
          "title": "Autorotation",
          "lines": [
            "The state in which the rotor is driven by upward",
            "airflow through the disc, without engine power,",
            "allowing a controlled descent and landing."
          ]
        },
        {
          "title": "Ground effect",
          "lines": [
            "The improvement in rotor efficiency near the ground",
            "(within about one rotor diameter), where restricted",
            "downwash reduces induced flow and power required."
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
          "title": "Cyclic control",
          "lines": [
            "The control that tilts the rotor disc (and so the",
            "thrust vector) to move the helicopter horizontally."
          ]
        },
        {
          "title": "Collective control",
          "lines": [
            "The control that changes the pitch of all main-rotor",
            "blades together, varying total rotor thrust."
          ]
        },
        {
          "title": "Swashplate",
          "lines": [
            "The two-star device (fixed and rotating, joined by a",
            "bearing) that transmits cockpit inputs to the",
            "rotating pitch links."
          ]
        },
        {
          "title": "Pitch link",
          "lines": [
            "The rod connecting the rotating star of the",
            "swashplate to a blade's pitch horn, setting that",
            "blade's pitch."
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
          "title": "Anti-torque control",
          "lines": [
            "The yaw control system — pedals acting on the tail",
            "rotor, bleed-air thruster or differential rotor",
            "thrust — that counters main-rotor torque."
          ]
        },
        {
          "title": "Jet thruster",
          "lines": [
            "The rotating nozzle at the end of a NOTAR tailboom",
            "whose directed jet provides pedal-controlled yaw",
            "force."
          ]
        },
        {
          "title": "Differential collective",
          "lines": [
            "Yaw control in tandem/coaxial helicopters, obtained",
            "by unbalancing the torque of the two rotors."
          ]
        },
        {
          "title": "Tail-rotor pitch change",
          "lines": [
            "The mechanism (spider, links and bearings) that",
            "varies all tail-rotor blade pitches together under",
            "the pedals."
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
          "title": "Main-rotor head",
          "lines": [
            "The hub assembly that drives the blades and provides",
            "their flapping, feathering and lead-lag freedoms."
          ]
        },
        {
          "title": "Blade damper",
          "lines": [
            "A hydraulic or elastomeric unit controlling lead-lag",
            "movement of a blade, preventing damaging resonance."
          ]
        },
        {
          "title": "Fully articulated head",
          "lines": [
            "A rotor head giving each blade its own flap, lead-",
            "lag and feathering hinges or bearings."
          ]
        },
        {
          "title": "Teetering head",
          "lines": [
            "A two-blade head in which the blades seesaw on a",
            "single central bolt, with underslinging to manage",
            "Coriolis effects."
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
          "title": "Trim control",
          "lines": [
            "Systems that relieve steady control forces or hold a",
            "control position — force trim, magnetic brakes and",
            "trim actuators on helicopters."
          ]
        },
        {
          "title": "Adjustable stabiliser",
          "lines": [
            "A tailplane whose incidence is varied (by the pilot",
            "or automatically) to manage fuselage attitude and",
            "download across the flight envelope."
          ]
        },
        {
          "title": "Artificial feel",
          "lines": [
            "Devices (springs, bob-weights, feel actuators)",
            "giving graded control force and centring in power-",
            "boosted control systems."
          ]
        },
        {
          "title": "Fly-by-wire",
          "lines": [
            "A control system in which pilot inputs are",
            "transmitted electrically to computers/actuators",
            "rather than by mechanical linkage."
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
          "title": "Tracking",
          "lines": [
            "The condition (and the task of achieving it) in",
            "which all blades fly in the same tip-path plane."
          ]
        },
        {
          "title": "Out of track",
          "lines": [
            "The state of a blade flying above or below the",
            "common tip-path plane, producing once-per-revolution",
            "vibration."
          ]
        },
        {
          "title": "Pitch-link adjustment",
          "lines": [
            "The fine length adjustment of a blade's pitch link",
            "used to bring that blade into track."
          ]
        },
        {
          "title": "Rotor alignment",
          "lines": [
            "The static setting of mast, head and control",
            "geometry to approved data before dynamic tracking",
            "and balancing."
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
          "title": "Static balancing",
          "lines": [
            "Balancing a blade or assembly at rest so its mass",
            "distribution matches the approved master values."
          ]
        },
        {
          "title": "Dynamic balancing",
          "lines": [
            "Balancing a rotating system in motion, using",
            "measured vibration to place correction weights or",
            "adjustments."
          ]
        },
        {
          "title": "Once-per-revolution (1/rev)",
          "lines": [
            "Vibration occurring once per rotor revolution — the",
            "frequency family of track and balance faults."
          ]
        },
        {
          "title": "Polar solution",
          "lines": [
            "The computed weight-and-angle correction derived",
            "from measured vibration amplitude and phase."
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
          "title": "Vibration spectrum",
          "lines": [
            "The breakdown of measured vibration into its",
            "frequency orders, identifying which rotating source",
            "produces which level."
          ]
        },
        {
          "title": "HUMS",
          "lines": [
            "Health and usage monitoring system: the on-board",
            "system that records vibration and usage data for",
            "trending and diagnosis (also met in 12.7.1)."
          ]
        },
        {
          "title": "Pendulum (bifilar) absorber",
          "lines": [
            "A hub-mounted tuned mass device that absorbs",
            "vibration at a selected per-rev order."
          ]
        },
        {
          "title": "Active vibration control",
          "lines": [
            "A system that senses vibration and drives actuators",
            "in anti-phase to cancel it at the airframe."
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
          "title": "Ground resonance",
          "lines": [
            "A self-excited mechanical oscillation on the ground",
            "in which blade lead-lag motion couples with the",
            "airframe rocking on its gear, capable of destroying",
            "the helicopter."
          ]
        },
        {
          "title": "Lead-lag motion",
          "lines": [
            "The fore-and-aft swinging of blades in the plane of",
            "rotation (hunting), central to ground resonance."
          ]
        },
        {
          "title": "Oleo",
          "lines": [
            "The pneumatic/hydraulic shock-absorbing strut of the",
            "landing gear, whose pressure and extension set gear",
            "stiffness and damping."
          ]
        },
        {
          "title": "Natural frequency",
          "lines": [
            "The frequency at which a structure or system",
            "oscillates freely; resonance occurs when an exciting",
            "frequency coincides with it."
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
          "title": "Main gearbox (MGB)",
          "lines": [
            "The principal reduction gearbox that combines engine",
            "inputs and drives the main-rotor mast at rotor",
            "speed, also driving accessories and the tail-rotor",
            "line."
          ]
        },
        {
          "title": "Planetary stage",
          "lines": [
            "An epicyclic gear arrangement (sun, planet and ring",
            "gears) giving large reduction in a compact, coaxial",
            "stage — typical of the MGB final drive."
          ]
        },
        {
          "title": "Chip detector",
          "lines": [
            "A magnetic plug or electric sensor in a gearbox oil",
            "system that collects or signals metallic debris as",
            "an early failure warning."
          ]
        },
        {
          "title": "Tail-rotor gearbox",
          "lines": [
            "The final gearbox turning the drive line to the tail",
            "rotor at its required angle and speed."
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
          "title": "Clutch",
          "lines": [
            "The device that progressively engages engine drive",
            "to the rotor, allowing unloaded starting and smooth",
            "take-up."
          ]
        },
        {
          "title": "Freewheel unit",
          "lines": [
            "A one-way (sprag or roller) clutch that transmits",
            "drive from engine to rotor but lets the rotor",
            "overrun the engine — the enabling device of",
            "autorotation."
          ]
        },
        {
          "title": "Sprag",
          "lines": [
            "A shaped element that wedges to lock a one-way",
            "clutch in the drive direction and rolls free in",
            "overrun."
          ]
        },
        {
          "title": "Rotor brake",
          "lines": [
            "A brake, usually acting on the transmission or a",
            "high-speed shaft, that stops and holds the rotor",
            "after shutdown."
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
          "title": "Tail-rotor drive shaft",
          "lines": [
            "The shaft line transmitting drive from the main",
            "gearbox along the tailboom to the tail-rotor",
            "gearbox."
          ]
        },
        {
          "title": "Flexible coupling",
          "lines": [
            "A joint in the shaft line allowing small",
            "angular/axial movement while transmitting full",
            "torque, accommodating boom flexure."
          ]
        },
        {
          "title": "Bearing hanger",
          "lines": [
            "A support bracket carrying a shaft-line bearing at",
            "intervals along the tailboom."
          ]
        },
        {
          "title": "Shaft vibration damper",
          "lines": [
            "A device fitted to the drive line to control shaft",
            "whirl and transmitted vibration."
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
          "title": "Torque indication",
          "lines": [
            "The cockpit/system measure of power being",
            "transmitted to the rotor, limited by the",
            "transmission's approved maximum."
          ]
        },
        {
          "title": "Overhaul period",
          "lines": [
            "The approved interval after which a gearbox or",
            "component must be removed for overhaul."
          ]
        },
        {
          "title": "Magnetic plug inspection",
          "lines": [
            "The scheduled examination of magnetic drain/chip",
            "plugs, with findings identified and recorded as",
            "condition evidence."
          ]
        },
        {
          "title": "Transmission limit",
          "lines": [
            "An approved maximum (torque, temperature, rpm) for",
            "the drive system that must not be exceeded."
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
          "title": "Primary structure",
          "lines": [
            "Structure whose failure would have catastrophic",
            "effect on the aircraft."
          ]
        },
        {
          "title": "Fail-safe",
          "lines": [
            "A design philosophy in which the structure retains",
            "required strength after the failure of a single",
            "element, through alternate load paths."
          ]
        },
        {
          "title": "Damage tolerance",
          "lines": [
            "A design philosophy assuming initial damage that",
            "grows predictably and is detected by inspection",
            "before reaching critical size."
          ]
        },
        {
          "title": "Hoop stress",
          "lines": [
            "The circumferential stress in a cylindrical pressure",
            "vessel or duct wall, proportional to pressure and",
            "radius."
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
          "title": "Stressed skin",
          "lines": [
            "Construction in which the skin carries a major share",
            "of the structural loads, stiffened by frames and",
            "stringers."
          ]
        },
        {
          "title": "Longeron",
          "lines": [
            "A principal longitudinal member of the fuselage",
            "structure, carrying bending loads along the shell."
          ]
        },
        {
          "title": "Doubler",
          "lines": [
            "A reinforcing plate added over a structural area to",
            "restore or increase strength."
          ]
        },
        {
          "title": "Firewall",
          "lines": [
            "A fire-resistant bulkhead isolating an engine",
            "compartment from the rest of the airframe."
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
          "title": "Bonding",
          "lines": [
            "Joining structure with adhesive across an area;",
            "strength depends on controlled surface preparation",
            "and cure."
          ]
        },
        {
          "title": "Anodising",
          "lines": [
            "An electrochemical surface treatment forming a",
            "protective oxide film on aluminium alloys, usually",
            "under paint."
          ]
        },
        {
          "title": "Chromating",
          "lines": [
            "A chemical conversion coating giving corrosion",
            "protection and paint adhesion on aluminium."
          ]
        },
        {
          "title": "Riveting",
          "lines": [
            "Joining with permanently deformed rivets — the",
            "classic light-structure joint, inspected by head",
            "form and condition."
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
          "title": "Datum",
          "lines": [
            "The reference plane or point from which structural",
            "measurements and stations are taken."
          ]
        },
        {
          "title": "Alignment check",
          "lines": [
            "Measurement proving that structure and installed",
            "systems sit at their designed positions relative to",
            "the datums."
          ]
        },
        {
          "title": "Symmetry check",
          "lines": [
            "Comparison of corresponding measurements on both",
            "sides of the airframe to detect distortion."
          ]
        },
        {
          "title": "Levelling",
          "lines": [
            "Placing the aircraft in its reference attitude using",
            "levelling points, as the basis for measurement."
          ]
        }
      ]
    }
  }
};
