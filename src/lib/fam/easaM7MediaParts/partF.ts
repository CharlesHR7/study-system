// src/lib/fam/easaM7MediaParts/partF.ts
//
// Media das lições dos Módulos 20, 21 e 22 do curso EASA Module 7
// (easa-m7) que ficam com diagrama: cada lição tem UM diagrama exacto
// desenhado pela casa a partir dos Key terms da própria lição.
// Em dúvida sobre direitos, a imagem não entra (regra da casa) — aqui
// são só diagramas de texto da casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_F: Record<string, Hf1MediaEntry> = {
  '20.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Lightning strike inspection",
          "lines": [
            "the inspection, per the manufacturer's maintenance data,",
            "carried out after a reported lightning strike before further flight"
          ]
        },
        {
          "title": "Entry and exit points",
          "lines": [
            "the locations where lightning current attaches to and",
            "leaves the aircraft, often showing small burned or pitted marks"
          ]
        },
        {
          "title": "HIRF",
          "lines": [
            "high-intensity radiated fields: powerful external electromagnetic",
            "fields against which aircraft systems are shielded, bonded and filtered"
          ]
        },
        {
          "title": "Bonding",
          "lines": [
            "the electrical connection of structure and components so that",
            "currents flow along intended paths without sparking or voltage differences"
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
          "title": "Heavy landing",
          "lines": [
            "a landing imposing loads beyond the normal case, by descent",
            "rate, weight or abnormal contact, requiring a defined inspection"
          ]
        },
        {
          "title": "Maximum landing weight",
          "lines": [
            "the maximum certified weight at which an aircraft may land;",
            "landing above it is itself an inspection case"
          ]
        },
        {
          "title": "Oleo",
          "lines": [
            "the shock-absorbing strut of a landing gear, inspected after",
            "abnormal loads for extension, leakage and damage"
          ]
        },
        {
          "title": "Exceedance data",
          "lines": [
            "parameters recorded by aircraft systems showing that a limit",
            "or threshold was passed, used to select the depth of inspection"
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
          "title": "Severe turbulence",
          "lines": [
            "turbulence of an intensity defined by the operator and the",
            "manufacturer's criteria as an abnormal event requiring inspection"
          ]
        },
        {
          "title": "Overstress",
          "lines": [
            "loading of structure beyond its intended case, which may",
            "weaken it without visible deformation"
          ]
        },
        {
          "title": "Control surface",
          "lines": [
            "a movable aerodynamic surface such as an aileron, elevator or",
            "rudder, checked after turbulence for damage and freedom of movement"
          ]
        },
        {
          "title": "Empennage",
          "lines": [
            "the tail unit of the aircraft, whose surfaces and attachments",
            "take significant turbulence loads"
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
          "title": "Abnormal event",
          "lines": [
            "an occurrence outside the normal operating envelope that requires",
            "a defined inspection before further flight"
          ]
        },
        {
          "title": "Certificate of release to service",
          "lines": [
            "the certification, by authorised certifying staff, that work has",
            "been completed in accordance with the applicable requirements"
          ]
        },
        {
          "title": "Allowable damage limits",
          "lines": [
            "the published limits in approved data within which damage may",
            "remain, for a stated period or permanently, without repair"
          ]
        },
        {
          "title": "Technical log",
          "lines": [
            "the aircraft's operating record in which defects, events and",
            "rectification are entered and the release is shown"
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
          "title": "Maintenance planning",
          "lines": [
            "the function that schedules due work and assembles the data,",
            "parts, tools and manpower each task requires"
          ]
        },
        {
          "title": "Maintenance programme",
          "lines": [
            "the approved programme of tasks and intervals, built from",
            "manufacturer recommendations and operator requirements"
          ]
        },
        {
          "title": "Modification",
          "lines": [
            "an approved alteration to an aircraft's design, embodied to",
            "approved data and recorded in its configuration"
          ]
        },
        {
          "title": "Service bulletin",
          "lines": [
            "a manufacturer's publication recommending or requiring an inspection,",
            "change or modification, whose status is controlled by the operator"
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
          "title": "Stores procedures",
          "lines": [
            "the controlled receipt, storage, segregation and issue of",
            "aircraft parts and materials"
          ]
        },
        {
          "title": "Authorised release certificate",
          "lines": [
            "the documentation accompanying a component certifying its release",
            "after manufacture or maintenance, such as an EASA Form 1"
          ]
        },
        {
          "title": "Segregation",
          "lines": [
            "the physical and procedural separation of serviceable, unserviceable",
            "and unapproved parts so they cannot be confused"
          ]
        },
        {
          "title": "Shelf life",
          "lines": [
            "the period a part or material may remain in storage before it",
            "must be used, re-inspected or discarded"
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
          "title": "Certifying staff",
          "lines": [
            "personnel authorised by the organisation to issue certificates",
            "of release to service for defined scopes of work"
          ]
        },
        {
          "title": "Certificate of release to service",
          "lines": [
            "the certification that maintenance was carried out in accordance",
            "with the applicable requirements and the aircraft is released"
          ]
        },
        {
          "title": "Independent inspection",
          "lines": [
            "a check of a completed task by a second qualified person, required",
            "before release for work whose correctness cannot be verified later"
          ]
        },
        {
          "title": "Minimum equipment list",
          "lines": [
            "the approved list stating which items may be inoperative for flight,",
            "under stated conditions and limits, the basis of controlled deferral"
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
          "title": "Maintenance Inspection",
          "lines": [
            "inspection of maintenance work itself, during and after the task,",
            "against its data, before release"
          ]
        },
        {
          "title": "Quality Control",
          "lines": [
            "the system of checks applied to work and processes as they are",
            "produced, to keep output at the required standard"
          ]
        },
        {
          "title": "Quality Assurance",
          "lines": [
            "the independent audit function that verifies the organisation complies",
            "with regulations and its own procedures and corrects causes of findings"
          ]
        },
        {
          "title": "Audit",
          "lines": [
            "a planned, independent examination of an organisation, process or",
            "product against stated requirements, producing findings requiring action"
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
          "title": "Work report",
          "lines": [
            "the written account of maintenance performed: what was done, to",
            "what data, with what parts and what result"
          ]
        },
        {
          "title": "Traceability",
          "lines": [
            "the ability to follow a part, task or decision through its",
            "records from origin to present state"
          ]
        },
        {
          "title": "Contemporaneous record",
          "lines": [
            "a record made at the time of the work, from observation, rather",
            "than reconstructed later from memory"
          ]
        },
        {
          "title": "Effectivity",
          "lines": [
            "the identification of the aircraft, engine or component to which",
            "a task, part or instruction applies"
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
          "title": "Troubleshooting report",
          "lines": [
            "the written record of a fault investigation: the defect as reported,",
            "the tests performed and their results, the cause and the proof"
          ]
        },
        {
          "title": "Fault isolation",
          "lines": [
            "the disciplined process of narrowing a reported defect to its",
            "cause by test and elimination"
          ]
        },
        {
          "title": "No fault found",
          "lines": [
            "the outcome where a reported defect cannot be reproduced or no cause",
            "is identified after the prescribed checks; reported as such"
          ]
        },
        {
          "title": "Repeat defect",
          "lines": [
            "a defect that recurs after rectification, recognised as an",
            "organisational warning sign through comparison of reports"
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
          "title": "Shift handover",
          "lines": [
            "the transfer of work, aircraft state and responsibility between",
            "shifts, performed to a procedure and recorded in writing"
          ]
        },
        {
          "title": "Handover instructions",
          "lines": [
            "the written instructions recording task status, aircraft state,",
            "outstanding items and hazards passed to the incoming shift"
          ]
        },
        {
          "title": "Task status",
          "lines": [
            "the recorded state of a task: complete and signed, in progress",
            "at a stated step, or not started"
          ]
        },
        {
          "title": "Inhibited system",
          "lines": [
            "a system or warning deliberately deactivated for maintenance, whose",
            "state must be recorded and handed over"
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
          "title": "Clear",
          "lines": [
            "communication that carries one meaning only, which the receiver",
            "can act on without guessing"
          ]
        },
        {
          "title": "Comprehensive",
          "lines": [
            "communication containing everything the receiver needs for their",
            "task, with nothing necessary omitted"
          ]
        },
        {
          "title": "Concise",
          "lines": [
            "communication containing nothing the receiver does not need, so",
            "that what matters is not buried"
          ]
        },
        {
          "title": "Ambiguity",
          "lines": [
            "wording capable of more than one meaning, a defect in any",
            "maintenance communication"
          ]
        }
      ]
    }
  },
};
