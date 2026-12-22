// src/lib/fam/easaM7MediaParts/partD.ts
//
// Media das lições dos Módulos 12, 13, 14 e 15 do curso EASA Module 7
// (easa-m7) que ficam com diagrama: cada lição tem UM diagrama exacto
// desenhado pela casa a partir dos Key terms da própria lição.
// Em dúvida sobre direitos, a imagem não entra (regra da casa) — aqui
// são só diagramas de texto da casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_D: Record<string, Hf1MediaEntry> = {
  '12.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        { "title": "Backlash", "lines": ["the small free movement between meshing gear teeth", "when one gear is held and the other is rocked"] },
        { "title": "Pitting", "lines": ["small surface craters on a tooth flank", "caused by surface fatigue under repeated load"] },
        { "title": "Scoring", "lines": ["lines dragged across a tooth flank in the direction of sliding,", "caused by abrasive contamination or oil-film failure"] },
        { "title": "Scuffing", "lines": ["severe surface damage where the lubricant film fails", "and metal welds and tears"] }
      ]
    }
  },
  '12.2': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        { "title": "Glazing", "lines": ["a hard, shiny belt surface that has lost friction", "and slips under load"] },
        { "title": "Chain elongation", "lines": ["the increase in a chain's effective pitch length", "caused by wear at many pins and bushes"] },
        { "title": "Hooked tooth", "lines": ["a sprocket tooth worn into a leaning,", "sharpened profile by a worn chain"] },
        { "title": "Belt tension", "lines": ["the installed tightness of a belt, set to the value", "and method given in the approved data"] }
      ]
    }
  },
  '12.3': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        { "title": "Screw jack", "lines": ["an actuator in which a rotating threaded screw drives through a nut", "to produce slow, powerful linear movement"] },
        { "title": "End play", "lines": ["axial free movement in a shaft, screw or assembly,", "measured against the limit in the approved data"] },
        { "title": "Bellcrank", "lines": ["a lever pivoted at its corner that changes", "the direction of a push–pull movement"] },
        { "title": "Quadrant", "lines": ["a sector-shaped lever, often carrying cable or rod attachments,", "pivoting about its centre"] }
      ]
    }
  },
  '12.4': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        { "title": "Push–pull rod", "lines": ["a rigid rod transmitting force in both", "tension and compression between two points"] },
        { "title": "Rod end", "lines": ["the fitting at the end of a rod, usually threaded for adjustment", "and carrying a bearing at its eye"] },
        { "title": "Lost motion", "lines": ["output movement lost to the sum of clearances", "and play in a system of joints"] },
        { "title": "Brinelling", "lines": ["indentation of a bearing race by the rolling", "elements under load or impact"] }
      ]
    }
  },
  '13.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        { "title": "Swaging", "lines": ["compressing a metal fitting onto a cable with a die under pressure", "so the metal flows around and grips the wires and strands"] },
        { "title": "Terminal", "lines": ["the end fitting swaged onto a cable,", "providing its attachment to the system"] },
        { "title": "Go/no-go gauge", "lines": ["a gauge that verifies a finished swage diameter", "is within its permitted limits"] },
        { "title": "Proof load", "lines": ["a test load applied to a finished assembly", "to demonstrate the integrity of its terminations"] }
      ]
    }
  },
  '13.2': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        { "title": "Fairlead", "lines": ["a guide, usually of low-friction material, that supports and directs", "a cable where it changes direction slightly or passes structure"] },
        { "title": "Broken wires", "lines": ["individual wires of a cable fractured by fatigue or wear,", "counted and dispositioned as the approved data directs"] },
        { "title": "Kink", "lines": ["a sharp permanent distortion of a cable,", "which damages the rope at that point beyond further use"] },
        { "title": "Internal corrosion", "lines": ["corrosion between the strands inside a cable,", "hidden from external view and a rejection finding where established"] }
      ]
    }
  },
  '13.3': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        { "title": "Tensiometer", "lines": ["an instrument that measures cable tension by the force", "required to deflect the cable a set amount"] },
        { "title": "Proof load test", "lines": ["loading a finished assembly to a stated load for a stated time", "to prove its terminations"] },
        { "title": "Rigging", "lines": ["the adjustment of a control system to give", "the specified tensions, travels and positions"] },
        { "title": "Temperature correction", "lines": ["the adjustment of a rigging value for the difference in thermal", "expansion between cable and airframe"] }
      ]
    }
  },
  '13.4': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        { "title": "Bowden cable", "lines": ["a flexible inner cable sliding inside an anchored flexible outer casing,", "transmitting pull — or push and pull — around bends"] },
        { "title": "Outer casing", "lines": ["the flexible housing of a Bowden cable, anchored at both ends,", "against which the inner cable reacts"] },
        { "title": "Lost motion", "lines": ["output movement lost to friction,", "compression or clearance in a flexible system"] },
        { "title": "Bend radius", "lines": ["the tightness of a bend in a cable run or casing,", "which must not be smaller than the approved data allows"] }
      ]
    }
  },
  '14.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        { "title": "Marking out", "lines": ["transferring a part's flat pattern — outline, holes and bend lines —", "onto the sheet before cutting and forming"] },
        { "title": "Datum", "lines": ["the single true edge or line from which", "all layout dimensions are measured"] },
        { "title": "Flat pattern", "lines": ["the developed flat shape of a part,", "including the material its bends will consume"] },
        { "title": "Grain direction", "lines": ["the direction imparted to sheet metal by rolling,", "affecting how it may be bent without cracking"] }
      ]
    }
  },
  '14.2': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        { "title": "Bend allowance", "lines": ["the length of material consumed by a bend,", "measured along the neutral axis through the bend"] },
        { "title": "Neutral axis", "lines": ["the layer within a bend that neither stretches nor compresses,", "whose length is unchanged by bending"] },
        { "title": "Setback", "lines": ["the distance from the tangent point of a bend", "to the mould point where the extended flat faces would meet"] },
        { "title": "Inside bend radius", "lines": ["the radius of the inner face of a bend,", "one of the factors deciding bend allowance"] }
      ]
    }
  },
  '14.3': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        { "title": "Minimum bend radius", "lines": ["the smallest inside radius to which a given material and thickness", "may be bent without cracking, as given in the approved data"] },
        { "title": "Springback", "lines": ["the partial return of formed metal towards its flat state", "when the forming force is released"] },
        { "title": "Brake", "lines": ["a folding machine that clamps sheet", "and folds a straight bend along a line"] },
        { "title": "Work hardening", "lines": ["the increase in hardness and brittleness of metal", "caused by cold working such as bending"] }
      ]
    }
  },
  '14.4': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        { "title": "Edge distance", "lines": ["the distance from a hole centre to the edge of the sheet,", "which must meet the minimum the approved data specifies"] },
        { "title": "Radius gauge", "lines": ["a gauge with a set of profiles used to check", "the radius of a bend or fillet"] },
        { "title": "Structural repair manual (SRM)", "lines": ["the manufacturer's approved data giving repair schemes", "and limits for an aircraft's structure"] },
        { "title": "Disposition", "lines": ["the authorised decision on a finding:", "use as is, repair to a scheme, or reject"] }
      ]
    }
  },
  '15.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        { "title": "Bonding", "lines": ["joining materials with an adhesive so that", "the cured joint carries structural load"] },
        { "title": "Surface preparation", "lines": ["the specified cleaning and abrasion of a surface before bonding,", "on which bonded strength principally depends"] },
        { "title": "Pot life", "lines": ["the working time of a mixed adhesive or resin", "before curing makes it unusable"] },
        { "title": "Shelf life", "lines": ["the permitted storage period of a material,", "after which it must not be used"] }
      ]
    }
  },
  '15.2': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        { "title": "Out-life", "lines": ["the permitted cumulative time a material such as pre-preg", "may spend out of cold storage before use"] },
        { "title": "Pre-preg", "lines": ["reinforcement material pre-impregnated with resin,", "stored cold and cured under heat and pressure"] },
        { "title": "Condensation", "lines": ["moisture deposited from the air onto a cold surface,", "contaminating material or a prepared bond surface"] },
        { "title": "Porosity", "lines": ["small voids within a cured laminate or bond line,", "caused by vaporised moisture or trapped air"] }
      ]
    }
  },
  '15.3': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        { "title": "Delamination", "lines": ["separation between the plies of a laminate,", "often hidden beneath an unmarked surface"] },
        { "title": "Disbond", "lines": ["separation between bonded elements, such as skin and core", "or a bonded fitting and its parent structure"] },
        { "title": "Tap test", "lines": ["tapping a surface systematically and judging internal separation", "by the change from a clear ring to a dull response"] },
        { "title": "Ultrasonic inspection", "lines": ["an NDT method sending sound through a part and reading reflections", "to find and size internal separations and voids"] }
      ]
    }
  },
  '15.4': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        { "title": "Cold storage", "lines": ["refrigerated storage that suspends the curing clock", "of pre-pregs and adhesives within their stated limits"] },
        { "title": "Life record", "lines": ["the tracked history of a material's shelf life and out-life,", "without which it cannot be used for structure"] },
        { "title": "Blanking", "lines": ["sealing openings in a removed part or system", "against dirt, moisture and foreign objects"] },
        { "title": "Segregation", "lines": ["keeping expired, waste or unserviceable material physically separate", "from serviceable stock so it cannot be used in error"] }
      ]
    }
  },
};
