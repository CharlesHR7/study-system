// src/lib/fam/easaM14Photos.ts
//
// Fotografias das lições do curso EASA Module 14 — Propulsion
// (easa-m14) no formato de página desenhada (molde do HF1/Balões/
// REGS/M10/M9/M7/M6/M11/M12/M13, ordem do proprietário 21/dez/2026):
// fotografia de direitos limpos verificada uma a uma na página do
// ficheiro na Wikimedia Commons (autor e licença lidos nos metadados
// do ficheiro). Só entram domínio público, CC0 e CC BY/CC BY-SA com
// crédito. Em dúvida sobre direitos, a imagem não entra (regra da
// casa). Registo espelhado em
// ~/workspace/hangar101/auditoria/easa-m14-media-registry-2026-12-21.md.
//
// Fotografias: 5 verificadas — turbofan Trent 1000, ensaio de um
// F100 (domínio público USAF), termopar, cockpit A380 (displays de
// motor) e aeronave de hélice. FADEC e sensores N1 ficaram com
// diagrama da casa por falta de fotografia de direitos verificáveis
// à altura do tema (registo honesto no registry).

import type { Hf1MediaEntry } from './hf1Media';

export const EASA_M14_PHOTOS: Record<string, Hf1MediaEntry> = {
  '1.2': {
    kind: "photo",
    src: "/figures/easa-m14/m14-1-2-trent1000.jpg",
    caption: "A Rolls-Royce Trent 1000 high-bypass turbofan: the fan at the front produces most of the thrust, the core behind it the rest — the engine family of sub-module 14.1(a) that powers the modern airliner fleet.",
    credit: "Davidi Vardi, via Wikimedia Commons",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Rolls_Royce_Trent_1000.jpg"
  },
  '1.3': {
    kind: "photo",
    src: "/figures/easa-m14/m14-1-3-f100-test.jpg",
    caption: "A Pratt & Whitney F100 turbofan on a test stand: intake, compressor, combustor, turbine and exhaust in one gas path — the constructional arrangement of sub-module 14.1(a), run here where every parameter can be measured.",
    credit: "Sue Sapp, U.S. Air Force, via Wikimedia Commons",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:Pratt_%26_Whitney_F100_F-15_engine_undergoing_testing.jpg"
  },
  '6.1': {
    kind: "photo",
    src: "/figures/easa-m14/m14-6-1-thermocouple.jpg",
    caption: "A thermocouple: two dissimilar conductors joined at a measuring junction, generating the millivolt signal by which EGT and ITT systems of sub-module 14.2 read the hottest temperatures in the engine.",
    credit: "Maria Di Nezza, via Wikimedia Commons",
    license: "CC BY 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Thermocouple.jpg"
  },
  '6.4': {
    kind: "photo",
    src: "/figures/easa-m14/m14-6-4-a380-cockpit.jpg",
    caption: "The flight deck of an Airbus A380: engine parameters live on the electronic displays of the ECAM/EICAS world of sub-module 14.2 — sensed, computed and colour-coded against their limits.",
    credit: "Naddsy, via Wikimedia Commons",
    license: "CC BY 2.0",
    page: "https://commons.wikimedia.org/wiki/File:Airbus_A380_cockpit.jpg"
  },
  '7.1': {
    kind: "photo",
    src: "/figures/easa-m14/m14-7-1-propeller.jpg",
    caption: "A propeller aircraft: each blade a rotating wing whose sections meet a relative airflow made of rotation and forward speed — the blade element picture of sub-module 14.3.",
    credit: "Nimatu15, via Wikimedia Commons",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Propeller_aircraft.jpg"
  },
};
