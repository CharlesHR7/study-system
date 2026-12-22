// src/lib/fam/easaM6MediaParts/partB.ts
//
// Media das lições dos Módulos 3, 4 e 5 do curso EASA Module 6
// (easa-m6) que ficam com diagrama: cada lição tem UM diagrama exacto
// desenhado pela casa a partir dos Key terms da própria lição.
// Em dúvida sobre direitos, a imagem não entra (regra da casa) — aqui
// são só diagramas de texto da casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_B: Record<string, Hf1MediaEntry> = {
  '3.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Composite material",
          "lines": [
            "A material made by combining a reinforcing fibre with a matrix resin",
            "so the combination has properties neither has alone"
          ]
        },
        {
          "title": "Matrix",
          "lines": [
            "The resin, commonly epoxy, that binds the fibres,",
            "transfers load between them and protects them"
          ]
        },
        {
          "title": "Anisotropy",
          "lines": [
            "Having properties that differ with direction; a laminate is strong",
            "along its fibres and much weaker across them"
          ]
        },
        {
          "title": "Laminate",
          "lines": [
            "A structure built from layers (plies) of fibre reinforcement",
            "laid at chosen angles and cured together"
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
          "title": "Sealant",
          "lines": [
            "A flexible material applied to joints and gaps to prevent the passage",
            "of fuel, water, air or other fluids; not normally structural"
          ]
        },
        {
          "title": "Structural adhesive",
          "lines": [
            "An adhesive formulated and applied to carry load",
            "in a bonded joint, in film or paste form"
          ]
        },
        {
          "title": "Surface preparation",
          "lines": [
            "The cleaning, abrasion and treatment of surfaces before bonding;",
            "the step that largely decides the joint's strength"
          ]
        },
        {
          "title": "Pot life",
          "lines": [
            "The usable working time of a mixed sealant or adhesive,",
            "after which it must not be applied"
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
          "title": "Delamination",
          "lines": [
            "Separation of the plies within a laminate, destroying",
            "the load-sharing the layers were cured to provide"
          ]
        },
        {
          "title": "Disbond",
          "lines": [
            "Separation at a bonded interface, such as a skin",
            "detaching from its honeycomb core"
          ]
        },
        {
          "title": "Barely visible impact damage (BVID)",
          "lines": [
            "Impact damage at the threshold of visual detectability",
            "that may conceal extensive internal failure"
          ]
        },
        {
          "title": "Tap test",
          "lines": [
            "Tapping a composite surface with a coin or tap hammer and judging",
            "soundness by the sound: clear and solid, or dull and flat"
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
          "title": "Structural repair manual (SRM)",
          "lines": [
            "The manufacturer's approved publication giving allowable damage limits",
            "and repair schemes for the aircraft structure"
          ]
        },
        {
          "title": "Allowable damage limit",
          "lines": [
            "The maximum damage of a given type and location that may remain,",
            "be monitored or receive a limited repair"
          ]
        },
        {
          "title": "Scarf repair",
          "lines": [
            "A repair in which damaged plies are removed in a taper and replacement",
            "plies are laid in to restore the laminate's thickness and strength"
          ]
        },
        {
          "title": "Vacuum bag",
          "lines": [
            "A sealed film over a repair from which air is drawn",
            "to apply consolidation pressure during cure"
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
          "title": "Spruce",
          "lines": [
            "The benchmark aircraft wood, valued for its strength-to-weight",
            "ratio, straight grain and predictability"
          ]
        },
        {
          "title": "Grain",
          "lines": [
            "The direction of the wood's fibres; wood is strong along",
            "the grain and weak across it"
          ]
        },
        {
          "title": "Moisture content",
          "lines": [
            "The amount of water in wood, which must be controlled because excess",
            "moisture swells, weakens and decays the material"
          ]
        },
        {
          "title": "Resorcinol glue",
          "lines": [
            "A synthetic resin adhesive giving strong, waterproof",
            "joints in wooden aircraft structure"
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
          "title": "Spar",
          "lines": [
            "The principal spanwise beam of a wing, carrying bending loads",
            "in its flanges and shear in its web"
          ]
        },
        {
          "title": "Rib",
          "lines": [
            "A light built-up member giving the wing its aerofoil shape",
            "and transferring air loads to the spars"
          ]
        },
        {
          "title": "Plywood",
          "lines": [
            "Sheet material of thin wood veneers glued with grains crossed,",
            "giving strength in both directions"
          ]
        },
        {
          "title": "Monocoque",
          "lines": [
            "A structure in which the outer skin carries",
            "a major share of the loads"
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
          "title": "Varnish",
          "lines": [
            "The protective coating applied to wooden structure",
            "to seal the wood against moisture"
          ]
        },
        {
          "title": "Ventilation",
          "lines": [
            "The provision of air circulation within a wooden structure",
            "to dry moisture and prevent decay"
          ]
        },
        {
          "title": "Drain hole",
          "lines": [
            "A hole at a low point of a structure allowing trapped water",
            "to escape; it must be kept clear"
          ]
        },
        {
          "title": "End grain",
          "lines": [
            "The exposed fibre ends at a cut across the grain, which absorb",
            "moisture far faster than side grain"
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
          "title": "Decay (rot)",
          "lines": [
            "The breakdown of wood by fungi in the presence of moisture, often",
            "advancing inside a member beneath a sound surface"
          ]
        },
        {
          "title": "Knot",
          "lines": [
            "A defect where a branch interrupted the wood fibres,",
            "weakening and diverting the grain"
          ]
        },
        {
          "title": "Check",
          "lines": [
            "A separation or crack in wood, typically",
            "from drying shrinkage"
          ]
        },
        {
          "title": "Probing",
          "lines": [
            "Testing wood with a blunt point: sound wood resists firmly,",
            "decayed wood accepts the point and crumbles"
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
          "title": "Linen",
          "lines": [
            "The historic premium aircraft fabric woven from flax, strong but",
            "subject to rot and ultraviolet degradation"
          ]
        },
        {
          "title": "Cotton fabric",
          "lines": [
            "Natural aircraft covering fabric, widely used historically,",
            "with the same organic vulnerability to rot"
          ]
        },
        {
          "title": "Polyester fabric",
          "lines": [
            "The modern synthetic aircraft fabric: strong, rot-proof and heat-shrunk,",
            "used with an approved covering system"
          ]
        },
        {
          "title": "Dope",
          "lines": [
            "The traditional lacquer finish applied to fabric to seal the weave,",
            "tauten it and carry the protective coats that follow"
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
          "title": "Rib stitching",
          "lines": [
            "Securing fabric to each rib with a lacing cord passed through",
            "the surface and around the rib at specified spacing"
          ]
        },
        {
          "title": "Surface tape",
          "lines": [
            "A strip of fabric, usually with pinked edges, applied over ribs,",
            "seams and stitching to protect and fair them"
          ]
        },
        {
          "title": "Pinked edge",
          "lines": [
            "A serrated, zig-zag cut edge on tape that lies flat",
            "and resists lifting"
          ]
        },
        {
          "title": "Shrinking",
          "lines": [
            "Tensioning polyester fabric by controlled application of heat",
            "at the temperature the system specifies"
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
          "title": "Fabric tester",
          "lines": [
            "A punch-type instrument giving an indication of fabric strength by the",
            "force needed to press a plunger against the fabric"
          ]
        },
        {
          "title": "Ultraviolet degradation",
          "lines": [
            "Breakdown of fabric and its finish by sunlight, the principal",
            "ageing mechanism of coverings"
          ]
        },
        {
          "title": "Ringworm",
          "lines": [
            "A pattern of curved cracks in a brittle dope finish,",
            "named for its appearance"
          ]
        },
        {
          "title": "Crazing",
          "lines": [
            "A network of fine cracks in a coating",
            "or finish"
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
          "title": "Patch",
          "lines": [
            "A piece of covering fabric applied over cut-out damage and finished",
            "into the covering system to restore the skin"
          ]
        },
        {
          "title": "Rejuvenator",
          "lines": [
            "A preparation applied to an aged dope finish to soften it",
            "and restore flexibility before recoating"
          ]
        },
        {
          "title": "Finish repair",
          "lines": [
            "Repair of the coating system only, valid only over",
            "fabric that tests sound"
          ]
        },
        {
          "title": "Recovering",
          "lines": [
            "Stripping a component or aircraft of its fabric and applying",
            "a complete new covering"
          ]
        }
      ]
    }
  },
};
