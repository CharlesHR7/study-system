// src/lib/fam/easaM11Photos.ts
//
// Fotografias das lições do curso EASA Module 11 — Aeroplane
// Aerodynamics, Structures and Systems (easa-m11) no formato de
// página desenhada (molde do HF1/Balões/REGS/M10/M9/M7/M6, ordem do
// proprietário 21/dez/2026): fotografia de direitos limpos verificada
// uma a uma na página do ficheiro na Wikimedia Commons (autor e
// licença lidos nos metadados do ficheiro). Só entram domínio
// público, CC0 e CC BY/CC BY-SA com crédito. Em dúvida sobre
// direitos, a imagem não entra (regra da casa). Registo espelhado em
// ~/workspace/hangar101/auditoria/easa-m11-media-registry-2026-12-21.md.
//
// Fotografias: 10 verificadas — estrutura, equilíbrio de massa,
// flaps, pack de ar condicionado, cabine, hidráulica, bota
// pneumática de degelo, trem e travões, e serviço de oxigénio.
// Combustível, protecção ao fogo e luzes ficaram com diagrama da
// casa: não se encontrou fotografia de direitos verificáveis que
// mostrasse o tema com a clareza exigida (registo na nota de media).

import type { Hf1MediaEntry } from './hf1Media';

export const EASA_M11_PHOTOS: Record<string, Hf1MediaEntry> = {
  '1.4': {
    kind: "photo",
    src: "/figures/easa-m11/m11-1-2-mass-balance.jpg",
    caption: "Mass balance weights on a control surface of a Bf 110. Mass balance is a weight, not an aerodynamic device: placed ahead of the hinge line, it is what stands between a control surface and flutter.",
    credit: "Badobadop, via Wikimedia Commons",
    license: "CC BY-SA 3.0",
    page: "https://commons.wikimedia.org/wiki/File:Mass_Balancing_ME_Bf110.jpg"
  },
  '2.3': {
    kind: "photo",
    src: "/figures/easa-m11/m11-2-1-structure.jpg",
    caption: "A construction plate from a 1918 treatise on military aeroplanes, showing the internal arrangement of fuselage structure. The members have changed material since; the grammar — frames, longerons, bracing — is the one Module 11.2 still teaches.",
    credit: "Internet Archive Book Images, via Wikimedia Commons",
    license: "No restrictions",
    page: "https://commons.wikimedia.org/wiki/File:Military_aeroplanes;_an_explanatory_consideration_of_their_characteristics,_performances,_construction,_maintenance,_and_operation,_for_the_use_of_aviators_(1918)_(14594310227).jpg"
  },
  '4.3': {
    kind: "photo",
    src: "/figures/easa-m11/m11-4-3-flaps.jpg",
    caption: "Trailing-edge flaps fully extended. The flap is a structure, a control surface and a high-lift device in one — hinged, driven, monitored for asymmetry, and balanced like every other surface of ATA 55/57.",
    credit: "David Monniaux, via Wikimedia Commons",
    license: "CC BY-SA 3.0",
    page: "https://commons.wikimedia.org/wiki/File:Aircraft_wing_flaps_full_dsc06835.jpg"
  },
  '5.3': {
    kind: "photo",
    src: "/figures/easa-m11/m11-5-3-ac-pack.jpg",
    caption: "An air conditioning pack of a Comac C919. Inside the pack, bleed air is compressed, cooled in heat exchangers and expanded through a turbine — the expansion is where the temperature falls.",
    credit: "Olivier Cleynen, via Wikimedia Commons",
    license: "CC BY-SA 3.0",
    page: "https://commons.wikimedia.org/wiki/File:Air_conditioning_pack_of_Comac_C919_(1).jpg"
  },
  '8.3': {
    kind: "photo",
    src: "/figures/easa-m11/m11-8-2-cabin.jpg",
    caption: "The cabin of an Airbus A330. Every item in this picture is an approved installation: seats on tracks, monuments on structure, and materials certified for their fire behaviour — the cabin is installed, not decorated.",
    credit: "Tyg728, via Wikimedia Commons",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Interior_of_A330-243_(Hainan_Airlines)_aircraft_cabins_20161123.jpg"
  },
  '12.1': {
    kind: "photo",
    src: "/figures/easa-m11/m11-11-1-hydraulic.jpg",
    caption: "Hydraulic system maintenance on a naval aircraft. Reservoirs, pumps, accumulators and lines form one loop per system — and fluid identity, cleanliness and pressure discipline are the system's whole servicing law.",
    credit: "U.S. Navy photo by Seaman Ryan Greene, via Wikimedia Commons",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:Hydraulic_system_maintenance_140207-N-EI558-006.jpg"
  },
  '13.2': {
    kind: "photo",
    src: "/figures/easa-m11/m11-12-2-deice-boot.jpg",
    caption: "Detail of a pneumatic de-icing boot on a leading edge. The boot lets a layer of ice form, then cracks it off by sudden inflation — de-icing removes; anti-icing prevents.",
    credit: "YSSYguy, via Wikimedia Commons",
    license: "CC BY-SA 3.0",
    page: "https://commons.wikimedia.org/wiki/File:Pneumatic_deice_boot_detail.JPG"
  },
  '14.1': {
    kind: "photo",
    src: "/figures/easa-m11/m11-13-3-brakes.jpg",
    caption: "The landing gear and brake assembly of Concorde. Gear, wheel and brake are one ground-running machine: strut, trunnion, torque links, multi-disc brake and a tyre whose fusible plugs protect the wheel from its own heat.",
    credit: "Ank Kumar, via Wikimedia Commons",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Concorde_undercarriage_landing_gear_and_brake_assembly,_Sinsheim_Technik_Museum,_Germany_(Ank_Kumar,_Infosys_Limited)_02.jpg"
  },
  '14.2': {
    kind: "photo",
    src: "/figures/easa-m11/m11-13-1-nose-gear.jpg",
    caption: "The nose landing gear of a Sukhoi Superjet 100. Downlocks hold it here; uplocks will hold it in its bay; and the air-ground sensing on its strut tells half the aircraft's systems which world they are in.",
    credit: "Olivier Cleynen, via Wikimedia Commons",
    license: "CC BY 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Nose_landing_gear_of_a_Sukhoi_Superjet_100.jpg"
  },
  '16.3': {
    kind: "photo",
    src: "/figures/easa-m11/m11-15-3-oxygen.jpg",
    caption: "A sailor fills aircraft oxygen equipment with liquid oxygen aboard a carrier. Oxygen servicing is a cleanliness discipline: no oil, no grease, valves opened slowly — oxygen does not burn, it makes everything else burn.",
    credit: "U.S. Navy photo by Photographer's Mate Airman Jay C. Pugh, via Wikimedia Commons",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:US_Navy_050323-N-0535P-047_A_Sailor_fills_aircraft_oxygen_tanks_with_liquid_oxygen_on_the_flight_deck_aboard_the_Nimitz-class_aircraft_carrier_USS_Harry_S._Truman_(CVN_75).jpg"
  },
};
