// src/lib/fam/easaM6MediaParts/partE.ts
//
// Media das lições dos Módulos 12, 13 e 14 do curso EASA Module 6
// (easa-m6) que ficam com diagrama: cada lição tem UM diagrama exacto
// desenhado pela casa a partir dos Key terms da própria lição.
// Em dúvida sobre direitos, a imagem não entra (regra da casa) — aqui
// são só diagramas de texto da casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_E: Record<string, Hf1MediaEntry> = {
  '12.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Compression spring",
          "lines": [
            "A helical spring wound with open coils that",
            "resists a pushing load by shortening"
          ]
        },
        {
          "title": "Extension spring",
          "lines": [
            "A helical spring wound with closed coils that resists",
            "a pulling load, usually finished with hooks or loops"
          ]
        },
        {
          "title": "Torsion spring",
          "lines": [
            "A spring loaded by twisting about its axis,",
            "returning torque through its legs"
          ]
        },
        {
          "title": "Leaf spring",
          "lines": [
            "A flat strip, or stack of graduated strips, of",
            "spring material that deflects in bending"
          ]
        }
      ]
    }
  },
  '12.2': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Spring steel",
          "lines": [
            "High-carbon or alloy steel drawn, hardened and",
            "tempered specifically for spring duty"
          ]
        },
        {
          "title": "Spring rate",
          "lines": [
            "The force required to deflect a spring by a unit",
            "of length, also called the spring constant"
          ]
        },
        {
          "title": "Elastic limit",
          "lines": [
            "The maximum stress from which a spring returns",
            "fully to its original shape when unloaded"
          ]
        },
        {
          "title": "Fatigue",
          "lines": [
            "Progressive cracking under repeated loading cycles,",
            "usually starting at a surface defect"
          ]
        }
      ]
    }
  },
  '12.3': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Valve spring",
          "lines": [
            "The spring that closes an engine valve and keeps the",
            "valve train in contact, under severe fatigue duty"
          ]
        },
        {
          "title": "Feel spring",
          "lines": [
            "A spring, often in a cartridge, that provides artificial",
            "control feel increasing with deflection"
          ]
        },
        {
          "title": "Spring bungee",
          "lines": [
            "A spring unit in a control run that transmits force",
            "up to a limit, then yields to pilot override"
          ]
        },
        {
          "title": "Downlock spring",
          "lines": [
            "A spring that holds a landing-gear lock link in its",
            "locked, over-centre position"
          ]
        }
      ]
    }
  },
  '12.4': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Permanent set",
          "lines": [
            "The lasting change of shape or length kept after",
            "stress beyond the elastic limit"
          ]
        },
        {
          "title": "Free length",
          "lines": [
            "The unloaded length of a spring, used as an",
            "inspection check of its condition"
          ]
        },
        {
          "title": "Corrosion pitting",
          "lines": [
            "Localised corrosion craters in a spring's surface that",
            "concentrate stress and start fatigue cracks"
          ]
        },
        {
          "title": "Stored energy",
          "lines": [
            "The energy held in a deflected spring, released",
            "suddenly if restraint is removed uncontrolled"
          ]
        }
      ]
    }
  },
  '13.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Radial load",
          "lines": [
            "A load acting at right angles to the",
            "axis of a shaft or bearing"
          ]
        },
        {
          "title": "Axial load",
          "lines": [
            "A load acting along the axis of a shaft,",
            "also called a thrust load"
          ]
        },
        {
          "title": "Race",
          "lines": [
            "A hardened ring of a rolling bearing whose ground",
            "track the rolling elements run in"
          ]
        },
        {
          "title": "Rolling element",
          "lines": [
            "A ball or roller that carries load between the races",
            "by rolling instead of sliding"
          ]
        }
      ]
    }
  },
  '13.2': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Plain bearing",
          "lines": [
            "A bearing, such as a bush, that carries load on sliding",
            "contact across a lubricated surface"
          ]
        },
        {
          "title": "Ball bearing",
          "lines": [
            "A rolling bearing using balls, suited to high speed and",
            "combined radial and moderate axial loads"
          ]
        },
        {
          "title": "Tapered roller bearing",
          "lines": [
            "A roller bearing with cone-shaped elements and raceways,",
            "carrying heavy radial and axial loads together"
          ]
        },
        {
          "title": "Needle bearing",
          "lines": [
            "A roller bearing using many thin rollers, giving high",
            "load capacity in very small radial space"
          ]
        }
      ]
    }
  },
  '13.3': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Rod-end bearing",
          "lines": [
            "A bearing with a swivelling ball in a threaded housing,",
            "connecting control rods while allowing misalignment"
          ]
        },
        {
          "title": "Angular-contact bearing",
          "lines": [
            "A ball bearing whose races meet the balls at an angle,",
            "built to carry axial load and locate a shaft precisely"
          ]
        },
        {
          "title": "Wheel bearing",
          "lines": [
            "In aircraft practice, usually a tapered roller bearing in",
            "opposed pairs, adjusted as the approved data directs"
          ]
        },
        {
          "title": "Spherical bearing",
          "lines": [
            "A bearing whose inner member is a ball free to swivel in",
            "its housing, taking combined load with misalignment"
          ]
        }
      ]
    }
  },
  '13.4': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Brinelling",
          "lines": [
            "Indentation of a raceway by the rolling elements under",
            "impact or excessive load"
          ]
        },
        {
          "title": "Spalling",
          "lines": [
            "Flaking away of material from a raceway or rolling",
            "element surface, a sign of fatigue or overload"
          ]
        },
        {
          "title": "False brinelling",
          "lines": [
            "Wear marks at rolling-element spacing caused by",
            "vibration while the bearing is stationary"
          ]
        },
        {
          "title": "Contamination",
          "lines": [
            "Dirt, grit or foreign material inside a bearing, denting",
            "surfaces and seeding early failure"
          ]
        }
      ]
    }
  },
  '14.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Spur gear",
          "lines": [
            "A gear with straight teeth parallel to its axis, meshing",
            "between parallel shafts with no axial thrust"
          ]
        },
        {
          "title": "Helical gear",
          "lines": [
            "A gear with teeth cut at an angle to its axis, running",
            "smoother than a spur gear but producing axial thrust"
          ]
        },
        {
          "title": "Bevel gear",
          "lines": [
            "A gear with teeth cut on a cone, transmitting between",
            "shafts that meet at an angle"
          ]
        },
        {
          "title": "Worm gear",
          "lines": [
            "A screw-like gear meshing with a toothed wheel, giving a",
            "large single-stage reduction and resisting back-driving"
          ]
        }
      ]
    }
  },
  '14.2': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Gear ratio",
          "lines": [
            "The ratio of teeth on the driven gear to teeth on the",
            "driving gear, fixing the speed relationship"
          ]
        },
        {
          "title": "Driving gear",
          "lines": [
            "The gear that brings power into",
            "a mesh or gear train"
          ]
        },
        {
          "title": "Driven gear",
          "lines": [
            "The gear that takes power out of",
            "a mesh or gear train"
          ]
        },
        {
          "title": "Reduction gearing",
          "lines": [
            "A gear arrangement whose output turns slower than",
            "its input, with correspondingly increased torque"
          ]
        }
      ]
    }
  },
  '14.3': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Idler gear",
          "lines": [
            "An intermediate gear that changes direction and bridges",
            "distance without changing the overall ratio"
          ]
        },
        {
          "title": "Mesh pattern",
          "lines": [
            "The contact area shown on gear teeth, revealing",
            "the alignment of the meshing pair"
          ]
        },
        {
          "title": "Backlash",
          "lines": [
            "The small clearance between meshing gear teeth,",
            "necessary for lubrication and free running"
          ]
        },
        {
          "title": "Gear mesh",
          "lines": [
            "The engagement of the teeth of two gears, through",
            "which power is transmitted tooth to tooth"
          ]
        }
      ]
    }
  },
  '14.4': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "V-belt",
          "lines": [
            "A belt of trapezoidal section that drives by wedging",
            "into a grooved pulley"
          ]
        },
        {
          "title": "Timing belt",
          "lines": [
            "A toothed belt engaging grooved pulleys, giving a positive,",
            "slip-free drive that keeps shafts in exact step"
          ]
        },
        {
          "title": "Pulley",
          "lines": [
            "A wheel, flat, grooved or toothed, around which",
            "a belt runs to transmit drive"
          ]
        },
        {
          "title": "Roller chain",
          "lines": [
            "A chain of pins, bushes and rollers between side plates,",
            "engaging sprocket teeth for a positive drive"
          ]
        }
      ]
    }
  },
};
