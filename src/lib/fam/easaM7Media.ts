// src/lib/fam/easaM7Media.ts
//
// Registo de media das lições do curso EASA Module 7 (easa-m7) no
// formato de página desenhada (molde do HF1/Balões/REGS/M10/M9, ordem
// do proprietário 21/dez/2026): cada lição tem UMA imagem que mostra o
// que está a ser explicado — fotografia de direitos limpos verificada
// uma a uma na Wikimedia Commons (autor e licença lidos nos metadados
// do ficheiro), ou diagrama exacto desenhado pela casa a partir dos
// Key terms da própria lição (easaM7MediaParts/partA–F). Em dúvida
// sobre direitos, a imagem não entra (regra da casa). Registo
// espelhado em
// ~/workspace/hangar101/auditoria/easa-m7-media-registry-2026-12-21.md.
//
// Fotografias: 17 verificadas (domínio público, CC0 e CC BY/CC BY-SA
// com crédito). As fotografias entram DEPOIS das partes de diagramas
// no objecto final, por isso vencem o diagrama da mesma lição.
// Temas centrais pedidos pelo proprietário com fotografia real:
// ferramentas e controlo de ferramentas, torque, soldadura,
// rebitagem (×2), inspecção/NDT, transmissões, rolamentos, elevação
// (jacking), reboque, degelo, célula de combustível e extintor.
// Pesagem (7.16) e lockwire/safetying (7.7) não tiveram fotografia de
// direitos limpos verificável na Commons — ficam com o diagrama da
// casa, como a regra manda.

import type { Hf1MediaEntry } from './hf1Media';
import { PART_A } from './easaM7MediaParts/partA';
import { PART_B } from './easaM7MediaParts/partB';
import { PART_C } from './easaM7MediaParts/partC';
import { PART_D } from './easaM7MediaParts/partD';
import { PART_E } from './easaM7MediaParts/partE';
import { PART_F } from './easaM7MediaParts/partF';

const PHOTOS: Record<string, Hf1MediaEntry> = {
  '1.2': {
    "kind": "photo",
    "src": "/figures/easa-m7/m7-1-2-fuel-cell.jpg",
    "caption": "A fuel cell extraction exercise in a fuels systems shop. Tank work is never improvised: access, ventilation, bonding and a standby person are arranged before anyone goes in.",
    "credit": "U.S. Air Force photo by Airman Alvaro Villagomez",
    "license": "Public domain",
    "page": "https://commons.wikimedia.org/wiki/File:100th_Maintenance_Squadron_fuels_systems_shop_fuel_cell_extraction_exercise_(6892692).jpg"
  },
  '1.4': {
    "kind": "photo",
    "src": "/figures/easa-m7/m7-1-4-fire-extinguisher.jpg",
    "caption": "A sailor grabs a CO2 extinguisher and moves towards a simulated aircraft fire. The first seconds decide the size of the fire — knowing where the extinguisher is, and which agent it holds, is part of the job.",
    "credit": "U.S. Navy photo by Photographer's Mate 2nd Class John L. Bee",
    "license": "Public domain",
    "page": "https://commons.wikimedia.org/wiki/File:US_Navy_040417-N-9851B-002_Aviation_Boatswain%27s_Mate_Airman_Orin_Smith_grabs_a_CO2_fire_extinguisher_as_he_rushes_to_a_simulated_aircraft_fire.jpg"
  },
  '2.1': {
    "kind": "photo",
    "src": "/figures/easa-m7/m7-2-1-tool-count.jpg",
    "caption": "Counting tools during a toolbox inventory. Tool control is a ritual, not a preference: every item is accounted for at issue, at shift change and before the aircraft is released.",
    "credit": "U.S. Navy photo by Photographer's Mate 3rd Class Kathaleen A. Knowles",
    "license": "Public domain",
    "page": "https://commons.wikimedia.org/wiki/File:US_Navy_050714-N-6495K-026_Aviation_Structural_Mechanic_Airman_Eric_Campbell_counts_tools_during_inventory_of_a_toolbox_in_the_Aircraft_Intermediate_Maintenance_Department.jpg"
  },
  '2.4': {
    "kind": "photo",
    "src": "/figures/easa-m7/m7-2-4-torque-wrench.jpg",
    "caption": "A click-type torque wrench. It is the tool most tied to calibration discipline: a wrench outside its calibration date is not a measuring instrument, it is a guess with a handle.",
    "credit": "Heron2, via Wikimedia Commons",
    "license": "CC BY-SA 3.0",
    "page": "https://commons.wikimedia.org/wiki/File:Click-torque-wrench.jpg"
  },
  '3.3': {
    "kind": "photo",
    "src": "/figures/easa-m7/m7-3-3-caliper.jpg",
    "caption": "A digital caliper. Precision measuring starts with a clean instrument, a zero check and a reading taken without forcing the jaws — the number is only as honest as the hand holding the tool.",
    "credit": "Jacek Halicki, via Wikimedia Commons",
    "license": "CC BY-SA 4.0",
    "page": "https://commons.wikimedia.org/wiki/File:2020_Suwmiarka_cyfrowa.jpg"
  },
  '3.4': {
    "kind": "photo",
    "src": "/figures/easa-m7/m7-3-4-multimeter.jpg",
    "caption": "Multimeter probes on a test board. General test equipment proves what the senses cannot: continuity, resistance and voltage are measured, never assumed.",
    "credit": "Zeroping, via Wikimedia Commons",
    "license": "CC BY 4.0",
    "page": "https://commons.wikimedia.org/wiki/File:Multimeter_probes_on_breadboard.jpg"
  },
  '4.4': {
    "kind": "photo",
    "src": "/figures/easa-m7/m7-4-4-esd-tester.jpg",
    "caption": "A wrist-strap and footwear tester at an ESD protected area entrance. Protective equipment only protects when it is tested — the daily check is part of the protection.",
    "credit": "Arnold Reinhold, via Wikimedia Commons",
    "license": "CC BY-SA 3.0",
    "page": "https://commons.wikimedia.org/wiki/File:Wrist_strap_and_footware_tester.agr.jpg"
  },
  '6.2': {
    "kind": "photo",
    "src": "/figures/easa-m7/m7-6-2-feeler-gauge.jpg",
    "caption": "A feeler gauge set. Clearances are judged against limits, not feelings: the blade that slides with slight drag is the measurement — record it, do not round it into a pass.",
    "credit": "Selit, via Wikimedia Commons",
    "license": "CC BY-SA 3.0",
    "page": "https://commons.wikimedia.org/wiki/File:Feeler_gauge.jpg"
  },
  '7.4': {
    "kind": "photo",
    "src": "/figures/easa-m7/m7-7-4-soldering.jpg",
    "caption": "Soldering a circuit board in a micro-miniature repair shop. Wire connections are made joint by joint: clean, wetted, inspected — a soldered joint is a structural part of the circuit.",
    "credit": "U.S. Navy photo by Mass Communication Specialist Seaman John Wagner",
    "license": "Public domain",
    "page": "https://commons.wikimedia.org/wiki/File:US_Navy_070129-N-3038W-059_Electronics_Technician_3rd_Class_Christopher_Ralph_uses_a_soldering_iron_to_make_repairs_on_a_circuit_board_in_the_micro-miniature_electronics_repair_shop_aboard_the_Nimitz-class_aircraft_carrier_USS.jpg"
  },
  '8.3': {
    "kind": "photo",
    "src": "/figures/easa-m7/m7-8-3-rivet-removal.jpg",
    "caption": "Removing rivets from the wing of a P-3 Orion. Inspection of a riveted joint reads the heads, the skin around them and the story they tell — tilted heads, smoke trails and movement marks are findings, not cosmetics.",
    "credit": "U.S. Navy photo by Photographer's Mate 3rd Class Richard W. Williams",
    "license": "Public domain",
    "page": "https://commons.wikimedia.org/wiki/File:US_Navy_030708-N-0174W-501_Aviation_Structural_Mechanic_2nd_Class_Jeffrey_A._Sims_from_New_Jersey,_N.J._removes_working_rivets_from_the_wing_of_a_P-3_Orion_aircraft.jpg"
  },
  '8.4': {
    "kind": "photo",
    "src": "/figures/easa-m7/m7-8-4-cherrymax.jpg",
    "caption": "Installing a CherryMAX blind rivet on an EA-6B Prowler. Blind fasteners earn their place where the far side cannot be reached — the installed stem and head are the evidence the joint was made correctly.",
    "credit": "U.S. Navy photo by Mass Communication Specialist 3rd Class John Suits",
    "license": "Public domain",
    "page": "https://commons.wikimedia.org/wiki/File:US_Navy_081204-N-2456S-086_Mr._Timothy_Kennedy_installs_a_cherry_max_rivet_on_an_EA-6B_Prowler.jpg"
  },
  '11.3': {
    "kind": "photo",
    "src": "/figures/easa-m7/m7-11-3-pitted-bearing.jpg",
    "caption": "A pitted roller bearing, retired from service. Pitting is the surface breaking up under load — once it is visible, the bearing's remaining life is not a matter of opinion.",
    "credit": "Simiprof, via Wikimedia Commons",
    "license": "CC0",
    "page": "https://commons.wikimedia.org/wiki/File:Pitted_roller_bearing.jpg"
  },
  '12.1': {
    "kind": "photo",
    "src": "/figures/easa-m7/m7-12-1-transmission.jpg",
    "caption": "Removing a bolt from the forward transmission of a CH-47F Chinook. Transmissions concentrate power and consequence: gear condition, backlash and security are checked as one system, not as loose hardware.",
    "credit": "Roland Balik (U.S. Army), via Wikimedia Commons",
    "license": "Public domain",
    "page": "https://commons.wikimedia.org/wiki/File:Remove_a_bolt_from_the_forward_transmission_on_a_CH-47F_Chinook_helicopter.jpg"
  },
  '18.1': {
    "kind": "photo",
    "src": "/figures/easa-m7/m7-18-1-jacking.jpg",
    "caption": "Crew chiefs raise an F-16 on jack stands at Aviano Air Base. Jacking is a team evolution with one person in charge: jacks rise together, the aircraft stays level, and nobody works under a load that is not secured.",
    "credit": "U.S. Air Force photo by A1C Matthew Lotz",
    "license": "Public domain",
    "page": "https://commons.wikimedia.org/wiki/File:U.S._Air_Force_crew_chiefs_with_the_510th_Aircraft_Maintenance_Unit_(AMXU)_use_jack_stands_to_raise_an_F-16_Fighting_Falcon_aircraft_May_13,_2013,_at_Aviano_Air_Base_in_Italy_130513-F-AI558-208.jpg"
  },
  '18.2': {
    "kind": "photo",
    "src": "/figures/easa-m7/m7-18-2-towing.jpg",
    "caption": "An aircraft towing tractor at work. Moving an aircraft on the ground is a controlled operation — towbar, shear pin, wing walkers and a brake rider all have a part before the wheels turn.",
    "credit": "Eric Friedebach, via Wikimedia Commons",
    "license": "CC BY 2.0",
    "page": "https://commons.wikimedia.org/wiki/File:Aircraft_Towing_Tractor_(51068584336).jpg"
  },
  '18.3': {
    "kind": "photo",
    "src": "/figures/easa-m7/m7-18-3-deicing.jpg",
    "caption": "De-icing an aircraft at the gate. Ground de-icing and anti-icing buy a clean wing for take-off — the holdover time clock starts with the application, not with the departure slot.",
    "credit": "Nicholas Hartmann, via Wikimedia Commons",
    "license": "CC BY-SA 4.0",
    "page": "https://commons.wikimedia.org/wiki/File:2008_aircraft_deicing_at_gate.jpg"
  },
  '19.3': {
    "kind": "photo",
    "src": "/figures/easa-m7/m7-19-3-ndi.jpg",
    "caption": "A non-destructive inspection shop supporting F-16 readiness. NDT extends the inspector's senses — penetrant, magnetic, eddy current, ultrasonic, radiographic and visual methods each answer a different question about the same metal.",
    "credit": "U.S. Air Force photo by Airman 1st Class Hayden Henley",
    "license": "Public domain",
    "page": "https://commons.wikimedia.org/wiki/File:31st_MXS_Non-Destructive_Inspection_Supports_F-16_Readiness_(10069437).jpg"
  },
};

export const EASA_M7_MEDIA: Record<string, Hf1MediaEntry> = {
  ...PART_A,
  ...PART_B,
  ...PART_C,
  ...PART_D,
  ...PART_E,
  ...PART_F,
  ...PHOTOS,
};
