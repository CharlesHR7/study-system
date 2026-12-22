// src/lib/fam/easaM7MediaParts/partE.ts
//
// Media das lições dos Módulos 16, 17, 18 e 19 do curso EASA Module 7
// (easa-m7) que ficam com diagrama: cada lição tem UM diagrama exacto
// desenhado pela casa a partir dos Key terms da própria lição.
// Em dúvida sobre direitos, a imagem não entra (regra da casa) — aqui
// são só diagramas de texto da casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_E: Record<string, Hf1MediaEntry> = {
  '16.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Additive manufacturing",
          "lines": [
            "building a part layer by layer from a digital model,",
            "depositing material only where the finished part needs it"
          ]
        },
        {
          "title": "Powder bed fusion",
          "lines": [
            "an additive process in which a laser or electron beam",
            "selectively melts layers of metal powder on a build plate"
          ]
        },
        {
          "title": "Directed energy deposition",
          "lines": [
            "an additive process in which powder or wire is fed",
            "into a melt pool as the deposition head moves"
          ]
        },
        {
          "title": "Material extrusion",
          "lines": [
            "an additive process in which heated polymer filament",
            "is laid down in beads through a nozzle"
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
          "title": "Anisotropy",
          "lines": [
            "mechanical properties that differ with the direction of loading;",
            "in additive parts the cross-layer direction is typically weakest"
          ]
        },
        {
          "title": "Porosity",
          "lines": [
            "microscopic voids left within the material where tracks",
            "or layers failed to fuse completely; each is a fatigue initiation site"
          ]
        },
        {
          "title": "Residual stress",
          "lines": [
            "stress locked into a part by the repeated melting",
            "and constrained cooling of its layers"
          ]
        },
        {
          "title": "Build orientation",
          "lines": [
            "the direction a part stands in the machine during the build,",
            "chosen so service loads run in the strong directions"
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
          "title": "Computed tomography (CT)",
          "lines": [
            "X-ray scanning that reconstructs a part in three dimensions,",
            "revealing internal porosity, inclusions and unfused regions"
          ]
        },
        {
          "title": "Witness coupon",
          "lines": [
            "a test piece built in the same run, from the same feedstock",
            "and parameters, destructively tested as the parts' representative"
          ]
        },
        {
          "title": "Dimensional inspection",
          "lines": [
            "verification of a part's geometry, by measuring machine",
            "or scanning, against its digital definition"
          ]
        },
        {
          "title": "Traceability",
          "lines": [
            "the unbroken record linking a part to its feedstock batch,",
            "machine, build parameters and inspection evidence"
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
          "title": "Lack of fusion",
          "lines": [
            "flat, crack-like internal voids where the melt pool failed",
            "to bond a track or layer to the material beneath"
          ]
        },
        {
          "title": "Delamination",
          "lines": [
            "gross separation between layers of a build,",
            "visible at the surface and fatal to the part"
          ]
        },
        {
          "title": "Warping",
          "lines": [
            "distortion of a part during or after the build as residual",
            "stresses overcome its stiffness or its supports"
          ]
        },
        {
          "title": "Contaminated powder",
          "lines": [
            "feedstock mixed between alloys, carrying moisture or oxide,",
            "or re-used beyond its qualified life"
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
          "title": "Datum",
          "lines": [
            "the manufacturer's fixed reference plane from which",
            "all arms (stations) on the aircraft are measured"
          ]
        },
        {
          "title": "Arm",
          "lines": [
            "the distance of an item from the datum,",
            "used to calculate its moment"
          ]
        },
        {
          "title": "Moment",
          "lines": [
            "weight multiplied by arm; the item's turning",
            "effect about the centre of gravity"
          ]
        },
        {
          "title": "Centre of gravity",
          "lines": [
            "the point at which the aircraft's total weight is considered",
            "to act: total moment divided by total weight"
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
          "title": "Weight schedule",
          "lines": [
            "the document recording an individual aircraft's basic weight,",
            "its CG position and the equipment included in that state"
          ]
        },
        {
          "title": "CG envelope",
          "lines": [
            "the region of permitted centre-of-gravity positions",
            "across the weight range, bounded by the forward and aft limits"
          ]
        },
        {
          "title": "Forward limit",
          "lines": [
            "the most forward permitted CG; beyond it, elevator authority,",
            "stick forces and nose-gear loads become unacceptable"
          ]
        },
        {
          "title": "Aft limit",
          "lines": [
            "the most rearward permitted CG; beyond it, longitudinal",
            "stability is insufficient and stall recovery may be impossible"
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
          "title": "Weighing configuration",
          "lines": [
            "the defined equipment and fluid state in which the aircraft",
            "is weighed, matching the state its weight schedule describes"
          ]
        },
        {
          "title": "Unusable fuel",
          "lines": [
            "the fuel that cannot be fed to the engines under normal",
            "conditions; it forms part of the aircraft's basic weight"
          ]
        },
        {
          "title": "Drainable oil",
          "lines": [
            "the oil that can be drained from an engine or system;",
            "its treatment follows the type's weighing procedure"
          ]
        },
        {
          "title": "Levelling",
          "lines": [
            "bringing the aircraft to its reference attitude using the",
            "levelling means specified for the type"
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
          "title": "Load cell",
          "lines": [
            "a calibrated transducer, placed at a jack or under a wheel,",
            "that measures the reaction at that point"
          ]
        },
        {
          "title": "Jack-point weighing",
          "lines": [
            "weighing an aircraft raised on its jacking points",
            "with load cells interposed at the jacks"
          ]
        },
        {
          "title": "Platform scale",
          "lines": [
            "a scale set under a wheel to measure",
            "that gear's reaction directly"
          ]
        },
        {
          "title": "Weighing report",
          "lines": [
            "the record of a weighing: readings, tare, equipment state",
            "and the calculation producing the new basic weight and CG"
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
          "title": "Towbar",
          "lines": [
            "the bar connecting tug to aircraft for towing, fitted",
            "with a shear pin matched to the aircraft type"
          ]
        },
        {
          "title": "Shear pin",
          "lines": [
            "a pin in the towbar designed to fail at a set load, protecting",
            "the nose gear from excessive towing forces"
          ]
        },
        {
          "title": "Jacking",
          "lines": [
            "raising an aircraft on jacks at its specified jacking points,",
            "following the manufacturer's sequence and attitude requirements"
          ]
        },
        {
          "title": "Securing (picketing)",
          "lines": [
            "holding a parked aircraft against wind and movement with chocks,",
            "control locks and tie-downs at the specified points"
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
          "title": "Preservation",
          "lines": [
            "the procedures protecting an aircraft and its systems against",
            "deterioration during an extended period out of service"
          ]
        },
        {
          "title": "Flyable storage",
          "lines": [
            "storage that keeps the aircraft at short notice to fly,",
            "with regular checks, exercises and inspections"
          ]
        },
        {
          "title": "Ground power unit (GPU)",
          "lines": [
            "ground equipment supplying electrical power to the aircraft",
            "without its engines or APU running"
          ]
        },
        {
          "title": "Hydraulic test rig (mule)",
          "lines": [
            "ground equipment supplying controlled hydraulic pressure and flow",
            "to operate and test the aircraft's hydraulic systems"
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
          "title": "Bonding",
          "lines": [
            "electrically connecting aircraft and fuelling vehicle so both are",
            "at the same potential, preventing a static discharge spark"
          ]
        },
        {
          "title": "Overwing fuelling",
          "lines": [
            "fuelling through the tank filler opening with a hand-held nozzle,",
            "requiring particular care with bonding and splashing"
          ]
        },
        {
          "title": "Holdover time",
          "lines": [
            "the estimated time an anti-icing fluid will protect the aircraft,",
            "counted from the start of the final application"
          ]
        },
        {
          "title": "De-icing",
          "lines": [
            "removing frost, ice and snow already adhering",
            "to the aircraft's surfaces"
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
          "title": "FOD (foreign object debris)",
          "lines": [
            "loose objects on the ramp or in the aircraft that can damage",
            "engines, tyres, structure or systems; controlled by housekeeping"
          ]
        },
        {
          "title": "Lightning precautions",
          "lines": [
            "suspension of fuelling and exposed ramp work, keeping personnel",
            "clear of the aircraft and connected equipment, in thunderstorms"
          ]
        },
        {
          "title": "Snow and ice load",
          "lines": [
            "the weight of accumulated snow and ice on a parked aircraft,",
            "loading structure and blocking vents, drains and probes"
          ]
        },
        {
          "title": "High-wind securing",
          "lines": [
            "positioning, chocking, locking and tying down an aircraft",
            "as its manual directs for forecast high winds"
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
          "title": "Visual inspection",
          "lines": [
            "systematic examination by eye, aided by light, mirrors and magnification,",
            "under conditions of access and cleanliness"
          ]
        },
        {
          "title": "Defect",
          "lines": [
            "any condition — crack, corrosion, damage, wear, leakage or insecurity —",
            "that departs from the approved state of the item"
          ]
        },
        {
          "title": "Corrosion",
          "lines": [
            "the deterioration of a metal by chemical or",
            "electrochemical attack from its environment"
          ]
        },
        {
          "title": "Reprotection",
          "lines": [
            "restoring the protective treatment and coating system to an area",
            "after corrosion removal or repair"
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
          "title": "Structural Repair Manual (SRM)",
          "lines": [
            "the manufacturer's approved data for assessing structural damage",
            "and accomplishing repairs on that aircraft type"
          ]
        },
        {
          "title": "Allowable damage",
          "lines": [
            "damage the approved data permits to remain in service,",
            "dressed or blended as directed, without a structural repair"
          ]
        },
        {
          "title": "Repair scheme",
          "lines": [
            "the specific approved instructions for repairing damage beyond the",
            "standard manual schemes, issued by the design organisation"
          ]
        },
        {
          "title": "Corrosion prevention and control programme (CPCP)",
          "lines": [
            "a scheduled baseline of inspections and preventive treatments holding",
            "fleet corrosion at a level that cannot threaten airworthiness"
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
          "title": "Penetrant inspection",
          "lines": [
            "NDT using a dye drawn into surface-breaking defects and developed",
            "into visible indications; finds only defects open to the surface"
          ]
        },
        {
          "title": "Eddy current inspection",
          "lines": [
            "NDT reading disturbances in currents induced in conductive material;",
            "detects surface and near-surface cracks, notably at fastener holes"
          ]
        },
        {
          "title": "Ultrasonic inspection",
          "lines": [
            "NDT reading echoes of high-frequency sound in the material;",
            "measures thickness and finds internal and laminar flaws"
          ]
        },
        {
          "title": "Magnetic particle inspection",
          "lines": [
            "NDT magnetising a ferromagnetic part so cracks gather",
            "magnetic particles into visible indications"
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
          "title": "Disassembly",
          "lines": [
            "removal of components in the sequence and with the tooling the data",
            "specifies, with parts identified and openings protected"
          ]
        },
        {
          "title": "Reassembly",
          "lines": [
            "refitting components with correct parts, renewed seals, specified torques",
            "and locking, closed by the specified functional test"
          ]
        },
        {
          "title": "Troubleshooting",
          "lines": [
            "the systematic diagnosis of a defect: confirming the symptom, gathering",
            "evidence and isolating the fault by logic and test"
          ]
        },
        {
          "title": "Fault isolation",
          "lines": [
            "the structured process, supported by fault isolation manuals and charts,",
            "that narrows a symptom to its faulty element"
          ]
        }
      ]
    }
  },
};
