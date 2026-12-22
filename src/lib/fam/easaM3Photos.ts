// src/lib/fam/easaM3Photos.ts
//
// Fotografias das lições do curso EASA Module 3 — Electrical
// Fundamentals (easa-m3) no formato de página desenhada (molde do
// HF1/Balões/REGS/M10/M9/M7/M6/M11/M1/M2, ordem do proprietário
// 21/dez/2026): fotografia de direitos limpos verificada uma a uma
// nos metadados do ficheiro na Wikimedia Commons (autor e licença
// lidos via API da Commons nesta sessão). Só entram domínio
// público, CC0 e CC BY/CC BY-SA com crédito. Em dúvida sobre
// direitos, a imagem não entra (regra da casa). Registo espelhado em
// ~/workspace/hangar101/auditoria/easa-m3-media-registry-2026-12-21.md.
//
// Fotografias: 7 verificadas — bateria de chumbo-ácido, termopar,
// multímetro, condensadores electrolíticos, íman em ferradura,
// motor DC aberto e transformadores toroidais. Os restantes temas
// (circuitos, formas de onda, fasores, curvas) mostram-se melhor
// desenhados e ficam com os diagramas da casa.

import type { Hf1MediaEntry } from './hf1Media';

export const EASA_M3_PHOTOS: Record<string, Hf1MediaEntry> = {
  '5.2': {
    kind: "photo",
    src: "/figures/easa-m3/m3-5-2-lead-acid.jpg",
    caption: "A lead-acid battery: lead peroxide and spongy lead plates in sulphuric acid, about 2 volts per cell. The hydrometer reads its state of charge honestly because the acid itself is a reactant — it weakens as the cell discharges.",
    credit: "Shaddack, via Wikimedia Commons",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:Photo-CarBattery.jpg"
  },
  '5.4': {
    kind: "photo",
    src: "/figures/easa-m3/m3-5-4-thermocouple.jpg",
    caption: "A Type K thermocouple probe. Two dissimilar metals joined at the tip generate their own millivolt signal when heated — no supply needed — which is why exhaust gas temperature probes work in gas too hot for any ordinary sensor.",
    credit: "Harke, via Wikimedia Commons",
    license: "CC BY-SA 3.0",
    page: "https://commons.wikimedia.org/wiki/File:ThermocoupleProbe.jpg"
  },
  '6.4': {
    kind: "photo",
    src: "/figures/easa-m3/m3-6-4-multimeter.jpg",
    caption: "A digital multimeter — the DC circuit lesson in one instrument: volts in parallel, amps in series, ohms only on a dead, isolated circuit. Predict the reading with Ohm's and Kirchhoff's laws before connecting it, and the meter becomes a check on the calculation.",
    credit: "Cjp24, via Wikimedia Commons",
    license: "CC BY-SA 3.0",
    page: "https://commons.wikimedia.org/wiki/File:Digital_multimeter.jpg"
  },
  '9.1': {
    kind: "photo",
    src: "/figures/easa-m3/m3-9-1-capacitors.jpg",
    caption: "Electrolytic capacitors of many sizes. Their dielectric is an oxide film a molecule thick grown on the plate itself — enormous capacitance in a small can, at the price of polarity: connect one backwards and it will vent.",
    credit: "Omegatron, via Wikimedia Commons",
    license: "CC BY-SA 3.0",
    page: "https://commons.wikimedia.org/wiki/File:Electrolytic_capacitors.jpg"
  },
  '10.1': {
    kind: "photo",
    src: "/figures/easa-m3/m3-10-1-magnet.jpg",
    caption: "A horseshoe magnet, its north pole marked. Bending the bar brings the poles close together and concentrates the field where the work is — the same flux, arranged. Stored, it wants a keeper across those poles.",
    credit: "Zureks, via Wikimedia Commons",
    license: "CC0",
    page: "https://commons.wikimedia.org/wiki/File:Horseshoe_magnet_by_Zureks.jpg"
  },
  '12.1': {
    kind: "photo",
    src: "/figures/easa-m3/m3-12-1-dc-motor.jpg",
    caption: "A DC motor opened up, with permanent-magnet field and a tacho sensor on its plate. One machine, two jobs: feed it rotation and it generates; feed it current and it motors — the commutator keeps both honest.",
    credit: "Oliver Wallscheid, via Wikimedia Commons",
    license: "CC BY 4.0",
    page: "https://commons.wikimedia.org/wiki/File:DC_motor_with_permanent_magnet_excitation.png"
  },
  '15.1': {
    kind: "photo",
    src: "/figures/easa-m3/m3-15-1-transformer.jpg",
    caption: "Toroidal transformers: the core bent into a closed ring keeps the flux at home, so coupling is tight and leakage small. Turns set the voltage, the load sets the current — the core merely carries the conversation.",
    credit: "Olle Norell, via Wikimedia Commons",
    license: "CC BY-SA 3.0",
    page: "https://commons.wikimedia.org/wiki/File:Toroidal_transformer.jpg"
  },
};
