// src/lib/fam/easaM13Photos.ts
//
// Fotografias das lições do curso EASA Module 13 — Aircraft
// Aerodynamics, Structures and Systems (easa-m13) no formato de
// página desenhada (molde do HF1/Balões/REGS/M10/M9/M7/M6/M11/M12,
// ordem do proprietário 21/dez/2026): fotografia de direitos limpos
// verificada uma a uma na página do ficheiro na Wikimedia Commons
// (autor e licença lidos nos metadados do ficheiro). Só entram
// domínio público, CC0 e CC BY/CC BY-SA com crédito. Em dúvida sobre
// direitos, a imagem não entra (regra da casa). Registo espelhado em
// ~/workspace/hangar101/auditoria/easa-m13-media-registry-2026-12-21.md.
//
// Fotografias: 5 verificadas — servo do piloto automático (tray
// Convair, domínio público), radar meteorológico de um 737 MAX,
// ELT Kannad 406 AF, cockpit glass C-141C (domínio público) e EFIS
// de um A330. Antenas, geração eléctrica e fly-by-wire ficaram com
// diagrama da casa por falta de fotografia de direitos verificáveis
// à altura do tema (registo honesto no registry).

import type { Hf1MediaEntry } from './hf1Media';

export const EASA_M13_PHOTOS: Record<string, Hf1MediaEntry> = {
  '3.1': {
    kind: "photo",
    src: "/figures/easa-m13/m13-3-1-autopilot-servo.jpg",
    caption: "The servo tray of a Convair Model 7 autopilot, photographed in 1961: the actuator end of the automatic flight control loop of sub-module 13.3 — sense, compute, and then a servo like this one moves the control.",
    credit: "San Diego Air & Space Museum Archives, via Wikimedia Commons",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:23_0067663_Convair_Negative_Image_-_Model_7_autopilot_tray_-_servo_top_12-29-1961_(54183509110).jpg"
  },
  '4.4': {
    kind: "photo",
    src: "/figures/easa-m13/m13-4-4-weather-radar.jpg",
    caption: "The weather radar of a Boeing 737 MAX, its flat-plate antenna behind the radome: the ATA 34 sensor of sub-module 13.4(a) that paints precipitation ahead of the aircraft and watches the approach path for windshear.",
    credit: "Ian Abbott, via Wikimedia Commons",
    license: "CC BY 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Being_737MAX_weather_radar_(54844309191).jpg"
  },
  '7.1': {
    kind: "photo",
    src: "/figures/easa-m13/m13-7-1-elt.jpg",
    caption: "A Kannad 406 AF emergency locator transmitter: the registered, battery-dated beacon of sub-modules 13.4 and 13.6 that speaks for the aircraft on 406 MHz when nothing else can.",
    credit: "Reise Reise, via Wikimedia Commons",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Kannad_406_AF.jpg"
  },
  '9.1': {
    kind: "photo",
    src: "/figures/easa-m13/m13-9-1-glass-cockpit.jpg",
    caption: "The glass cockpit upgrade of a C-141C Starlifter: pitot-static and gyro instruments absorbed into electronic displays — the transition sub-module 13.8 teaches, from capsules and wheels to air data computers and symbol generators.",
    credit: "TSGT Lance Cheung, USAF, via Wikimedia Commons",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:C-141C_Glass_Cockpit_Upgrade.JPEG"
  },
  '9.3': {
    kind: "photo",
    src: "/figures/easa-m13/m13-9-3-efis.jpg",
    caption: "The EFIS flight deck of an Airbus A330: PFD, navigation and system displays fed by air data and inertial reference — the integrated display world of sub-module 13.8, with its colour grammar and failure flags.",
    credit: "Ralf Roletschek, via Wikimedia Commons",
    license: "CC BY 3.0",
    page: "https://commons.wikimedia.org/wiki/File:13-08-06-Cockpit-d-alpa-a330-200.jpg"
  },
};
