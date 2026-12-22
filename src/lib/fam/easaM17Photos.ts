// src/lib/fam/easaM17Photos.ts
//
// Fotografias das lições do curso EASA Module 17 — Propeller
// (easa-m17) no formato de página desenhada (molde do
// HF1/Balões/REGS/M10/M9/M7/M6/M11/M12/M13/M14/M15/M16, ordem do
// proprietário 21/dez/2026): fotografia de direitos limpos
// verificada uma a uma na página do ficheiro na Wikimedia Commons
// (autor e licença lidos nos metadados do ficheiro). Só entram
// domínio público, CC0 e CC BY/CC BY-SA com crédito. Em dúvida
// sobre direitos, a imagem não entra (regra da casa). Registo
// espelhado em
// ~/workspace/hangar101/auditoria/easa-m17-media-registry-2026-12-21.md.
//
// Fotografias: 6 verificadas — hélice de madeira laminada num
// Bristol Mercury, hélice composta Dowty R391, cubo de passo
// variável em corte, instalação Hydromatic num C-47, governador
// PCU5000 e instrução de embandeiramento em Chanute Field (1944).
// Tracking e bancada de ensaio sem fotografia de licença limpa
// verificável nesta sessão — diagrama da casa.

import type { Hf1MediaEntry } from './hf1Media';

export const EASA_M17_PHOTOS: Record<string, Hf1MediaEntry> = {
  '2.1': {
    kind: "photo",
    src: "/figures/easa-m17/m17-2-1-laminated-wood.jpg",
    caption: "A Bristol Mercury with its VLS 8000 laminated wooden adjustable propeller at the Finnish Aviation Museum: glued timber laminations under their protective finish — the wooden construction of sub-module 17.2, and the moisture barrier its inspection protects.",
    credit: "MKFI, via Wikimedia Commons",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:Bristol_Mercury_XV_BL-180.JPG"
  },
  '2.2': {
    kind: "photo",
    src: "/figures/easa-m17/m17-2-2-dowty-r391.jpg",
    caption: "The Dowty R391 at the Udvar-Hazy Center: six thin, swept composite blades on an aluminium hub — a hydraulic constant-speed, reversible, full-feathering propeller whose moulded composite construction no forging could produce, the composite construction of sub-module 17.2.",
    credit: "Sanjay Acharya, via Wikimedia Commons",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Dowty_R391_Advanced_Propeller_System_at_Udvar_Hazy.jpg"
  },
  '2.3': {
    kind: "photo",
    src: "/figures/easa-m17/m17-2-3-hub-cutaway.jpg",
    caption: "A constant-speed propeller hub cut open at the Finnish Aviation Museum — a McCauley propeller from a Beechcraft Debonair: blade shanks, retention and the pitch-change piston of the hub assembly of sub-module 17.2, exposed to view.",
    credit: "MKFI, via Wikimedia Commons",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:Cutaway_constant_speed_propeller_hub.JPG"
  },
  '2.4': {
    kind: "photo",
    src: "/figures/easa-m17/m17-2-4-c47-installation.jpg",
    caption: "A worker on the engine of a Douglas C-47 at Long Beach in 1942, its Hamilton Standard Hydromatic full-feathering constant-speed propeller installed on the exposed radial: the propeller and spinner installation of sub-module 17.2 as the mechanic meets it.",
    credit: "Alfred T. Palmer (Library of Congress), via Wikimedia Commons",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:Flexible_performance_of_C-47_transport_planes_is_due_in_part_to_their_two_1,200_horsepower_radial_engines_and_to_their_three-blade_variable-pitch_propellers_(cropped).jpg"
  },
  '3.2': {
    kind: "photo",
    src: "/figures/easa-m17/m17-3-2-governor.jpg",
    caption: "A PCU5000 propeller governor by Jihostroj, fitted to an American Champion: the constant-speed unit of sub-module 17.3 — flyweights, speeder spring and pilot valve in one engine-driven unit, holding the speed the pilot selected.",
    credit: "Jvk, via Wikimedia Commons",
    license: "CC BY-SA 3.0",
    page: "https://commons.wikimedia.org/wiki/File:Propeller_governor.JPG"
  },
  '3.3': {
    kind: "photo",
    src: "/figures/easa-m17/m17-3-3-feathering-instruction.jpg",
    caption: "Instruction on a Hydromatic full-feathering propeller at Chanute Field in 1944: feathering — the emergency end of the pitch range in sub-module 17.3 — taught on the hardware itself, as it still is.",
    credit: "United States Army Air Forces, via Wikimedia Commons",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:Chanute_Field_-_Instruction_in_Hydrromatic_Full_Feathering_Propeller.jpg"
  },
};
