// Diagrama da casa — tce1 part E (ponte de Práticas Padrão, módulos
// 12–14, 23/dez/2026): diagramas desenhados a partir dos termos-chave
// de cada lição, como nas parts A–D. Três lições de procedimento usam
// figuras oficiais da FAA em domínio público (obras do Governo Federal
// dos EUA, 17 U.S.C. § 105), recolhidas e verificadas em
// auditoria/fontes-ilustracoes/ — 12.2 (tensiómetro, FAA-H-8083-31B
// Fig. 2-75), 12.4 (defeitos de rebitagem, FAA-H-8083-31B Fig. 4-97) e
// 13.3 (instalação de mangueira flexível, FAA-H-8083-30B Fig. 9-40) —
// com a linha de crédito que os SOURCES.md prescrevem.
import type { Hf1MediaEntry } from '../hf1Media';

export const PART_E: Record<string, Hf1MediaEntry> = {
  '12.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Semimonocoque construction", lines: ["the stressed-skin construction in which formers, longerons, stringers and skin share the loads together, so no single…"] },
        { title: "Wing spar", lines: ["the principal spanwise strength member of the wing; in an I-beam spar the top and bottom caps carry the bending loads…"] },
        { title: "Pressurization fatigue", lines: ["the metal fatigue produced by cycling a fuselage from unpressurized to pressurized and back on every flight, the rea…"] },
        { title: "Aircraft Structures: Fixed-Wing Construction", lines: ["The lesson in practice — under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '12.2': {
    kind: 'photo',
    src: '/figures/tce1/12-2.jpg',
    caption:
      'The cable tensiometer at work: the control cable sits between the anvils over the riser, and the dial reads its tension — the pointer lock holds the reading when the dial cannot be seen in the aircraft. Rigging is neutral locked, tension set, stops last.',
    credit: 'FAA — Aviation Maintenance Technician Handbook, Airframe (FAA-H-8083-31B), Figure 2-75',
    license: 'Public domain',
    page: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/FAA-H-8083-31B_Aviation_Maintenance_Technician_Handbook.pdf',
  },
  '12.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Damage repairable by insertion", lines: ["damage too extensive to be bridged by a patch, or where repair members would interfere with structural alignment, re…"] },
        { title: "Stop-drilling", lines: ["drilling a small hole — 3/32 inch or 1/8 inch — at each extreme end of a crack to arrest its spread before reinforc…"] },
        { title: "Bend allowance", lines: ["the length of material consumed by a bend, calculated as BA = (0.01743R + 0.0078T) × N, where R is the inside radiu…"] },
        { title: "Sheet Metal Repairs: Classification and Repair Mathematics", lines: ["The lesson in practice — under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '12.4': {
    kind: 'photo',
    src: '/figures/tce1/12-4.jpg',
    caption:
      'Formed rivet heads, acceptable and defective: the inspection half of sheet metal work — a driven head is judged against the standard, and each defect in this figure has a cause, a remedy and an action.',
    credit: 'FAA — Aviation Maintenance Technician Handbook, Airframe (FAA-H-8083-31B), Figure 4-97',
    license: 'Public domain',
    page: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/FAA-H-8083-31B_Aviation_Maintenance_Technician_Handbook.pdf',
  },
  '13.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Four-stroke cycle", lines: ["the reciprocating-engine cycle of intake, compression, power and exhaust completed in four piston strokes and two c…"] },
        { title: "Master rod", lines: ["the connecting rod that joins one piston of each radial-engine row directly to the crankshaft, carrying the articul…"] },
        { title: "Dynamic damper", lines: ["a pendulum fastened to the crankshaft, free to swing in a small arc, which oscillates out of time with crankshaft vi…"] },
        { title: "Piston Engines: Cycles, Construction and Balance", lines: ["The lesson in practice — under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '13.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Bypass ratio", lines: ["in a turbofan, the ratio of the air the fan discharges around the core to the air that passes through the core"] },
        { title: "Compressor pressure ratio", lines: ["the ratio of compressor discharge pressure to inlet pressure, built up stage by stage — about 1.25:1 per axial stag…"] },
        { title: "Thermal efficiency", lines: ["the ratio of the net work a gas turbine produces to the chemical energy supplied in its fuel, governed above all by…"] },
        { title: "Turbine Engines: Cycles, Compressors and Performance", lines: ["The lesson in practice — under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '13.3': {
    kind: 'photo',
    src: '/figures/tce1/13-3.jpg',
    caption:
      'Flexible hose installation, right and wrong: slack for the length change under pressure, the lay line never twisted, a generous bend radius, and clamps that support without strangling the flexing line.',
    credit: 'FAA — Aviation Maintenance Technician Handbook, General (FAA-H-8083-30B), Figure 9-40',
    license: 'Public domain',
    page: 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/amtg_handbook.pdf',
  },
  '13.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Continuous-loop detection", lines: ["fire detection by a sensing element run around the whole protected zone, sensing heat along its entire length rath…"] },
        { title: "Thermocouple system", lines: ["a fire warning system that answers the rate of temperature rise: its hot junction must heat faster than its referen…"] },
        { title: "High-rate discharge", lines: ["a fire extinguishing system that uses open-end tubes to deliver its agent into the protected zone within one to tw…"] },
        { title: "Fire Protection: Detection and Suppression", lines: ["The lesson in practice — under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '14.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Isobaric mode", lines: ["the pressurization control mode that holds the cabin at a single selected cabin altitude while the aircraft's alti…"] },
        { title: "Air cycle machine", lines: ["the refrigeration unit of an air-cycle system in which bleed air, cooled in two heat exchangers, gives up its great…"] },
        { title: "Water separator", lines: ["the unit that removes moisture from air-cycle air by forcing it through a fiberglass sock, where the water condenses…"] },
        { title: "Pressurization and Air Conditioning", lines: ["The lesson in practice — under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '14.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Gasper air", lines: ["cabin ventilation ducted from the cold air manifold to an adjustable overhead nozzle at each passenger station, fed…"] },
        { title: "Chemical oxygen generator", lines: ["the sodium chlorate 'candle' that, once ignited, cannot be extinguished and produces a steady flow of oxygen until i…"] },
        { title: "Aviator's breathing oxygen", lines: ["the low-moisture oxygen grade with which aircraft oxygen cylinders — high-pressure bottles painted green — may be c…"] },
        { title: "Ventilation and Oxygen Systems", lines: ["The lesson in practice — under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '14.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Bogie", lines: ["the mechanism that attaches more than two wheels to a single landing gear strut, its wheel count set by the aircraf…"] },
        { title: "Proximity sensor", lines: ["a contactless position sensor whose output changes with the distance of a conductive target, used for gear position…"] },
        { title: "Follow-up mechanism", lines: ["the linkage in a nose wheel steering system that returns the metering valve to neutral once the selected steering…"] },
        { title: "Landing Gear: Assemblies, Indication, Wheels and Steering", lines: ["The lesson in practice — under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '14.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Running wet", lines: ["anti-icing a surface by heating it just enough to prevent freezing without evaporating the water, one of the three…"] },
        { title: "Deice boot", lines: ["a pneumatic rubber boot on a leading edge, inflated for a few seconds to crack accumulated ice away and held flat a…"] },
        { title: "Rain repellent", lines: ["a chemical treatment that films the windshield so water draws up into beads the slipstream continually removes; it…"] },
        { title: "Ice and Rain Protection: Detection, Anti-Ice, De-Ice and Repellent", lines: ["The lesson in practice — under approved data, on the aircraft in front of you"] },
      ],
    },
  },
};
