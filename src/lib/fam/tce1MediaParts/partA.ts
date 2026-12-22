// Diagrama da casa — tce1 part A: drawn from the key terms of each lesson.
import type { Hf1MediaEntry } from '../hf1Media';

export const PART_A: Record<string, Hf1MediaEntry> = {
  '0.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "E rating", lines: ["the AME rating covering aircraft avionics \u2014 electrical and electronic systems \u2014 as distinct from the M (broad)\u2026"] },
        { title: "Rating", lines: ["an endorsement on the AME licence that defines the category of aircraft work the holder is licensed to perform\u2026"] },
        { title: "Maintenance release", lines: ["the certification, signed by an appropriately licensed person, that returns an aircraft or part to service aft\u2026"] },
        { title: "Why the E Rating Is the Avionics Licence", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '0.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "TP 14038", lines: ["Transport Canada's Study and Reference Guide that fixes the subjects and references for the AME written examin\u2026"] },
        { title: "Approved data", lines: ["data approved for a specific aircraft type \u2014 manuals, wiring diagrams, service bulletins and engineering order\u2026"] },
        { title: "Standard 566", lines: ["the Canadian standard governing AME licensing: eligibility, examinations, experience and privileges"] },
        { title: "Sources and Limits: What This Course Is Built On", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '0.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Quick test", lines: ["the three course questions attached to each lesson, checking comprehension of that lesson only"] },
        { title: "E banks", lines: ["the house's separate exam-style practice sets for the SPE and AV examinations, untouched by this course"] },
        { title: "Licence bridge", lines: ["the closing paragraph of each module's last lesson, tying the module to the licence and its examinations"] },
        { title: "How This Course Works: Lessons, Quick Tests and the E Banks", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '0.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "SPE", lines: ["the Standard Practices examination for the E licence: the common foundation subjects, including basic aerodyna\u2026"] },
        { title: "AV", lines: ["the Avionics examination: the rating subjects \u2014 electrical power, instruments, communication, navigation and i\u2026"] },
        { title: "Pass mark", lines: ["the minimum score Transport Canada requires to pass an AME written examination \u2014 70 percent"] },
        { title: "The Two Examinations Ahead: SPE and AV", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '1.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Ratio", lines: ["a comparison of two quantities in the same unit, used for mixtures, gearing and mechanical advantage"] },
        { title: "Percentage", lines: ["a proportion expressed in hundredths, used for tolerances, limits, efficiency and charge states"] },
        { title: "Power and root", lines: ["raising a number to a power multiplies it by itself; the root reverses the operation \u2014 both recur in electrica\u2026"] },
        { title: "Shop Mathematics for the Avionics Bench", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '1.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Conversion factor", lines: ["the fixed multiplier that carries a value from one unit system to another without changing the quantity itself"] },
        { title: "Decimal equivalent", lines: ["the decimal form of a fractional size \u2014 the language measuring instruments and drill charts actually speak"] },
        { title: "Unit discipline", lines: ["the habit of carrying the unit with every number, so a value is never separated from what it measures"] },
        { title: "Measurement, Conversion and the Language of Units", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '1.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Velocity and acceleration", lines: ["velocity is the rate of change of position; acceleration is the rate of change of velocity \u2014 the quantities be\u2026"] },
        { title: "Work and power", lines: ["work is force applied through a distance; power is the rate at which work is done"] },
        { title: "Energy forms", lines: ["energy appears as electrical, mechanical, heat, light and chemical forms and converts between them \u2014 the conve\u2026"] },
        { title: "Motion, Force and the Physics Beneath the Systems", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '1.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Lift and drag", lines: ["lift is the aerodynamic force opposing weight, produced by the wing's passage through the air; drag opposes mo\u2026"] },
        { title: "Angle of attack", lines: ["the angle between the wing's chord line and the relative airflow \u2014 the angle that governs lift and the stall"] },
        { title: "Pitot-static principle", lines: ["flight instruments derive airspeed and altitude from total pressure at the pitot head and static pressure at t\u2026"] },
        { title: "Aerodynamics: Why It Sits in Standard Practices for E", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '2.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Electrical safety", lines: ["the discipline of isolating, proving dead and protecting circuits and people before and during electrical work"] },
        { title: "Cell and battery", lines: ["a cell converts chemical energy to electrical energy; a battery is cells combined to give the voltage and capa\u2026"] },
        { title: "Generator and alternator", lines: ["rotating machines converting mechanical energy to electrical energy \u2014 DC from a generator, AC from an alternat\u2026"] },
        { title: "Electrical Safety and the Sources of Electrical Energy", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '2.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Electromagnetic induction", lines: ["the production of voltage by a changing magnetic field \u2014 the principle of generators, alternators and transfor\u2026"] },
        { title: "Inductance and capacitance", lines: ["the properties that oppose changes of current and store charge respectively, shaping how AC circuits behave"] },
        { title: "Frequency and phase", lines: ["frequency is the rate of alternation of AC; phase is the timing relationship between voltage and current waves"] },
        { title: "Magnetism, DC and AC: The Working Theory", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '2.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Ohm's law", lines: ["the relation V = I \u00d7 R binding voltage, current and resistance in a DC circuit"] },
        { title: "Series and parallel", lines: ["in series the same current flows through each element and voltages add; in parallel the same voltage appears a\u2026"] },
        { title: "Kirchhoff's laws", lines: ["the current law (currents at a junction sum to zero) and the voltage law (voltages around a loop sum to zero) \u2026"] },
        { title: "Ohm's Law, Circuits and the Discipline of Calculation", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
  '2.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: "Transformer", lines: ["a device transferring AC energy between coils by mutual inductance, raising or lowering voltage in inverse pro\u2026"] },
        { title: "Electric motor", lines: ["a machine converting electrical energy to mechanical rotation through the interaction of magnetic fields"] },
        { title: "Circuit protection", lines: ["fuses and circuit breakers that open a circuit on overcurrent, sized to protect the wiring before it overheats"] },
        { title: "Transformers, Motors and Circuit Protection", lines: ["The lesson in practice \u2014 under approved data, on the aircraft in front of you"] },
      ],
    },
  },
};
