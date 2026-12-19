/**
 * Cases — investigações conhecidas de acidentes/incidentes, lidas com
 * olhos de mecânico (protótipo 19/dez/2026, aprovado pelo Charles;
 * branch cases-aloha-prototipo, SEM merge/deploy).
 *
 * Desenho mínimo de propósito: os casos vivem em código (zero SQL,
 * zero migração) até o formato provar valor. Quando a área crescer,
 * a migração natural é uma tabela CaseEntry gémea de HistoryEntry/
 * NewsPost com admin próprio — ver docs/cases-aloha-243-prototipo.md.
 *
 * Regras da casa: só factos de relatórios oficiais, escrita original,
 * tom sóbrio, sem sensacionalismo, sem culpa além das conclusões
 * oficiais, vítimas tratadas com respeito. Ligações de aprendizagem
 * só onde tecnicamente justificadas — nunca mapeamento inventado.
 */

export interface CaseSection {
  heading: string;
  body: string;
}

export interface CaseLink {
  label: string;
  href: string;
  why: string;
}

export interface InvestigationCase {
  slug: string;
  title: string;
  aircraft: string;
  year: number;
  /** Agência investigadora oficial (filtro por agência na página). */
  agency: string;
  /** Uma linha: o sistema/tema de manutenção do caso. */
  theme: string;
  imageUrl?: string;
  imageCaption?: string;
  /** Resumo de uma frase da lição de manutenção (cartão de referência no Training). */
  lessonSummary: string;
  /**
   * Slugs dos cursos Training onde este caso aparece como referência
   * (Charles, 19/dez/2026). Caso novo = só dados: ex. TWA 800 →
   * ['fts1'], Swissair 111 → ['ewis1'], Roselawn → ['wops1'].
   */
  courseSlugs: string[];
  /**
   * Lente MRM (Maintenance Resource Management) — Charles, 19/dez/2026:
   * só onde as conclusões oficiais suportam (comunicação, trabalho em
   * equipa, assertividade, passagem de turno/tarefa, normalização do
   * desvio). Sem inventar: caso sem lente MRM genuína não tem campo.
   */
  mrmLens?: string;
  sections: CaseSection[];
  /** Fonte oficial do caso (relatório da investigação). */
  source: string;
  links: CaseLink[];
}

export const CASES: InvestigationCase[] = [
  {
    slug: 'aloha-243',
    title: 'Aloha Airlines Flight 243 — the lap joint that inspection missed',
    aircraft: 'Boeing 737-200',
    year: 1988,
    agency: 'NTSB',
    theme: 'Structures · pressurization fatigue · inspection programme design',
    lessonSummary:
      'Pressurized structure ages by cycles, not hours — an inspection programme keyed to the wrong clock misses multiple-site fatigue damage until the lap joint lets go.',
    courseSlugs: ['insp1', 'hf1'],
    mrmLens:
      'MRM is about how the maintenance system sees the whole aeroplane. Here the heavy check was cut into segments worked across many nights, supervision of the maintenance force was a named contributing factor, and no layer — airline or regulator — challenged a programme keyed to hours on a high-cycle fleet. When work is packaged so nobody ever sees the whole aircraft, teamwork and handover stop being soft skills: they are the inspection.',
    imageUrl: '/editorial/aloha-243-fuselage-ntsb.jpg',
    imageCaption:
      'N73711 on the ground at Kahului after landing, 28 April 1988 — the separated upper fuselage section above the lap joint the investigation examined. Photo: National Transportation Safety Board. Public domain (U.S. federal government work), via Wikimedia Commons.',
    sections: [
      {
        heading: 'What happened',
        body: 'On 28 April 1988, a Boeing 737-200 (N73711) operating as Aloha Airlines Flight 243 from Hilo to Honolulu suffered an explosive decompression at 24,000 feet when a large section of the upper fuselage separated in flight. The crew landed the aircraft at Kahului, Maui. Of the 95 people on board, one crew member was lost and several occupants were injured. The aircraft had accumulated a very high number of flight cycles on short inter-island sectors — pressurization cycles, not flight hours, were its real age.',
      },
      {
        heading: 'What the investigation found',
        body: 'The NTSB found that the fuselage most probably failed at the lap joint along stringer S-10L. That joint, as built on early 737s, relied on a cold-bonded adhesive to carry pressurization loads across the skin overlap, with rivets as the secondary path. Production difficulties with the cold bond had produced joints of low and variable durability: disbonding, corrosion in the joint, and premature fatigue cracking around rivet holes. Numerous small fatigue cracks — multiple-site damage — linked up along the rivet line until the remaining structure could no longer carry the load, negating the fail-safe behaviour the design intended. The investigation also found that the operator’s structural inspection programme was built around flight hours and a heavily segmented heavy-check cycle, so cycles accumulated faster than the inspections that were meant to catch this damage, and that an existing inspection directive did not cover all the lap joints the manufacturer’s alert bulletin had proposed.',
      },
      {
        heading: 'The cause (official)',
        body: 'In the NTSB’s determination (NTSB/AAR-89/03), the probable cause was the failure of the airline’s maintenance programme to detect significant disbonding and fatigue damage, which led to the failure of the lap joint at S-10L and the separation of the fuselage upper lobe. Contributing factors named by the Board included supervision of the maintenance force, regulatory evaluation of the maintenance programme, the incomplete inspection directive, and the absence of complete terminating action after the early cold-bond production difficulties were known.',
      },
      {
        heading: 'The maintenance lesson',
        body: 'This case changed how the industry thinks about aging aircraft. Pressurized structure ages by cycles; an inspection programme keyed to the wrong clock will look in the right place at the wrong time. Multiple-site damage defeats fail-safe design quietly, because no single crack looks critical until they join. The response across the industry was systematic: aging-aircraft inspection programmes, supplemental structural inspections, lap-joint modification and terminating action, wider use of non-destructive testing (eddy current around fastener holes), and a harder look at how inspection work is packaged, supervised and actually seen — including the human factors of night inspections, segmented work packages, and production pressure. For the working mechanic the lesson is plain: know which clock your structure lives by, treat disbond and corrosion in a joint as a structural finding, and never let a segmented check mean nobody ever saw the whole aeroplane.',
      },
    ],
    source:
      'NTSB Aircraft Accident Report NTSB/AAR-89/03, Aloha Airlines Flight 243, Boeing 737-200, N73711, near Maui, Hawaii, 28 April 1988.',
    links: [
      {
        label: 'Aircraft Inspection One (Training)',
        href: '/app/training/insp1',
        why: 'Inspection programme design, structural inspection and NDT are the core of this case.',
      },
      {
        label: 'Human Factors One (Training)',
        href: '/app/training/hf1',
        why: 'Supervision, work packaging and production pressure were named contributing factors.',
      },
      {
        label: 'Boeing 737 in History of Aviation',
        href: '/app/history',
        why: 'The aircraft’s story, from the 1967 short-haul workhorse to the best-selling airliner in history.',
      },
    ],
  },
  {
    slug: 'twa-800',
    title: 'TWA Flight 800 — the empty tank that was not inert',
    aircraft: 'Boeing 747-131',
    year: 1996,
    agency: 'NTSB',
    theme: 'Fuel tank safety · flammable vapour · ignition prevention',
    lessonSummary:
      'Fuel-tank safety needs two layers: keep ignition energy out of the tank, and reduce the flammability of the vapour itself — an “empty” centre tank is not inert.',
    courseSlugs: ['fts1'],
    imageUrl: '/editorial/twa-800-reconstruction-ntsb.jpg',
    imageCaption:
      'The NTSB three-dimensional reconstruction of TWA Flight 800 during the investigation, 20 May 1997. It helped establish that the breakup began with an explosion in the centre wing tank. Image: National Transportation Safety Board, public domain, via Wikimedia Commons.',
    sections: [
      {
        heading: 'What happened',
        body: 'On 17 July 1996, Trans World Airlines Flight 800, Boeing 747-131 N93119, departed New York JFK for Paris with 212 passengers and 18 crew. The aircraft had spent about two and a half hours on the ground in warm conditions with two air-conditioning packs running beneath the centre wing tank, which was not needed for the flight and held only about 50 US gallons of residual fuel. At about 20:31, climbing through roughly 13,700 feet south of East Moriches, Long Island, the tank exploded and the aircraft broke up in flight. All 230 people aboard were killed.',
      },
      {
        heading: 'What the investigation found',
        body: 'Investigators recovered and reconstructed much of the structure and examined bomb, missile, structural-failure and fuel-tank explanations. They found no evidence that an explosive device or missile initiated the breakup; structural deformation indicated an overpressure event inside the centre wing tank. Tests showed heat from the air-conditioning packs below the nearly empty tank could warm the residual fuel and vapour into a flammable condition. Fuel-quantity indication probes and wiring enter the tank and normally operate at low voltage, but a fault outside the tank could introduce much higher voltage. Fleet inspections also found ageing, chafing and contamination — undermining the assumption that in-tank components would remain explosion-proof for life without targeted inspection.',
      },
      {
        heading: 'The cause (official)',
        body: 'The NTSB (AAR-00/03) determined the probable cause was an explosion of the centre wing fuel tank resulting from ignition of the flammable fuel/air mixture in the tank. The ignition source could not be determined with certainty; of the sources evaluated, the most likely was a short circuit outside the tank that allowed excessive voltage to enter through wiring associated with the fuel quantity indication system. Contributing were the design and certification concept that explosions could be prevented solely by precluding ignition sources, and heat sources beneath the tank with no means to reduce heat transfer or render the vapour nonflammable.',
      },
      {
        heading: 'The maintenance lesson',
        body: 'The lesson is a two-layer defence. First, keep ignition energy out: inspect and protect tank wiring, preserve separation and shielding from higher-voltage circuits, respect bonding, clamping and routing, and treat critical design configuration control limitations (CDCCLs) as configuration that must not change casually. SFAR 88 required design reviews and maintenance instructions to prevent ignition sources. Second, do not rely on ignition prevention alone: the 2008 flammability-reduction rule required inerting or ignition mitigation on high-flammability tanks. In daily work, chafing, damaged insulation, incorrect separation and unexplained fuel-quantity indications are fuel-tank safety findings, not minor electrical defects.',
      },
    ],
    source:
      'NTSB Aircraft Accident Report AAR-00/03, Trans World Airlines Flight 800, Boeing 747-131, N93119, near East Moriches, New York, 17 July 1996.',
    links: [
      {
        label: 'Fuel Tank Safety One (Training)',
        href: '/app/training/fts1',
        why: 'The defining case for ignition prevention, flammability reduction, SFAR 88, CDCCL discipline and nitrogen inerting.',
      },
      {
        label: 'Boeing 747 in History of Aviation',
        href: '/app/history',
        why: 'The aircraft’s story — and how this accident changed fuel-tank safety for large transports.',
      },
    ],
  },
  {
    slug: 'swissair-111',
    title: 'Swissair Flight 111 — fire above the ceiling',
    aircraft: 'McDonnell Douglas MD-11',
    year: 1998,
    agency: 'TSB Canada',
    theme: 'EWIS · hidden-area fire · insulation flammability',
    lessonSummary:
      'A likely wire-arcing event in a hidden ceiling space ignited flammable insulation covering — wiring, nearby materials, separation and the ability to remove power are one system.',
    courseSlugs: ['ewis1'],
    imageUrl: '/editorial/swissair-111-search-hudson.jpg',
    imageCaption:
      'The Canadian Coast Guard vessel Hudson conducts laser line scanning during the search following the loss of Swissair Flight 111, 14 September 1998. U.S. Navy photo by Photographer’s Mate 1st Class Todd P. Cichonowicz, public domain, via Wikimedia Commons.',
    sections: [
      {
        heading: 'What happened',
        body: 'On the night of 2 September 1998, Swissair Flight 111, MD-11 HB-IWF, was flying from New York to Geneva with 215 passengers and 14 crew. About 53 minutes after departure, at about 33,000 feet, the pilots noticed an abnormal odour and a small amount of smoke in the cockpit. It appeared to stop, and they assessed an air-conditioning anomaly. They diverted toward Halifax, unaware that fire was spreading above the forward ceiling. About 13 minutes after the first odour, systems began failing rapidly. The aircraft struck the ocean about five nautical miles southwest of Peggy’s Cove, Nova Scotia. All 229 people on board died.',
      },
      {
        heading: 'What the investigation found',
        body: 'Canada’s Transportation Safety Board recovered about 98 percent of the aircraft by weight. Heat damage showed a fire in the hidden space above the cockpit and forward cabin ceilings. It most likely began with electrical arcing above the right side of the cockpit ceiling. A segment of in-flight entertainment network power cable there had copper melted and resolidified by arcing, and that arc was likely associated with initiation — though other wires may also have been involved, so the lead event could not be proved. There was no required smoke or fire detection in that hidden area, and the Board calculated that a safe Halifax landing could not have been completed before cockpit conditions made it impossible.',
      },
      {
        heading: 'The cause (official)',
        body: 'The Board’s findings centred first on materials: certification flammability standards were inadequate because they allowed materials that could ignite and sustain or propagate fire. The metallized polyethylene terephthalate (MPET) cover on thermal-acoustic insulation blankets was flammable, was most likely the first material ignited, and formed the largest share of the combustible material. Other covers, end caps, fasteners, foams, adhesives and tapes helped the fire spread. Circuit breakers in general use could not protect against every arcing event, and the fire most likely started from wire arcing (TSB A98H0003).',
      },
      {
        heading: 'The maintenance lesson',
        body: 'Swissair 111 made wiring a system, not a collection of wires: routing, separation, clamping, chafing, contamination, repairs, nearby flammable material and the ability to remove power all matter — especially for add-on systems labelled non-essential. The entertainment network could not be depowered by the normal cabin-bus smoke procedure; the Board found no link between that arrangement and fire initiation, but the compatibility gap was a clear risk finding. Afterwards MPET blankets were ordered removed, tougher flammability and burn-through tests adopted, that installation prohibited and others modified for rapid depowering, and wiring inspections multiplied. With TWA 800, it helped drive formal EWIS requirements.',
      },
    ],
    source:
      'Transportation Safety Board of Canada, Aviation Investigation Report A98H0003, Swissair Flight 111, MD-11 HB-IWF, 2 September 1998.',
    links: [
      {
        label: 'EWIS One (Training)',
        href: '/app/training/ewis1',
        why: 'Arc ignition, hidden wiring runs, separation and protection, flammable material near wiring, and rapid depowering — the core EWIS mindset.',
      },
    ],
  },
  {
    slug: 'american-eagle-4184',
    title: 'American Eagle Flight 4184 — ice behind the boots',
    aircraft: 'ATR 72-212',
    year: 1994,
    agency: 'NTSB',
    theme: 'Winter operations · supercooled large droplets · loss of control',
    lessonSummary:
      'The deice boots were working, but freezing drizzle formed a ridge of ice behind them, ahead of the ailerons — ice protection only protects the surface it covers.',
    courseSlugs: ['wops1'],
    imageUrl: '/editorial/american-eagle-4184-atr72.jpg',
    imageCaption:
      'An American Eagle ATR 72-212, the same type as Flight 4184 — not the accident aircraft. Photo: MrGidz, public domain, via Wikimedia Commons.',
    sections: [
      {
        heading: 'What happened',
        body: 'On 31 October 1994, Simmons Airlines operating as American Eagle Flight 4184 was flying from Indianapolis to Chicago O’Hare in ATR 72-212 N401AM. Weather delayed arrivals, and the crew held at 10,000 feet, intermittently encountering supercooled cloud and freezing drizzle or rain. After clearance to descend, configuration and angle of attack changed. At about 9,130 feet the ailerons deflected uncommanded toward right wing down, the autopilot disconnected, and the aeroplane rolled rapidly. A second excursion followed. Control was not regained, and it struck a field near Roselawn, Indiana. All 64 passengers and four crew were killed.',
      },
      {
        heading: 'What the investigation found',
        body: 'The investigation centred on supercooled large droplets: freezing drizzle and rain drops larger than those in the icing certification envelope then in force. Because of their mass, they struck and ran back farther on the wing, so ice formed on the upper surface aft of the pneumatic deice boots and ahead of the ailerons. When the boots cycled, they shed ice from the protected leading edge but left that aft ridge in place. As angle of attack rose during the descent, airflow separated ahead of the ailerons, the hinge moment reversed, and the unpowered ailerons were driven uncommanded. Icing-tanker tests later reproduced the ridge, and artificial ice shapes nearly replicated the roll.',
      },
      {
        heading: 'The cause (official)',
        body: 'The NTSB (AAR-96/01) determined the probable cause was loss of control attributed to a sudden and unexpected aileron hinge-moment reversal after a ridge of ice accreted beyond the deice boots while holding in supercooled cloud and drizzle or rain whose size and water content exceeded the icing certification envelope; the aeroplane was susceptible to this loss of control and the crew was unable to recover. The Board also identified shortcomings in disclosure of earlier ATR icing experience, oversight and information transfer, and FAA icing certification and oversight.',
      },
      {
        heading: 'The maintenance lesson',
        body: 'Roselawn is not a story of boots that simply failed; it is a warning about coverage, condition and assumptions. A boot that inflates on schedule still leaves every centimetre aft of it unprotected, so boot chord, bonding, surface condition, pneumatic supply, valves, timers and cycle operation must be inspected and tested exactly as the manual requires. The same discipline applies to aileron freedom, rigging and hinge condition on aeroplanes with reversible roll controls. Report ice aft of protected areas or unusual control forces in icing as airworthiness information. And never let “certified for icing” become “safe in all icing”: severe icing requires exit. Afterwards, outer-wing boots were extended farther aft and severe-icing procedures strengthened.',
      },
    ],
    source:
      'NTSB Aircraft Accident Report AAR-96/01, American Eagle Flight 4184, ATR 72-212, N401AM, Roselawn, Indiana, 31 October 1994.',
    links: [
      {
        label: 'Winter Operations One (Training)',
        href: '/app/training/wops1',
        why: 'Icing envelopes, severe-icing recognition and exit, and the limits of ice protection.',
      },
      {
        label: 'ATR 72 in History of Aviation',
        href: '/app/history',
        why: 'The regional turboprop’s story, including the icing lesson this case taught.',
      },
    ],
  },
  {
    slug: 'alaska-261',
    title: 'Alaska Airlines Flight 261 — the worn jackscrew nut',
    aircraft: 'McDonnell Douglas MD-83',
    year: 2000,
    agency: 'NTSB',
    theme: 'Lubrication · wear measurement · extended intervals',
    lessonSummary:
      'A sacrificial acme nut only protects the system if lubrication reaches it and wear checks — technique, limit and interval together — detect deterioration before the thread lets go.',
    courseSlugs: ['insp1', 'hf1'],
    mrmLens:
      'The wear mechanism was known; what failed was the feedback loop around it. Lubrication and check intervals were extended step by step with approval, and an end-play reading at the replacement limit was remeasured below it and the aircraft returned to service. MRM asks who speaks up when data says stop, and whether an organisation treats a limit reading as a finding to act on or a number to argue with. Approved extensions still need evidence that detection will happen before failure.',
    imageUrl: '/editorial/alaska-261-jackscrew-ntsb.jpg',
    imageCaption:
      'Recovered horizontal-stabilizer trim jackscrew from Flight 261; the spiral material wrapped around the screw is the remnant of the acme nut’s internal threads. Photo: NTSB, public domain, via Wikimedia Commons.',
    sections: [
      {
        heading: 'What happened',
        body: 'On 31 January 2000, Alaska Airlines Flight 261, MD-83 N963AS, was flying from Puerto Vallarta to Seattle with a planned stop in San Francisco. During climb the horizontal stabilizer stopped responding to trim commands. Later, use of the primary trim motor freed the jammed stabilizer, which moved to an extreme nose-down position and put the aircraft into a steep dive; the crew recovered at about 24,000 feet. When flaps and slats were redeployed, higher tail loads completed the separation of the jackscrew and its nut. Pitch control was lost, and the aircraft struck the Pacific about 2.7 miles north of Anacapa Island. All 88 people on board were killed.',
      },
      {
        heading: 'What the investigation found',
        body: 'Pitch trim depended on one jackscrew assembly near the top of the vertical tail: a motor turned a steel acme screw through a fixed acme nut, the intended wear point, made to wear in preference to the screw. Examination found remnants of the nut threads wrapped around the screw; about 90 percent of the thread thickness had worn away before the remaining threads sheared. The NTSB found the excessive wear resulted from insufficient lubrication. Meanwhile intervals had stretched: lubrication from 500 flight hours in 1987 to about 2,550 by 1996, and the end-play wear check to about 9,550 flight hours, beyond the manufacturer’s recommendation. An earlier check had read at the replacement limit, then below it on remeasurement, and the aircraft returned to service.',
      },
      {
        heading: 'The cause (official)',
        body: 'The NTSB (AAR-02/01) determined the probable cause was loss of pitch control from in-flight failure of the horizontal-stabilizer trim jackscrew assembly’s acme nut threads, caused by excessive wear from insufficient lubrication. Contributing factors were the airline’s extended lubrication and end-play check intervals, the FAA’s approval of those extensions, and the MD-80’s absence of a fail-safe mechanism against total acme nut thread loss.',
      },
      {
        heading: 'The maintenance lesson',
        body: 'An indirect wear measurement only protects the aircraft when its limit, technique and interval are treated as one system. Longer lubrication intervals make a single missed or inadequate lubrication more consequential; longer check intervals remove the chance to detect wear before failure. Within days the FAA required inspections for metal shavings and flakes, and AD 2000-15-15 expanded repetitive checks. For the working mechanic: verify lubricant actually reaches the working threads, respect a limit reading instead of remeasuring it away, treat metallic particles as wear evidence, and remember that an approved extension still needs evidence detection will occur before a wear item reaches failure.',
      },
    ],
    source:
      'NTSB Aircraft Accident Report AAR-02/01, Alaska Airlines Flight 261, MD-83, N963AS, 31 January 2000.',
    links: [
      {
        label: 'Aircraft Inspection One (Training)',
        href: '/app/training/insp1',
        why: 'End-play as indirect wear measurement, replacement limits, lubrication verification and interval design.',
      },
      {
        label: 'Human Factors One (Training)',
        href: '/app/training/hf1',
        why: 'How approved extensions and weak wear-data feedback let a known wear mechanism progress undetected.',
      },
    ],
  },
  {
    slug: 'valujet-592',
    title: 'ValuJet Flight 592 — the oxygen generators shipped as “empty”',
    aircraft: 'Douglas DC-9-32',
    year: 1996,
    agency: 'NTSB',
    theme: 'Dangerous goods in company material · contractor oversight · cargo fire',
    lessonSummary:
      'Expired does not mean inert: unexpended oxygen generators misidentified as empty company material, without safety caps, in a hold with no fire detection or suppression.',
    courseSlugs: ['dgr1', 'hf1'],
    mrmLens:
      'This is MRM across an organisational boundary. The work was done by a contract maintenance organisation; the airline failed to oversee it, employees did not know the no-carry policy or receive the training, and the shipment travelled under a label — “Oxy Cannisters ‘Empty’” — that told the next person the opposite of the truth. Communication, contractor teamwork and shared understanding of the hazard were the missing barriers, long before the fire.',
    imageUrl: '/editorial/valujet-592-dc9.jpg',
    imageCaption:
      'DC-9-32 N904VJ, the aircraft operated as ValuJet Flight 592, photographed before the accident. Photo: RedRipper24, CC BY-SA 2.0, via Wikimedia Commons.',
    sections: [
      {
        heading: 'What happened',
        body: 'On 11 May 1996, ValuJet Flight 592, DC-9-32 N904VJ, departed Miami for Atlanta with 105 passengers and five crew. About ten minutes after takeoff, smoke and fire reached the cabin, systems progressively failed, and the crew attempted to return. The aircraft crashed in the Florida Everglades; all 110 people aboard died. Investigators traced the fire to the forward cargo compartment. Five cardboard boxes shipped as company material (COMAT) contained about 144 chemical oxygen generators removed from MD-80 aircraft during maintenance, together with three tires and wheel assemblies. Most generators were unexpended: expired for service did not mean inert. Their shipping description, “Oxy Cannisters ‘Empty’,” concealed a live oxidizer hazard.',
      },
      {
        heading: 'What the investigation found',
        body: 'A chemical oxygen generator produces oxygen through an exothermic reaction; once initiated it produces substantial heat and cannot be switched off. The removed generators still contained oxidizer cores, required safety caps were not fitted over their percussion caps, and packed loosely in cardboard they were neither properly prepared, packaged nor identified as dangerous goods. The NTSB concluded activation of one or more generators initiated the fire; heat involved surrounding cargo while oxygen from the generators sustained combustion, defeating the Class D compartment concept of starving a fire by restricted ventilation. The hold had neither smoke detection nor fire suppression, so the crew had no early warning and no means to suppress it.',
      },
      {
        heading: 'The cause (official)',
        body: 'The NTSB (AAR-97/06) named three probable causes: the contract maintenance organisation’s failure to properly prepare, package and identify the unexpended generators; the airline’s failure to oversee its contract maintenance programme and ensure compliance with maintenance, training and hazardous-materials requirements; and the FAA’s failure to require smoke detection and fire suppression in Class D cargo compartments. Contributing were inadequate monitoring of heavy maintenance and contractor oversight, inadequate response to earlier generator fires, and employees not knowing the “no-carry” hazmat policy or receiving appropriate training.',
      },
      {
        heading: 'The maintenance lesson',
        body: 'Afterwards, chemical oxygen generators were prohibited as cargo on passenger aircraft, and in 1998 the FAA required Class D compartments to meet Class C detection and suppression standards. Hazmat authorisations, manuals and training were clarified, including will-carry/will-not-carry status and notifying repair stations of carrier policy for company material. The enduring lesson is practical: expired, removed or supposedly “empty” components remain dangerous goods until their state is positively verified and made safe. Identification, caps, packaging, training and contractor oversight are not administrative extras — they are the barrier between a routine COMAT shipment and an uncontrollable fire.',
      },
    ],
    source:
      'NTSB Aircraft Accident Report AAR-97/06, ValuJet Airlines Flight 592, DC-9-32, N904VJ, Everglades, near Miami, Florida, 11 May 1996.',
    links: [
      {
        label: 'Dangerous Goods One (Training)',
        href: '/app/training/dgr1',
        why: 'Oxidizers, undeclared dangerous goods, COMAT, packaging and acceptance checks — and why “empty” must be verified.',
      },
      {
        label: 'Human Factors One (Training)',
        href: '/app/training/hf1',
        why: 'Contractor oversight, training gaps and misleading documentation across failed defensive layers.',
      },
    ],
  },
  {
    slug: 'helios-522',
    title: 'Helios Airways Flight 522 — the selector left in manual',
    aircraft: 'Boeing 737-31S',
    year: 2005,
    agency: 'AAIASB (Greece)',
    theme: 'Pressurization · hypoxia · restoration after maintenance',
    lessonSummary:
      'A pressurisation test left the mode selector in MAN; missed in successive checks and the horn misread, hypoxia incapacitated the crew — restoration and verification are safety barriers.',
    courseSlugs: ['hf1'],
    mrmLens:
      'The chain began with a handover: a pressurisation test left the selector in MAN, the restoration to AUTO was omitted after unscheduled maintenance, and three successive crew checks did not catch it. The investigation named inadequate crew resource management and organisational safety culture among the latent causes. MRM lesson: a test configuration is not finished until restoration is explicit, recorded and independently verified by the next pair of eyes — maintenance to flight crew is one team, one handover.',
    imageUrl: '/editorial/helios-522-737.jpg',
    imageCaption:
      'Helios Airways Boeing 737-300 5B-DBY, photographed on 11 August 2005, three days before the accident; the photograph does not depict the accident. Photo: Míla Daniel, CC BY-SA 4.0, via Wikimedia Commons.',
    sections: [
      {
        heading: 'What happened',
        body: 'On 14 August 2005, Helios Airways Flight 522, Boeing 737-31S 5B-DBY, departed Larnaca for Prague via Athens with 115 passengers and six crew. The night before, after a report concerning the right aft service-door seal, engineers carried out a cabin pressurisation leak check requiring manual control of the outflow valve. Investigators concluded the pressurisation mode selector was not returned from MAN to AUTO afterwards, and the crew did not recognise its position during preflight, before-start or after-takeoff checks. With the outflow valve partly open, the cabin could not pressurise normally. All 121 people on board died when the aircraft later struck terrain near Grammatiko, Greece.',
      },
      {
        heading: 'What the investigation found',
        body: 'As the aircraft climbed through about 12,000 feet, cabin altitude reached about 10,000 feet and the cabin-altitude warning horn sounded. On this 737 generation the same intermittent horn also served as the takeoff-configuration warning on the ground, and the crew’s actions were consistent with treating it as a configuration warning while attention turned to equipment-cooling indications. Passenger oxygen masks deployed and a master caution appeared, but the warnings were not identified for what they were and the climb continued. Hypoxia progressively impaired and then incapacitated both pilots; the aircraft continued under autopilot toward Athens, held, and descended after fuel exhaustion and engine flameout.',
      },
      {
        heading: 'The cause (official)',
        body: 'The Greek AAIASB (Aircraft Accident Report 11/2006) named three direct causes: non-recognition that the selector was in MAN during three checks; non-identification of the cabin-altitude horn, mask deployment indication and master caution, with the climb continued; and flight-crew incapacitation from hypoxia. Latent causes included operator deficiencies in organisation, quality management and safety culture, inadequate regulatory oversight, inadequate crew resource management, and ineffective manufacturer measures after earlier pressurisation incidents. Contributing was the omission of returning the selector to AUTO after unscheduled maintenance.',
      },
      {
        heading: 'The maintenance lesson',
        body: 'Regulators strengthened procedures and design: airworthiness directives improved pressurisation setup and warning interpretation, and later required two distinct warning lights so a horn can be positively identified as cabin altitude or takeoff configuration. For maintenance and operations alike, the enduring lesson is restoration and verification: a test configuration is not complete until the aircraft is returned to its normal condition, that return is explicitly checked, and the next crew independently verifies it. Ambiguous warnings and checklist assumptions must be challenged before hypoxia removes the ability to reason.',
      },
    ],
    source:
      'Hellenic Air Accident Investigation & Aviation Safety Board, Aircraft Accident Report 11/2006, Helios Airways Flight HCY522, Boeing 737-31S, Grammatiko, 14 August 2005.',
    links: [
      {
        label: 'Human Factors One (Training)',
        href: '/app/training/hf1',
        why: 'Hypoxia, warning ambiguity, checklist discipline, CRM and the maintenance-to-operations handover.',
      },
      {
        label: 'Boeing 737 in History of Aviation',
        href: '/app/history',
        why: 'The type’s story, including the cockpit warning changes this accident drove.',
      },
    ],
  },
  {
    slug: 'ba-5390',
    title: 'British Airways Flight 5390 — the windscreen bolts',
    aircraft: 'BAC One-Eleven 528FL',
    year: 1990,
    agency: 'AAIB (UK)',
    theme: 'Fastener identification · self-certification · independent inspection',
    lessonSummary:
      'A windscreen fitted mainly with bolts one size too small, identified by comparison instead of approved data, certified by one person with no duplicate inspection or pressure test.',
    courseSlugs: ['insp1', 'hf1'],
    mrmLens:
      'A stores supervisor warned that the correct bolt was the 8D — and the warning was not pressed. One man selected the parts by comparison, fitted them at night in poor light and access, and certified his own work with no independent inspection. MRM is exactly this: assertiveness to challenge and be challenged, a second pair of eyes on safety-critical work, and managing workload and fatigue so that experience never replaces approved data.',
    imageUrl: '/editorial/ba-5390-bolts-aaib.jpg',
    imageCaption:
      'AAIB comparison of windscreen bolts, left to right: correct size, new; small size, new; correct size, old. Contains public sector information licensed under the Open Government Licence v3.0, via Wikimedia Commons.',
    sections: [
      {
        heading: 'What happened',
        body: 'On 10 June 1990, British Airways Flight 5390, BAC One-Eleven G-BJRT, departed Birmingham for Málaga with 81 passengers and six crew. Climbing through about 17,300 feet over Didcot, the left flight-deck windscreen separated and the cabin decompressed rapidly. The commander was partially drawn through the aperture; cabin crew restrained him while the co-pilot regained control, descended and landed at Southampton. All 87 people survived; the commander was seriously injured and one steward had minor injuries. The windscreen had been replaced about 27 hours earlier, and this was the first flight since that work.',
      },
      {
        heading: 'What the investigation found',
        body: 'The windscreen was fitted from outside and retained by 90 countersunk bolts, so cabin pressure pushed it away from the frame rather than seating it. The Illustrated Parts Catalogue specified A211-8D bolts; investigators found 84 A211-8C bolts, about 0.026 inch smaller in diameter, and six reused A211-7D bolts of correct diameter but 0.1 inch too short. During the night shift, the manager matched a removed bolt by comparison instead of identifying the part in the IPC — and the previous installation had itself mainly used the shorter bolts. A stores supervisor’s warning that 8D was correct was not pressed. Torque was chosen from experience, the calibrated wrench was unavailable, and tests later showed the undersize bolts slipped in the anchor nuts at a fraction of the specified torque, a slip that could feel like the tool releasing. Poor light, poor access and unused reading glasses hid the smaller heads sitting deep in their countersinks. He then certified his own work.',
      },
      {
        heading: 'The cause (official)',
        body: 'The AAIB’s causal factors (Aircraft Accident Report 1/1992) were systemic as well as individual: a safety-critical task not identified as a Vital Point was done and certified by one person, without a functional test before a passenger flight; the manager’s care, trade practices and equipment fell below company standards over a longer period; and local management, product samples and quality audits had not directly monitored working practices. Fleet checks afterwards found short bolts on other One-Elevens.',
      },
      {
        heading: 'The maintenance lesson',
        body: 'The AAIB made eight recommendations, including reviewing self-certification and Vital Point interpretation, independent product sampling, quality feedback, engineer training and testing, and corrective glasses. For inspectors the enduring lesson is simple: identify fasteners from approved data, never from the part removed — the removed part may itself be wrong. Use calibrated tooling, treat torque feel as no evidence at all, and design independent checks where one error can defeat a pressure boundary. Ninety bolts looked like redundancy; one wrong identification defeated all of them at once.',
      },
    ],
    source:
      'UK Air Accidents Investigation Branch, Aircraft Accident Report 1/1992, BAC One-Eleven G-BJRT, over Didcot, Oxfordshire, 10 June 1990.',
    links: [
      {
        label: 'Aircraft Inspection One (Training)',
        href: '/app/training/insp1',
        why: 'Duplicate inspection, fastener identification from approved data, calibrated torque and functional testing.',
      },
      {
        label: 'Human Factors One (Training)',
        href: '/app/training/hf1',
        why: 'Night work, assumption, weak challenge, poor access and lighting, and self-certification.',
      },
    ],
  },
  {
    slug: 'voepass-2283',
    title: 'Voepass Flight 2283 — dispatched into severe icing with the de-icing inoperative',
    aircraft: 'ATR 72-500',
    year: 2024,
    agency: 'CENIPA (Brazil)',
    theme: 'Winter operations · airframe de-icing · technical log and MEL discipline',
    lessonSummary:
      'A de-icing fault that is never written in the technical log never reaches maintenance, the MEL or dispatch — the aeroplane then flies into forecast severe icing with no protection and no restrictions.',
    courseSlugs: ['wops1', 'hf1'],
    mrmLens:
      'CENIPA named normalisation of deviations and trivialised alerts among the contributing factors. A de-icing fault seen on preceding flights was never written in the technical log, so maintenance, the MEL and dispatch never received the message — the logbook is the communication channel between crew, maintenance and the next flight. When resets and performance alerts become routine, each layer stops defending the next. Recording the defect, every time, is MRM in its most practical form.',
    imageUrl: '/editorial/atr-72-finnair-oulu.jpg',
    imageCaption:
      'A Finnair ATR 72 (OH-ATM) after landing at Oulu Airport, Finland, 17 April 2021 — the same type as Flight 2283, not the accident aircraft. Photo: Estormiz, CC0 public domain dedication, via Wikimedia Commons.',
    sections: [
      {
        heading: 'What happened',
        body: 'On 9 August 2024, Voepass Flight 2283, ATR 72-500 PS-VPB, was flying from Cascavel to São Paulo/Guarulhos with 58 passengers and four crew. The aircraft cruised at FL170 through conditions conducive to severe icing. Ice accumulated on its surfaces, aerodynamic drag rose and airspeed decayed through a sequence of performance alerts. The aircraft stalled, entered a flat spin and struck the ground in a residential area of Vinhedo, São Paulo. All 62 people on board were killed.',
      },
      {
        heading: 'What the investigation found',
        body: 'CENIPA found the aircraft had been dispatched with the Airframe De-Icing system — the pneumatic boots on the wing and tail leading edges — inoperative, and without the restrictions the Minimum Equipment List imposed being recorded: the MEL allowed dispatch with that system inoperative only if the aircraft was not operated into known or forecast icing conditions. The fault, associated with the right-wing boots, had appeared on preceding flights but had no record in the technical logbook, so no MEL dispatch, aircraft substitution, route replanning or corrective maintenance was triggered. The forecast conditions at the planned level were conducive to severe icing and, in the investigation’s assessment, below the minima for conducting the flight; they were not adequately evaluated before dispatch. In the climb, passing about FL130, the electronic ice detector indicated accretion and the de-icing fault appeared again; the prescribed abnormal procedure was not performed, the system was switched on and off several times, and the flight continued at FL170 in icing. The Aircraft Performance Monitoring system issued eight CRUISE SPEED LOW advisories, then DEGRADED PERFORMANCE and, 13 seconds before the stall warning, INCREASE SPEED. CENIPA identified no crew action indicating recognition or processing of those alerts, and no request for immediate descent or declaration of emergency. At the stall warning, pitch inputs were nose-up, contrary to the QRH and upset-recovery training; force opposing the stick pusher activated the pitch uncoupling mechanism, and control was lost.',
      },
      {
        heading: 'The cause (official)',
        body: 'CENIPA (Final Report A-116/CENIPA/2024, published 23 July 2026) named no single cause. It listed 19 factors: 15 classified as contributors and four as undetermined. The contributors spanned adverse meteorological conditions; aircraft maintenance — the absence of formal technical-log recording of the de-icing malfunction on the preceding flights; flight planning and decision-making; crew attention, attitude, perception, judgement, coordination and control handling; work-group and organisational culture, including normalisation of deviations and trivialised performance alerts; organisational processes and managerial oversight; and the regulator’s risk-management process, which had not converted known nonconformities into effective mitigation. The report is a preventive document: it does not determine civil or criminal liability.',
      },
      {
        heading: 'The maintenance lesson',
        body: 'The technical log is a safety barrier, not paperwork. An intermittent de-icing fault that is reset in flight and never written down cannot be troubleshot, cannot attract MEL restrictions, and cannot stop a dispatch into the very conditions the system exists for. For the mechanic and the crew alike: record every malfunction formally, however familiar it feels; treat repeated resets and repeated performance alerts as evidence of a chronic defect, not as routine; and respect MEL conditions as operating limits — dispatch with ice protection inoperative is only as safe as the forecast discipline that keeps the aircraft out of icing. CENIPA’s recommendations included stronger APM alerting and procedures from the manufacturer and EASA, and verification by ANAC that operators’ checklists carry the cruise speed-bug adjustment. The deeper lesson is cultural: when deviations are normalised, each layer — logbook, MEL, dispatch, alerts — stops defending the next.',
      },
    ],
    source:
      'CENIPA Final Report A-116/CENIPA/2024, Voepass Flight 2283, ATR 72-212A (500), PS-VPB, Vinhedo, São Paulo, 9 August 2024 (published 23 July 2026).',
    links: [
      {
        label: 'Winter Operations One (Training)',
        href: '/app/training/wops1',
        why: 'Severe icing recognition and exit, ice-protection limits, and why dispatch conditions matter as much as the boots themselves.',
      },
      {
        label: 'Human Factors One (Training)',
        href: '/app/training/hf1',
        why: 'Normalisation of deviance, trivialised alerts, technical-log discipline and organisational culture.',
      },
      {
        label: 'ATR 72 in History of Aviation',
        href: '/app/history',
        why: 'The regional turboprop’s story, including the icing lessons this type has taught twice.',
      },
    ],
  },

];

export function getCase(slug: string): InvestigationCase | undefined {
  return CASES.find((c) => c.slug === slug);
}

/** Casos de referência de um curso Training (por slug do curso). */
export function casesForCourse(courseSlug: string): InvestigationCase[] {
  return CASES.filter((c) => c.courseSlugs.includes(courseSlug));
}

/** Agências presentes, com contagem honesta (chips de filtro). */
export function caseAgencies(): { agency: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const c of CASES) counts.set(c.agency, (counts.get(c.agency) ?? 0) + 1);
  return [...counts.entries()]
    .map(([agency, count]) => ({ agency, count }))
    .sort((a, b) => b.count - a.count || a.agency.localeCompare(b.agency));
}
