// src/lib/fam/easaM11MediaParts/partA.ts
//
// Media das lições dos Módulos 0–3 do curso EASA Module 11
// (easa-m11) que ficam com diagrama: cada lição tem UM diagrama exacto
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
          "title": "Module 11",
          "lines": [
            "The Aeroplane Aerodynamics, Structures and Systems",
            "module of the Part-66 basic knowledge requirements",
            "in Appendix I."
          ]
        },
        {
          "title": "11A / 11B / 11C",
          "lines": [
            "The everyday names of the Module 11 variants: 11A",
            "turbine aeroplanes (A1, B1.1), 11B piston aeroplanes",
            "(A2, B1.2), 11C light piston aeroplanes (B3)."
          ]
        },
        {
          "title": "ATA chapter",
          "lines": [
            "The standard chapter numbering of the Air Transport",
            "Association specification by which aircraft systems",
            "are organised in manuals — for example ATA 27 flight",
            "controls, ATA 32 landing gear."
          ]
        },
        {
          "title": "Airframe",
          "lines": [
            "The structure of the aircraft — fuselage, wings,",
            "tail and their attached structure — as distinct from",
            "its engines."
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
            "11."
          ]
        },
        {
          "title": "Regulation (EU) 2023/989",
          "lines": [
            "The implementing regulation that replaced the",
            "Part-66 modules with the current syllabi, including",
            "the current Module 11."
          ]
        },
        {
          "title": "Regulation (EU) 2025/111",
          "lines": [
            "The later amendment that replaced the Module 11",
            "title row and the 11.8 and 11.10 rows, created",
            "subcategory B1.E and Module 18, applicable from 13",
            "February 2026."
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
          "title": "Module 11 bank",
          "lines": [
            "The separate exam-style question set on this site",
            "that rehearses the Part-66 Module 11 examination."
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
            "Appendix I to Part-66 for which a Module 11",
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
            "in Module 7, not set in Module 11."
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
          "title": "Longitudinal axis",
          "lines": [
            "The axis running nose to tail through the centre of",
            "gravity; rotation around it is roll, controlled by",
            "the ailerons."
          ]
        },
        {
          "title": "Lateral axis",
          "lines": [
            "The axis running wingtip to wingtip; rotation around",
            "it is pitch, controlled by the elevator."
          ]
        },
        {
          "title": "Vertical (normal) axis",
          "lines": [
            "The axis running vertically through the centre of",
            "gravity; rotation around it is yaw, controlled by",
            "the rudder."
          ]
        },
        {
          "title": "Adverse yaw",
          "lines": [
            "The yaw away from a turn caused by the extra drag of",
            "the down-going aileron, countered by differential",
            "travel or rudder coupling."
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
          "title": "Slat",
          "lines": [
            "A movable leading-edge aerofoil that opens a slot",
            "and delays stall to a higher angle of attack."
          ]
        },
        {
          "title": "Slot",
          "lines": [
            "The gap between a slat and the wing (or within a",
            "slotted flap) that ducts energised air over the",
            "upper surface."
          ]
        },
        {
          "title": "Fowler flap",
          "lines": [
            "A trailing-edge flap that moves aft as well as down,",
            "increasing wing area and opening slots — the",
            "greatest lift increase of the common flap types."
          ]
        },
        {
          "title": "Lift augmentation",
          "lines": [
            "The use of leading- and trailing-edge devices to",
            "increase the wing's maximum lift at low speed."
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
          "title": "Spoiler",
          "lines": [
            "A panel on the wing's upper surface that rises to",
            "spoil the airflow, reducing lift and increasing",
            "drag."
          ]
        },
        {
          "title": "Lift dumper (ground spoiler)",
          "lines": [
            "A spoiler deployed on touchdown to destroy lift so",
            "the aircraft's weight settles onto the wheels and",
            "the brakes become effective."
          ]
        },
        {
          "title": "Speed brake",
          "lines": [
            "A device whose purpose is to increase drag in",
            "flight, to descend or decelerate without gaining",
            "speed."
          ]
        },
        {
          "title": "Roll spoiler",
          "lines": [
            "A spoiler used asymmetrically to assist or replace",
            "the ailerons in roll control."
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
          "title": "Servo tab",
          "lines": [
            "A tab moved directly by the pilot's control, whose",
            "aerodynamic force then moves the main control",
            "surface."
          ]
        },
        {
          "title": "Spring tab",
          "lines": [
            "A servo tab with a spring in the linkage, giving",
            "direct control at low speed and tab assistance as",
            "air loads grow."
          ]
        },
        {
          "title": "Mass balance",
          "lines": [
            "Weight fitted ahead of a control surface's hinge",
            "line to place its centre of gravity at or ahead of",
            "the hinge and prevent flutter."
          ]
        },
        {
          "title": "Flutter",
          "lines": [
            "A violent self-excited oscillation of a structure in",
            "airflow, capable of destroying a control surface in",
            "seconds."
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
            "Structure whose failure would have catastrophic",
            "consequences for the aircraft."
          ]
        },
        {
          "title": "Fail-safe",
          "lines": [
            "A design philosophy providing multiple load paths so",
            "the structure survives the failure of one element",
            "until it is found at inspection."
          ]
        },
        {
          "title": "Safe-life",
          "lines": [
            "A design philosophy giving a component a finite,",
            "factored life at the end of which it is retired",
            "regardless of apparent condition."
          ]
        },
        {
          "title": "Damage tolerance",
          "lines": [
            "A design philosophy assuming cracks may exist,",
            "designed and inspected so cracks are detected long",
            "before reaching critical size."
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
            "A numbered position on the airframe measured from a",
            "fixed datum, used to locate structure and damage",
            "precisely."
          ]
        },
        {
          "title": "Zone",
          "lines": [
            "A defined division of the aircraft used by",
            "inspection programmes to allocate access and tasks."
          ]
        },
        {
          "title": "Stress",
          "lines": [
            "Load per unit area applied to a material."
          ]
        },
        {
          "title": "Strain",
          "lines": [
            "The deformation produced in a material by stress."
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
          "title": "Stressed skin (semi-monocoque)",
          "lines": [
            "Construction in which the skin carries a large share",
            "of the loads, working together with frames and",
            "stringers."
          ]
        },
        {
          "title": "Stringer",
          "lines": [
            "A lengthwise stiffening member that supports the",
            "skin against buckling and shares bending loads."
          ]
        },
        {
          "title": "Longeron",
          "lines": [
            "A principal lengthwise member of the fuselage",
            "structure, heavier than a stringer."
          ]
        },
        {
          "title": "Bulkhead",
          "lines": [
            "A major transverse frame closing a compartment or",
            "carrying concentrated loads such as pressurisation",
            "end-loads."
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
          "title": "Structural fastener",
          "lines": [
            "A rivet or bolt that forms part of a primary load",
            "path across a structural joint."
          ]
        },
        {
          "title": "Special fastener",
          "lines": [
            "A fastener designed for a particular structural need",
            "— blind access, high strength, or repeated removal."
          ]
        },
        {
          "title": "Faying surface",
          "lines": [
            "The mating face between two parts in a joint,",
            "protected and sealed against moisture ingress and",
            "corrosion."
          ]
        },
        {
          "title": "Surface protection",
          "lines": [
            "The specified coating system — conversion coat,",
            "primer, topcoat and sealant — that protects",
            "structure from corrosion."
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
          "title": "Pressure vessel",
          "lines": [
            "A structure, such as a pressurised fuselage,",
            "designed to contain a pressure differential across",
            "its shell."
          ]
        },
        {
          "title": "Hoop stress",
          "lines": [
            "The circumferential stress in a pressure shell",
            "caused by the pressure differential, carried by skin",
            "and frames."
          ]
        },
        {
          "title": "Doubler",
          "lines": [
            "An additional layer of material fitted over a skin",
            "to reinforce a cut-out or highly loaded area."
          ]
        },
        {
          "title": "Seat track",
          "lines": [
            "The lengthwise rail in the cabin floor, anchored to",
            "primary structure, to which seats are attached."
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
          "title": "Plug-type door",
          "lines": [
            "A door larger than its opening that seats against",
            "internal stops, so cabin pressure forces it tighter",
            "shut."
          ]
        },
        {
          "title": "Latch",
          "lines": [
            "The mechanism that holds a door closed; on non-plug",
            "doors it carries the pressure loads."
          ]
        },
        {
          "title": "Door warning system",
          "lines": [
            "The sensing and indication system that warns the",
            "crew if a door is not fully closed, latched and",
            "locked."
          ]
        },
        {
          "title": "Escape slide",
          "lines": [
            "An inflatable slide, packed in or near the door,",
            "that deploys for emergency evacuation when the door",
            "is opened armed."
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
          "title": "Cabin window assembly",
          "lines": [
            "A multi-pane window in a reinforced frame; the outer",
            "pane carries the pressure load."
          ]
        },
        {
          "title": "Laminated windshield",
          "lines": [
            "A windshield panel of bonded layers with an",
            "interlayer, giving fail-safe behaviour and carrying",
            "the heating element."
          ]
        },
        {
          "title": "Crazing",
          "lines": [
            "A network of fine surface cracks in acrylic, often",
            "caused by unsuitable solvents or stress."
          ]
        },
        {
          "title": "Delamination",
          "lines": [
            "Separation of the bonded layers of a laminated",
            "panel, reducing its strength and clarity."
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
          "title": "Unit load device (ULD)",
          "lines": [
            "A container or pallet built to a standard profile,",
            "locked to the cargo floor by the loading system."
          ]
        },
        {
          "title": "Cargo restraint",
          "lines": [
            "The locks, guides, nets and barriers that hold cargo",
            "against flight and crash loads in every direction."
          ]
        },
        {
          "title": "Powered drive unit",
          "lines": [
            "A powered roller in the cargo floor that moves",
            "containers and pallets within the hold."
          ]
        },
        {
          "title": "Tow release",
          "lines": [
            "The mechanism at the tug's rear fuselage that holds",
            "and releases the glider tow rope, operable under",
            "load."
          ]
        }
      ]
    }
  }
};
