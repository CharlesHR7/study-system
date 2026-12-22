// src/lib/fam/easaM15Photos.ts
//
// Fotografias das lições do curso EASA Module 15 — Gas Turbine
// Engine (easa-m15) no formato de página desenhada (molde do
// HF1/Balões/REGS/M10/M9/M7/M6/M11/M12/M13/M14, ordem do
// proprietário 21/dez/2026): fotografia de direitos limpos
// verificada uma a uma na página do ficheiro na Wikimedia Commons
// (autor e licença lidos nos metadados do ficheiro). Só entram
// domínio público, CC0 e CC BY/CC BY-SA com crédito. Em dúvida
// sobre direitos, a imagem não entra (regra da casa). Registo
// espelhado em
// ~/workspace/hangar101/auditoria/easa-m15-media-registry-2026-12-21.md.
//
// Fotografias: 7 verificadas — fan de um SaM146, impeller
// centrífugo NASA/NARA, núcleo seccionado de um Adour (compressor,
// câmaras e turbina), pás de turbina Trent com furos de
// refrigeração, rolamento de esferas, elevação de um motor por
// uma equipa USAF e um F100 em bancada de ensaio (USAF).

import type { Hf1MediaEntry } from './hf1Media';

export const EASA_M15_PHOTOS: Record<string, Hf1MediaEntry> = {
  '1.2': {
    kind: "photo",
    src: "/figures/easa-m15/m15-1-2-sam146-fan.jpg",
    caption: "The fan of a PowerJet SaM146 turbofan: one wide-chord blade row that accelerates the great mass of bypass air producing most of a modern fan engine's thrust — the engine family of sub-module 15.1.",
    credit: "Olivier Cleynen, via Wikimedia Commons",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Fan_of_a_PowerJet_SaM146.jpg"
  },
  '4.1': {
    kind: "photo",
    src: "/figures/easa-m15/m15-4-1-impeller.jpg",
    caption: "A centrifugal compressor impeller from a Chrysler gas turbine, photographed at NASA's Glenn Research Center: the impeller slings the air outward and the diffuser around it turns that velocity into pressure — the centrifugal half of sub-module 15.4.",
    credit: "Martin Brown, NASA Glenn Research Center, via U.S. National Archives and Records Administration, via Wikimedia Commons",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:COMPRESSOR_IMPELLER_CHRYSLER_GAS_TURBINE_ENGINE_-_NARA_-_17449723.jpg"
  },
  '5.1': {
    kind: "photo",
    src: "/figures/easa-m15/m15-5-1-adour-core.jpg",
    caption: "The sectioned core of a Rolls-Royce Turboméca Adour turbofan: compressor at the right, the combustion chambers in the centre raising the gas temperature, and the two-stage turbine at the left — the arrangement the combustion section of sub-module 15.5 lives inside.",
    credit: "Olivier Cleynen, via Wikimedia Commons",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Core_section_of_a_sectioned_Rolls-Royce_Turbom%C3%A9ca_Adour_turbofan.jpg"
  },
  '6.1': {
    kind: "photo",
    src: "/figures/easa-m15/m15-6-1-trent-blades.jpg",
    caption: "Nickel high-pressure turbine blades of a Rolls-Royce Trent, their surfaces pierced by the film-cooling holes that let them work in gas hotter than their own melting point — the turbine blade of sub-module 15.6.",
    credit: "Michael Pätzold, via Wikimedia Commons",
    license: "CC BY-SA 3.0 DE",
    page: "https://commons.wikimedia.org/wiki/File:2013-09-18_TrentTurbineBlades.jpg"
  },
  '8.1': {
    kind: "photo",
    src: "/figures/easa-m15/m15-8-1-ball-bearing.jpg",
    caption: "A ball bearing: inner and outer races, caged balls between them — the rolling element that locates each engine spool against its thrust load in sub-module 15.8.",
    credit: "Solaris2006, via Wikimedia Commons",
    license: "CC BY-SA 3.0",
    page: "https://commons.wikimedia.org/wiki/File:Ball_bearing.jpg"
  },
  '19.1': {
    kind: "photo",
    src: "/figures/easa-m15/m15-19-1-engine-raise.jpg",
    caption: "U.S. Air Force propulsion airmen raising a KC-135 engine into its pylon: mounts, lifting gear and a crew working one procedure — the powerplant installation of sub-module 15.19 in the hands.",
    credit: "Senior Airman Nicholas Swift, U.S. Air Force, via Wikimedia Commons",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:100th_Maintenance_Squadron_Jet_Engine_Raise_(7103787).jpg"
  },
  '21.2': {
    kind: "photo",
    src: "/figures/easa-m15/m15-21-2-f100-test.jpg",
    caption: "A Pratt & Whitney F100 on a test stand, run where every parameter can be measured against its references — the ground operation and power interpretation of sub-module 15.21, done on the cell instead of the line.",
    credit: "Sue Sapp, U.S. Air Force, via Wikimedia Commons",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:Pratt_%26_Whitney_F100_F-15_engine_undergoing_testing.jpg"
  },
};
