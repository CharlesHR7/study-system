// src/lib/fam/easaM9MediaParts/partD.ts
//
// Media das lições dos Módulos 9 e 10 do curso EASA Module 9
// (easa-m9) que ficam com diagrama: cada lição tem UM diagrama exacto
// desenhado pela casa a partir dos Key terms da própria lição.
// Em dúvida sobre direitos, a imagem não entra (regra da casa) — aqui
// são só diagramas de texto da casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_D: Record<string, Hf1MediaEntry> = {
  '9.2': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Occurrence",
          "lines": [
            "An event relevant to aviation safety",
            "including incidents, defects, malfunctions and near misses"
          ]
        },
        {
          "title": "Mandatory reporting",
          "lines": [
            "the reporting of defined occurrences that the",
            "rules require organisations and professionals to submit"
          ]
        },
        {
          "title": "Voluntary reporting",
          "lines": [
            "the reporting of safety-relevant information that",
            "no rule obliges anyone to submit"
          ]
        },
        {
          "title": "Regulation (EU) No 376/2014",
          "lines": [
            "The european regulation establishing the framework for reporting",
            "analysis and follow-up of occurrences in civil aviation"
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
          "title": "Safety culture",
          "lines": [
            "The shared values",
            "attitudes and everyday behaviours that determine how safety"
          ]
        },
        {
          "title": "Just culture",
          "lines": [
            "a culture in which people are encouraged to provide safety information",
            "and protected when they do, while unacceptable"
          ]
        },
        {
          "title": "Honest error",
          "lines": [
            "An unintended slip",
            "lapse or misjudgement by a person acting in"
          ]
        },
        {
          "title": "Unacceptable behaviour",
          "lines": [
            "conduct such as gross negligence or wilful violation",
            "that falls outside what a just culture"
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
          "title": "Human factors programme",
          "lines": [
            "The organisation's structured system of training",
            "reporting, investigation and promotion for managing human performance"
          ]
        },
        {
          "title": "Recurrent training",
          "lines": [
            "periodic refresher training that maintains",
            "and recalibrates knowledge after initial training"
          ]
        },
        {
          "title": "MEDA",
          "lines": [
            "The maintenance error decision aid",
            "a structured method for investigating maintenance errors and"
          ]
        },
        {
          "title": "Safety promotion",
          "lines": [
            "the communication activities that keep safety",
            "lessons and priorities visible in daily work"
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
          "title": "Dirty Dozen",
          "lines": [
            "The twelve common preconditions for maintenance error",
            "developed by Gordon Dupont at Transport Canada in"
          ]
        },
        {
          "title": "Precondition",
          "lines": [
            "a condition present before work that makes an",
            "error more likely, such as fatigue or"
          ]
        },
        {
          "title": "Gordon Dupont",
          "lines": [
            "the Transport Canada specialist who developed the",
            "Dirty Dozen from accident and incident experience"
          ]
        },
        {
          "title": "Norms",
          "lines": [
            "The twelfth item of the list: the unwritten",
            "customary way work is done in a group,"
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
          "title": "Complacency",
          "lines": [
            "the reduced vigilance that grows from",
            "repeated success with a familiar task"
          ]
        },
        {
          "title": "Distraction",
          "lines": [
            "The diversion of attention during a task",
            "with the risk of resuming beyond the point"
          ]
        },
        {
          "title": "Handover",
          "lines": [
            "the formal transfer of task state and",
            "information between technicians or shifts, normally written"
          ]
        },
        {
          "title": "Fatigue",
          "lines": [
            "the degraded physical and mental state produced",
            "by insufficient rest, impairing attention, memory and"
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
          "title": "Resources",
          "lines": [
            "The tools",
            "parts, data, time and personnel a task requires;"
          ]
        },
        {
          "title": "Pressure",
          "lines": [
            "the real or self-imposed urgency to complete work",
            "within a time or expectation, capable of"
          ]
        },
        {
          "title": "Assertiveness",
          "lines": [
            "the skill of stating a safety",
            "concern clearly and persistently, regardless of hierarchy"
          ]
        },
        {
          "title": "Stress",
          "lines": [
            "The physical and mental response to demands",
            "from work or life, that degrades performance when"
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
          "title": "Risk mitigation",
          "lines": [
            "the deliberate reduction of risk by",
            "countermeasures applied to identified preconditions and hazards"
          ]
        },
        {
          "title": "Independent inspection",
          "lines": [
            "a check of completed critical work by a person other than",
            "the one who performed it, building a"
          ]
        },
        {
          "title": "Safety net",
          "lines": [
            "a routine check or barrier placed in the work",
            "process to catch an error before it"
          ]
        },
        {
          "title": "Pre-task self-check",
          "lines": [
            "running the Dirty Dozen against the coming task and one's own",
            "state before work begins, and fitting countermeasures"
          ]
        }
      ]
    }
  },
};
