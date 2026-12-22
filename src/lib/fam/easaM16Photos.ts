// src/lib/fam/easaM16Photos.ts
//
// Fotografias das lições do curso EASA Module 16 — Piston
// Engine (easa-m16) no formato de página desenhada (molde do
// HF1/Balões/REGS/M10/M9/M7/M6/M11/M12/M13/M14/M15, ordem do
// proprietário 21/dez/2026): fotografia de direitos limpos
// verificada uma a uma na página do ficheiro na Wikimedia Commons
// (autor e licença lidos nos metadados do ficheiro). Só entram
// domínio público, CC0 e CC BY/CC BY-SA com crédito. Em dúvida
// sobre direitos, a imagem não entra (regra da casa). Registo
// espelhado em
// ~/workspace/hangar101/auditoria/easa-m16-media-registry-2026-12-21.md.
//
// Fotografias: 3 verificadas — motor radial BMW 132 (configurações),
// Lycoming O-360 instalado num Grumman Tiger (instalação) e corte de
// um turbosupercharger GE Type C (sobrealimentação). Para magnetos,
// carburador e bancada de ensaio não se encontrou, nesta sessão,
// fotografia com licença limpa verificável na página do ficheiro —
// essas lições servem o diagrama da casa (regra da casa).

import type { Hf1MediaEntry } from './hf1Media';

export const EASA_M16_PHOTOS: Record<string, Hf1MediaEntry> = {
  '1.4': {
    kind: "photo",
    src: "/figures/easa-m16/m16-1-4-bmw132-radial.jpg",
    caption: "A BMW 132 radial engine at the Deutsches Museum: nine cylinders in a ring around a single crankpin, driven through one master rod — the radial configuration of sub-module 16.1, with its firing order cast around the crankcase.",
    credit: "Tburks, via Wikimedia Commons",
    license: "CC BY-SA 3.0",
    page: "https://commons.wikimedia.org/wiki/File:BMW_132_A.jpg"
  },
  '9.3': {
    kind: "photo",
    src: "/figures/easa-m16/m16-9-3-turbosupercharger.jpg",
    caption: "A General Electric Type C turbosupercharger of the 1940s, cut open: exhaust turbine and centrifugal compressor back to back on one shaft — the turbocharger construction of sub-module 16.7, unchanged in principle today.",
    credit: "Votpuske, via Wikimedia Commons",
    license: "CC BY 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Type_C-Series_turbosupercharger_cutaway_(1940s).jpg"
  },
  '13.1': {
    kind: "photo",
    src: "/figures/easa-m16/m16-13-1-o360-installed.jpg",
    caption: "A Lycoming O-360 installed in a Grumman Tiger with the cowling removed: crankcase, pushrod tubes and finned cylinders in their working installation — the powerplant installation of sub-module 16.11 as the mechanic meets it.",
    credit: "Clangenf, via Wikimedia Commons",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:EngineO360.jpg"
  },
};
