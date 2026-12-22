// src/lib/fam/easaM6MediaParts/partD.ts
//
// Media das lições dos Módulos 9, 10 e 11 do curso EASA Module 6
// (easa-m6) que ficam com diagrama: cada lição tem UM diagrama exacto
// desenhado pela casa a partir dos Key terms da própria lição.
// Em dúvida sobre direitos, a imagem não entra (regra da casa) — aqui
// são só diagramas de texto da casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_D: Record<string, Hf1MediaEntry> = {
  '9.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Clamping force",
          "lines": [
            "The compressive force with which a tightened fastener",
            "squeezes the parts of a joint together"
          ]
        },
        {
          "title": "Self-loosening",
          "lines": [
            "The progressive backing-off of a threaded fastener under vibration",
            "or thermal cycling as clamping force is lost"
          ]
        },
        {
          "title": "Positive locking",
          "lines": [
            "Locking that prevents rotation mechanically, by a pin, tab or wire,",
            "independent of friction or preload"
          ]
        },
        {
          "title": "Friction locking",
          "lines": [
            "Locking that resists rotation by added friction or spring pressure,",
            "such as a spring washer or prevailing-torque device"
          ]
        },
        {
          "title": "Locking device",
          "lines": [
            "Any device fitted to prevent a fastener from rotating",
            "or departing after correct tightening"
          ]
        }
      ]
    }
  },
  '9.2': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Tab washer",
          "lines": [
            "A washer with bendable tabs, one bent against the fastener and",
            "one against the component, giving positive locking"
          ]
        },
        {
          "title": "Spring washer",
          "lines": [
            "A washer that maintains spring pressure and friction under a fastener;",
            "a friction device of limited effect once preload is lost"
          ]
        },
        {
          "title": "Locking plate",
          "lines": [
            "A shaped plate engaging two fasteners, or a fastener and the structure,",
            "so that neither can rotate independently"
          ]
        },
        {
          "title": "Split pin",
          "lines": [
            "A pin passed through a castellated nut and a drilled bolt and bent over,",
            "positively preventing the nut from rotating"
          ]
        },
        {
          "title": "Pal-nut",
          "lines": [
            "A thin pressed spring-steel nut run down over a tightened nut,",
            "gripping the bolt threads as a friction lock"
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
          "title": "Wire locking (safety wiring)",
          "lines": [
            "Positive locking in which soft wire links fasteners, arranged so loosening",
            "tightens the wire and pulls the fastener toward tightening"
          ]
        },
        {
          "title": "Pair wiring",
          "lines": [
            "Wire locking in which two fasteners are linked",
            "so that each restrains the other"
          ]
        },
        {
          "title": "Series wiring",
          "lines": [
            "Wire locking in which one continuous run links",
            "several fasteners in sequence"
          ]
        },
        {
          "title": "Pigtail",
          "lines": [
            "The twisted tail of wire beyond the last fastener,",
            "bent down against the work to finish the run safely"
          ]
        },
        {
          "title": "Lock wire",
          "lines": [
            "The soft, corrosion-resistant wire, of specified diameter and material,",
            "used for wire locking; renewed at every disturbance"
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
          "title": "Quick-release fastener",
          "lines": [
            "A panel fastener that locks and releases with a fraction of a turn",
            "or a push, engaging a fixed receptacle in the structure"
          ]
        },
        {
          "title": "Key",
          "lines": [
            "A fitted block seated in keyways in a shaft and hub,",
            "transmitting torque between them"
          ]
        },
        {
          "title": "Circlip",
          "lines": [
            "A spring ring seated in a groove on a shaft (external) or in a bore",
            "(internal), retaining components axially"
          ]
        },
        {
          "title": "Cotter pin",
          "lines": [
            "A pin passed through a hole in a bolt, pin or shaft and bent over,",
            "retaining a nut or preventing a pin from sliding out"
          ]
        },
        {
          "title": "Castellated nut",
          "lines": [
            "A nut with a slotted crown, designed to be locked by a split pin",
            "or cotter pin through a drilled bolt"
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
          "title": "Solid rivet",
          "lines": [
            "A fastener consisting of a shank with a pre-formed head, permanently set",
            "by upsetting the shank end to form a second head"
          ]
        },
        {
          "title": "Universal head",
          "lines": [
            "The general-purpose rounded rivet head form used for most",
            "internal and external structure"
          ]
        },
        {
          "title": "Countersunk head",
          "lines": [
            "A conical rivet head that sits flush in a countersunk hole",
            "where a smooth surface is required"
          ]
        },
        {
          "title": "Head marking",
          "lines": [
            "The raised or recessed mark on a rivet's manufactured head",
            "identifying its alloy"
          ]
        },
        {
          "title": "Driven head",
          "lines": [
            "The second head formed by upsetting the rivet shank",
            "during installation"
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
          "title": "Blind rivet",
          "lines": [
            "A rivet installed from one side only, used where the far side",
            "of the joint is inaccessible"
          ]
        },
        {
          "title": "Stem (mandrel)",
          "lines": [
            "The pin passing through a blind rivet's body, pulled to form the",
            "blind-side head and breaking at a designed notch"
          ]
        },
        {
          "title": "Friction-lock blind rivet",
          "lines": [
            "A blind rivet whose stem is retained by friction alone;",
            "the weaker family, limited to approved applications"
          ]
        },
        {
          "title": "Mechanical-lock blind rivet",
          "lines": [
            "A blind rivet whose stem is positively locked into the body by a ring",
            "or collar, forming a structural fastener"
          ]
        },
        {
          "title": "Setting tool",
          "lines": [
            "The tool, matched to the rivet type, that pulls the stem",
            "and forms the blind rivet"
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
          "title": "Precipitation hardening (age hardening)",
          "lines": [
            "The progressive hardening of a quenched alloy as fine particles",
            "precipitate within it over time"
          ]
        },
        {
          "title": "Solution heat treatment",
          "lines": [
            "Heating an alloy to a specified temperature and quenching it, placing it",
            "in the soft condition from which age hardening proceeds"
          ]
        },
        {
          "title": "Working window",
          "lines": [
            "The limited period after quenching during which an age-hardening rivet",
            "remains soft enough to drive"
          ]
        },
        {
          "title": "Refrigerated storage",
          "lines": [
            "Holding quenched rivets at low temperature to retard age hardening",
            "and extend their drivable life"
          ]
        },
        {
          "title": "Re-solution treatment",
          "lines": [
            "Repeating the solution heat treatment and quench on rivets that have aged,",
            "restoring the drivable condition under the governing specification"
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
          "title": "Grip",
          "lines": [
            "The total thickness of material a rivet must pass",
            "through and clamp"
          ]
        },
        {
          "title": "Galvanic corrosion",
          "lines": [
            "Accelerated corrosion occurring where dissimilar metals are in contact",
            "in the presence of moisture"
          ]
        },
        {
          "title": "Wet assembly",
          "lines": [
            "Installing fasteners with sealant or primer applied, as specified,",
            "to exclude moisture from the joint"
          ]
        },
        {
          "title": "Stock rotation",
          "lines": [
            "Using the oldest serviceable stock first so that limited-life material",
            "is consumed within its limits"
          ]
        },
        {
          "title": "Rivet specification",
          "lines": [
            "The standard and part-number system defining a rivet's head form,",
            "alloy, diameter and length"
          ]
        }
      ]
    }
  },
  '11.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Rigid pipe (tube)",
          "lines": [
            "A formed metal line, permanently routed, used where the run is fixed and",
            "pressure capability and exact geometry are required"
          ]
        },
        {
          "title": "Wall thickness",
          "lines": [
            "The thickness of a tube's wall; with outside diameter it decides",
            "the bore and the pressure capability"
          ]
        },
        {
          "title": "Flexible pipe (hose)",
          "lines": [
            "A layered flexible line — liner, reinforcement and cover — used",
            "where movement or vibration must be accommodated"
          ]
        },
        {
          "title": "Reinforcement",
          "lines": [
            "The braided or spiralled textile or wire layers of a hose",
            "that carry the pressure load"
          ]
        },
        {
          "title": "End fitting",
          "lines": [
            "The fitting assembled onto the end of a hose or formed on a tube,",
            "terminating it in a standard union form"
          ]
        }
      ]
    }
  },
  '11.2': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Colour code",
          "lines": [
            "The standard scheme assigning each aircraft fluid system",
            "its own colour of identification band and label"
          ]
        },
        {
          "title": "Identification label",
          "lines": [
            "The band or tag applied to a pipe run stating its system",
            "by colour, name and symbols"
          ]
        },
        {
          "title": "Lay line",
          "lines": [
            "The information printed along a hose by its maker: specification, size,",
            "pressure rating and date or batch"
          ]
        },
        {
          "title": "Pressure rating",
          "lines": [
            "The maximum working pressure for which a pipe",
            "or hose is approved"
          ]
        },
        {
          "title": "Blanking",
          "lines": [
            "Sealing off a disconnected pipe end against contamination and loss of fluid,",
            "with the line tagged for reconnection"
          ]
        }
      ]
    }
  },
  '11.3': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Union",
          "lines": [
            "A standard demountable pipe joint connecting pipes to each other",
            "or to components by threaded coupling"
          ]
        },
        {
          "title": "Flared union",
          "lines": [
            "A union sealing metal-to-metal between a flared tube end",
            "and a matching conical seat"
          ]
        },
        {
          "title": "Flareless union",
          "lines": [
            "A union sealing by a ferrule that bites and swages",
            "onto the tube under the coupling nut"
          ]
        },
        {
          "title": "Ferrule",
          "lines": [
            "The sleeve in a flareless fitting that grips",
            "and seals against the tube"
          ]
        },
        {
          "title": "Coupling nut",
          "lines": [
            "The nut that draws a union together, providing clamping force while",
            "the designed faces provide the seal"
          ]
        }
      ]
    }
  },
  '11.4': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Minimum bend radius",
          "lines": [
            "The smallest radius to which a pipe or hose may be bent without",
            "wrinkling, thinning or collapsing the section"
          ]
        },
        {
          "title": "Dent",
          "lines": [
            "A local depression in a tube wall, assessed against limits",
            "of depth, shape and position"
          ]
        },
        {
          "title": "Chafing",
          "lines": [
            "Wear of a pipe wall by rubbing against structure, clamps",
            "or other lines under vibration"
          ]
        },
        {
          "title": "Cushioned clamp",
          "lines": [
            "A pipe support clamp with a resilient lining that grips the line",
            "without cutting or fretting it"
          ]
        },
        {
          "title": "Lay line",
          "lines": [
            "The printed line and information along a hose; running straight,",
            "it reveals any twist in the installed hose"
          ]
        }
      ]
    }
  },
};
