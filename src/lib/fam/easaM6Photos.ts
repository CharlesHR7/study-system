// src/lib/fam/easaM6Photos.ts
//
// Fotografias das lições do curso EASA Module 6 — Materials and
// Hardware (easa-m6) no formato de página desenhada (molde do
// HF1/Balões/REGS/M10/M9/M7, ordem do proprietário 21/dez/2026):
// fotografia de direitos limpos verificada uma a uma na página do
// ficheiro na Wikimedia Commons (autor e licença lidos nos metadados
// do ficheiro). Só entram domínio público, CC0 e CC BY/CC BY-SA com
// crédito. Em dúvida sobre direitos, a imagem não entra (regra da
// casa). Registo espelhado em
// ~/workspace/hangar101/auditoria/easa-m6-media-registry-2026-12-21.md.
//
// Fotografias: 14 verificadas — os 14 alvos pedidos tiveram foto
// (ensaios de materiais, alumínio, compósito, tela, corrosão,
// fixadores, wire locking, rebites, tubagens hidráulicas, mola,
// rolamento, engrenagens, turnbuckle e conector circular).

import type { Hf1MediaEntry } from './hf1Media';

export const EASA_M6_PHOTOS: Record<string, Hf1MediaEntry> = {
  '1.3': {
    kind: "photo",
    src: "/figures/easa-m6/m6-1-3-testing.jpg",
    caption: "A Rockwell hardness tester. Hardness is a number with a method behind it — indenter, load and scale decide what the reading means, so a hardness value is never quoted without the test that produced it.",
    credit: "Three-quarter-ten, via Wikimedia Commons",
    license: "CC BY-SA 3.0",
    page: "https://commons.wikimedia.org/wiki/File:Rockwell_hardness_tester_001.jpg"
  },
  '2.1': {
    kind: "photo",
    src: "/figures/easa-m6/m6-2-1-aluminium.jpg",
    caption: "An aluminium-alloy billet being faced on a mill in an aircraft fabrication shop. Airframe structure starts as sheet, plate or extrusion in a handful of alloys — knowing which one is in front of you decides how it may be worked and joined.",
    credit: "Senior Airman Brittany Bateman, via Wikimedia Commons",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:From_Cold,_Plain_Sheets_of_Metal_to_Shiny,_New_Aircraft_Parts_DVIDS283486.jpg"
  },
  '3.1': {
    kind: "photo",
    src: "/figures/easa-m6/m6-3-1-composite.jpg",
    caption: "Woven carbon-fibre fabric, before resin. In a composite the cloth is the structure: strength lives in the direction of the fibres, and the resin only holds them in shape.",
    credit: "Acheolg, via Wikimedia Commons",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Woven_carbon_fiber_fabric.jpg"
  },
  '5.1': {
    kind: "photo",
    src: "/figures/easa-m6/m6-5-1-fabric.jpg",
    caption: "A Piper J-3 Cub, the classic fabric-covered light aircraft. On a fabric airframe the covering is not decoration: doped fabric carries load, and its condition is inspected like any other structure.",
    credit: "Balon Greyjoy, via Wikimedia Commons",
    license: "CC0",
    page: "https://commons.wikimedia.org/wiki/File:20180328_Piper_J-3_Cub_Udvar-Hazy_1.jpg"
  },
  '6.3': {
    kind: "photo",
    src: "/figures/easa-m6/m6-6-3-corrosion.jpg",
    caption: "Filiform corrosion spreading under a coating, seen at microscope scale. It creeps in fine threads from a break in the protective layer — easy to dismiss as cosmetic until you know the pattern.",
    credit: "MHGuerraMutis, via Wikimedia Commons",
    license: "CC0",
    page: "https://commons.wikimedia.org/wiki/File:Corrosi%C3%B3n_Filiforme.jpg"
  },
  '8.1': {
    kind: "photo",
    src: "/figures/easa-m6/m6-8-1-bolts.jpg",
    caption: "An assortment of bolts, screws and washers. Aircraft fasteners are identified by specification and head marking, never by eye alone — the right bolt in the wrong grip length is still the wrong bolt.",
    credit: "Aqazi1411, via Wikimedia Commons",
    license: "CC BY-SA 3.0",
    page: "https://commons.wikimedia.org/wiki/File:Assortment_of_bolts_and_screws_and_other_parts.jpg"
  },
  '9.3': {
    kind: "photo",
    src: "/figures/easa-m6/m6-9-3-wire-locking.jpg",
    caption: "A Marine airframer twists safety wire with locking pliers on an AV-8B Harrier. Locking wire is run so that its pull always tends to tighten the fastener it guards — direction is the whole point of the technique.",
    credit: "U.S. Marine Corps photo by Lance Cpl. Jakob Schulz",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:USMC-090810-M-7554S-003.jpg"
  },
  '10.1': {
    kind: "photo",
    src: "/figures/easa-m6/m6-10-1-rivets.jpg",
    caption: "Structural mechanics fasten rivets along the wing skin of an EA-6B Prowler. A riveted skin is thousands of identical small joints — the structure is only as good as the worst-formed head in the row.",
    credit: "U.S. Navy photo by Mass Communication Specialist 3rd Class Jeffry A. Willadsen",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:US_Navy_100818-N-5838W-011_Sailors_fasten_rivets_into_the_wing_of_an_EA-6B_Prowler.jpg"
  },
  '11.1': {
    kind: "photo",
    src: "/figures/easa-m6/m6-11-1-pipes.jpg",
    caption: "Maintenance on the hydraulic system of a C-2A Greyhound, among rigid pipes and braided flexible hoses. Every line is a pressure path: material, bend radius and fitting type are specified, not chosen on the day.",
    credit: "U.S. Navy photo by Seaman Ryan Greene",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:Hydraulic_system_maintenance_140207-N-EI558-006.jpg"
  },
  '12.1': {
    kind: "photo",
    src: "/figures/easa-m6/m6-12-1-spring.jpg",
    caption: "A helical compression spring. A spring stores energy by deflecting inside its elastic limit — take it past that limit once and it comes back shorter, weaker and out of specification.",
    credit: "Frank C. Müller, via Wikimedia Commons",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Schrauben-Druck-Feder_(fcm).jpg"
  },
  '13.2': {
    kind: "photo",
    src: "/figures/easa-m6/m6-13-2-bearing.jpg",
    caption: "A deep-groove ball bearing, 60 mm outside diameter. The rolling elements carry the load on tiny contact patches — which is why cleanliness and correct lubrication decide how long a bearing lives.",
    credit: "Massimiliano Lincetto, via Wikimedia Commons",
    license: "CC BY-SA 3.0",
    page: "https://commons.wikimedia.org/wiki/File:Rolling-element_bearing_60_mm.jpg"
  },
  '14.1': {
    kind: "photo",
    src: "/figures/easa-m6/m6-14-1-gears.jpg",
    caption: "Spur gears in mesh. Gear teeth transmit power through rolling and sliding contact — tooth form, backlash and lubrication decide whether the drive runs quietly or eats itself.",
    credit: "Bachelot Pierre J-P, via Wikimedia Commons",
    license: "CC BY-SA 3.0",
    page: "https://commons.wikimedia.org/wiki/File:Engrenages_2.jpg"
  },
  '15.2': {
    kind: "photo",
    src: "/figures/easa-m6/m6-15-2-turnbuckle.jpg",
    caption: "A rigging turnbuckle on an Avro 504K at the Royal Air Force Museum, Hendon. The turnbuckle is where cable tension is set — barrel, end fittings and locking are inspected as one assembly.",
    credit: "Roland Turner, via Wikimedia Commons",
    license: "CC BY-SA 2.0",
    page: "https://commons.wikimedia.org/wiki/File:Avro_504K_rigging_turnbuckle_detail,_Royal_Air_Force_Museum,_Hendon._(49066125447).jpg"
  },
  '16.4': {
    kind: "photo",
    src: "/figures/easa-m6/m6-16-4-connector.jpg",
    caption: "A MIL-DTL-38999 circular connector, plug and receptacle. Aircraft connectors are keyed, positively locked and environment-sealed — shell, coupling and contact arrangement are all part of the specification.",
    credit: "Abaillieul, via Wikimedia Commons",
    license: "CC BY-SA 3.0",
    page: "https://commons.wikimedia.org/wiki/File:38999_connector_nickel-teflon.jpg"
  },
};
