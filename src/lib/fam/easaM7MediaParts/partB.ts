// src/lib/fam/easaM7MediaParts/partB.ts
//
// Media das lições dos Módulos 4 a 7 do curso EASA Module 7
// (easa-m7) que ficam com diagrama: cada lição tem UM diagrama exacto
// desenhado pela casa a partir dos Key terms da própria lição.
// Em dúvida sobre direitos, a imagem não entra (regra da casa) — aqui
// são só diagramas de texto da casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_B: Record<string, Hf1MediaEntry> = {
  '4.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Electric shock",
          "lines": [
            "the passage of electric current through the body,",
            "causing effects from perception to burns, loss of muscle control"
          ]
        },
        {
          "title": "Let-go threshold",
          "lines": [
            "the current level at which involuntary muscle",
            "contraction prevents the victim from releasing a gripped conductor"
          ]
        },
        {
          "title": "Current path",
          "lines": [
            "the route current takes through the body between entry",
            "and exit points; paths crossing the chest endanger the heart most"
          ]
        },
        {
          "title": "Body resistance",
          "lines": [
            "the opposition the body presents to current flow,",
            "greatly reduced by wet, broken or sweaty skin"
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
          "title": "Arc flash",
          "lines": [
            "the thermal event of an electric arc: intense heat",
            "and light causing burns and eye damage without contact"
          ]
        },
        {
          "title": "Arc blast",
          "lines": [
            "the pressure wave and expelled molten material",
            "produced by the explosive formation of an arc"
          ]
        },
        {
          "title": "Stored energy",
          "lines": [
            "energy remaining in a component after supply",
            "is removed, as in charged capacitors and batteries"
          ]
        },
        {
          "title": "Capacitor",
          "lines": [
            "a component that stores electrical charge and",
            "can deliver it after power is switched off"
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
          "title": "Thermal runaway",
          "lines": [
            "a self-accelerating heating failure in a cell, where heat",
            "generated drives further reaction until the cell's energy is spent"
          ]
        },
        {
          "title": "Electrolyte",
          "lines": [
            "the chemical medium inside a battery; in aircraft batteries,",
            "corrosive acids or alkalis that attack skin, eyes and structure"
          ]
        },
        {
          "title": "Venting",
          "lines": [
            "the release of gas from a cell under internal",
            "pressure, an early visible stage of battery failure"
          ]
        },
        {
          "title": "Quarantine",
          "lines": [
            "the isolation of a suspect battery away from service,",
            "other batteries and combustible material, pending disposal or investigation"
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
          "title": "Electrostatic discharge (ESD)",
          "lines": [
            "the sudden transfer of static charge between bodies at",
            "different potentials, capable of damaging electronic components"
          ]
        },
        {
          "title": "ESD-protected area",
          "lines": [
            "a workstation arranged with bonded surfaces, wrist straps",
            "and controlled materials so static charge cannot accumulate"
          ]
        },
        {
          "title": "Bonding",
          "lines": [
            "the electrical interconnection of structure and components",
            "to keep them at the same potential"
          ]
        },
        {
          "title": "Verification of absence of voltage",
          "lines": [
            "the formal test, with a proved tester, confirming",
            "that a circuit is dead before work begins"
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
          "title": "Detail drawing",
          "lines": [
            "a drawing describing a single part completely",
            "enough for manufacture or inspection"
          ]
        },
        {
          "title": "Assembly drawing",
          "lines": [
            "a drawing showing how parts fit together",
            "and their relationship in the assembly"
          ]
        },
        {
          "title": "Tolerance",
          "lines": [
            "the permitted variation from a stated dimension",
            "within which a part remains acceptable"
          ]
        },
        {
          "title": "First-angle projection",
          "lines": [
            "the projection convention placing each view on the side",
            "opposite the viewing direction; the European convention"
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
          "title": "Title block",
          "lines": [
            "the framed information block on a drawing identifying it and",
            "stating its scale, issue, units, projection and authority"
          ]
        },
        {
          "title": "Drawing number",
          "lines": [
            "the unique identifier of a drawing, used as the",
            "reference in catalogues, manuals and records"
          ]
        },
        {
          "title": "Revision status",
          "lines": [
            "the letter, number or date identifying which",
            "issue of a drawing a sheet represents"
          ]
        },
        {
          "title": "Scale",
          "lines": [
            "the stated ratio between the drawing and the object;",
            "dimensions are read from figures, never measured off the sheet"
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
          "title": "Microfilm",
          "lines": [
            "drawings and manuals stored as greatly reduced",
            "images on rolls of film, read on a viewer"
          ]
        },
        {
          "title": "Microfiche",
          "lines": [
            "a card of film carrying a grid of page",
            "images, indexed by row and column"
          ]
        },
        {
          "title": "Computerised presentation",
          "lines": [
            "delivery of controlled maintenance data in digital",
            "form through portals and library systems"
          ]
        },
        {
          "title": "Effectivity",
          "lines": [
            "the statement of which aircraft, serials or",
            "configurations a piece of data applies to"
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
          "title": "ATA Specification 100",
          "lines": [
            "the specification standardising the chapter numbering",
            "system for aircraft technical publications"
          ]
        },
        {
          "title": "Wiring diagram",
          "lines": [
            "a diagram showing the physical electrical installation:",
            "wires, connectors, pins, splices and grounds as fitted"
          ]
        },
        {
          "title": "Schematic diagram",
          "lines": [
            "a diagram showing how a system functions electrically,",
            "by symbols, ignoring physical location"
          ]
        },
        {
          "title": "AN / MS / NAS",
          "lines": [
            "families of aeronautical hardware standards that",
            "define standard parts: material, dimensions, finish and strength"
          ]
        }
      ]
    }
  },
  '6.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Fit",
          "lines": [
            "the relationship between the sizes of mating parts, deciding",
            "whether they assemble with clearance, interference or either"
          ]
        },
        {
          "title": "Clearance fit",
          "lines": [
            "a fit that always leaves a gap",
            "between the mating parts"
          ]
        },
        {
          "title": "Interference fit",
          "lines": [
            "a fit that always overlaps, requiring force, heat or cold",
            "to assemble and locking the parts together"
          ]
        },
        {
          "title": "Reaming",
          "lines": [
            "finishing a drilled hole to accurate size",
            "and finish with a reamer"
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
          "title": "Basic size",
          "lines": [
            "the nominal dimension from which limits",
            "and fits are calculated"
          ]
        },
        {
          "title": "Hole-basis system",
          "lines": [
            "the system in which the hole is standard and",
            "the fit is obtained by varying the shaft"
          ]
        },
        {
          "title": "Shaft-basis system",
          "lines": [
            "the system in which the shaft is standard and",
            "the fit is obtained by varying the hole"
          ]
        },
        {
          "title": "Allowance",
          "lines": [
            "the designed difference between mating limits: the minimum",
            "clearance or maximum interference intended"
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
          "title": "Schedule of fits and clearances",
          "lines": [
            "the approved table of dimensions, fits and wear",
            "limits for the joints of an aircraft or engine"
          ]
        },
        {
          "title": "Wear limit",
          "lines": [
            "the maximum wear at which a part may",
            "still be returned to service"
          ]
        },
        {
          "title": "Selective assembly",
          "lines": [
            "matching graded parts within their limits",
            "to obtain the specified fit"
          ]
        },
        {
          "title": "Backlash",
          "lines": [
            "the clearance between mating gear teeth,",
            "measured and limited by the schedule"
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
          "title": "Bow",
          "lines": [
            "permanent curvature of a part",
            "that should be straight"
          ]
        },
        {
          "title": "Twist",
          "lines": [
            "permanent angular displacement along a part's length,",
            "caused by torque beyond the elastic range"
          ]
        },
        {
          "title": "Run-out",
          "lines": [
            "the total movement of a dial indicator on a surface",
            "as the part is rotated, showing departure from true running"
          ]
        },
        {
          "title": "Brinelling",
          "lines": [
            "indenting of bearing races by the rolling",
            "elements, typically from shock load"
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
          "title": "Continuity",
          "lines": [
            "the unbroken electrical path through a conductor",
            "or circuit, verified by resistance measurement"
          ]
        },
        {
          "title": "Insulation resistance",
          "lines": [
            "the resistance between a conductor and other conductors",
            "or structure, measuring the separating quality of its insulation"
          ]
        },
        {
          "title": "Bonding",
          "lines": [
            "the interconnection of structure and components to equalise",
            "potential and provide paths for fault, lightning and static currents"
          ]
        },
        {
          "title": "Low-resistance ohmmeter",
          "lines": [
            "an instrument measuring very small resistances accurately,",
            "used for bonding and continuity checks"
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
          "title": "Crimping",
          "lines": [
            "forming an electrical joint by controlled deformation",
            "of a terminal barrel around a conductor"
          ]
        },
        {
          "title": "Ratchet crimp tool",
          "lines": [
            "a hand tool that cannot release until",
            "the full crimp cycle is completed"
          ]
        },
        {
          "title": "Hydraulic crimp tool",
          "lines": [
            "a tool applying crimping force hydraulically,",
            "for large terminals and lugs"
          ]
        },
        {
          "title": "Pull test",
          "lines": [
            "a tensile test of a crimped joint to the specified",
            "value, proving its mechanical strength"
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
          "title": "Extraction tool",
          "lines": [
            "the connector-specific tool that releases a contact's",
            "lock for removal without damage"
          ]
        },
        {
          "title": "Tug test",
          "lines": [
            "a gentle pull on a wire after insertion to prove",
            "the contact has locked in the connector"
          ]
        },
        {
          "title": "Coaxial cable",
          "lines": [
            "a cable of centre conductor, dielectric, shield and jacket,",
            "of controlled dimensions, carrying radio-frequency signals"
          ]
        },
        {
          "title": "Minimum bend radius",
          "lines": [
            "the smallest radius to which a cable may be bent",
            "without damage to its construction or performance"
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
          "title": "Loom",
          "lines": [
            "a bundle of wires routed and supported",
            "together along a defined path"
          ]
        },
        {
          "title": "Heat-shrink sleeving",
          "lines": [
            "protective sleeving that contracts on heating to insulate,",
            "seal and protect splices, terminations and wire runs"
          ]
        },
        {
          "title": "Shielding",
          "lines": [
            "a conductive screen around wires, terminated as designed,",
            "keeping interference out of or inside the screened circuit"
          ]
        },
        {
          "title": "HIRF",
          "lines": [
            "high-intensity radiated fields: powerful external electromagnetic",
            "energy against which the aircraft's systems are protected as a system"
          ]
        }
      ]
    }
  },
};
