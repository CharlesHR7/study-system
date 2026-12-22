// src/lib/fam/easaM10Media.ts
//
// Registo de media das lições do curso EASA Module 10 (easa-m10) no
// formato de página desenhada (molde do HF1/Balões/REGS, ordem do
// proprietário 21/dez/2026): cada lição tem UMA imagem que mostra o que
// está a ser explicado — fotografia de direitos limpos verificada uma a
// uma na Wikimedia Commons (autor e licença lidos na página do
// ficheiro), ou diagrama exacto desenhado pela casa a partir dos Key
// terms da própria lição (easaM10MediaParts/partA–D). Em dúvida sobre
// direitos, a imagem não entra (regra da casa). Registo espelhado em
// ~/workspace/hangar101/auditoria/easa-m10-media-registry-2026-12-21.md.
//
// Fotografias: 17 (domínio público, CC BY, CC BY-SA e CC0 — crédito e
// licença registados por entrada). O tema da inspecção de rampa (SAFA)
// não tem fotografia de direitos limpos verificável: a lição 8.3 fica
// com o diagrama da casa, como a regra manda.

import type { Hf1MediaEntry } from './hf1Media';
import { PART_A } from './easaM10MediaParts/partA';
import { PART_B } from './easaM10MediaParts/partB';
import { PART_C } from './easaM10MediaParts/partC';
import { PART_D } from './easaM10MediaParts/partD';

const CC = 'https://commons.wikimedia.org/wiki/File:';

export const EASA_M10_MEDIA: Record<string, Hf1MediaEntry> = {
  // ——— Fotografias (direitos verificados) ———
  '0.1': {
    kind: 'photo',
    src: '/figures/easa-m10/part145-team-hangar.jpg',
    caption:
      'Technicians at work in a maintenance hangar in the Netherlands. Everything in this scene — who may sign, to what data, under whose approval — is decided by the legislation this module teaches.',
    credit: 'Peter F.A. van de Noort',
    license: 'CC BY-SA 4.0',
    page: CC + 'Aircraft_Maintenance,_AMN,_Teuge_Airport.jpg',
  },
  '0.2': {
    kind: 'photo',
    src: '/figures/easa-m10/eu-commission-berlaymont.jpg',
    caption:
      'The Berlaymont in Brussels, seat of the European Commission, with the flags of the Union. The Commission is where the regulations this course is built on begin their legal life.',
    credit: 'EmDee',
    license: 'CC BY-SA 4.0',
    page: CC + 'Belgique_-_Bruxelles_-_Schuman_-_Berlaymont_-_01.jpg',
  },
  '1.1': {
    kind: 'photo',
    src: '/figures/easa-m10/icao-hq-montreal.jpg',
    caption:
      'ICAO headquarters in Montreal. The Standards agreed here sit above the European system: Europe implements them, and files its differences where it departs from them.',
    credit: 'Hayden Soloviev',
    license: 'CC BY 4.0',
    page: CC + 'ICAO_Headquarters_-_999_University_Street_in_Montreal,_Quebec.jpg',
  },
  '2.2': {
    kind: 'photo',
    src: '/figures/easa-m10/certifying-staff-signoff.jpg',
    caption:
      'Signing off the aircraft log book. The signature is the privilege made visible: certifying staff certify only what their licence category, their authorisation and their recent experience allow.',
    credit: 'U.S. Air Force photo by TSGT James E. Lotz',
    license: 'Public domain',
    page:
      CC +
      'US_Air_Force_(USAF)_Captain_(CPT)_Tom_P._Jackson_(left),_a_Pilot_with_the_108th_Air_Refueling_Squadron_(ARS),_signs_off_a_maintenance_aircraft_log_book_while_USAF_MASTER_Sergeant_(M_-_DPLA_-_87f6e9ce70b8156097b556415af74a36.jpeg',
  },
  '2.3': {
    kind: 'photo',
    src: '/figures/easa-m10/part147-mohawk-class.jpg',
    caption:
      'A practical class around a training aircraft at a maintenance school. The approved basic training course is the fastest of the experience routes in 66.A.30 — knowledge and practice built together.',
    credit: 'Denis17.ranque',
    license: 'CC BY-SA 4.0',
    page: CC + 'Mohawk_college_aviation_maintenance.jpg',
  },
  '3.1': {
    kind: 'photo',
    src: '/figures/easa-m10/part145-hangar-iberia.jpg',
    caption:
      'A large maintenance hangar of an airline organisation. Scale is one of the things that separates the two doors of this lesson: Part-145 was built for this world; Part-CAO for the lighter fleet.',
    credit: 'Curimedia',
    license: 'CC BY 2.0',
    page: CC + 'Iberia_Maintenance_Hangar_(5496611791).jpg',
  },
  '4.1': {
    kind: 'photo',
    src: '/figures/easa-m10/ga-mechanic-cessna172.jpg',
    caption:
      'Field maintenance on a 1956 Cessna 172 — one mechanic, one light aircraft, no organisation behind him. This is the independent certifying staff’s home ground under Part-ML.',
    credit: 'Ahunt',
    license: 'Public domain',
    page: CC + 'Field_maintenance_on_a_1956_model_Cessna_172.JPG',
  },
  '5.1': {
    kind: 'photo',
    src: '/figures/easa-m10/airline-ramp-a380-fra.jpg',
    caption:
      'Ground handling around an A380 at Frankfurt. Every vehicle and every task in this scene runs under an Air Operator Certificate and its operations specifications.',
    credit: 'Grogri',
    license: 'CC BY 2.0',
    page:
      CC +
      'Airbus_A380-800_of_Lufthansa_in_Frankfurt_Germany_-_Aircraft_ground_handling_at_FRA_EDDF.jpg',
  },
  '5.4': {
    kind: 'photo',
    src: '/figures/easa-m10/cockpit-flight-deck-737.jpg',
    caption:
      'A 737 flight deck, checklists on the yokes and placards at their stations. The documents this lesson lists live here and in the cabin — carried on board, current and matching the aircraft.',
    credit: 'Cory W. Watts',
    license: 'CC BY-SA 2.0',
    page: CC + 'AA_737-800_Flight_Deck_(4013528378).jpg',
  },
  '6.1': {
    kind: 'photo',
    src: '/figures/easa-m10/flight-test-a350-station.jpg',
    caption:
      'The flight test engineer’s station of an A350 XWB during certification flying. The Certification Specifications of this lesson are the yardsticks this work is measured against.',
    credit: 'Joao Carlos Medau',
    license: 'CC BY 2.0',
    page: CC + 'Airbus_A-350_XWB_F-WWYB_Flight_Test_Engineer_Station.jpg',
  },
  '6.2': {
    kind: 'photo',
    src: '/figures/easa-m10/airworthiness-tc-sample.jpg',
    caption:
      'A type certificate document (sample reproduced in an FAA handbook). The type certificate and its data sheet freeze the approved design that every later change, repair and release is judged against.',
    credit: 'FAA',
    license: 'Public domain',
    page: CC + 'FAA_TC_sample.jpg',
  },
  '6.3': {
    kind: 'photo',
    src: '/figures/easa-m10/airworthiness-certificate-convair.jpg',
    caption:
      'A certificate of airworthiness displayed in the cockpit of a Convair 880 in 1961. The document has changed form since; its legal meaning has not — no valid CofA, no flight.',
    credit: 'San Diego Air & Space Museum Archives',
    license: 'Public domain',
    page:
      CC +
      '23_0066846_Convair_Negative_Image_-_Convair_880_cockpit_-_certificate_of_airworthiness_12-11-1961_(54158122805).jpg',
  },
  '6.4': {
    kind: 'photo',
    src: '/figures/easa-m10/parts-assembly-a321.jpg',
    caption:
      'Final assembly of an A321 in Hamburg. Parts that reach this line carry their release documentation with them — the EASA Form 1 is what lets a part prove what it is.',
    credit: 'DearEdward',
    license: 'CC BY 2.0',
    page: CC + 'A321_final_assembly_(9351765668).jpg',
  },
  '7.3': {
    kind: 'photo',
    src: '/figures/easa-m10/tech-log-be200.jpg',
    caption:
      'The aircraft logbook open in a Be-200 cockpit. The technical log is where the day-to-day law of this lesson is written: defects raised, deferred or rectified, and the release that closes them.',
    credit: 'Aleksandr Markin',
    license: 'CC BY-SA 2.0',
    page:
      CC +
      'In_the_plane_Be-200_RF-32768._On_a_table_the_aircraft_logbook_(5554279051).jpg',
  },
  '9.1': {
    kind: 'photo',
    src: '/figures/easa-m10/microlight-ego.jpg',
    caption:
      'An e-Go microlight at Old Warden. Aircraft like this one sit in Annex I to the Basic Regulation — outside the EU system, under the rules of their Member State of registry.',
    credit: 'TSRL',
    license: 'CC0',
    page: CC + 'E-Go_canard_microlight_aircraft_at_Old_Warden.jpg',
  },
  '9.2': {
    kind: 'photo',
    src: '/figures/easa-m10/military-maintenance-eurofighter.jpg',
    caption:
      'Maintenance on Spanish Eurofighters at Albacete. Military aviation runs its own airworthiness world — the EMAR framework this lesson introduces mirrors the civil one without being part of it.',
    credit: 'Allied Joint Force Command Brunssum (photo: Cynthia Vernat)',
    license: 'CC BY-SA 2.0',
    page:
      CC +
      '20151027_cynthia.vernat_maintenance_on_Spanish_Eurofighters_001_(22542148476).jpg',
  },
  '10.3': {
    kind: 'photo',
    src: '/figures/easa-m10/data-manuals-laptop-tech.jpg',
    caption:
      'An avionics technician working from computer-based maintenance manuals beside the aircraft. The laptop, the data on it and the credentials that opened it are now part of the airworthiness chain.',
    credit: 'U.S. Navy photo by MC2 Gary A. Prill',
    license: 'Public domain',
    page:
      CC +
      'U.S._Marine_Corps_Staff_Sgt._Natalie_Brewer,_an_MV-22_Osprey_tiltrotor_aircraft_avionics_technician,_references_computer-based_maintenance_manuals_before_performing_an_aircraft_repair_in_the_hangar_bay_of_131212-N-RB564-027.jpg',
  },
};

Object.assign(EASA_M10_MEDIA, PART_A, PART_B, PART_C, PART_D);
