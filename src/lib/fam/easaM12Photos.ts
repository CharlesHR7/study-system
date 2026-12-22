// src/lib/fam/easaM12Photos.ts
//
// Fotografias das lições do curso EASA Module 12 — Helicopter
// Aerodynamics, Structures and Systems (easa-m12) no formato de
// página desenhada (molde do HF1/Balões/REGS/M10/M9/M7/M6/M11, ordem
// do proprietário 21/dez/2026): fotografia de direitos limpos
// verificada uma a uma na página do ficheiro na Wikimedia Commons
// (autor e licença lidos nos metadados do ficheiro). Só entram
// domínio público, CC0 e CC BY/CC BY-SA com crédito. Em dúvida sobre
// direitos, a imagem não entra (regra da casa). Registo espelhado em
// ~/workspace/hangar101/auditoria/easa-m12-media-registry-2026-12-21.md.
//
// Fotografias: 7 verificadas — autorotação (diagrama FAA, domínio
// público), swashplate, fenestron, cabeça do rotor principal,
// painel de instrumentos, guincho de resgate e trem de aterragem
// com rodas. Transmissão e vibração ficaram com diagrama da casa
// (sem fotografia de direitos verificáveis à altura do tema).

import type { Hf1MediaEntry } from './hf1Media';

export const EASA_M12_PHOTOS: Record<string, Hf1MediaEntry> = {
  '1.4': {
    kind: "photo",
    src: "/figures/easa-m12/m12-1-4-autorotation.jpg",
    caption: "Airflow in autorotation, from the FAA's helicopter teaching material: air driven up through the disc divides the blade into the regions that absorb energy, that drive the rotor, and that produce the thrust the flare will spend.",
    credit: "FAA (USA), via Wikimedia Commons",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:Airflow_in_Autorotation_HEB.jpg"
  },
  '2.1': {
    kind: "photo",
    src: "/figures/easa-m12/m12-2-1-swashplate.jpg",
    caption: "The swashplate of a Kamov Ka-26, on museum display. Two stars — one that takes the pilot's inputs and does not rotate, one that turns with the rotor — joined by the bearing that makes helicopter control possible.",
    credit: "Niklitov, via Wikimedia Commons",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Swashplate_by_Kamov_Ka-26._Central_House_of_Aviation_and_Cosmonautics.jpg"
  },
  '2.2': {
    kind: "photo",
    src: "/figures/easa-m12/m12-2-2-fenestron.jpg",
    caption: "A fenestron: the anti-torque fan shrouded in the tail fin. The duct is structure as well as protection — the same yaw job as an exposed tail rotor, done by many small blades inside a ring.",
    credit: "Matti Blume, via Wikimedia Commons",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Fenestron,_ILA_2018,_Sch%C3%B6nefeld_(1X7A5387).jpg"
  },
  '2.3': {
    kind: "photo",
    src: "/figures/easa-m12/m12-2-3-rotor-head.jpg",
    caption: "A torque check on the main rotor head of a UH-60 Black Hawk. The head transmits the helicopter's whole lift and drive while giving every blade its three freedoms — its fasteners are torqued, checked and recorded like the primary structure they are.",
    credit: "Staff Sgt. Joe Armas, U.S. Army, via Wikimedia Commons",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:Defense.gov_News_Photo_120207-A-GT185-816_-_U.S._Army_Pfc._James_Dennis_performs_a_torque_check_on_the_main_rotor_head_of_a_UH-60_Black_Hawk_helicopter_at_Camp_Marmal_Afghanistan_on_Feb._7.jpg"
  },
  '7.1': {
    kind: "photo",
    src: "/figures/easa-m12/m12-7-1-cockpit.jpg",
    caption: "The instrument panel of a Bell 205A-1 (Huey II): pitot-static instruments, gyros and engine gauges arranged around the pilot — the classic panel that sub-module 12.7.1 describes, on the aircraft type that taught generations of helicopter mechanics.",
    credit: "Valder137, via Wikimedia Commons",
    license: "CC BY 2.0",
    page: "https://commons.wikimedia.org/wiki/File:Bell_205A-1_Huey_II_Cockpit_Panel_TICO_13March2010_(14412823609).jpg"
  },
  '9.2': {
    kind: "photo",
    src: "/figures/easa-m12/m12-9-2-hoist.jpg",
    caption: "Rescue hoist training with U.S. Coast Guard cadets. The hoist of sub-module 12.9 — cable, hook, operator and emergency cut — lifting a person outside the cabin: the equipment check behind this photograph is a life-lifting inspection.",
    credit: "Petty Officer 3rd Class David Weydert, U.S. Coast Guard, via Wikimedia Commons",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:Helicopter_hoist_training_with_Coast_Guard_academy_cadets_120803-G-ZV557-271.jpg"
  },
  '14.1': {
    kind: "photo",
    src: "/figures/easa-m12/m12-14-1-gear.jpg",
    caption: "The retractable wheeled landing gear of a Sikorsky S-76C+. Oleo struts set the stance the mechanic measures; locks, not selectors, decide where the gear is — and their sensors tell the rest of the aircraft.",
    credit: "Waerfelu, via Wikimedia Commons",
    license: "CC BY 3.0",
    page: "https://commons.wikimedia.org/wiki/File:Landinggear_Sikorsky_S-76C%2B.jpg"
  },
};
