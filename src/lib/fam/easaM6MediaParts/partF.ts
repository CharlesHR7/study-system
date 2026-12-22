// src/lib/fam/easaM6MediaParts/partF.ts
//
// Media das lições dos Módulos 15 e 16 do curso EASA Module 6
// (easa-m6) que ficam com diagrama: cada lição tem UM diagrama exacto
// desenhado pela casa a partir dos Key terms da própria lição.
// Em dúvida sobre direitos, a imagem não entra (regra da casa) — aqui
// são só diagramas de texto da casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_F: Record<string, Hf1MediaEntry> = {
  '15.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Wire rope",
          "lines": [
            "A cable built from wires twisted into strands and strands",
            "laid around a core, giving strength combined with flexibility"
          ]
        },
        {
          "title": "7×7 cable",
          "lines": [
            "A cable of seven strands of seven wires; comparatively stiff,",
            "used where flexibility demands are moderate"
          ]
        },
        {
          "title": "7×19 cable",
          "lines": [
            "A cable of seven strands of nineteen finer wires; extra-flexible,",
            "used for control runs working over pulleys"
          ]
        },
        {
          "title": "Preformed cable",
          "lines": [
            "Cable whose wires and strands are shaped during manufacture",
            "to the helical form they occupy in the finished cable"
          ]
        }
      ]
    }
  },
  '15.2': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Swaged terminal",
          "lines": [
            "An end fitting compressed onto the cable by a swaging tool so it",
            "grips the cable and develops its full rated strength"
          ]
        },
        {
          "title": "Turnbuckle",
          "lines": [
            "An adjustable coupling with a barrel threaded right-hand at one end",
            "and left-hand at the other, used to set cable tension"
          ]
        },
        {
          "title": "Fork end",
          "lines": [
            "A clevis-shaped turnbuckle terminal that straddles a lug",
            "or horn and is secured by a pin"
          ]
        },
        {
          "title": "Compensation device",
          "lines": [
            "A device in a cable system that absorbs differential thermal expansion",
            "between cable and airframe to hold tension steady"
          ]
        }
      ]
    }
  },
  '15.3': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Pulley",
          "lines": [
            "A grooved wheel on a bearing that changes a cable's direction,",
            "sized to the cable and fitted with a guard"
          ]
        },
        {
          "title": "Pulley guard",
          "lines": [
            "A pin, strap or cover fitted close across a pulley groove to keep",
            "a slack cable from leaving the groove"
          ]
        },
        {
          "title": "Fairlead",
          "lines": [
            "A low-friction guide that supports a cable where it passes through",
            "structure, preventing chafing without deflecting it"
          ]
        },
        {
          "title": "Quadrant",
          "lines": [
            "A grooved wheel or part-wheel fixed to a shaft,",
            "converting cable pull into shaft rotation"
          ]
        }
      ]
    }
  },
  '15.4': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Bowden cable",
          "lines": [
            "A flexible control with a stranded inner cable sliding in a helical",
            "casing anchored at both ends; works principally in tension"
          ]
        },
        {
          "title": "Push-pull control",
          "lines": [
            "A flexible control whose supported inner core transmits",
            "both push and pull between control and operated item"
          ]
        },
        {
          "title": "Casing (conduit)",
          "lines": [
            "The outer flexible housing of a flexible control, anchored at its ends,",
            "inside which the core slides"
          ]
        },
        {
          "title": "Lost motion",
          "lines": [
            "Movement at the input of a control that produces no movement",
            "at the output, caused by wear, slack or core compression"
          ]
        }
      ]
    }
  },
  '16.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Tinned copper",
          "lines": [
            "Copper conductor strands coated with tin to resist corrosion",
            "and ease termination; the standard aircraft conductor"
          ]
        },
        {
          "title": "Stranded conductor",
          "lines": [
            "A conductor made of many fine strands twisted together,",
            "flexing under vibration instead of fracturing"
          ]
        },
        {
          "title": "Wire gauge",
          "lines": [
            "The size designation of a wire; in the AWG system a larger",
            "gauge number means a smaller wire"
          ]
        },
        {
          "title": "Voltage drop",
          "lines": [
            "The voltage lost along a cable's length, increasing with current",
            "and length and decreasing with cross-section"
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
          "title": "High-tension cable",
          "lines": [
            "Heavily insulated cable carrying ignition pulses at thousands",
            "of volts from magneto or ignition unit to spark plug"
          ]
        },
        {
          "title": "Coaxial cable",
          "lines": [
            "A cable with a central conductor, dielectric, and a concentric",
            "outer conductor, whose geometry fixes its impedance"
          ]
        },
        {
          "title": "Characteristic impedance",
          "lines": [
            "The radio-frequency property of a coaxial cable, in ohms, fixed",
            "by its dimensions and dielectric; the system is matched to it"
          ]
        },
        {
          "title": "Dielectric",
          "lines": [
            "The insulating material between a coaxial cable's conductors,",
            "part of what determines its impedance"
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
          "title": "Crimping",
          "lines": [
            "Joining a terminal or splice to a conductor by compressing a metal",
            "barrel around the strands with a calibrated tool"
          ]
        },
        {
          "title": "Crimp terminal",
          "lines": [
            "A termination — ring, spade, pin or socket — with a barrel designed",
            "to be crimped onto a wire of a specified gauge range"
          ]
        },
        {
          "title": "Splice",
          "lines": [
            "A crimped in-line joint",
            "connecting two or more conductors"
          ]
        },
        {
          "title": "Inspection window",
          "lines": [
            "A hole or window in a terminal barrel through which the inserted",
            "conductor must be visible after crimping"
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
          "title": "Connector",
          "lines": [
            "A separable coupling between cable runs or between a cable and",
            "equipment, consisting of two mating halves with contacts"
          ]
        },
        {
          "title": "Pin and socket",
          "lines": [
            "The male and female electrical contacts that meet",
            "when a connector is mated"
          ]
        },
        {
          "title": "Insert",
          "lines": [
            "The insulating block inside a connector shell that holds the contacts",
            "in position and insulates them from each other"
          ]
        },
        {
          "title": "Current rating",
          "lines": [
            "The maximum current a contact or connector may carry",
            "continuously without overheating"
          ]
        }
      ]
    }
  },
};
