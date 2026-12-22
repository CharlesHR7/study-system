// Diagrama da casa — tce1 part C: drawn from the key terms of each lesson.
import type { Hf1MediaEntry } from '../hf1Media';

export const PART_C: Record<string, Hf1MediaEntry> = {
  '6.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Transformer-rectifier unit", lines: ["a unit converting AC power to DC power through a transformer and rectifiers, supplying the DC buses"] },
        { title: "Inverter", lines: ["a unit converting DC power to AC power for AC loads on aircraft whose generation is DC"] },
        { title: "Bus", lines: ["a distribution point from which circuits are fed and protected \u2014 the named junction between sources and loads"] },
        { title: "Generation: DC and AC Power Sources", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '6.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Load shedding", lines: ["the automatic or manual disconnection of lower-priority loads when generating capacity is insufficient, preser\u2026"] },
        { title: "Contactor and relay", lines: ["electrically operated switches that close and open power circuits \u2014 contactors for heavy currents, relays for \u2026"] },
        { title: "Electrical load analysis", lines: ["the documented accounting of every load against generating capacity, revised whenever equipment changes"] },
        { title: "Distribution, Switching and Load Control", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '6.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Capacity test", lines: ["the controlled discharge test that proves a battery delivers its rated capacity \u2014 the test that decides airwor\u2026"] },
        { title: "Thermal runaway", lines: ["the self-accelerating overheating of a nickel-cadmium battery under charge, in which rising temperature lowers\u2026"] },
        { title: "Essential bus", lines: ["the bus that remains powered from the battery in emergency configuration, feeding only the loads needed for sa\u2026"] },
        { title: "Batteries and Emergency Power", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '6.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "External power", lines: ["ground-supplied electrical power connected through the external power receptacle, with interlocks that sequenc\u2026"] },
        { title: "Power quality", lines: ["the conformity of supplied power to its specified voltage, frequency and waveform limits, on which electronic \u2026"] },
        { title: "APU generation", lines: ["electrical generation from the auxiliary power unit, providing autonomous ground and emergency power independe\u2026"] },
        { title: "External Power, APU Generation and Power Quality", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '7.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Air data", lines: ["the computed values \u2014 airspeed, altitude, Mach and rates \u2014 derived from pitot and static pressures and tempera\u2026"] },
        { title: "Static port", lines: ["the flush opening sensing ambient air pressure, whose position error the system design and correction data acc\u2026"] },
        { title: "Leak test", lines: ["the controlled pressure or vacuum test that proves a pitot-static system's integrity within the limits the man\u2026"] },
        { title: "Pitot-Static Systems: The Air Measured", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '7.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Rigidity and precession", lines: ["the gyroscope's properties: rigidity holds its axis in space, and precession moves that axis at right angles t\u2026"] },
        { title: "Deviation", lines: ["the compass error caused by the aircraft's own magnetic fields, measured by the compass swing and recorded on \u2026"] },
        { title: "Vacuum and electric drive", lines: ["the two power sources of classic gyroscopic instruments \u2014 engine-driven vacuum or air, and electrical drive \u2014 \u2026"] },
        { title: "Gyroscopic and Magnetic Instruments", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '7.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Thermocouple", lines: ["a junction of dissimilar metals producing a voltage proportional to temperature, used for exhaust gas and turb\u2026"] },
        { title: "Synchro system", lines: ["an electrical system transmitting angular position \u2014 of a shaft, a surface or a pointer \u2014 between transmitter \u2026"] },
        { title: "Transducer", lines: ["a device converting a physical quantity \u2014 pressure, position, force \u2014 into a proportional electrical signal"] },
        { title: "Engine and Systems Indicating for the Avionics Engineer", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '7.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Flight data recorder", lines: ["the crash-protected recorder storing mandated flight parameters for accident investigation, with its required \u2026"] },
        { title: "Cockpit voice recorder", lines: ["the crash-protected recorder of cockpit audio and communications, operating whenever the aircraft is powered f\u2026"] },
        { title: "Underwater locator beacon", lines: ["the acoustic beacon fitted to recorders that activates on immersion to guide recovery \u2014 its battery expiry is \u2026"] },
        { title: "Flight Data, Voice Recording and Air Data Computers", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '8.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Modulation", lines: ["the process of varying a carrier wave with an information signal \u2014 in amplitude, frequency or phase"] },
        { title: "Antenna", lines: ["the structure that launches and receives radio waves, whose dimensions relate to the wavelength of its frequen\u2026"] },
        { title: "Sideband", lines: ["the bands of frequencies produced either side of the carrier by modulation, which single-sideband systems tran\u2026"] },
        { title: "Radio Fundamentals: Waves, Modulation and Antennas", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '8.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Line of sight", lines: ["the propagation limit of VHF and higher frequencies, which travel essentially straight and are blocked by the \u2026"] },
        { title: "Selcal", lines: ["the selective calling system that monitors HF and VHF frequencies and alerts the crew only when their assigned\u2026"] },
        { title: "Audio integrating system", lines: ["the system that routes and mixes communication and navigation audio to the crew's headsets and speakers under \u2026"] },
        { title: "VHF and HF Communication in Service", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '8.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Flight interphone", lines: ["the internal communication system between crew stations, integrated with the radio audio under the audio panel\u2026"] },
        { title: "Ground loop", lines: ["the unwanted path formed when a circuit is grounded at two points of different potential, injecting hum and no\u2026"] },
        { title: "Passenger address", lines: ["the cabin announcement system from flight and cabin crew stations, with its priority order over entertainment \u2026"] },
        { title: "Interphone, Passenger Address and the Audio Aircraft", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '8.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Emergency locator transmitter", lines: ["the self-contained beacon that activates on impact forces or manually and transmits distress signals for satel\u2026"] },
        { title: "Satellite communication", lines: ["communication relayed by orbiting satellites, extending voice and data service beyond line-of-sight limits"] },
        { title: "Distress frequencies", lines: ["the internationally guarded frequencies reserved for emergency transmissions, monitored by search-and-rescue s\u2026"] },
        { title: "Emergency and Satellite Communication", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
};
