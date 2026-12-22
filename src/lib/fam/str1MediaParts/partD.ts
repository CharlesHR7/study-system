// src/lib/fam/str1MediaParts/partD.ts
//
// Media das lições do curso Structures (str1) — diagramas exactos
// desenhados pela casa a partir dos Key terms de cada lição.
// (Preenchido a partir das lições escritas; ver str1Media.ts.)

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_D: Record<string, Hf1MediaEntry> = {
  // ——— Module 9 ———
  '9.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Welded steel tube structure', lines: ['Thin-walled steel tubes welded at', 'clusters, carrying load axially'] },
        { title: 'Truss fuselage', lines: ['Braced framework of longerons, uprights,', 'diagonals; non-structural covering'] },
        { title: 'Chromium-molybdenum steel (4130)', lines: ['Alloy steel most used for', 'welded tube structure; weldable, strong'] },
        { title: 'Engine mount', lines: ['Welded truss attaching engine to', 'airframe; carries thrust, torque, weight'] },
      ],
    },
  },
  '9.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Dent limits', lines: ['Criteria by depth, shape, location', 'deciding acceptable, repairable or replace'] },
        { title: 'Splice', lines: ['Cuts out damaged section, joins', 'replacement restoring full member strength'] },
        { title: 'Fishmouth splice', lines: ['Matching fishmouth-cut ends spread weld', 'around the tube'] },
        { title: 'Sleeve', lines: ['Fitted tube section welded over', 'joint, restoring section and strength'] },
      ],
    },
  },
  '9.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Alignment', lines: ['Restoration and verification of original', 'geometry, by fixtures and measurements'] },
        { title: 'Residual stress', lines: ['Stress locked into welded joint', 'by restrained contraction on cooling'] },
        { title: 'Stress relief', lines: ['Controlled reheating of weld area', 'to relax residual stress'] },
        { title: 'Cluster', lines: ['Joint where several tubes meet,', 'welded together; most carefully inspected'] },
      ],
    },
  },

  // ——— Module 10 ———
  '10.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Sitka spruce', lines: ['Reference aircraft wood species; substitutes', 'measured against it, with reductions'] },
        { title: 'Grain slope', lines: ['Angle grain runs out of piece,', 'limited by ratio; excess rejects'] },
        { title: 'Moisture content', lines: ['Water in wood as percentage', 'of dry weight; accepted range'] },
        { title: 'Decay', lines: ['Rot in wood; any decay', 'rejects the piece outright'] },
      ],
    },
  },
  '10.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Scarf joint', lines: ['Two long matching shallow tapers', 'glued face to face'] },
        { title: 'Spar splice', lines: ['New spar section joined between', 'scarfed ends, with plywood plates'] },
        { title: 'Approved adhesive', lines: ['Glue system accepted for aircraft', "wood, used exactly as directed"] },
        { title: 'Aircraft plywood', lines: ['Thin crossed-grain veneers; used for', 'webs, ribs and stressed skin'] },
      ],
    },
  },
  '10.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Dope', lines: ['Cellulose coating tautening, sealing classic', 'cotton covering, coat by coat'] },
        { title: 'Ultraviolet protection', lines: ['Coating layers shielding fabric from', 'strength-destroying sunlight'] },
        { title: 'Fabric tester', lines: ['Instrument measuring fabric strength by', 'penetration or deflection force'] },
        { title: 'Fabric patch', lines: ['Repair of same fabric, specified', 'margins, finished into coating system'] },
      ],
    },
  },

  // ——— Module 11 ———
  '11.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Composite', lines: ['Load-carrying fibres held in resin', 'matrix; strength directed along fibres'] },
        { title: 'Matrix', lines: ['Resin positioning, protecting fibres and', 'transferring load between them'] },
        { title: 'Prepreg', lines: ['Fibre pre-impregnated with resin, stored', 'frozen; tracked shelf life, out-time'] },
        { title: 'Sandwich construction', lines: ['Two face sheets bonded to', 'light core; stiffness at low weight'] },
      ],
    },
  },
  '11.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Thermoplastic', lines: ['Plastic softening with heat, hardening', 'on cooling repeatedly; allows reforming'] },
        { title: 'Transparency', lines: ['Clear panel — windscreen or window;', 'structural part on pressurized aircraft'] },
        { title: 'Crazing', lines: ['Network of fine surface cracks from', 'stress combined with chemical attack'] },
        { title: 'Stop-drilling', lines: ['Small hole at crack tip relieving', 'stress concentration; temporary containment'] },
      ],
    },
  },

  // ——— Module 12 ———
  '12.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Rigid fluid line', lines: ['Metal tube line carrying fluid', 'or air between components'] },
        { title: 'Minimum bend radius', lines: ['Smallest radius without flattening, wrinkling', 'or thinning beyond limits'] },
        { title: 'Double flare', lines: ['Flare folded back on itself;', 'double wall at sealing face'] },
        { title: 'Work hardening', lines: ['Hardening and embrittlement by repeated', 'flexing and vibration, notably copper'] },
      ],
    },
  },
  '12.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Flexible hose', lines: ['Reinforced rubber or Teflon line absorbing', 'movement and vibration between components'] },
        { title: 'Teflon hose', lines: ['Teflon inner tube, braided reinforcement;', 'high temperature, pressure, aggressive fluids'] },
        { title: 'Lay line', lines: ['Printed line along hose revealing', 'twist when it spirals'] },
        { title: 'Minimum bend radius', lines: ['Smallest bend without collapsing inner', 'tube and losing pressure life'] },
      ],
    },
  },
  '12.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Cushioned clamp', lines: ['Line support clamp with insulating', 'cushion preventing metal-to-metal chafe'] },
        { title: 'Separation', lines: ['Required clearances between fluid lines and', 'controls, wiring, heat, other systems'] },
        { title: 'Chafing', lines: ['Wear by rubbing contact; leading', 'cause of line failure'] },
        { title: 'Bonding', lines: ['Deliberate electrical connection giving static', 'and fault currents safe path'] },
      ],
    },
  },
  '12.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Assessment', lines: ['Data-based evaluation of damage, cause', 'and extent, before repair chosen'] },
        { title: 'Maintenance release', lines: ['Signed certification work performed per', 'applicable airworthiness requirements'] },
        { title: 'Repair scheme', lines: ['Planned, data-authorized method to repair', 'a specific defect'] },
        { title: 'Leak check', lines: ['Post-installation test at working conditions,', 'verifying every joint is dry'] },
      ],
    },
  },
};
