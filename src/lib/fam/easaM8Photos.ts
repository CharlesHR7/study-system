// src/lib/fam/easaM8Photos.ts
//
// Fotografias verificadas do curso EASA Module 8 (easa-m8):
// direitos limpos, lidos nos metadados de cada ficheiro na
// Wikimedia Commons nesta sessão (22/dez/2026) — registo em
// ~/workspace/hangar101/auditoria/easa-m8-media-registry-2026-12-21.md.
// Em dúvida sobre direitos, a imagem não entra (regra da casa).

import type { Hf1MediaEntry } from './hf1Media';

export const EASA_M8_PHOTOS: Record<string, Hf1MediaEntry> = {
  '2.4': {
    kind: "photo",
    src: "/figures/easa-m8/m8-2-4-vortex.jpg",
    caption: "A wingtip vortex made visible in a NASA Langley test: the tight spiral of air trailing from a lifting wing is induced drag made visible — the energy the wing pays for its lift, left behind in the air for miles. Winglets, aspect ratio and the clean-aircraft rule are all, in part, negotiations with this spiral.",
    credit: "NASA Langley Research Center (NASA-LaRC), edited by Fir0002, via Wikimedia Commons",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:Airplane_vortex_edit.jpg"
  },
  '4.2': {
    kind: "photo",
    src: "/figures/easa-m8/m8-4-2-vapour.jpg",
    caption: "A US Navy F/A-18 in the transonic range, wrapped in the vapour cone that condenses in the low-pressure expansion fan around the airframe: the visible signature of local supersonic flow and the shock system that ends it — the regime every fast aircraft must be designed, and maintained, to live in.",
    credit: "Ensign John Gay, U.S. Navy, via Wikimedia Commons",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:FA-18_Hornet_breaking_sound_barrier_(7_July_1999)_-_filtered.jpg"
  },
};
