// src/lib/fam/easaM7MediaParts/partC.ts
//
// Media das lições dos Módulos 8, 9, 10 e 11 do curso EASA Module 7
// (easa-m7) que ficam com diagrama: cada lição tem UM diagrama exacto
// desenhado pela casa a partir dos Key terms da própria lição.
// Em dúvida sobre direitos, a imagem não entra (regra da casa) — aqui
// são só diagramas de texto da casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_C: Record<string, Hf1MediaEntry> = {
  '8.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Riveted joint",
          "lines": [
            "a permanent joint in which sheets are clamped between the manufactured and driven heads",
            "of upset rivets, carrying load mainly in shear"
          ]
        },
        {
          "title": "Pitch",
          "lines": [
            "the distance between the centres of adjacent",
            "rivets in the same row"
          ]
        },
        {
          "title": "Edge distance",
          "lines": [
            "the distance from the centre of a rivet hole to the nearest edge",
            "of the sheet; also called margin"
          ]
        },
        {
          "title": "Lap joint",
          "lines": [
            "a joint in which the sheets overlap and the rivets pass",
            "through the overlap, working in single shear"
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
          "title": "Rivet gun",
          "lines": [
            "the pneumatic hammer that drives the rivet",
            "through a fitted set against the bucking bar"
          ]
        },
        {
          "title": "Bucking bar",
          "lines": [
            "the shaped steel mass held against the rivet shank",
            "to form the driven head as the gun drives"
          ]
        },
        {
          "title": "Rivet set",
          "lines": [
            "the interchangeable gun attachment whose cup",
            "matches the form of the rivet's manufactured head"
          ]
        },
        {
          "title": "Rivet squeezer",
          "lines": [
            "a hand or pneumatic tool that upsets the rivet by compression",
            "in one stroke, used where its throat can reach"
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
          "title": "Driven head",
          "lines": [
            "the head formed on the rivet shank during installation, judged by",
            "its proportions against the shank diameter; also called the shop head"
          ]
        },
        {
          "title": "Clinched rivet",
          "lines": [
            "a rivet whose driven head has tipped over to one side",
            "instead of forming squarely over the hole"
          ]
        },
        {
          "title": "Smoking rivet",
          "lines": [
            "a loose rivet showing a dark fretting deposit",
            "around its head, indicating movement in the joint"
          ]
        },
        {
          "title": "Rivet gauge",
          "lines": [
            "a simple gauge used to check the diameter and height",
            "of a driven head against standard proportions"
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
          "title": "Grip",
          "lines": [
            "the total thickness of material a rivet or fastener",
            "must clamp, which determines the length selected"
          ]
        },
        {
          "title": "Temporary fastener",
          "lines": [
            "a removable clamp fastener (of the cleco type) that holds sheets aligned",
            "and tight during drilling and before riveting"
          ]
        },
        {
          "title": "Shooting",
          "lines": [
            "the trade term for driving a rivet",
            "with gun and bucking bar"
          ]
        },
        {
          "title": "Drilling out",
          "lines": [
            "removing a defective rivet by drilling through its head and punching out",
            "the shank, without enlarging or elongating the hole"
          ]
        }
      ]
    }
  },
  '9.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Bend radius",
          "lines": [
            "the radius of a bend measured to the centreline",
            "of the tube, controlling wall thinning and flattening"
          ]
        },
        {
          "title": "Flattening",
          "lines": [
            "the ovality produced at a bend, measured as the difference",
            "between the largest and smallest diameters there"
          ]
        },
        {
          "title": "Tube bender",
          "lines": [
            "a hand or powered tool with a former grooved to the tube size,",
            "which supports the wall while forming the bend"
          ]
        },
        {
          "title": "Spring-back",
          "lines": [
            "the partial return of a formed bend toward its original shape",
            "when the forming pressure is released"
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
          "title": "Flare",
          "lines": [
            "the conical opening formed on a tube end, drawn against a matching seat",
            "in the fitting to make a metal-to-metal seal"
          ]
        },
        {
          "title": "Flaring tool",
          "lines": [
            "the tool that clamps the tube and forms the flare",
            "with a cone to the standard angle"
          ]
        },
        {
          "title": "Bead (bell)",
          "lines": [
            "the raised ridge formed near a tube end so a clamped hose",
            "cannot blow off under pressure"
          ]
        },
        {
          "title": "Coupling nut",
          "lines": [
            "the nut that draws the flare against its seat",
            "in the fitting and holds the joint together"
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
          "title": "Chafing",
          "lines": [
            "wear of a pipe or hose caused by rubbing against structure,",
            "a clamp or another pipe under vibration"
          ]
        },
        {
          "title": "Proof pressure test",
          "lines": [
            "subjecting a pipe or system to a specified pressure to demonstrate",
            "it is leak-free and undistorted before service"
          ]
        },
        {
          "title": "Weep",
          "lines": [
            "a slight leak at a joint, shown by fluid gathering slowly",
            "at the connection; evidence the joint is not sealed"
          ]
        },
        {
          "title": "Perishing",
          "lines": [
            "the ageing of a hose's rubber or synthetic material, shown by hardening,",
            "cracking and loss of flexibility"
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
          "title": "Clamp",
          "lines": [
            "a support that holds a pipe to structure at set intervals,",
            "cushioned where required to prevent chafing of the pipe"
          ]
        },
        {
          "title": "Clearance",
          "lines": [
            "the maintained distance between a pipe and structure,",
            "moving parts, hot components or other pipes"
          ]
        },
        {
          "title": "Lay line",
          "lines": [
            "the line printed along a hose's length, which must run straight",
            "in the installed hose as witness that it is not twisted"
          ]
        },
        {
          "title": "Torque",
          "lines": [
            "the controlled tightening applied to a union, to the value",
            "or method the approved data specifies"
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
          "title": "Spring rate",
          "lines": [
            "the load required to deflect a spring by a unit",
            "of length; its designed stiffness"
          ]
        },
        {
          "title": "Free length",
          "lines": [
            "the length of an unloaded spring, fixing the load",
            "it applies at its installed length"
          ]
        },
        {
          "title": "Permanent set",
          "lines": [
            "a lasting loss of free length after a spring has been overstressed,",
            "so it no longer returns to its original dimensions"
          ]
        },
        {
          "title": "Compression spring",
          "lines": [
            "a spring designed to resist being shortened,",
            "working in push"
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
          "title": "Pitting",
          "lines": [
            "localised corrosion eating small cavities into the wire's surface,",
            "acting as stress raisers where the stress is highest"
          ]
        },
        {
          "title": "Stress raiser",
          "lines": [
            "a notch, pit, score or sharp change of section that concentrates",
            "stress and can originate a fatigue crack"
          ]
        },
        {
          "title": "End coil",
          "lines": [
            "the coil at the end of a spring, formed to seat against",
            "its abutment; a common site of cracking"
          ]
        },
        {
          "title": "Dye penetrant inspection",
          "lines": [
            "a crack-detection method using penetrating dye and developer",
            "to reveal surface-breaking defects"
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
          "title": "Spring tester",
          "lines": [
            "a bench instrument that deflects a spring through measured travel",
            "while reading the load it develops"
          ]
        },
        {
          "title": "Load at length",
          "lines": [
            "the force a spring develops when held at a specified length,",
            "compared against the data's figure and tolerance"
          ]
        },
        {
          "title": "Tolerance",
          "lines": [
            "the permitted variation from a specified value within which",
            "a measured result remains acceptable"
          ]
        },
        {
          "title": "Matched set",
          "lines": [
            "springs selected or tested to work together with closely",
            "similar characteristics in one mechanism"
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
          "title": "Fatigue crack",
          "lines": [
            "a crack that grows progressively under repeated loading, typically from a stress raiser,",
            "until the remaining section fractures"
          ]
        },
        {
          "title": "Hydrogen embrittlement",
          "lines": [
            "loss of ductility in high-strength steel caused by absorbed hydrogen, often from",
            "uncontrolled plating or processing, leading to brittle fracture"
          ]
        },
        {
          "title": "Overstress",
          "lines": [
            "loading a spring beyond its design deflection or at excessive",
            "temperature, causing set or rate loss"
          ]
        },
        {
          "title": "Beach marks",
          "lines": [
            "the curved lines on a fatigue fracture face marking",
            "the successive positions of the growing crack front"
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
          "title": "Bearing",
          "lines": [
            "a component that supports a rotating or moving part on rolling or sliding",
            "contact, carrying load with low friction"
          ]
        },
        {
          "title": "Raceway",
          "lines": [
            "the hardened track on the inner or outer race",
            "on which the rolling elements run"
          ]
        },
        {
          "title": "Cage",
          "lines": [
            "the component that separates and spaces the rolling elements",
            "around the raceway; also called a separator or retainer"
          ]
        },
        {
          "title": "Internal clearance",
          "lines": [
            "the total movement possible between the races of an unmounted",
            "bearing, measured against the data's limits"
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
          "title": "Lubricant film",
          "lines": [
            "the layer of oil or grease that separates rolling elements",
            "from raceways, preventing metal-to-metal contact"
          ]
        },
        {
          "title": "Churning",
          "lines": [
            "the working of excess grease by the rolling elements,",
            "generating heat in an over-filled bearing"
          ]
        },
        {
          "title": "Grease compatibility",
          "lines": [
            "the ability of greases to be mixed without reacting;",
            "incompatible greases must not be mixed in a bearing"
          ]
        },
        {
          "title": "Fill",
          "lines": [
            "the specified quantity of lubricant for a bearing",
            "or cavity, given in the approved data"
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
          "title": "True brinelling",
          "lines": [
            "indentations in the raceway at rolling-element spacing,",
            "pressed in by impact or excessive static load"
          ]
        },
        {
          "title": "False brinelling",
          "lines": [
            "wear depressions at rolling-element spacing caused by vibration",
            "while the bearing is stationary"
          ]
        },
        {
          "title": "Spalling",
          "lines": [
            "the breaking away of surface material as the end stage",
            "of rolling-contact fatigue; also called flaking"
          ]
        },
        {
          "title": "Scoring",
          "lines": [
            "lines worn in the direction of rotation by debris",
            "or a failed lubricant film"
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
          "title": "Contamination",
          "lines": [
            "the entry of dirt or debris into a bearing,",
            "the principal cause of premature failure"
          ]
        },
        {
          "title": "Mounting force",
          "lines": [
            "the force applied when fitting a bearing, which must act through the race",
            "being fitted, never through the rolling elements"
          ]
        },
        {
          "title": "Misalignment",
          "lines": [
            "a lack of truth between shaft and housing",
            "that loads one edge of the raceway"
          ]
        },
        {
          "title": "Rolling-contact fatigue",
          "lines": [
            "the eventual failure of a loaded rolling surface by subsurface",
            "cracking, ending in spalling"
          ]
        }
      ]
    }
  },
};
