/* =====================================================================
   Logbook task lists — Transport Canada AWM Chapter 566, Appendix B.

   Source (primary, retrieved in full 2026-12-03):
   Airworthiness Chapter 566, Appendix B – Part 1, "Aircraft Maintenance
   Experience Sample Tasks (by ATA Specification 100 Chapter Code)",
   tc.canada.ca (content last revised 1999/08/01) — the same list the
   logbook's own instructions invoke (566.03(4)(e)).

   Task texts are VERBATIM transcriptions of the official list (the TC
   form this product mirrors), stored without the trailing period, as
   the site has always displayed them. Chapter titles are the official
   ones. TC does NOT tag tasks per rating: applicability is judged by
   the applicant against the rating sought (566.03(4)(e)(i)) — so M and
   E share the full 386-task ATA pool, and the S logbook adds the
   official "Specific Tasks Associated With The S Rating" section
   (104 tasks), for 490.

   Balloons: the official list is Appendix B – Part 2 (Hot Air Balloon
   Maintenance Task List), a SEPARATE dedicated list. Its verbatim text
   could not be retrieved from the primary source in the 2026-12-03
   rounds (existence/title confirmed in the official Chapter 566
   index; the item text was not accessible). Until Part 2 is in hand,
   the Balloons logbook keeps the LEGACY list below, unchanged — no
   balloon items were invented.

   Stable IDs: every task has a permanent ID (`ata05-01`, `ata72p-03`,
   `s-assembly-07`, …). Per-task user state is persisted keyed by these
   IDs (see the conversion helpers at the bottom) so the list can grow
   or be reordered without remapping signed records. The pre-2026-12
   positional arrays are migrated through LEGACY_TASK_IDS: the 11
   legacy tasks are a subset of the official list, in the same order
   within their chapters, so legacy index i === LEGACY_TASK_IDS[i].
   ===================================================================== */

import { EASA_TASK_GROUPS } from './logbookTasksEasa';

export type LogbookTask = {
  id: string;
  text: string;
  /** EASA lists only: house type classification (LOC/INS/FOT/SGH/
      R-I/MEL/TS) derived from the task wording — see the header of
      logbookTasksEasa.ts. TC tasks carry no types. */
  types?: string[];
};

export type LogbookTaskGroup = {
  key: string;
  /** ATA chapter number as displayed ('05', '72', …); '' for the
      S-rating thematic groups, which are not ATA chapters. */
  ata: string;
  title: string;
  tasks: LogbookTask[];
};

function grp(
  key: string,
  ata: string,
  title: string,
  texts: string[],
): LogbookTaskGroup {
  return {
    key,
    ata,
    title,
    tasks: texts.map((text, i) => ({
      id: `${key}-${String(i + 1).padStart(2, '0')}`,
      text,
    })),
  };
}

/* ---------------------------------------------------------------------
   Appendix B – Part 1: ATA chapters (386 tasks, 55 chapter titles)
   ------------------------------------------------------------------- */
export const ATA_TASK_GROUPS: LogbookTaskGroup[] = [
  grp('ata05', '05', 'Time limits & Maintenance checks', [
    '100 hour check (general aviation aircraft)',
    '"B" or "C" check (transport category aircraft)',
    'Review records for compliance with airworthiness directives',
    'Review records for compliance with component life limits',
    'Inspection following heavy landing',
    'Inspection following lightning strike',
  ]),
  grp('ata06', '06', 'Dimensions/areas', [
    'Locate component(s) by station number',
    'Perform symmetry check',
  ]),
  grp('ata07', '07', 'Lifting and shoring', [
    'Jack aircraft nose or tail wheel',
    'Jack complete aircraft',
    'Sling or trestle major component',
  ]),
  grp('ata08', '08', 'Leveling/weighing', [
    'Level aircraft',
    'Weigh aircraft',
    'Prepare weight and balance amendment',
    'Check aircraft against equipment list',
  ]),
  grp('ata09', '09', 'Towing and taxiing', ['Tow aircraft', 'Taxi aircraft']),
  grp('ata10', '10', 'Parking and mooring', [
    'Tie down aircraft',
    'Park, secure and cover aircraft',
    'Position aircraft in dock',
    'Secure rotor blades',
  ]),
  grp('ata11', '11', 'Placards and markings', [
    'Check aircraft for correct placards',
    'Check aircraft for correct markings',
  ]),
  grp('ata12', '12', 'Servicing', [
    'Refuel aircraft',
    'Defuel aircraft',
    'Check tire pressures',
    'Check oil level',
    'Check hydraulic fluid level',
    'Check accumulator pressure',
    'Charge pneumatic system',
    'Grease aircraft',
    'Connect ground power',
    'Service toilet/water system',
    'Perform pre-flight check',
  ]),
  grp('ata18', '18', 'Vibration and Noise Analysis', [
    'Analyze helicopter vibration problem',
    'Analyze noise spectrum',
  ]),
  grp('ata21', '21', 'Air conditioning', [
    'Replenish vapour system',
    'Replace combustion heater',
    'Replace outflow valve',
    'Replace vapour cycle unit',
    'Replace air cycle unit',
    'Replace cabin blower',
    'Replace heat exchanger',
    'Replace pressurization controller',
    'Clean outflow valves',
    'Check operation of air conditioning/heating system',
    'Check operation of pressurization system',
    'Troubleshoot faulty system',
  ]),
  grp('ata22', '22', 'Auto flight', [
    'Install servos',
    'Rig bridle cables',
    'Replace controller',
    'Replace amplifier',
    'Check operation of auto-pilot',
    'Check operation of auto-throttle',
    'Check operation of yaw damper',
    'Check and adjust servo clutch',
    'Perform autopilot gain adjustments',
    'Perform mach trim functional check',
    'Troubleshoot faulty system',
  ]),
  grp('ata23', '23', 'Communications', [
    'Replace VHF com unit',
    'Replace HF com unit',
    'Replace existing antenna',
    'Install new antenna',
    'Replace static discharge wicks',
    'Check operation of radios',
    'Perform antenna check',
    'Perform selcal operational check',
    'Perform operational check of passenger address system',
    'Functionally check audio integrating system',
    'Repair co-axial cable',
    'Troubleshoot faulty system',
  ]),
  grp('ata24', '24', 'Electrical Power', [
    'Charge lead/acid battery',
    'Charge ni-cad battery',
    'Check battery capacity',
    'Replace cells',
    'Deep cycle ni-cad battery',
    'Replace generator',
    'Replace switches',
    'Replace circuit breakers',
    'Adjust voltage regulator',
    'Amend electrical load analysis report',
    'Repair / replace electrical feeder cable',
    'Troubleshoot faulty system',
  ]),
  grp('ata25', '25', 'Equipment/Furnishings', [
    'Replace carpets',
    'Replace crew seats',
    'Replace passenger seats',
    'Check inertia reels',
    'Check seats/belts for security',
    'Check emergency equipment',
    'Check ELT for compliance with regulations',
    'Repair toilet waste container',
    'Repair upholstery',
    'Change cabin configuration',
  ]),
  grp('ata26', '26', 'Fire protection', [
    'Check fire bottle contents',
    'Check operation of warning system',
    'Check cabin fire extinguisher contents',
    'Check lavatory smoke detector system',
    'Install new fire bottle',
    'Replace fire bottle squib',
    'Troubleshoot faulty system',
  ]),
  grp('ata27', '27', 'Flight Controls', [
    'Replace horizontal stabilizer',
    'Replace elevator',
    'Replace aileron',
    'Replace rudder',
    'Replace trim tabs',
    'Install control cable and fittings',
    'Replace flaps',
    'Replace powered flying control unit',
    'Replace flap actuator',
    'Adjust trim tab',
    'Adjust control cable tension',
    'Check control range and sense of movement',
    'Check for correct assembly and locking',
    'Troubleshoot faulty system',
  ]),
  grp('ata28', '28', 'Fuel', [
    'Replace booster pump',
    'Replace fuel selector',
    'Replace fuel tank cells',
    'Check filters',
    'Flow check system',
    'Check calibration of fuel quantity gauges',
    'Check operation feed/selectors',
    'Troubleshoot faulty system',
  ]),
  grp('ata29', '29', 'Hydraulics', [
    'Replace engine driven pump',
    'Replace standby pump',
    'Replace accumulator',
    'Check operation of shut off valve',
    'Check filters',
    'Check indicating systems',
    'Perform functional checks',
    'Troubleshoot faulty system',
  ]),
  grp('ata30', '30', 'Ice and rain protection', [
    'Replace fluid tank',
    'Replace pump',
    'Replace timer',
    'Replace distributor',
    'Install wiper motor',
    'Repair de-icing boot',
    'Adjust brush block',
    'Check operation of systems',
    'Troubleshoot faulty system',
  ]),
  grp('ata31', '31', 'Indicating/Recording Systems', [
    'Replace flight data recorder',
    'Replace cockpit voice recorder',
    'Replace clock',
    'Replace panel vibrator',
    'Replace master caution unit',
    'Perform FDR calibration/correlation check',
    'Perform FDR data retrieval',
    'Troubleshoot faulty system',
  ]),
  grp('ata32', '32', 'Landing Gear', [
    'Build up wheel',
    'Replace main wheel',
    'Replace nose wheel',
    'Replace shimmy damper',
    'Rig nose wheel steering',
    'Replace shock strut seals',
    'Replace brake unit',
    'Replace brake control valve',
    'Bleed brakes',
    'Test anti skid unit',
    'Test gear retraction',
    'Change bungees',
    'Install floats',
    'Install skis',
    'Adjust micro switches',
    'Charge struts',
    'Troubleshoot faulty system',
  ]),
  grp('ata33', '33', 'Lights', [
    'Repair/replace rotating beacon',
    'Repair/replace landing lights',
    'Repair/replace navigation lights',
    'Repair/replace interior lights',
    'Repair replace emergency lighting system',
    'Perform emergency lighting system checks',
    'Troubleshoot faulty system',
  ]),
  grp('ata34', '34', 'Navigation', [
    'Calibrate magnetic direction indicator',
    'Replace airspeed indicator',
    'Replace altimeter',
    'Replace air data computer',
    'Replace VOR unit',
    'Replace ADI',
    'Replace HSI',
    'Check pitot static system for leaks',
    'Check operation of directional gyro',
    'Functional check weather radar',
    'Functional check doppler',
    'Functional check TCAS',
    'Functional check DME',
    'Functional check ATC Transponder',
    'Functional check flight director system',
    'Functional check Inertial nav system',
    'Complete quadrantal error correction of ADF system',
    'Update flight management system data base',
    'Check calibration of altimeter system',
    'Check calibration of pressure altitude reporting system',
    'Troubleshoot faulty system',
  ]),
  grp('ata35', '35', 'Oxygen', [
    'Inspect on board oxygen equipment',
    'Purge and recharge oxygen system',
    'Replace regulator',
    'Replace oxygen generator',
    'Test crew oxygen system',
    'Perform auto oxygen system deployment check',
    'Troubleshoot faulty system',
  ]),
  grp('ata36', '36', 'Pneumatic systems', [
    'Replace filter',
    'Replace compressor',
    'Recharge dessicator',
    'Adjust regulator',
    'Check for leaks',
    'Troubleshoot faulty system',
  ]),
  grp('ata37', '37', 'Vacuum systems', [
    'Replace vacuum pump',
    'Check/replace filters',
    'Adjust regulator',
    'Troubleshoot faulty system',
  ]),
  grp('ata38', '38', 'Water/Waste', [
    'Replace water pump',
    'Replace faucet',
    'Replace toilet pump',
    'Troubleshoot faulty system',
  ]),
  grp('ata45', '45', 'Central Maintenance System', [
    'Retrieve data from CMU',
    'Replace CMU',
    'Perform Bite check',
    'Troubleshoot faulty system',
  ]),
  grp('ata49', '49', 'Airborne Auxiliary power', [
    'Install APU',
    'Inspect hot section',
    'Troubleshoot faulty system',
  ]),
  grp('ata51', '51', 'Structures', [
    'Sheet metal repair',
    'Composite repair',
    'Wooden repair',
    'Fabric repair',
    'Recover fabric control surface',
    'Treat corrosion',
    'Apply protective treatment',
  ]),
  grp('ata52', '52', 'Doors', [
    'Rig/adjust locking mechanism',
    'Adjust air stair system',
    'Check operation of emergency exits',
    'Test door warning system',
    'Troubleshoot faulty system',
  ]),
  grp('ata56', '56', 'Windows', [
    'Replace windshield',
    'Replace window',
    'Repair transparency',
  ]),
  grp('ata57', '57', 'Wings', [
    'Skin repair',
    'Recover fabric wing',
    'Replace tip',
    'Replace rib',
    'Check incidence/rig',
  ]),
  grp('ata61', '61', 'Propeller', [
    'Assemble prop after transportation',
    'Replace propeller',
    'Replace governor',
    'Adjust governor',
    'Perform static functional checks',
    'Check operation during ground run',
    'Check track',
    'Check setting of micro switches',
    'Dress out blade damage',
    'Dynamically balance prop',
    'Overhaul governor',
    'Overhaul prop',
    'Troubleshoot faulty system',
  ]),
  grp('ata62', '62', 'Main Rotors', [
    'Install rotor assembly',
    'Replace blades',
    'Replace damper assembly',
    'Check track',
    'Check static balance',
    'Check dynamic balance',
    'Troubleshoot',
  ]),
  grp('ata63', '63', 'Rotor Drive', [
    'Replace mast',
    'Replace drive coupling',
    'Replace clutch/freewheel unit',
    'Replace drive belt',
    'Install main gearbox',
    'Overhaul main gearbox',
    'Check gearbox chip detectors',
  ]),
  grp('ata64', '64', 'Tail Rotors', [
    'Install rotor assembly',
    'Replace blades',
    'Troubleshoot',
  ]),
  grp('ata65', '65', 'Tail Rotor Drive', [
    'Replace bevel gearbox',
    'Replace universal joints',
    'Overhaul bevel gearbox',
    'Install drive assembly',
    'Check chip detectors',
  ]),
  grp('ata67', '67', 'Rotorcraft flight controls', [
    'Install swash plate',
    'Install mixing box',
    'Adjust pitch links',
    'Rig collective system',
    'Rig cyclic system',
    'Rig anti-torque system',
    'Check controls for assembly and locking',
    'Check controls for operation and sense',
    'Troubleshoot faulty system',
  ]),
  grp('ata71', '71', 'Power Plant', [
    'Build up ECU',
    'Replace engine',
    'Replace scat hose',
    'Repair cooling baffles',
    'Repair cowling',
    'Adjust cowl flaps',
    'Repair faulty wiring',
    'Troubleshoot',
  ]),
  grp('ata72p', '72', 'Piston Engines', [
    'Remove/install reduction gear',
    'Overhaul engine',
    'Top overhaul',
    'Check crankshaft run-out',
    'Check tappet clearance',
    'Check compression',
    'Extract broken stud',
    'Install helicoil',
    'Perform ground run',
    'Establish/check reference RPM',
    'Troubleshoot',
  ]),
  grp('ata72t', '72', 'Turbine Engines', [
    'Replace module',
    'Hot section inspection',
    'Engine ground run',
    'Establish reference power',
    'Trend monitoring/gas path analysis',
    'Troubleshoot',
  ]),
  grp('ata73p', '73', 'Fuel and control, piston', [
    'Replace engine driven pump',
    'Adjust AMC',
    'Adjust ABC',
    'Install carburetor/injector',
    'Adjust carburetor/injector',
    'Clean injector nozzles',
    'Replace primer line',
    'Check carburetor float setting',
    'Troubleshoot faulty system',
  ]),
  grp('ata73t', '73', 'Fuel and control, turbine', [
    'Replace FCU',
    'Replace engine driven pump',
    'Clean/test fuel nozzles',
    'Clean/replace filters',
    'Adjust FCU',
    'Troubleshoot faulty system',
  ]),
  grp('ata74p', '74', 'Ignition systems, piston', [
    'Change magneto',
    'Change ignition vibrator',
    'Change plugs',
    'Test plugs',
    'Check H.T. leads',
    'Install new leads',
    'Check timing',
    'Check system bonding',
    'Troubleshoot faulty system',
  ]),
  grp('ata74t', '74', 'Ignition systems, turbine', [
    'Check glow plugs/ignitors',
    'Check H.T. leads',
    'Check ignition unit',
    'Replace ignition unit',
    'Troubleshoot faulty system',
  ]),
  grp('ata76', '76', 'Engine Controls', [
    'Rig thrust lever',
    'Rig RPM control',
    'Rig mixture HP cock lever',
    'Rig power lever',
    'Check control sync (multi-eng)',
    'Check controls for correct assembly and locking',
    'Check controls for range and sense of operation',
    'Adjust pedestal micro-switches',
    'Troubleshoot faulty system',
  ]),
  grp('ata77', '77', 'Engine Indicating', [
    'Replace engine instrument(s)',
    'Replace oil temperature bulb',
    'Replace thermocouples',
    'Check calibration',
    'Troubleshoot faulty system',
  ]),
  grp('ata78p', '78', 'Exhaust, piston', [
    'Replace exhaust gasket',
    'Inspect welded repair',
    'Pressure check cabin heater muff',
    'Troubleshoot faulty system',
  ]),
  grp('ata78t', '78', 'Exhaust, turbine', [
    'Change jetpipe',
    'Change shroud assembly',
    'Install trimmers',
  ]),
  grp('ata79', '79', 'Oil', [
    'Change oil',
    'Check filter(s)',
    'Adjust pressure relief valve',
    'Replace oil tank',
    'Replace oil pump',
    'Replace oil cooler',
    'Replace firewall shut off valve',
    'Perform oil dilution',
    'Troubleshoot faulty system',
  ]),
  grp('ata80', '80', 'Starting', [
    'Replace starter',
    'Replace start relay',
    'Replace start control valve',
    'Check cranking speed',
    'Troubleshoot faulty system',
  ]),
  grp('ata81', '81', 'Turbines, piston engines', [
    'Replace PRT',
    'Replace turbo-blower',
    'Replace heat shields',
    'Replace waste gate',
    'Adjust density controller',
  ]),
  grp('ata82', '82', 'Engine water Injection', [
    'Replace water/methanol pump',
    'Flow check water/meth system',
    'Adjust water/meth. control unit',
    'Check fluid for quality',
    'Troubleshoot faulty system',
  ]),
  grp('ata83', '83', 'Accessory gear boxes', [
    'Replace gearbox',
    'Replace drive shaft',
    'Check chip detector',
  ]),
];

/* ---------------------------------------------------------------------
   Appendix B – Part 1: "Specific Tasks Associated With The S Rating"
   (104 tasks, 19 thematic groups — S logbook only)
   ------------------------------------------------------------------- */
export const S_TASK_GROUPS: LogbookTaskGroup[] = [
  grp('s-corrosion-control', '', 'Corrosion Control', [
    'Ream and treat aluminum alloy corrosion',
    'Remove and treat steel alloy corrosion',
    'Remove and treat magnesium alloy corrosion',
    'Prepare metal surfaces by shot peening',
    'Perform removal and treatment of galvanic corrosion',
  ]),
  grp('s-corrosion-assessment', '', 'Corrosion Assessment', [
    'Perform inspection of aircraft structure for corrosion',
    'Perform removal of affected corroded areas by chemical/mechanical methods',
    'Perform measurement of corrosion damage',
    'Perform test of metal composites for corrosion',
    'Perform non-destructive testing (NDT) inspection and interpret results',
  ]),
  grp('s-aircraft-drawings', '', 'Aircraft Drawings', [
    'Interpret information from blueprints',
  ]),
  grp('s-sealing', '', 'Sealing', [
    'Prepare metal/wood/composite surfaces for sealing',
    'Select/mix and apply sealants to seams, joints and fasteners',
  ]),
  grp('s-fastener-installation', '', 'Fastener Installation', [
    'Identify fasteners and prepare lay out pattern',
    'Drill, ream and countersink holes',
    'Identify solid rivet types',
    'Perform heat treatment of rivets',
    'Perform rivet installation (set and buck)',
    'Perform installation of special fasteners/swage threadless collars',
    'Perform installation of panel and cowl fasteners',
    'Perform installation of blind bolts/nuts/rivets/rivnuts',
    'Perform installation of threaded fasteners/self and non-self locking fasteners',
    'Remove and install heli-coil',
  ]),
  grp('s-structural-damage-assessment', '', 'Structural Damage Assessment', [
    'Perform visual inspection of damaged area',
    'Interpret NDI results',
    'Draw sketch of damaged area and determine required repair',
  ]),
  grp('s-aircraft-structure-and-designs', '', 'Aircraft Structure and Designs', [
    'Remove, install and align wing assembly after repair',
    'Remove, repair, balance install and rig flight surfaces',
    'Perform a weld repair to tubular structure',
    'Perform sheet metal repair to monocoque/semi-monocoque fuselages',
  ]),
  grp('s-engine-and-mounting', '', 'Engine and Mounting', [
    'Perform a weld repair to an engine mount',
  ]),
  grp('s-metallurgy', '', 'Metallurgy and Heat Treatment of Metals', [
    'Perform heat treatment of ferrous/non ferrous metals',
    'Perform hardness testing of ferrous/and non ferrous metals',
  ]),
  grp('s-assembly', '', 'Assembly', [
    'Install and align parts using jigs/holding fixtures',
    'Install parts maintaining tolerances',
    'Install, trim and fit parts',
    'Perform drilling, reaming and countersinking of holes',
    'Remove, disassemble/reassemble and install components and parts to gain access to a sheet metal repair',
    'Perform dressing and deburring of repaired area',
    'Apply of corrosion protection',
    'Apply of required sealants',
    'Perform bonding/spot weld parts',
    'Assemble parts using structural fasteners',
    'Remove/fabricate/install and safety flight control cables',
    'Remove old sealant and prepare and apply sealant to "wet wing" fuel tank, and pressure test tank for leaks',
    'Remove, repair and installation of wing leading edge/vertical/horizontal stabilizer surfaces after hail/bird strike damage',
    'Remove, prepare and install de-icing boots to wing leading edge/vertical/horizontal stabilizer surfaces',
    'Remove, prepare and install propeller de-icing boots',
  ]),
  grp('s-landing-gear', '', 'Landing Gear', [
    'Repair main/nose landing gear doors',
    'Repair to skis/floats',
  ]),
  grp('s-sheet-metal-structures', '', 'Sheet Metal Structures', [
    'Remove, repair/replace damage parts',
    'Reinforce/splice/replace structural sheet metal parts',
    'Reinforce/splice/replace forgings and extrusions',
    'Remove and replace rod-end fittings',
    'Repair non-structural cabin interior lining',
    'Perform stop drilling of small cracks in sheet metal parts',
    'Prepare and install patch to sheet metal skins',
  ]),
  grp('s-sheet-metal-fabrication', '', 'Sheet Metal Fabrication', [
    'Read and interpret technical drawings',
    'Perform layout patterns/templates',
    'Perform cutting of material to size',
    'Form sheet metal with hand/machine tools',
    'Perform cold-working of fastener holes',
    'Perform sawing and routing of sheet metal',
    'Perform stop drilling of small cracks in sheet metal',
    'Perform fastening of sheet metal with rivets',
    'Perform fastening of sheet metal using bonding process',
    'Perform punch and drilling of sheet metal',
    'Perform dimpling and countersinking of sheet metal',
  ]),
  grp('s-composite-repairs', '', 'Composite Structures - Composite Repairs', [
    'Perform sanding/grinding/routing of damaged area',
    'Prepare damaged area by step/taper sanding',
    'Perform fabrication of pattern for cutting cloth patches',
    'Perform wetting-out of fabric with resin and cut out patches',
    'Perform a lay-up repair ply/plies using wet/pre-preg cloth',
    'Perform curing of repairs at room temperature',
    'Perform curing of repairs with heat blankets/oven',
    'Perform check for delamination',
    'Perform installation of inserts',
    'Perform sanding/priming and painting of repaired surface',
  ]),
  grp('s-composite-fabrication', '', 'Composite Fabrication', [
    'Perform fabrication of master model',
    'Perform removal of mould from master model',
    'Perform fabrication of cutting pattern for lay-up plies',
    'Prepare plies for wet/pre-preg lay-up',
    'Prepare mould surface',
    'Perform curing of lay-up with heat blanket/oven/autoclave/room temperature',
    'Perform check for improper bonding',
    'Perform trimming of excess from parts/structure being fabricated',
    'Perform sanding/priming/painting of fabricated parts',
  ]),
  grp('s-fabric-and-wood-repair', '', 'Fabric and Wood Repair', [
    'Perform fabric tests',
    'Perform repair to fabric covering',
    'Perform recovering of aircraft fabric surfaces',
    'Perform application of dope to aircraft fabric surfaces',
    'Perform application of paint to recovered fabric surfaces',
  ]),
  grp('s-wood-structures', '', 'Wood Structures', [
    'Perform inspection of wood structures',
    'Perform selection of aircraft grade wood',
    'Perform repair/replacement to aircraft wood structure',
    'Perform sealing and refinishing to an aircraft wood structure',
    'Perform lamination of fabric to an aircraft wood structure',
    'Perform application of varnish to an aircraft wood structure',
  ]),
  grp('s-fluid-lines', '', 'Fluid lines and Conduits', [
    'Perform bending of tubing as per drawings/sample',
    'Perform fabrication of flexible hoses and leak test',
    'Perform fabrication of conduits and manifolds',
  ]),
  grp('s-windows', '', 'Windows', [
    'Perform inspection of aircraft windows',
    'Remove and install cockpit windshield/sliding windows/side windows',
    'Perform buffing/polishing of windows',
  ]),
];

/* ---------------------------------------------------------------------
   LEGACY list — the 11 tasks the site served before 2026-12-03, with
   their pre-correction wording. Kept for two reasons:
   (1) LEGACY_TASK_IDS is the migration bridge for positional state;
   (2) the Balloons logbook still serves this list until the official
       Appendix B – Part 2 text is retrieved (see header note).
   The IDs intentionally match the corrected ATA groups' first 11 IDs:
   they are the same tasks.
   ------------------------------------------------------------------- */
export const LEGACY_TASK_GROUPS: LogbookTaskGroup[] = [
  grp('ata05', '05', 'Time limits Mtce Checks', [
    '100 hour check (general aviation aircraft)',
    'Involvement in A,B or C check (transport category aircraft)',
    'Review records for compliance with airworthiness directives',
    'Review records for compliance with component life limits',
    'Inspection following heavy landing',
    'Inspection following lightning strike',
  ]),
  grp('ata06', '06', 'Dimensions/Areas', [
    'Locate components by station number',
    'Perform symmetry check',
  ]),
  grp('ata07', '07', 'Lifting/Shoring', [
    'Jack aircraft nose or tail wheel',
    'Jack complete aircraft',
    'Sling or trestle major component',
  ]),
];

/** The 11 stable IDs in the OLD positional order (index 0..10). */
export const LEGACY_TASK_IDS: string[] = LEGACY_TASK_GROUPS.flatMap((g) =>
  g.tasks.map((t) => t.id),
);

const groupsCache = new Map<string, LogbookTaskGroup[]>();

/** The task groups a logbook shows, by licence key of its route. */
export function getLogbookTaskGroups(
  licenceKey: string,
): LogbookTaskGroup[] {
  const k = String(licenceKey || 'm').toLowerCase();
  const cached = groupsCache.get(k);
  if (cached) return cached;
  let groups: LogbookTaskGroup[];
  if (k === 's') groups = [...ATA_TASK_GROUPS, ...S_TASK_GROUPS];
  else if (k === 'balloons' || k === 'b') groups = LEGACY_TASK_GROUPS;
  else if (k.startsWith('easa-')) groups = EASA_TASK_GROUPS;
  else groups = ATA_TASK_GROUPS; // 'm', 'e' and any default
  groupsCache.set(k, groups);
  return groups;
}

export function countTasks(groups: LogbookTaskGroup[]): number {
  return groups.reduce((n, g) => n + g.tasks.length, 0);
}

export function groupRanges(
  groups: LogbookTaskGroup[],
): { start: number; end: number }[] {
  const ranges: { start: number; end: number }[] = [];
  let idx = 0;
  groups.forEach((g) => {
    const start = idx;
    const end = idx + g.tasks.length - 1;
    ranges.push({ start, end });
    idx = end + 1;
  });
  return ranges;
}

/* ---------------------------------------------------------------------
   Per-task state, keyed by stable ID (persistence format v2)

   The UI works with positional arrays (row order = the group list it
   renders); these helpers convert at the persistence boundary so the
   stored blob survives list growth/reordering.
   ------------------------------------------------------------------- */

export type TaskStatus = 'pending' | 'signed' | 'na';

export type TaskEntryState = {
  status: TaskStatus;
  dateCompleted: string;
  aircraftOrComponent: string;
  regOrSerial: string;
  initials: string;
  /** EASA logbooks only (Part-66 experience records): the approved
      organisation the task was performed in, and the maintenance
      data reference (AMM/IPC/SRM…). TC entries keep them ''. */
  organisation: string;
  reference: string;
  selectedSignatoryIndex: number;
  signedBySignatoryIndex: number;
};

export function emptyTaskEntry(): TaskEntryState {
  return {
    status: 'pending',
    dateCompleted: '',
    aircraftOrComponent: '',
    regOrSerial: '',
    initials: '',
    organisation: '',
    reference: '',
    selectedSignatoryIndex: -1,
    signedBySignatoryIndex: -1,
  };
}

function isDefaultEntry(e: TaskEntryState): boolean {
  return (
    e.status === 'pending' &&
    e.dateCompleted === '' &&
    e.aircraftOrComponent === '' &&
    e.regOrSerial === '' &&
    e.initials === '' &&
    e.organisation === '' &&
    e.reference === '' &&
    e.selectedSignatoryIndex === -1 &&
    e.signedBySignatoryIndex === -1
  );
}

export type TaskArrays = {
  taskStatus: TaskStatus[];
  dateCompleted: string[];
  aircraftOrComponent: string[];
  regOrSerial: string[];
  initialsField: string[];
  organisation: string[];
  reference: string[];
  selectedSignatoryIndex: number[];
  signedBySignatoryIndex: number[];
};

export function emptyTaskArrays(total: number): TaskArrays {
  return {
    taskStatus: Array(total).fill('pending'),
    dateCompleted: Array(total).fill(''),
    aircraftOrComponent: Array(total).fill(''),
    regOrSerial: Array(total).fill(''),
    initialsField: Array(total).fill(''),
    organisation: Array(total).fill(''),
    reference: Array(total).fill(''),
    selectedSignatoryIndex: Array(total).fill(-1),
    signedBySignatoryIndex: Array(total).fill(-1),
  };
}

function entryFromArrays(arrays: Partial<TaskArrays>, i: number): TaskEntryState {
  const status = arrays.taskStatus?.[i];
  return {
    status: status === 'signed' || status === 'na' ? status : 'pending',
    dateCompleted: String(arrays.dateCompleted?.[i] ?? ''),
    aircraftOrComponent: String(arrays.aircraftOrComponent?.[i] ?? ''),
    regOrSerial: String(arrays.regOrSerial?.[i] ?? ''),
    initials: String(arrays.initialsField?.[i] ?? ''),
    organisation: String(arrays.organisation?.[i] ?? ''),
    reference: String(arrays.reference?.[i] ?? ''),
    selectedSignatoryIndex: Number(arrays.selectedSignatoryIndex?.[i] ?? -1),
    signedBySignatoryIndex: Number(arrays.signedBySignatoryIndex?.[i] ?? -1),
  };
}

/** Positional arrays (in `groups` order) -> state keyed by task ID.
    Only non-default entries are stored, to keep the blob small. */
export function arraysToTaskStateById(
  arrays: Partial<TaskArrays>,
  groups: LogbookTaskGroup[],
): Record<string, TaskEntryState> {
  const byId: Record<string, TaskEntryState> = {};
  let i = 0;
  for (const g of groups) {
    for (const t of g.tasks) {
      const entry = entryFromArrays(arrays, i);
      if (!isDefaultEntry(entry)) byId[t.id] = entry;
      i += 1;
    }
  }
  return byId;
}

/** State keyed by task ID -> positional arrays in `groups` order. */
export function taskStateByIdToArrays(
  byId: Record<string, TaskEntryState> | null | undefined,
  groups: LogbookTaskGroup[],
): TaskArrays {
  const total = countTasks(groups);
  const arrays = emptyTaskArrays(total);
  if (!byId) return arrays;
  let i = 0;
  for (const g of groups) {
    for (const t of g.tasks) {
      const e = byId[t.id];
      if (e) {
        arrays.taskStatus[i] = e.status;
        arrays.dateCompleted[i] = e.dateCompleted;
        arrays.aircraftOrComponent[i] = e.aircraftOrComponent;
        arrays.regOrSerial[i] = e.regOrSerial;
        arrays.initialsField[i] = e.initials;
        arrays.organisation[i] = e.organisation ?? '';
        arrays.reference[i] = e.reference ?? '';
        arrays.selectedSignatoryIndex[i] = e.selectedSignatoryIndex;
        arrays.signedBySignatoryIndex[i] = e.signedBySignatoryIndex;
      }
      i += 1;
    }
  }
  return arrays;
}

/** MIGRATION: a pre-v2 blob's positional arrays (11 legacy tasks) ->
    state keyed by stable ID, via LEGACY_TASK_IDS. */
export function legacyArraysToTaskStateById(
  arrays: Partial<TaskArrays>,
): Record<string, TaskEntryState> {
  const byId: Record<string, TaskEntryState> = {};
  LEGACY_TASK_IDS.forEach((id, i) => {
    const entry = entryFromArrays(arrays, i);
    if (!isDefaultEntry(entry)) byId[id] = entry;
  });
  return byId;
}
