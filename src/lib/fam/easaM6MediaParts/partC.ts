// src/lib/fam/easaM6MediaParts/partC.ts
//
// Media das lições dos Módulos 6, 7 e 8 do curso EASA Module 6
// (easa-m6) que ficam com diagrama: cada lição tem UM diagrama exacto
// desenhado pela casa a partir dos Key terms da própria lição.
// Em dúvida sobre direitos, a imagem não entra (regra da casa) — aqui
// são só diagramas de texto da casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_C: Record<string, Hf1MediaEntry> = {
  '6.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Corrosion",
          "lines": [
            "The deterioration of a metal by electrochemical reaction",
            "with its environment, returning it toward its natural compound state"
          ]
        },
        {
          "title": "Anode",
          "lines": [
            "The region of a corrosion cell that gives up electrons",
            "and is consumed; where the metal loss occurs"
          ]
        },
        {
          "title": "Cathode",
          "lines": [
            "The region of a corrosion cell that receives",
            "electrons and is not consumed by the reaction"
          ]
        },
        {
          "title": "Electrolyte",
          "lines": [
            "A liquid, often only a moisture film, that carries ions",
            "between anode and cathode and completes the corrosion cell"
          ]
        },
        {
          "title": "Passive film",
          "lines": [
            "The thin, adherent oxide layer formed by metals such as aluminium",
            "and stainless steel that protects the surface while it remains intact"
          ]
        }
      ]
    }
  },
  '6.2': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Galvanic corrosion",
          "lines": [
            "Accelerated corrosion of the more active of two dissimilar metals",
            "in electrical contact in the presence of an electrolyte"
          ]
        },
        {
          "title": "Galvanic series",
          "lines": [
            "A ranking of metals and alloys by their electrochemical activity",
            "in a given environment, used to predict galvanic behaviour"
          ]
        },
        {
          "title": "Area ratio",
          "lines": [
            "The relative areas of anode and cathode in a galvanic couple;",
            "a small anode with a large cathode suffers concentrated, rapid attack"
          ]
        },
        {
          "title": "Microbiologically influenced corrosion",
          "lines": [
            "Corrosion promoted by fungi or bacteria, notably in fuel tanks,",
            "whose colonies hold water and produce corrosive by-products"
          ]
        },
        {
          "title": "Stress corrosion cracking",
          "lines": [
            "Cracking of a susceptible metal under sustained tensile stress in a",
            "corrosive environment, at stresses below its normal strength"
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
          "title": "Pitting",
          "lines": [
            "Localised corrosion producing small, deep cavities, often beneath",
            "a nearly invisible surface opening, acting as stress raisers"
          ]
        },
        {
          "title": "Intergranular corrosion",
          "lines": [
            "Corrosion attacking the grain boundaries within a metal,",
            "reducing its strength with little surface evidence"
          ]
        },
        {
          "title": "Exfoliation",
          "lines": [
            "Advanced intergranular corrosion in which corrosion products force",
            "the grains apart and lift the surface in layers"
          ]
        },
        {
          "title": "Crevice corrosion",
          "lines": [
            "Corrosion within a narrow gap or under a deposit, where stagnant,",
            "oxygen-depleted electrolyte becomes aggressive"
          ]
        },
        {
          "title": "Filiform corrosion",
          "lines": [
            "Thread-like corrosion progressing under a paint film, indicating",
            "failure of the coating and its surface preparation"
          ]
        }
      ]
    }
  },
  '6.4': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Corrosion prevention and control programme (CPCP)",
          "lines": [
            "The operator's systematic programme of corrosion inspections, thresholds",
            "and corrective action that keeps corrosion within allowable limits"
          ]
        },
        {
          "title": "Cladding",
          "lines": [
            "A layer of corrosion-resistant pure aluminium bonded to a stronger",
            "alloy sheet, protecting it while contributing little strength"
          ]
        },
        {
          "title": "Anodising",
          "lines": [
            "An electrolytic process that thickens aluminium's natural oxide film",
            "to improve corrosion resistance and paint adhesion"
          ]
        },
        {
          "title": "Corrosion inhibitor",
          "lines": [
            "A chemical, applied as a compound or treatment, that slows",
            "the corrosion reaction on the metal it protects"
          ]
        },
        {
          "title": "Blend-out",
          "lines": [
            "The smooth removal of corrosion damage and its blending into the",
            "surrounding surface, within the limits of the approved data"
          ]
        }
      ]
    }
  },
  '7.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Crest",
          "lines": [
            "The top surface of a thread ridge;",
            "the outermost part of an external thread"
          ]
        },
        {
          "title": "Root",
          "lines": [
            "The bottom of the groove between thread ridges;",
            "the innermost part of an external thread"
          ]
        },
        {
          "title": "Flank",
          "lines": [
            "The side surface of a thread ridge joining crest to root,",
            "which bears the load in a tightened joint"
          ]
        },
        {
          "title": "Pitch",
          "lines": [
            "The distance between corresponding points on adjacent thread ridges,",
            "measured parallel to the axis"
          ]
        },
        {
          "title": "Lead",
          "lines": [
            "The axial distance a screw advances in one complete turn; equal to",
            "the pitch multiplied by the number of starts"
          ]
        }
      ]
    }
  },
  '7.2': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Thread form",
          "lines": [
            "The cross-sectional profile of a thread, defining its angle",
            "and the shape of crest and root"
          ]
        },
        {
          "title": "Coarse series",
          "lines": [
            "The standard series with the fewest threads per unit length;",
            "robust, quick to assemble and tolerant of damage"
          ]
        },
        {
          "title": "Fine series",
          "lines": [
            "The series with more, shallower threads per unit length; stronger",
            "in the core, more precise, suited to thin walls"
          ]
        },
        {
          "title": "Class of fit",
          "lines": [
            "The graded tolerance system defining how closely mating threads fit,",
            "from loose general classes to close aircraft classes"
          ]
        },
        {
          "title": "Tolerance",
          "lines": [
            "The total permitted variation of a dimension",
            "between its upper and lower limits"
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
          "title": "Pitch gauge",
          "lines": [
            "A set of profiled blades of known pitches, used to identify",
            "a thread's pitch by seating in its grooves"
          ]
        },
        {
          "title": "Thread micrometer",
          "lines": [
            "A micrometer with shaped spindle and anvil that contact the thread",
            "flanks and read pitch diameter directly"
          ]
        },
        {
          "title": "Three-wire method",
          "lines": [
            "Measurement of pitch diameter by placing three wires of known diameter",
            "in the thread grooves and measuring over them"
          ]
        },
        {
          "title": "GO / NO-GO gauge",
          "lines": [
            "A pair of limit gauges; the GO must assemble fully by hand and the",
            "NO-GO must refuse, proving a thread lies within tolerance"
          ]
        },
        {
          "title": "Pitch diameter",
          "lines": [
            "The diameter of the imaginary cylinder where thread ridge and groove",
            "widths are equal; the functional size deciding fit"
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
          "title": "Thread chaser",
          "lines": [
            "A tool that restores and cleans a damaged thread profile",
            "by reforming it rather than cutting metal away"
          ]
        },
        {
          "title": "Cross-threading",
          "lines": [
            "Starting a threaded fastener at an angle so that it cuts",
            "a false thread path, damaging both parts"
          ]
        },
        {
          "title": "Thread insert",
          "lines": [
            "A helical coil or solid bush fitted into an oversize hole to restore",
            "a standard internal thread, as specified in approved data"
          ]
        },
        {
          "title": "Thread identification",
          "lines": [
            "Determining a thread's full designation by measuring diameter and pitch,",
            "establishing hand, and comparing with standard data"
          ]
        },
        {
          "title": "Unified thread",
          "lines": [
            "The inch-based 60-degree V-thread system, stated by diameter and",
            "threads per inch, in coarse and fine series"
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
          "title": "Head marking",
          "lines": [
            "The stamped code on a bolt head identifying",
            "its material and specification"
          ]
        },
        {
          "title": "Grip length",
          "lines": [
            "The length of unthreaded shank within the material being joined,",
            "which must carry the shear plane"
          ]
        },
        {
          "title": "Close-tolerance bolt",
          "lines": [
            "A bolt made to a very fine shank tolerance for reamed holes",
            "in highly loaded joints"
          ]
        },
        {
          "title": "Shear load",
          "lines": [
            "A load acting across a fastener's shank, tending to cut it",
            "at the joint interface"
          ]
        },
        {
          "title": "Drilled bolt",
          "lines": [
            "A bolt with a hole through its head or threaded end to receive",
            "locking wire or a split pin"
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
          "title": "Castellated nut",
          "lines": [
            "A nut with slots in its crown allowing a split pin through",
            "a drilled bolt to lock it positively"
          ]
        },
        {
          "title": "Self-locking nut",
          "lines": [
            "A nut with a built-in locking feature, fibre-insert or all-metal,",
            "that resists loosening by prevailing friction"
          ]
        },
        {
          "title": "Prevailing torque",
          "lines": [
            "The torque required to run a self-locking nut along a bolt before",
            "clamping; the measure of its locking action"
          ]
        },
        {
          "title": "Anchor nut",
          "lines": [
            "A nut fixed to structure in a plate, allowing a bolt",
            "to be fitted from one side only"
          ]
        },
        {
          "title": "Floating anchor nut",
          "lines": [
            "An anchor nut held loosely in a cage so it can move",
            "slightly and align with its bolt"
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
          "title": "Machine screw",
          "lines": [
            "A specified screw, threaded along most of its length, used for lightly",
            "loaded, frequently removed joints and panels"
          ]
        },
        {
          "title": "Stud",
          "lines": [
            "A headless rod threaded at one or both ends, one end permanently anchored",
            "in a component, the other receiving a nut"
          ]
        },
        {
          "title": "Stud driver",
          "lines": [
            "A tool that grips a stud without damaging its threads, used to",
            "drive it to its specified depth"
          ]
        },
        {
          "title": "Stud extractor",
          "lines": [
            "A gripping tool used to unscrew a stud",
            "from its anchored hole"
          ]
        },
        {
          "title": "Threaded insert",
          "lines": [
            "A fitting installed in a damaged hole to restore",
            "the original standard internal thread"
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
          "title": "Self-tapping screw",
          "lines": [
            "A screw that forms or cuts its own thread in a plain hole as it is",
            "driven, for lightly loaded non-structural use"
          ]
        },
        {
          "title": "Thread-forming screw",
          "lines": [
            "A self-tapping screw that displaces ductile material",
            "into a thread rather than cutting it"
          ]
        },
        {
          "title": "Dowel",
          "lines": [
            "A precision pin fitted in reamed holes to locate two mating",
            "parts exactly relative to each other"
          ]
        },
        {
          "title": "Primary structure",
          "lines": [
            "Structure whose failure would seriously endanger the aircraft;",
            "it requires specified, controlled fasteners"
          ]
        },
        {
          "title": "Locating pin",
          "lines": [
            "A pin, such as a dowel, whose function is to position",
            "mating parts accurately at assembly"
          ]
        }
      ]
    }
  },
};
