// src/lib/fam/easaM11MediaParts/partE.ts
//
// Media das lições dos Módulos 16–19 do curso EASA Module 11
// (easa-m11) que ficam com diagrama: cada lição tem UM diagrama exacto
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
          "title": "Diluter-demand regulator",
          "lines": [
            "A crew oxygen regulator mixing cabin air with oxygen",
            "in proportion to altitude, delivering on demand."
          ]
        },
        {
          "title": "Pressure-demand regulator",
          "lines": [
            "A regulator delivering oxygen under positive",
            "pressure, used at high altitude and against smoke."
          ]
        },
        {
          "title": "Quick-donning mask",
          "lines": [
            "A crew mask designed to be put on with one hand",
            "within five seconds."
          ]
        },
        {
          "title": "Chemical oxygen generator",
          "lines": [
            "A canister producing oxygen by chemical reaction for",
            "a rated duration, started by pulling a mask."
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
          "title": "Oxygen cylinder",
          "lines": [
            "A high-pressure vessel storing gaseous oxygen, with",
            "valve, gauge and burst disc protection."
          ]
        },
        {
          "title": "Burst disc",
          "lines": [
            "A disc that ruptures at a set pressure to vent a",
            "cylinder before it can burst."
          ]
        },
        {
          "title": "Aviation breathing oxygen",
          "lines": [
            "Oxygen of the specified purity and dryness for",
            "aircraft use."
          ]
        },
        {
          "title": "Oxygen cleanliness",
          "lines": [
            "The scrupulous freedom of oxygen components from",
            "oil, grease and contamination, which can ignite in",
            "high-pressure oxygen."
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
          "title": "Flow indicator (blinker)",
          "lines": [
            "The mask-station indicator showing oxygen flowing",
            "with each breath."
          ]
        },
        {
          "title": "Minimum dispatch pressure",
          "lines": [
            "The lowest cylinder pressure, corrected for",
            "temperature, with which the aircraft may depart for",
            "the planned operation."
          ]
        },
        {
          "title": "Manual deployment",
          "lines": [
            "The crew's control for dropping passenger masks",
            "independently of the automatic cabin-altitude",
            "signal."
          ]
        },
        {
          "title": "Oxygen servicing safety",
          "lines": [
            "The rules governing oxygen work: cleanliness, slow",
            "valve operation, separation from fuel and oil."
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
          "title": "Portable oxygen bottle",
          "lines": [
            "A small self-contained oxygen cylinder and mask for",
            "mobile crew use and first aid."
          ]
        },
        {
          "title": "Protective breathing equipment (PBE)",
          "lines": [
            "A sealed hood or mask set giving a rated supply of",
            "breathable gas for firefighting and smoke",
            "protection."
          ]
        },
        {
          "title": "Seal indicator",
          "lines": [
            "The vacuum or humidity indicator proving a PBE's",
            "container seal is intact."
          ]
        },
        {
          "title": "First-aid oxygen",
          "lines": [
            "Portable oxygen carried for the treatment of ill",
            "passengers."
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
          "title": "Pneumatic manifold",
          "lines": [
            "The duct collecting bleed air from all sources and",
            "distributing it to the users."
          ]
        },
        {
          "title": "Bleed regulating valve",
          "lines": [
            "The valve holding manifold pressure to its schedule",
            "from an engine bleed source."
          ]
        },
        {
          "title": "Ground pneumatic connection",
          "lines": [
            "The connector for a ground air cart supplying the",
            "pneumatic system."
          ]
        },
        {
          "title": "Duct leak detection",
          "lines": [
            "The sensing loops detecting hot-air leaks along",
            "pneumatic ducts."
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
          "title": "Vacuum system",
          "lines": [
            "The engine-driven pump system supplying suction to",
            "air-driven gyroscopic instruments."
          ]
        },
        {
          "title": "Suction gauge",
          "lines": [
            "The cockpit gauge showing vacuum system pressure,",
            "whose green range certifies gyro operation."
          ]
        },
        {
          "title": "Relief valve (vacuum)",
          "lines": [
            "The valve regulating system suction to its set",
            "value."
          ]
        },
        {
          "title": "Air-driven gyro",
          "lines": [
            "A gyroscopic instrument whose rotor is spun by an",
            "airflow through the instrument."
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
          "title": "Vane pump",
          "lines": [
            "A rotary pump with sliding carbon vanes in an",
            "eccentric rotor, the classic engine-driven vacuum",
            "pump."
          ]
        },
        {
          "title": "Shear coupling",
          "lines": [
            "The pump drive section designed to fail first if the",
            "pump seizes, protecting the engine drive."
          ]
        },
        {
          "title": "Dry-running pump",
          "lines": [
            "A pump operating without oil lubrication, as vacuum",
            "pumps must to keep instrument air clean."
          ]
        },
        {
          "title": "Standby vacuum pump",
          "lines": [
            "An electric or alternative pump backing up the",
            "engine-driven vacuum source."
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
          "title": "Air turbine starter",
          "lines": [
            "An engine starter motor driven by pneumatic manifold",
            "air."
          ]
        },
        {
          "title": "Reservoir pressurisation",
          "lines": [
            "The use of bleed air to pressurise hydraulic",
            "reservoirs and water tanks."
          ]
        },
        {
          "title": "Source substitution",
          "lines": [
            "Diagnosing or operating by exchanging pneumatic",
            "sources (engine, APU, ground) to isolate a fault."
          ]
        },
        {
          "title": "Manifold fault",
          "lines": [
            "A fault in the shared pneumatic supply presenting as",
            "simultaneous faults in several user systems."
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
          "title": "Potable water system",
          "lines": [
            "The system storing and distributing drinking-quality",
            "water to galleys and lavatories."
          ]
        },
        {
          "title": "Water tank pressurisation",
          "lines": [
            "The use of air pressure (or pumps) to drive water",
            "from the tanks to the users."
          ]
        },
        {
          "title": "Drain mast",
          "lines": [
            "The heated outlet through which water and waste",
            "water are drained overboard."
          ]
        },
        {
          "title": "Disinfection (water system)",
          "lines": [
            "The scheduled purification of tanks and lines",
            "keeping potable water safe."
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
          "title": "Vacuum waste system",
          "lines": [
            "A waste system using vacuum to transport toilet",
            "waste with little water to a central tank."
          ]
        },
        {
          "title": "Vacuum generator",
          "lines": [
            "The blower providing waste-system vacuum on the",
            "ground, where flight differential is unavailable."
          ]
        },
        {
          "title": "Recirculating toilet",
          "lines": [
            "A toilet flushing with its own filtered chemical",
            "fluid, held in its own tank."
          ]
        },
        {
          "title": "Waste service panel",
          "lines": [
            "The ground panel for draining, rinsing and",
            "recharging the waste system."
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
          "title": "Wet area corrosion",
          "lines": [
            "The accelerated corrosion of structure beneath",
            "galleys, lavatories and waste installations from",
            "leaked fluids."
          ]
        },
        {
          "title": "Drip tray (shroud)",
          "lines": [
            "A tray fitted under wet equipment to catch leaks and",
            "route them to drainage."
          ]
        },
        {
          "title": "Bilge",
          "lines": [
            "The lowest internal region of the fuselage, where",
            "leaked fluids collect."
          ]
        },
        {
          "title": "Crevice corrosion",
          "lines": [
            "Corrosion in a trapped-moisture crevice, such as",
            "under a faying surface or deposit."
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
          "title": "Insulation blanket",
          "lines": [
            "The thermal/acoustic blanket lining the fuselage,",
            "which can trap leaked fluid against the structure."
          ]
        },
        {
          "title": "Cold soak",
          "lines": [
            "The chilling of the whole aircraft during standing",
            "in cold conditions, freezing un-drained systems."
          ]
        },
        {
          "title": "Leak triage",
          "lines": [
            "The assessment of a leak by fluid, rate and place to",
            "decide its airworthiness effect."
          ]
        },
        {
          "title": "Service panel sealing",
          "lines": [
            "The restoration of ground service panels and their",
            "seals after servicing."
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
          "title": "Central maintenance computer",
          "lines": [
            "The computer collecting, correlating and presenting",
            "fault reports from the aircraft's systems."
          ]
        },
        {
          "title": "BITE",
          "lines": [
            "Built-in test equipment within a system, detecting",
            "and reporting its faults."
          ]
        },
        {
          "title": "Fault isolation manual",
          "lines": [
            "The manual mapping fault messages and symptoms to",
            "isolation procedures."
          ]
        },
        {
          "title": "Correlation (CMC)",
          "lines": [
            "The CMC's grouping of related fault messages to a",
            "probable root cause."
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
          "title": "Data loading system",
          "lines": [
            "The controlled system for loading software and",
            "databases into aircraft computers."
          ]
        },
        {
          "title": "Navigation database",
          "lines": [
            "The cyclically updated database of navigation data",
            "used by the flight management system."
          ]
        },
        {
          "title": "Electronic library system",
          "lines": [
            "The on-board electronic storage of manuals and",
            "operational information."
          ]
        },
        {
          "title": "Configuration control",
          "lines": [
            "The discipline ensuring the aircraft's hardware and",
            "software state matches its approved configuration."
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
          "title": "Structure monitoring",
          "lines": [
            "The recording of structural loads, cycles and events",
            "to support the damage-tolerance programme."
          ]
        },
        {
          "title": "Exceedance",
          "lines": [
            "A recorded event beyond a limit — hard landing,",
            "overweight, overspeed — raising an inspection."
          ]
        },
        {
          "title": "Health and usage monitoring",
          "lines": [
            "Systems tracking component and structural usage to",
            "compute remaining life from actual history."
          ]
        },
        {
          "title": "Flight deck printer",
          "lines": [
            "The printer producing fault reports and operational",
            "documents on the flight deck."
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
          "title": "No fault found",
          "lines": [
            "The result when a reported fault cannot be",
            "reproduced or isolated, managed by its own",
            "procedures."
          ]
        },
        {
          "title": "Intermittent fault",
          "lines": [
            "A fault occurring irregularly, often absent during",
            "ground tests."
          ]
        },
        {
          "title": "Technical log",
          "lines": [
            "The aircraft's official record of defects, actions",
            "and releases."
          ]
        },
        {
          "title": "Post-repair test",
          "lines": [
            "The ground test proving a system after repair, run",
            "through the maintenance system."
          ]
        }
      ]
    }
  }
};
