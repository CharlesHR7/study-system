// src/lib/fam/easaM5Photos.ts
//
// Fotografias das lições do curso EASA Module 5 — Digital
// Techniques / Electronic Instrument Systems (easa-m5) no formato
// de página desenhada (molde do HF1/Balões/REGS/M10/M9/M7/M6/M11/
// M1/M2/M3/M4, ordem do proprietário 21/dez/2026): fotografia de
// direitos limpos verificada uma a uma nos metadados do ficheiro
// na Wikimedia Commons (autor e licença lidos via API da Commons
// nesta sessão). Só entram domínio público, CC0 e CC BY/CC BY-SA
// com crédito. Em dúvida sobre direitos, a imagem não entra
// (regra da casa). Registo espelhado em
// ~/workspace/hangar101/auditoria/easa-m5-media-registry-2026-12-21.md.
//
// Fotografias: 4 verificadas — cockpit de vidro (A380), fibra
// óptica iluminada, pulseira antiestática e satélite GPS. Os
// restantes temas (diagramas de blocos, barramentos, lógica,
// arquitecturas) mostram-se melhor desenhados e ficam com os
// diagramas da casa.

import type { Hf1MediaEntry } from './hf1Media';

export const EASA_M5_PHOTOS: Record<string, Hf1MediaEntry> = {
  '1.1': {
    kind: "photo",
    src: "/figures/easa-m5/m5-1-1-glass-cockpit.jpg",
    caption: "A glass cockpit: the electronic instrument system as the crew meets it — primary flight and navigation displays in front of each pilot, engine and warning displays in the centre, and not a pressure gauge in sight. Every value on those screens arrived as data: sensed, converted, bussed and drawn. This module is the story of that journey.",
    credit: "Jorge Gobbi, via Wikimedia Commons",
    license: "CC BY 2.0",
    page: "https://commons.wikimedia.org/wiki/File:A380_cockpit.jpg"
  },
  '12.1': {
    kind: "photo",
    src: "/figures/easa-m5/m5-12-1-fibre.jpg",
    caption: "A fibre-optic cable with light launched into one end and emerging at the other: the light stays inside the glass because the core–cladding boundary reflects it completely — total internal reflection. The data riding that light neither knows nor cares that its journey was optical.",
    credit: "Hustvedt, via Wikimedia Commons",
    license: "CC BY-SA 3.0",
    page: "https://commons.wikimedia.org/wiki/File:Fiber_optic_illuminated.jpg"
  },
  '14.2': {
    kind: "photo",
    src: "/figures/easa-m5/m5-14-2-wrist-strap.jpg",
    caption: "The wrist strap: a conductive band and its coiled lead, bonding the technician to the work point through a 1 MΩ safety resistor. Worn and tested, it makes the most dangerous object in the workshop — the charged human body — safe to touch the aircraft's most delicate devices.",
    credit: "Kms, via Wikimedia Commons",
    license: "CC BY 3.0",
    page: "https://commons.wikimedia.org/wiki/File:Antistatic_wrist_strap.jpg"
  },
  '17.2': {
    kind: "photo",
    src: "/figures/easa-m5/m5-17-2-gps.jpg",
    caption: "A GPS satellite of the Navstar constellation: an atomic-clocked transmitter whose signals' travel time gives the aircraft its position. Four such signals fix latitude, longitude, altitude and the receiver's own clock error — the absoluteness that bounds the inertial system's drift in the hybrid navigation of modern types.",
    credit: "USAF, via Wikimedia Commons",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:Navstar-2F.jpg"
  },
};
