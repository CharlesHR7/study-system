# EASA One · Module 11 — Module 10: 11.9 Flight Controls (ATA 27)

*Sub-module 11.9 is the systems heart of the mechanical licence: the flight controls as a working system — the surfaces and their division into primary and secondary, the actuation and protection that move and guard them, their operation in manual, hydraulic, electrical and fly-by-wire forms, and the balancing and rigging by which a system is proved true. Level 3 for B1 throughout its applicable rows.*

---

## Lesson 10.1 — Primary and Secondary Flight Controls

Sub-module 11.9(a) sorts the surfaces of Module 11.1 into the system's own taxonomy. The **primary flight controls** are those that manoeuvre the aircraft: **ailerons** (with their roll spoilers), **elevator** (or stabilator, with the trimmable stabiliser behind it) and **rudder**. The **secondary flight controls** are those that change the aircraft's configuration or trim its state: **flaps and slats** (the high-lift system), **spoilers and speed brakes** in their symmetric roles, **trim systems** in all three axes, and the **leading-edge devices** sequenced with the flaps. The distinction is operational: primary controls are worked continuously and their failure is an immediate handling emergency; secondary controls are selected to positions, monitored by indication and asymmetry protection, and their failures are managed.

<img src="/figures/originals/pitot-static-fig10-22-easa-m11-10-1.jpg" alt="A simple pitot-static system is connected to the primary flight instruments" width="720" loading="lazy" decoding="async">

*Figure — A simple pitot-static system is connected to the primary flight instruments — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 10-22 (U.S. Government work, public domain).*


Each surface is driven through a **control run** whose form is the next lessons' subject; here the candidate fixes the inventory and the interfaces. The high-lift system shows the pattern: a cockpit lever selects, a power drive unit drives torque tubes or ballscrews across the wing, position sensors report, and **asymmetry protection** compares left and right and stops the system if they disagree — because a flap runaway on one wing is a roll the crew did not order. Trim systems show the other pattern: small, powerful, continuous authority — a runaway stabiliser trim is among the most demanding failures in the book, which is why trim has cut-out switches, dual motors and position indication independent of the driving system.

Know, for each surface on a type: what commands it, what powers it, what indicates it, and what protects it. Those four answers are the syllabus of 11.9 in miniature.

**On the ramp:** name the protection before you move a secondary control on the ground: asymmetry brakes set, area clear, and a second person watching the far wing. The system cannot see your colleague; you can.

**Key terms:** *Primary flight controls* — The ailerons, elevator and rudder (and their assisting spoilers) that manoeuvre the aircraft continuously. *Secondary flight controls* — The flaps, slats, spoilers in symmetric roles and trim systems that configure and trim the aircraft. *Asymmetry protection* — The monitoring that stops a high-lift system if left and right surfaces disagree in position. *Trim system* — A system adjusting the neutral position of a control axis (for example the trimmable stabiliser) to relieve sustained control loads. *Power drive unit* — The central motor unit driving a high-lift system through torque tubes or transmissions.


---

## Lesson 10.2 — Actuation and Protection: Manual, Hydraulic, Pneumatic, Feel and Guards

Sub-module 11.9(b) — turbine B1.1 territory at Level 3 — is the catalogue of how surfaces are moved and protected. **Manual actuation** is the direct mechanical run: cables, pulleys, bellcranks, push-rods and torque tubes carrying the pilot's force to the surface, with cable tension set by rigging and held against temperature by tension regulators. **Hydraulic actuation** replaces the pilot's muscle with powered control units: a servo valve metering hydraulic power to a ram that drives the surface, the pilot's input becoming a small mechanical signal to the valve — with duplication (tandem actuators, multiple hydraulic sources) so no single failure loses the axis. **Pneumatic actuation** survives in niches; **electrical actuation** — electromechanical and electro-hydrostatic actuators — grows with each new type, bringing power-by-wire's own failure language.

Around actuation stand the **protection** functions the syllabus lists. **Artificial feel** gives the pilot forces proportional to airspeed and load where hydraulics would otherwise give none — by springs, bobweights or a variable **Q-feel** unit driven by pitot pressure. The **yaw damper** makes small rudder movements to suppress Dutch roll, with strictly limited authority. **Mach trim** compensates the nose-down tendency at high Mach by trimming the stabiliser or elevator as Mach rises. A **rudder limiter** reduces rudder travel as speed increases, so a full deflection cannot overstress the fin. **Gust locks** immobilise surfaces on the ground against wind damage — internal locks that must be removed or disengaged for flight, guarded and interlocked so that taking off with a lock engaged is prevented by design and by the checklist working together.

Each protection is a system with a failure mode of its own — a Q-feel failure changes the aircraft's handling, a yaw damper hardover is a rudder input — which is why the syllabus teaches actuation and protection in one breath.

**On the ramp:** a gust lock is a promise you make to the next crew. If you fit it, tag it, log it, and brief it — an engaged lock discovered at rotation speed is a catastrophe that began as a forgotten pin.

**Key terms:** *Powered control unit* — A hydraulic actuator whose servo valve meters power to a ram driving a control surface. *Artificial feel* — A system giving the pilot control forces related to airspeed and manoeuvre where powered controls provide none. *Yaw damper* — A system making limited rudder inputs to damp the Dutch roll oscillation. *Mach trim* — Automatic pitch trim compensation for the nose-down tendency at high Mach number. *Gust lock* — A lock immobilising control surfaces on the ground against wind damage, guarded against flight with it engaged. *Rudder limiter* — A device reducing rudder travel as airspeed increases, protecting the fin structure.

---

## Lesson 10.3 — System Operation: Electrical and Fly-by-Wire

Sub-module 11.9(c) completes the actuation story with the **electrical** form: **fly-by-wire**. In a fly-by-wire system the pilot's controls are transducers; their signals go to flight control computers, which compute the surface deflections — applying the control laws, the envelope protections and the mixing of surfaces — and command electrically signalled actuators. The mechanical run from cockpit to surface disappears, and with it the cable runs, pulleys and rigging of the manual system; in their place are computers in triplicate or more, dissimilar software and hardware lanes, and a **reversion philosophy**: normal law with full protection, degraded laws as failures accumulate, and a direct law in which the computers pass the pilot's demand through with minimal processing, so that no plausible failure leaves the aircraft without a flyable control path.

The protections are the system's signature: the computers will not allow the aircraft to exceed its envelope — bank, pitch, load factor, angle of attack and overspeed are guarded in normal law — which changes the technician's world as much as the pilot's. There is nothing to rig in a wire; instead there are **actuator loop checks, surface position sensor calibrations, computer lane monitoring and the built-in tests** that continuously compare the lanes. A fly-by-wire fault is diagnosed from the maintenance system's record of which lane disagreed with which, and the 'rigging' of the modern system is the calibration procedure that teaches the computers where the surfaces' neutral and limits truly are.

The syllabus pairs (b) and (c) deliberately: the candidate must be able to follow one axis — say pitch — through all its historical forms, from cable to powered unit to wire, naming at each step what moved the surface, what the pilot felt, and what protected the structure.

**On the ramp:** on a fly-by-wire aircraft, a 'rigging' task is a calibration with consequences. Follow the procedure in order, with the surfaces clear — the computers believe what you teach them.

**Key terms:** *Fly-by-wire* — A control system in which pilot inputs are signalled electrically to computers that command the surface actuators. *Control law* — The programmed relationship between pilot input, aircraft state and surface command, including envelope protection. *Normal / alternate / direct law* — The descending levels of fly-by-wire computation as failures accumulate, ending in a near-direct link. *Envelope protection* — Computer limits preventing the aircraft exceeding bank, pitch, load, angle of attack or speed limits in normal law. *Lane (redundancy)* — One of the duplicated or triplicated computing channels whose outputs are compared for faults.

---

## Lesson 10.4 — Balancing and Rigging

Sub-module 11.9(d) returns the system to the hangar floor: **balancing and rigging** — the twin proofs that a control system is what the drawings say it is. **Rigging** is the adjustment of the whole run: control travels measured at the surface against the cockpit control's travel, cable tensions measured and set to the chart for the day's temperature, neutral positions established with rigging pins and templates, stops contacted in the right order, and the system's friction and free play within limits. A correctly rigged system gives the pilot the full, correct, symmetric travel the certification assumed; a badly rigged one silently steals travel from one end of the range or builds in a permanent out-of-trim.

<img src="/figures/originals/cable-rigging-fig2-89-easa-m11-10-4.jpg" alt="Typical cable rigging chart" width="720" loading="lazy" decoding="async">

*Figure — Typical cable rigging chart — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 2-89 (U.S. Government work, public domain).*


**Balancing** is the surface's own proof, met in Modules 11.1 and 11.3 as mass balance against flutter: after repair, repaint or modification, the surface is weighed and its moment about the hinge measured on the balance rig, and adjusted with balance weight until the record sits inside the manual's band. The two disciplines meet in the functional check that closes every control task: full and free movement, correct sense, correct travel, no fouling, locks and pins removed — the check done by two people, one moving and one watching, because the watcher at the surface sees what the mover at the controls cannot.

The paperwork is part of the rigging: travels, tensions and balance figures are recorded against the aircraft, because the next technician — and the investigation that hopefully never happens — reads the system through its records.

**On the ramp:** rigging is a conversation between two ends of the aircraft. One moves, one watches, and both speak: 'full up — stop contacted — travel reads…' — the call-and-response is the safety device.

**Key terms:** *Rigging* — The adjustment of a control system so that travels, tensions, neutral positions and stops match the manual's values. *Cable tension* — The tightness of a control cable, set from a chart corrected for temperature and measured with a tensiometer. *Rigging pin* — A pin inserted at defined points to lock a control run in its neutral position during adjustment. *Travel* — The total angular or linear movement of a control surface between its stops. *Balance rig* — The equipment that measures a control surface's weight and moment about its hinge line.

**Licence bridge:** — **Sub-module 11.9, Flight controls (ATA 27)** — (a) Primary and secondary flight controls at **Level 1 for A1 and A2, Level 3 for B1.1, B1.2 and B1.E, Level 2 for B3**; (b) Actuation and protection and (c) System operation at **Level 1 for A1 and Level 3 for B1.1 only**; (d) Balancing and rigging at **Level 1 for A1 and A2, Level 3 for B1.1, B1.2 and B1.E, Level 2 for B3**. The Module 11 examination is: **A1 (11A) 108 questions in 135 minutes · A2 (11B) 72 in 90 minutes · B1.1 (11A) 140 in 175 minutes · B1.2 (11B) 100 in 125 minutes · B3 (11C) 60 in 75 minutes**, pass mark **75 percent**, **no essays**. The Module 11 bank on this site is preparation, not the examination.


---

## Module 10 Glossary

| Term | Meaning |
|---|---|
| Primary flight controls | The ailerons, elevator and rudder (and their assisting spoilers) that manoeuvre the aircraft continuously |
| Secondary flight controls | The flaps, slats, spoilers in symmetric roles and trim systems that configure and trim the aircraft |
| Asymmetry protection | The monitoring that stops a high-lift system if left and right surfaces disagree in position |
| Trim system | A system adjusting the neutral position of a control axis (for example the trimmable stabiliser) to relieve sustained control loads |
| Power drive unit | The central motor unit driving a high-lift system through torque tubes or transmissions |
| Powered control unit | A hydraulic actuator whose servo valve meters power to a ram driving a control surface |
| Artificial feel | A system giving the pilot control forces related to airspeed and manoeuvre where powered controls provide none |
| Yaw damper | A system making limited rudder inputs to damp the Dutch roll oscillation |
| Mach trim | Automatic pitch trim compensation for the nose-down tendency at high Mach number |
| Gust lock | A lock immobilising control surfaces on the ground against wind damage, guarded against flight with it engaged |
| Rudder limiter | A device reducing rudder travel as airspeed increases, protecting the fin structure |
| Fly-by-wire | A control system in which pilot inputs are signalled electrically to computers that command the surface actuators |
| Control law | The programmed relationship between pilot input, aircraft state and surface command, including envelope protection |
| Normal / alternate / direct law | The descending levels of fly-by-wire computation as failures accumulate, ending in a near-direct link |
| Envelope protection | Computer limits preventing the aircraft exceeding bank, pitch, load, angle of attack or speed limits in normal law |
| Lane (redundancy) | One of the duplicated or triplicated computing channels whose outputs are compared for faults |
| Rigging | The adjustment of a control system so that travels, tensions, neutral positions and stops match the manual's values |
| Cable tension | The tightness of a control cable, set from a chart corrected for temperature and measured with a tensiometer |
| Rigging pin | A pin inserted at defined points to lock a control run in its neutral position during adjustment |
| Travel | The total angular or linear movement of a control surface between its stops |
| Balance rig | The equipment that measures a control surface's weight and moment about its hinge line |
