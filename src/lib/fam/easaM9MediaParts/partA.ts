// src/lib/fam/easaM9MediaParts/partA.ts
//
// Media das lições dos Módulos 0, 1 e 2 do curso EASA Module 9
// (easa-m9) que ficam com diagrama: cada lição tem UM diagrama exacto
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
          "title": "Human factors",
          "lines": [
            "The discipline that studies how people perform",
            "and how their performance is shaped by tasks,"
          ]
        },
        {
          "title": "Maintenance system",
          "lines": [
            "The whole arrangement of people",
            "procedures, data, tools and aircraft within which maintenance"
          ]
        },
        {
          "title": "Human error",
          "lines": [
            "an action or omission by a person",
            "that departs from what the task required"
          ]
        },
        {
          "title": "Certifying staff",
          "lines": [
            "personnel authorised to issue a certificate",
            "of release to service after maintenance"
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
            "The appendix containing the basic knowledge requirements",
            "organised in modules, including Module 9"
          ]
        },
        {
          "title": "AMC1 to Appendix I",
          "lines": [
            "the acceptable means of compliance carrying",
            "the detailed topic list for the modules"
          ]
        },
        {
          "title": "Regulation (EU) 2023/989",
          "lines": [
            "the implementing regulation that replaced Module 9 with the",
            "current ten sub-modules and a single \"ALL\""
          ]
        },
        {
          "title": "ICAO Doc 9824",
          "lines": [
            "the ICAO Human Factors",
            "Guidelines for Aircraft Maintenance"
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
          "title": "Knowledge level",
          "lines": [
            "the depth of knowledge the syllabus requires; for",
            "Module 9, a single level applies to"
          ]
        },
        {
          "title": "Quick test",
          "lines": [
            "The three course questions attached to each lesson",
            "checking comprehension of that lesson"
          ]
        },
        {
          "title": "Module 9 bank",
          "lines": [
            "the separate exam-style question set on this",
            "site that rehearses the Part-66 Module 9"
          ]
        },
        {
          "title": "Glossary",
          "lines": [
            "the table at the end of each module",
            "fixing the meaning of the terms the"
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
            "The basic examination standard",
            "fixing question form, number, time and pass mark"
          ]
        },
        {
          "title": "Multiple-choice question",
          "lines": [
            "an examination question with a set of alternative answers, of which",
            "one is correct; the only question form"
          ]
        },
        {
          "title": "Pass mark",
          "lines": [
            "the minimum result required to pass",
            "a Part-66 module examination: 75 percent"
          ]
        },
        {
          "title": "Examination credit",
          "lines": [
            "A module pass recorded toward a licence application",
            "valid for ten years"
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
          "title": "Active failure",
          "lines": [
            "an unsafe act at the operational end of the",
            "system, whose effect is felt soon after"
          ]
        },
        {
          "title": "Latent condition",
          "lines": [
            "a weakness built into the system earlier — in rosters, procedures, stores",
            "or culture — that lies dormant until"
          ]
        },
        {
          "title": "Independent inspection",
          "lines": [
            "a check of a completed task by a second qualified",
            "person, required for work whose correctness cannot"
          ]
        },
        {
          "title": "Handover",
          "lines": [
            "the transfer of work status and responsibility between",
            "shifts or persons, a recognised point of"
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
          "title": "Murphy's law",
          "lines": [
            "the principle that if a wrong action is possible within a task, it",
            "will eventually be taken; used in maintenance"
          ]
        },
        {
          "title": "Error-proofing",
          "lines": [
            "Designing a task",
            "part or process so that an error cannot"
          ]
        },
        {
          "title": "Poka-yoke",
          "lines": [
            "the error-proofing concept from Japanese manufacturing: shaping the",
            "process so the mistake is prevented or"
          ]
        },
        {
          "title": "Keyed connector",
          "lines": [
            "a connector designed to mate",
            "in only one orientation, preventing cross-connection"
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
          "title": "Recurrent training",
          "lines": [
            "periodic refresher training that keeps knowledge",
            "and awareness current after initial qualification"
          ]
        },
        {
          "title": "Initial training",
          "lines": [
            "the first formal training given on a subject",
            "when a person joins an organisation or"
          ]
        },
        {
          "title": "Professional competence",
          "lines": [
            "The combination of knowledge",
            "skill, experience and self-knowledge required to perform and"
          ]
        },
        {
          "title": "Limits",
          "lines": [
            "The boundaries of reliable human performance",
            "such as fatigue, memory capacity and attention, which"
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
          "title": "Visual acuity",
          "lines": [
            "the ability of the eye to resolve",
            "fine detail, on which most inspection findings"
          ]
        },
        {
          "title": "Colour vision",
          "lines": [
            "The ability to distinguish colours",
            "required for wire identification, markings, fluids and warning"
          ]
        },
        {
          "title": "Depth perception",
          "lines": [
            "The judgement of distance and relative position",
            "used in judging clearances and alignment in close"
          ]
        },
        {
          "title": "Accommodation",
          "lines": [
            "The eye's adjustment of focus for near objects",
            "which slows and narrows with age"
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
          "title": "Information processing",
          "lines": [
            "The brain's handling of sensed information: selecting",
            "interpreting, deciding and directing action, with limited capacity"
          ]
        },
        {
          "title": "Attention",
          "lines": [
            "the selective focusing of processing on part of the",
            "available information; a limited channel that degrades"
          ]
        },
        {
          "title": "Perception",
          "lines": [
            "The brain's construction of what is present",
            "built from sensory input combined with expectation and"
          ]
        },
        {
          "title": "Expectation",
          "lines": [
            "what prior experience leads a person to anticipate; it speeds recognition and can",
            "cause a person to perceive what was"
          ]
        }
      ]
    }
  },
};
