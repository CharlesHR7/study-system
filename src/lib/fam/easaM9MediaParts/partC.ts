// src/lib/fam/easaM9MediaParts/partC.ts
//
// Media das lições dos Módulos 6, 7 e 8 do curso EASA Module 9
// (easa-m9) que ficam com diagrama: cada lição tem UM diagrama exacto
// desenhado pela casa a partir dos Key terms da própria lição.
// Em dúvida sobre direitos, a imagem não entra (regra da casa) — aqui
// são só diagramas de texto da casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_C: Record<string, Hf1MediaEntry> = {
  '6.2': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Repetitive task",
          "lines": [
            "a task or sequence performed many",
            "times in substantially the same form"
          ]
        },
        {
          "title": "Complacency",
          "lines": [
            "Unjustified confidence arising from repeated success",
            "reducing vigilance for the abnormal"
          ]
        },
        {
          "title": "Attention decay",
          "lines": [
            "the gradual loss of active monitoring",
            "that occurs during familiar, uneventful work"
          ]
        },
        {
          "title": "Expectation",
          "lines": [
            "The mental picture of what will be found",
            "which can cause the unexpected to be overlooked"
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
          "title": "Visual inspection",
          "lines": [
            "Examination by sight",
            "with aids where needed, to detect defects and"
          ]
        },
        {
          "title": "Access",
          "lines": [
            "the ability to reach and view the",
            "area to the extent the inspection assumes"
          ]
        },
        {
          "title": "Search pattern",
          "lines": [
            "A fixed",
            "systematic route through an area that ensures complete"
          ]
        },
        {
          "title": "Defect recognition",
          "lines": [
            "knowing the characteristic appearance of",
            "the defects being searched for"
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
          "title": "Currency",
          "lines": [
            "the state of having knowledge and data",
            "that reflect the current requirements, revisions and"
          ]
        },
        {
          "title": "Amendment",
          "lines": [
            "A formal change to a manual",
            "procedure or regulation, issued as a revision to"
          ]
        },
        {
          "title": "Service bulletin",
          "lines": [
            "A manufacturer's publication recommending or requiring inspection",
            "modification or other action on a product"
          ]
        },
        {
          "title": "Read-and-sign",
          "lines": [
            "a system in which personnel confirm they",
            "have received and read a notice or"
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
          "title": "Dissemination",
          "lines": [
            "the distribution of information to the people who need it,",
            "in a form and at a time"
          ]
        },
        {
          "title": "Safety notice",
          "lines": [
            "a formal organisational communication conveying safety",
            "or technical information requiring attention or action"
          ]
        },
        {
          "title": "Toolbox talk",
          "lines": [
            "A short",
            "focused briefing to a work team, usually on"
          ]
        },
        {
          "title": "Feedback loop",
          "lines": [
            "The return path by which recipients report results",
            "problems and questions, completing the communication cycle"
          ]
        }
      ]
    }
  },
  '8.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "SHEL model",
          "lines": [
            "a model describing work as the fit between",
            "Liveware and Software, Hardware, Environment and other"
          ]
        },
        {
          "title": "Liveware",
          "lines": [
            "the human element in the SHEL model: the",
            "person at the centre, and the people"
          ]
        },
        {
          "title": "Latent condition",
          "lines": [
            "a weakness built into a system by earlier",
            "decisions, lying dormant until it combines with"
          ]
        },
        {
          "title": "Active failure",
          "lines": [
            "An error or violation at the operational level",
            "with effects close in time to the event"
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
          "title": "Slip",
          "lines": [
            "An unintended action failure at the skill-based level",
            "where the action does not go as planned"
          ]
        },
        {
          "title": "Lapse",
          "lines": [
            "A memory failure",
            "typically an omitted step or a lost place"
          ]
        },
        {
          "title": "Mistake",
          "lines": [
            "A failure of intention",
            "where the plan or rule applied is wrong"
          ]
        },
        {
          "title": "Violation",
          "lines": [
            "a deliberate deviation from",
            "a rule or procedure"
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
          "title": "Error tolerance",
          "lines": [
            "the degree to which a system continues",
            "to function safely despite an error having"
          ]
        },
        {
          "title": "Error capture",
          "lines": [
            "the deliberate checks that detect an",
            "error before it can have operational consequences"
          ]
        },
        {
          "title": "Duplicate inspection",
          "lines": [
            "an independent inspection of a critical task by",
            "a second qualified person after the work"
          ]
        },
        {
          "title": "Latent error",
          "lines": [
            "an error whose consequences remain hidden until a",
            "later time or a particular demand on"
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
          "title": "Error management",
          "lines": [
            "The combined approach of reducing error likelihood",
            "capturing errors that occur, and mitigating and learning"
          ]
        },
        {
          "title": "Interruption discipline",
          "lines": [
            "the practice of recording the exact point reached when a",
            "task is broken off, and resuming from"
          ]
        },
        {
          "title": "Duplicate inspection",
          "lines": [
            "an independent inspection of a critical task",
            "by a second qualified person after completion"
          ]
        },
        {
          "title": "MEDA",
          "lines": [
            "The maintenance error decision aid",
            "a structured method for investigating the contributing factors"
          ]
        }
      ]
    }
  },
};
