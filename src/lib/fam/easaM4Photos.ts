// src/lib/fam/easaM4Photos.ts
//
// Fotografias das lições do curso EASA Module 4 — Electronic
// Fundamentals (easa-m4) no formato de página desenhada (molde do
// HF1/Balões/REGS/M10/M9/M7/M6/M11/M1/M2/M3, ordem do proprietário
// 21/dez/2026): fotografia de direitos limpos verificada uma a uma
// nos metadados do ficheiro na Wikimedia Commons (autor e licença
// lidos via API da Commons nesta sessão). Só entram domínio
// público, CC0 e CC BY/CC BY-SA com crédito. Em dúvida sobre
// direitos, a imagem não entra (regra da casa). Registo espelhado em
// ~/workspace/hangar101/auditoria/easa-m4-media-registry-2026-12-21.md.
//
// Fotografias: 6 verificadas — díodos, transístores, microchip
// (circuito integrado), placa de circuito impresso, síncrono e
// servomotor. Os restantes temas (curvas características, circuitos,
// diagramas de blocos de servos) mostram-se melhor desenhados e
// ficam com os diagramas da casa.

import type { Hf1MediaEntry } from './hf1Media';

export const EASA_M4_PHOTOS: Record<string, Hf1MediaEntry> = {
  '1.1': {
    kind: "photo",
    src: "/figures/easa-m4/m4-1-1-diodes.jpg",
    caption: "Diodes in their working clothes: axial leads, the cathode band visible at one end of each body. The symbol's bar and the device's band say the same thing — this end is the cathode — and reading the band before the part number is the habit this lesson teaches.",
    credit: "Mysid, via Wikimedia Commons",
    license: "CC BY-SA 3.0",
    page: "https://commons.wikimedia.org/wiki/File:Diodes.jpg"
  },
  '3.1': {
    kind: "photo",
    src: "/figures/easa-m4/m4-3-1-transistors.jpg",
    caption: "Transistors of several packages and eras, three legs each. The packages look alike; the leg order is not guaranteed by the shape — emitter, base and collector are settled by the data sheet for the exact type, never by resemblance.",
    credit: "ArnoldReinhold, via Wikimedia Commons",
    license: "CC BY-SA 3.0",
    page: "https://commons.wikimedia.org/wiki/File:Transistors.agr.jpg"
  },
  '5.1': {
    kind: "photo",
    src: "/figures/easa-m4/m4-5-1-ic.jpg",
    caption: "An integrated circuit under extreme magnification: the chip's surface, with its bonding wires reaching out to the package pins. A complete circuit lives on that small square of silicon — which is why the IC is replaced as a unit and proven at its pins.",
    credit: "Zephyris, via Wikimedia Commons",
    license: "CC BY-SA 3.0",
    page: "https://commons.wikimedia.org/wiki/File:EPROM_Microchip_SuperMacro.jpg"
  },
  '7.1': {
    kind: "photo",
    src: "/figures/easa-m4/m4-7-1-pcb.jpg",
    caption: "A printed circuit board carrying its components: tracks as geography, pads as addresses. The board is structure, circuit and heatsink in one — and it fails like a component, which is why it is handled and inspected like one.",
    credit: "Cjp24, via Wikimedia Commons",
    license: "CC BY-SA 3.0",
    page: "https://commons.wikimedia.org/wiki/File:Printed_circuit_board.jpg"
  },
  '8.3': {
    kind: "photo",
    src: "/figures/easa-m4/m4-8-3-synchro.jpg",
    caption: "A synchro: a small machine with an AC-excited rotor and a three-winding stator. Turn its shaft and the three stator voltages encode the angle exactly, to be recreated by a receiver somewhere else in the aircraft — position transmitted with no electronics at all.",
    credit: "Breesk, via Wikimedia Commons",
    license: "CC BY-SA 3.0",
    page: "https://commons.wikimedia.org/wiki/File:Synchro.jpg"
  },
  '9.2': {
    kind: "photo",
    src: "/figures/easa-m4/m4-9-2-servomotor.jpg",
    caption: "A servomotor: built not for steady running but for obedience — low inertia, rapid starting, stopping and reversing under the loop's command. Its specification is a promise about response, and the tachogenerator that often shares its shaft reports the speed the loop uses to brake its own arrival.",
    credit: "John Nagle, via Wikimedia Commons",
    license: "CC BY-SA 3.0",
    page: "https://commons.wikimedia.org/wiki/File:Servomotor.jpg"
  },
};
