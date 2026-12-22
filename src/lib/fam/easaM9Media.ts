// src/lib/fam/easaM9Media.ts
//
// Registo de media das lições do curso EASA Module 9 (easa-m9) no
// formato de página desenhada (molde do HF1/Balões/REGS/M10, ordem do
// proprietário 21/dez/2026): cada lição tem UMA imagem que mostra o que
// está a ser explicado — fotografia de direitos limpos verificada uma a
// uma na Wikimedia Commons (autor e licença lidos na página do
// ficheiro), ou diagrama exacto desenhado pela casa a partir dos Key
// terms da própria lição (easaM9MediaParts/partA–D). Em dúvida sobre
// direitos, a imagem não entra (regra da casa). Registo espelhado em
// ~/workspace/hangar101/auditoria/easa-m9-media-registry-2026-12-21.md.
//
// Fotografias: 12 (todas domínio público). Temas sem fotografia de
// direitos limpos verificável na Commons (equipa em hangar genérica,
// inspecção com lanterna, boroscópio, trabalho a frio) ficam com o
// diagrama da casa, como a regra manda.

import type { Hf1MediaEntry } from './hf1Media';
import { PART_A } from './easaM9MediaParts/partA';
import { PART_B } from './easaM9MediaParts/partB';
import { PART_C } from './easaM9MediaParts/partC';
import { PART_D } from './easaM9MediaParts/partD';

const CC = 'https://commons.wikimedia.org/wiki/File:';

export const EASA_M9_MEDIA: Record<string, Hf1MediaEntry> = {
  // ——— Fotografias (direitos verificados) ———
  '1.1': {
    "kind": "photo",
    "src": "/figures/easa-m9/hf-night-shift.jpg",
    "caption": "Maintenance inside a carrier hangar bay. The aircraft in this scene is kept flying by people working in shifts, under pressure, with senses that tire — in this module, the component under study is the one standing at the workbench.",
    "credit": "U.S. Navy photo by Mass Communication Specialist 2nd Class John Philip Wagner Jr.",
    "license": "Public domain",
    "page": "https://commons.wikimedia.org/wiki/File:Sailors_conduct_aircraft_maintenance_aboard_USS_Carl_Vinson_150216-N-TP834-467.jpg"
  },
  '2.2': {
    "kind": "photo",
    "src": "/figures/easa-m9/hf-hearing-protection.jpg",
    "caption": "A crew chief prepares an F-16 for departure. On a live flight line the ears are both a working instrument and the sense most easily damaged — protection is part of the job, not an obstacle to it.",
    "credit": "U.S. Air Force photo by Tech. Sgt. Matt Hecht",
    "license": "Public domain",
    "page": "https://commons.wikimedia.org/wiki/File:Jet_and_Officer.jpg"
  },
  '2.4': {
    "kind": "photo",
    "src": "/figures/easa-m9/hf-confined-space.jpg",
    "caption": "A fuel tank removed from a C-130 for training. Work in and around tanks and closed bays is where physical access and claustrophobia stop being theory: what cannot be reached cannot be inspected.",
    "credit": "U.S. Air Force photo by Airman 1st Class Taylor Slater",
    "license": "Public domain",
    "page": "https://commons.wikimedia.org/wiki/File:86_MXS_extracts_C-130H_fuel_tank_for_training_(6243313).jpg"
  },
  '3.4': {
    "kind": "photo",
    "src": "/figures/easa-m9/hf-team-briefing.jpg",
    "caption": "Maintainers gathered for a briefing. Teams are built in moments like this: who speaks, who listens, and whether the quietest person in the room can stop the job.",
    "credit": "U.S. Air Force photo by Airman 1st Class Regan Enriquez",
    "license": "Public domain",
    "page": "https://commons.wikimedia.org/wiki/File:Multi-capable_maintainers_compete_for_a_spot_at_MRO_Americas_(8237799).jpg"
  },
  '4.3': {
    "kind": "photo",
    "src": "/figures/easa-m9/hf-night-ramp.jpg",
    "caption": "A night crew at work on a floodlit ramp. The aircraft is held to the same standard at 03:00 as at noon; the human being holding the torch is not — that difference is this lesson.",
    "credit": "U.S. Marine Corps photo by Sgt. Gabriela Garcia",
    "license": "Public domain",
    "page": "https://commons.wikimedia.org/wiki/File:HMLA-167_Night_Crew_Perform_Aircraft_Maintenance_130624-M-SA716-111.jpg"
  },
  '5.1': {
    "kind": "photo",
    "src": "/figures/easa-m9/hf-ppe-sign.png",
    "caption": "ISO 7010 mandatory sign M003 — wear ear protection. The sign is the last link of a chain: the noise was measured, the risk assessed, and the protection made a rule of the workplace.",
    "credit": "ISO",
    "license": "Public domain",
    "page": "https://commons.wikimedia.org/wiki/File:ISO_7010_M003.svg"
  },
  '5.3': {
    "kind": "photo",
    "src": "/figures/easa-m9/hf-heat-work.jpg",
    "caption": "A wheel and brake job on a deployed ramp in Southwest Asia. Heat taxes the body before it taxes the mind: grip, patience and concentration are spent by temperature as surely as by workload.",
    "credit": "U.S. Air Force photo by Tech. Sgt. Michael Boquette",
    "license": "Public domain",
    "page": "https://commons.wikimedia.org/wiki/File:Brake_Job_DVIDS119868.jpg"
  },
  '6.1': {
    "kind": "photo",
    "src": "/figures/easa-m9/hf-work-at-height.jpg",
    "caption": "A technician climbs a maintenance stand to reach the radome of an E-3 Sentry. Physical work starts before the task itself: access, posture and effort decide how much attention is left for the job.",
    "credit": "U.S. Air Force photo by MSGT Paul N. Hayashi",
    "license": "Public domain",
    "page": "https://commons.wikimedia.org/wiki/File:A_technician_climbs_to_the_top_of_a_maintenance_stand_to_repair_the_radome_of_a_552nd_Airborne_Warning_and_Control_Wing_E-3A_Sentry_aircraft_-_DPLA_-_ff98c3af42470d9b3f8b09cb62f7c245.jpeg"
  },
  '6.4': {
    "kind": "photo",
    "src": "/figures/easa-m9/hf-engine-ppe.jpg",
    "caption": "Crew chiefs assist at an engine run-up. Complex systems punish assumptions: the run is a functional test of the whole chain — people, procedures and machine — not just of the engine.",
    "credit": "Photo by Staff Sgt. Todd Pouliot",
    "license": "Public domain",
    "page": "https://commons.wikimedia.org/wiki/File:Apache_crew_chiefs_assist_in_maintenance_run_up_130806-A-TP284-001.jpg"
  },
  '7.1': {
    "kind": "photo",
    "src": "/figures/easa-m9/hf-ramp-comms.jpg",
    "caption": "A crew chief marshals an F-16 with hand signals. Marshalling is communication stripped to essentials: a shared code, sent clearly, and confirmed by the receiver’s actions.",
    "credit": "U.S. Air Force photo by Staff Sgt. Chris Hubenthal",
    "license": "Public domain",
    "page": "https://commons.wikimedia.org/wiki/File:A._142d_Fighter_Wing_crew_chief_marshals_out_an_F-15C_Eagle_aircraft_during_exercise_Red_Flag_12-3_.jpg"
  },
  '7.2': {
    "kind": "photo",
    "src": "/figures/easa-m9/hf-logbook-writing.jpg",
    "caption": "Signing the aircraft log book. The entry written at the aircraft is communication with everyone who will touch it next — including, one day, an investigator.",
    "credit": "U.S. Air Force photo by TSGT James E. Lotz",
    "license": "Public domain",
    "page": "https://commons.wikimedia.org/wiki/File:US_Air_Force_(USAF)_Captain_(CPT)_Tom_P._Jackson_(left),_a_Pilot_with_the_108th_Air_Refueling_Squadron_(ARS),_signs_off_a_maintenance_aircraft_log_book_while_USAF_MASTER_Sergeant_(M_-_DPLA_-_87f6e9ce70b8156097b556415af74a36.jpeg"
  },
  '9.1': {
    "kind": "photo",
    "src": "/figures/easa-m9/hf-safety-walk.jpg",
    "caption": "Airmen on a joint FOD walk. Hazard identification is mostly this: trained eyes, walking slowly, looking for what does not belong — before the aircraft finds it.",
    "credit": "U.S. Air Force photo by Tech. Sgt. Dhruv Gopinath",
    "license": "Public domain",
    "page": "https://commons.wikimedia.org/wiki/File:U_S_,_Turkish_Airmen_conduct_joint_FOD_walk_(8802151).jpg"
  },
};

Object.assign(EASA_M9_MEDIA, PART_A, PART_B, PART_C, PART_D);
