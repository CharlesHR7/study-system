// Diagrama da casa — tce1 part D: drawn from the key terms of each lesson.
import type { Hf1MediaEntry } from '../hf1Media';

export const PART_D: Record<string, Hf1MediaEntry> = {
  '9.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "VOR", lines: ["the VHF omnidirectional range: a ground station transmitting a reference and a variable phase signal whose com\u2026"] },
        { title: "DME", lines: ["distance measuring equipment: airborne interrogation and ground reply whose elapsed time gives slant-range dis\u2026"] },
        { title: "Slant range", lines: ["the straight-line distance between aircraft and ground station that DME measures \u2014 greater than the ground dis\u2026"] },
        { title: "VOR, DME and the Classic Radio Aids", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '9.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Localizer", lines: ["the ILS component providing lateral guidance \u2014 the aircraft's displacement from the runway centreline"] },
        { title: "Glideslope", lines: ["the ILS component providing vertical guidance along the approach descent path to the runway"] },
        { title: "Deviation indication", lines: ["the cockpit display of displacement from the selected guidance path, whose full-scale values the system's stan\u2026"] },
        { title: "ILS, Marker Beacons and Approach Guidance", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '9.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Radio altimeter", lines: ["the instrument measuring height above terrain by timing reflected radio pulses, feeding approach, autoland and\u2026"] },
        { title: "Weather radar", lines: ["the airborne radar that detects precipitation by reflected energy and displays its intensity and position to t\u2026"] },
        { title: "ADF sense antenna", lines: ["the non-directional antenna whose signal, combined with the loop's, resolves the ADF needle's 180-degree ambig\u2026"] },
        { title: "ADF, Weather Radar and Radio Altimetry", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '9.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "GNSS", lines: ["global navigation satellite systems that determine position from precisely timed signals of a satellite conste\u2026"] },
        { title: "Mode S transponder", lines: ["the surveillance transponder answering selectively addressed interrogations with identity, altitude and data, \u2026"] },
        { title: "ADS-B", lines: ["automatic dependent surveillance-broadcast: the aircraft broadcasting its satellite-derived position and state\u2026"] },
        { title: "GNSS, Transponders and Surveillance", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '10.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Closed loop", lines: ["a control arrangement in which the result is sensed and fed back to correct the command, continuously reducing\u2026"] },
        { title: "Servo", lines: ["the actuator that converts autopilot commands into control-surface or throttle movement, with force and rate l\u2026"] },
        { title: "Flight director", lines: ["the system computing and displaying steering commands for the pilot to follow manually \u2014 the autopilot's brain\u2026"] },
        { title: "Autopilot Fundamentals: Loops, Servos and Modes", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '10.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Trim runaway", lines: ["the uncommanded continuous operation of a trim system, countered by cutout switches and procedure \u2014 a trained,\u2026"] },
        { title: "Engage interlocks", lines: ["the conditions a system requires before engagement \u2014 valid sensors, aligned references, tests passed \u2014 that pr\u2026"] },
        { title: "Failure annunciation", lines: ["the designed alerting of a system failure to the crew, at a level matched to the urgency the failure creates"] },
        { title: "Autoflight Safety: Engagement, Trim and Failure Behaviour", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '10.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "ARINC 429", lines: ["the widely used avionics data bus standard: a unidirectional broadcast of labelled data words from one transmi\u2026"] },
        { title: "Data label", lines: ["the coded identifier at the head of an avionics data word that states what parameter the word carries"] },
        { title: "Integrated modular avionics", lines: ["the architecture in which multiple avionics functions share common computing resources, partitioned so one fun\u2026"] },
        { title: "Data Buses and Integrated Modular Avionics", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '10.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Alerting philosophy", lines: ["the designed hierarchy of warnings, cautions and advisories, matched in colour, sound and persistence to the u\u2026"] },
        { title: "GPWS and TAWS", lines: ["ground proximity warning systems that alert the crew to dangerous terrain closure, using radio altitude and \u2014 \u2026"] },
        { title: "TCAS", lines: ["the traffic alert and collision avoidance system that interrogates transponders, displays traffic and issues c\u2026"] },
        { title: "Warning, Monitoring and the Alerting Philosophy", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '11.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Fault isolation", lines: ["the systematic division of a system by test and measurement to locate the element whose failure explains the s\u2026"] },
        { title: "Intermittent fault", lines: ["a fault that appears and clears with conditions \u2014 vibration, temperature, moisture \u2014 demanding reproduction of\u2026"] },
        { title: "No fault found", lines: ["the outcome in which a removed unit passes bench test \u2014 evidence that the fault may live in wiring, connectors\u2026"] },
        { title: "Troubleshooting Method: From Symptom to Cause", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '11.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Automatic test equipment", lines: ["bench systems that exercise a unit's functions against its test specification, producing a measured pass or a \u2026"] },
        { title: "Software part number", lines: ["the controlled identity of a software load, by which the approved configuration of a unit is known and recorde\u2026"] },
        { title: "Database currency", lines: ["the validity period of navigation and terrain databases, whose expiry is a dispatch and airworthiness consider\u2026"] },
        { title: "Bench Testing, Software and Configuration Control", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '11.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Technical record", lines: ["the aircraft's maintenance documentation \u2014 logbooks and journey log \u2014 in which work, defects and certification\u2026"] },
        { title: "Minimum equipment list", lines: ["the approved document permitting operation with specified equipment inoperative, under conditions and repair i\u2026"] },
        { title: "Deferred defect", lines: ["a defect carried forward under approved procedures with its conditions and expiry recorded, visible to every c\u2026"] },
        { title: "Documentation: Logbooks, Journey Logs and Certification", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '11.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Study guide method", lines: ["using TP 14038 as the checklist of examinable subjects, so preparation covers the syllabus rather than the mem\u2026"] },
        { title: "Weak-cell review", lines: ["the deliberate return to the topics practice results show weakest, where the remaining marks actually live"] },
        { title: "Examination technique", lines: ["the disciplined use of examination time \u2014 answer the known, mark the doubtful, return with fresh eyes \u2014 applie\u2026"] },
        { title: "Examination Readiness: SPE and AV as One Licence", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
};
