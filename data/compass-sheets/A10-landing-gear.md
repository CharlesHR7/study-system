# A10 — Landing Gear, Oleo, Wheels, Tyres, Brakes & Steering

**Compass sheet · Layer 1 (universal core) · Class B · Depth A/A/A · L2–3**

> **Fonte workbook: FAA-H-8083-31B, *Aviation Maintenance Technician Handbook — Airframe*, Chapter 13, "Aircraft Landing Gear Systems".** Every statement below is drawn from that chapter. Where the chapter is silent, the gap is flagged — nothing is filled in from memory or from another book.
>
> **Read the original:** this sheet is a study summary, not a substitute. Read FAA-H-8083-31B Chapter 13 in full in the Library before relying on it — the original carries the figures, the procedures and the cautions in their full form.

**Badges:** Transport Canada **A ✓** (Airframe 23.0) · FAA **A ✓** (AMA — Airframe) · ANAC **A ✓** (CEL.13) · EASA — none (Part-66 Appendix I not yet imported; no badge claimed).

**Gate flags carried with this sheet:**
- **F-1 — the bank's TC 23.0 set is draft material.** All 15 AF-230 items carry draft status (the same structural finding as A08 and A09). The sheet is built from the workbook alone; the confrontation ran against the drafts as they stand.
- **F-2 — floats and skis live mostly outside this chapter.** Chapter 13 surveys floats and skis only as gear *types* (its opening sections). Four perimeter items (AF-230-008/009/010/011) rest on AC 43.13-1B Chapter 9, Section 1, which each item cites exactly; they were verified verbatim against the AC paragraphs they cite (¶9-8, ¶9-9) in the confrontation — the A09 precedent. The AC detail is **not** imported into this sheet's teaching text; the sheet teaches floats and skis only as far as Chapter 13 itself goes.
- **N-1 — two registers on discoloured brake discs.** AC 43.13-1B ¶9-7f states the disposition directly: discoloured discs indicate overheated brakes and should be replaced. Chapter 13's overheating protocol is a process: remove the brake, disassemble, replace all seals, inspect housing and discs for cracks, warpage and hardness. The bank key (AF-230-013) follows its cited AC source; the sheet teaches the Chapter 13 protocol. Recorded as OBS-1 in the confrontation — not harmonized.
- **N-2 — one device, two names.** Chapter 13 calls the anti-retraction device the **squat switch** or **safety switch**; the AC register (¶9-5c, cited by AF-230-003) calls it the **anti-retraction system**. Same device, same rule: the gear cannot be selected up until the strut reaches full extension.

---

## 1 · Topic map

| Unit | Subtopic | Workbook | TC | FAA | ANAC | Status |
|---|---|---|---|---|---|---|
| 13.1 | Gear types & arrangements — tail wheel, tandem, tricycle | 31B Ch. 13, "Landing Gear Types" / "Landing Gear Arrangement" | A | A | A | Taught |
| 13.2 | Fixed vs retractable gear — the parasite-drag trade | 31B Ch. 13, "Fixed and Retractable Landing Gear" | A | A | A | Taught |
| 13.3 | Non-shock-absorbing gear — leaf spring, rigid, bungee | 31B Ch. 13, "Shock Absorbing and Non-Shock Absorbing Landing Gear" | A | A | A | Taught |
| 13.4 | Shock struts — construction, metering pin, torque links | 31B Ch. 13, "Shock Struts" | A | A | A | Taught |
| 13.5 | Strut operation, servicing valves, servicing & bleeding | 31B Ch. 13, "Shock Strut Operation" / "Servicing Shock Struts" / "Bleeding Shock Struts" | A | A | A | Taught |
| 13.6 | Alignment — toe-in, toe-out, camber | 31B Ch. 13, "Alignment" | A | A | A | Taught |
| 13.7 | Support & retraction — trunnion, drag brace, small & large systems | 31B Ch. 13, "Support" / "Small Aircraft Retraction Systems" / "Large Aircraft Retraction Systems" | A | A | A | Taught |
| 13.8 | Emergency extension & safety devices — squat switch, ground locks, indicators, centering | 31B Ch. 13, "Emergency Extension Systems" / "Landing Gear Safety Devices" | A | A | A | Taught |
| 13.9 | System maintenance, wheel bearings, rigging & the retraction test | 31B Ch. 13, "Landing Gear System Maintenance" / "Landing Gear Rigging and Adjustment" / "Landing Gear Retraction Test" | A | A | A | Taught |
| 13.10 | Nose wheel steering & shimmy dampers | 31B Ch. 13, "Nose Wheel Steering Systems" / "Shimmy Dampers" | A | A | A | Taught |
| 13.11 | Wheels — construction, halves, bearings & inspection | 31B Ch. 13, "Aircraft Wheels" / "Wheel Inspection" | A | A | A | Taught |
| 13.12 | Brakes — single, dual, multiple, segmented, carbon, expander tube | 31B Ch. 13, "Aircraft Brakes" / "Types and Construction of Aircraft Brakes" | A | A | A | Taught |
| 13.13 | Brake actuation — master cylinders, boosted, power brakes, deboosters | 31B Ch. 13, "Brake Actuating Systems" / "Brake Deboosters" | A | A | A | Taught |
| 13.14 | Anti-skid & auto brakes | 31B Ch. 13, "Anti-Skid" / "Auto Brakes" | A | A | A | Taught |
| 13.15 | Brake service — wear, bleeding, malfunctions | 31B Ch. 13, "Brake Inspection and Service" / "Brake Malfunctions and Damage" | A | A | A | Taught |
| 13.16 | Tires & tubes — classification, construction, inspection, mounting, handling | 31B Ch. 13, "Aircraft Tires and Tubes" | A | A | A | Taught |

Depth key: **A** = the agency examines the subject in depth (per the v2 listing). EASA depth is not shown: no EASA badge is claimed for this sheet.

---

## 2 · Concepts — the ideas, in plain language

<details>
<summary><strong>13.1 · Gear types &amp; arrangements</strong> (Ch. 13, "Landing Gear Types" / "Landing Gear Arrangement")</summary>

- The **landing gear** supports the entire weight of the aircraft during landing and ground operations and is attached to primary structural members. Wheels, skids, skis and pontoons are all landing gear; shock-absorbing equipment, brakes, retraction mechanisms, controls and warning devices are all *parts of the landing gear system*.
- **Main gear** are the large gear near the centre of gravity. **Auxiliary gear** means the nose gear, tail gear or outriggers.
- Three arrangements:
  - **Tail wheel-type (conventional gear)** — main gear *forward* of the CG, a small third wheel (or early on, a skid) at the tail. Gives propeller clearance and suits unpaved runways; directional control comes from differential braking until the rudder works, often helped by a steerable tail wheel.
  - **Tandem** — main and tail gear aligned on the longitudinal axis (sailplanes, B-47, B-52, U-2; the Harrier adds small outriggers). Fuselage-only gear placement permits very flexible wings.
  - **Tricycle-type** — main gear plus **nose gear**; the most common arrangement. Its three printed benefits: brakes can be applied forcefully without nosing over (higher landing speeds); better flight-deck visibility; and no ground-looping, because the CG sits *forward* of the main gear.
- When more than two wheels hang on one strut, the attaching mechanism is a **bogie**; its wheel count follows the gross design weight and the surface the aircraft must land on (a Boeing 777 main gear is a triple bogie).
- A nose gear that simply **casters** is steered by differential braking; most nose gear is steerable — light aircraft by mechanical linkage to the rudder pedals, heavy aircraft by hydraulic power from a tiller.

</details>

<details>
<summary><strong>13.2 · Fixed vs retractable — the drag trade</strong> (Ch. 13, "Fixed and Retractable Landing Gear")</summary>

- **Fixed gear** stays in the slipstream. **Retractable gear** stows in fuselage or wing wheel wells, usually behind close-fitting panels or doors.
- The trade is weight against drag: retraction mechanisms add weight, and on a slow aircraft that weight penalty is never repaid by the drag saved. As speed rises, gear parasite drag grows until retraction becomes necessary despite the weight.
- On light fixed-gear aircraft, fairings and **wheel pants** plus slim spring-steel struts cut much of the drag without any mechanism.
- Most retraction is hydraulic. Extended gear drag can also be used deliberately by the pilot to slow the aircraft.

</details>

<details>
<summary><strong>13.3 · Non-shock-absorbing gear</strong> (Ch. 13, "Shock Absorbing and Non-Shock Absorbing Landing Gear")</summary>

- Landing-gear shock control works two ways: the energy is spread through the airframe at a different rate and time than the single impact pulse, and/or it is **converted into heat**.
- **Leaf-type spring gear** — flexible spring steel, aluminium or composite struts (the classic single-engine Cessna gear) flex on impact and return the load to the airframe at a non-damaging rate. Composites are lighter, more flexible and do not corrode. This is *not* true shock absorption — nothing is dissipated as heat.
- **Rigid gear** — early welded steel struts; the load path is direct and pneumatic tires do what softening exists. Rotorcraft skid gear is rigid by the same logic: their impact landings are gentle enough for the airframe to absorb directly.
- **Bungee cords** — strands of elastic rubber rigged between rigid structure and the flexing gear take up the load and hand it back at a safe rate; solid donut-type rubber cushions do the same job on some aircraft.

</details>

<details>
<summary><strong>13.4 · Shock struts — the oleo</strong> (Ch. 13, "Shock Struts")</summary>

- A **shock strut** (air/oil, or **oleo**, strut) is where true shock absorption happens: impact energy is converted into **heat**. It is a self-contained hydraulic unit used on aircraft of all sizes.
- Construction: two telescoping cylinders. The **upper cylinder** is fixed to the aircraft; the **lower cylinder (piston)** slides inside it. The lower chamber is always full of hydraulic fluid; the upper chamber holds compressed air or nitrogen. An **orifice** between the chambers passes fluid upward as the strut compresses.
- A tapered **metering pin** moving through the orifice varies the flow area during the stroke, so the rate of fluid flow — and therefore the resistance — is controlled at every point of compression. Some struts use a **metering tube** whose holes do the same job.
- Pressure build-up as fluid is forced through the metered orifice creates the heat; the heat is the converted impact energy, dissipated through the strut structure. The compressed gas, further compressed at the end of the stroke, is what finally limits the stroke with minimal impact.
- On rebound the strut would slam back out; a **recoil valve** (or recoil tube) restricts fluid flow during extension and snubs the rebound.
- A **packing gland** seals the sliding joint; a **wiper ring** in the gland nut keeps dirt, mud, ice and snow from being carried into the gland — which is why the exposed piston is kept clean.
- **Torque links (torque arms, scissors)** join the upper and lower cylinders: the piston cannot rotate, the wheels stay aligned, and the piston is retained in the upper cylinder when the strut extends after takeoff.
- Nose struts add a **centering (locating) cam** pair that mates when the strut is fully extended, aligning the wheel straight ahead for retraction and for landing; many also carry a towing **disconnect pin** (the wheel fork can then rotate freely — never beyond the limit lines marked on the airframe) and attachments for an external shimmy damper.
- Every strut carries an **instruction plate** near the filler/air valve stating the correct fluid and the inflation pressure — read it before servicing.

</details>

<details>
<summary><strong>13.5 · Strut operation, servicing &amp; bleeding</strong> (Ch. 13, "Shock Strut Operation" / "Servicing Shock Struts" / "Bleeding Shock Struts")</summary>

- **Compression stroke:** wheels touch, the piston drives up, the metering pin rises through the orifice, fluid transfers upward against the gas. **Extension stroke:** stored gas energy drives the piston back down; fluid returns through restrictions and snubbing orifices so the rebound is damped, not springy. A sleeve, spacer or bumper ring limits extension.
- **Bottoming out** is the failure the servicing exists to prevent: insufficient fluid, or air in the strut, lets the compression stroke run out of travel and hands the impact straight to the airframe through metal.
- Checking fluid level on most struts means deflating and fully compressing the strut first — and deflating is a dangerous operation. Two service valves: the **AN6287-1** (has a valve core; valve rated 3,000 psi but the core itself only 2,000 psi; swivel nut smaller than the body hex) and the **MS28889-1** (no core; rated 5,000 psi; swivel nut the same size as the body hex). Stand to the side of a valve core's trajectory — strut pressure can fire it like a projectile.
- Servicing sequence in the chapter: aircraft in normal ground position (or jacked as required) → release all air → compress the strut fully → remove the service valve → fill with approved fluid to the level of the service port → reinstall the valve with a **new O-ring** (and a new core where fitted) → inflate **slowly** with air or nitrogen to the specified pressure or specified extension → torque the swivel nut, refit the cap.
- **Bleeding** removes air trapped in the strut fluid (usually from low fluid): aircraft on jacks, strut extended, air released, strut filled, bleed hose from the service port into a container of clean fluid with the hose end submerged; an exerciser jack works the strut through full travel until bubbles stop, compressing slowly and letting it extend by its own weight.

</details>

<details>
<summary><strong>13.6 · Alignment — toe and camber</strong> (Ch. 13, "Alignment")</summary>

- **Toe-in / toe-out** describe where a freely rolling main wheel would travel relative to the longitudinal axis: parallel (aligned), converging ahead of the aircraft (toe-in), or diverging (toe-out).
- The light-aircraft check: grease-separated aluminium plates under each wheel let the gear settle; a straight edge across the front of the tires just below axle height plus a carpenter's square shows the gap — gap in front = toed-in, gap at the rear = toed-out.
- **Camber** is the wheel's tilt from vertical, read with a bubble protractor: top tilted outward = **positive camber**, inward = **negative**.
- Corrections are small and shim-based: on spring-steel gear, tapered shims between the bolt-on axle and its mounting flange; on air/oil struts, shims between the two arms of the torque links.

</details>

<details>
<summary><strong>13.7 · Support &amp; retraction systems</strong> (Ch. 13, "Support" / "Small Aircraft Retraction Systems" / "Large Aircraft Retraction Systems")</summary>

- The **trunnion** is a fixed structural extension of the upper strut cylinder with bearing surfaces: the gear pivots on it between the down position and the stowed position. Alone it would collapse — it swings freely.
- The **drag brace** (drag strut) restrains that pivot: a two-piece brace, hinged in the middle so it can fold for retraction, straightened **over-centre** to a stop and locked for ground operation. On some aircraft the retract actuator's internal hydraulic locks do the drag brace's job instead.
- Small-aircraft retraction, three families: purely **mechanical** (lever, roller chain, sprockets, hand crank); **all-electric** (motor + gear reduction, rotary motion converted to linear); and **electric/hydraulic power pack** — a compact unit holding reservoir, reversible electric motor-driven pump, filter, high- and low-pressure control valves, thermal relief valve and shuttle valve, sometimes an emergency hand pump. Gear-up is held by hydraulic pressure with a pressure switch cycling the pump; nose-gear actuator restrictors slow the lighter gear.
- Large-aircraft retraction is hydraulic, from engine-driven pumps (auxiliary electric pumps common), through actuating cylinders, selector valves, uplocks, downlocks, **sequence valves** and priority valves. Sequence valves time the doors: on retraction the gear stows first, then the mechanically tripped sequence valves admit fluid to close the doors; on extension the doors open first, and only when fully open do the sequence valves let the uplocks release and the gear extend — through restrictors, so the gear cannot slam down.

</details>

<details>
<summary><strong>13.8 · Emergency extension &amp; safety devices</strong> (Ch. 13, "Emergency Extension Systems" / "Landing Gear Safety Devices")</summary>

- **Emergency extension** exists for main-system failure: a flight-deck release handle mechanically trips the uplocks and the gear **free-falls** under gravity; some aircraft use pneumatic backup to unlatch; the light-aircraft power pack uses a **free-fall valve** that ports fluid from the up side of the actuators to the down side so the gear drops by weight, air loads helping it into down-and-locked. Where gravity alone cannot do it, manual cranking systems apply the force.
- The **squat switch (safety switch)** senses strut compression/extension and is wired into many circuits — above all, it prevents retraction on the ground: compressed strut → switch open → a solenoid-driven lock-pin physically blocks the gear selector from UP; at takeoff the strut extends, the switch closes, the solenoid pulls the pin. **Proximity sensors** do the same sensing with no moving parts to contaminate — a target near the sensor changes the returned voltage; the gap is set with go/no-go gauges.
- **Ground locks** are external insurance that the gear stays down: pins in pre-drilled holes, or clamps on the exposed retraction-cylinder piston — always with **red streamers**, carried in the aircraft and fitted by the crew after landing.
- **Position indicators** sit beside the selector: one light per gear, **green = down and locked** (three greens = safe to land); all out usually means up and locked; red, blinking or barber-pole displays mean in transit; some systems add a gear-disagree annunciation and door monitoring.
- **Nose wheel centering** for retraction is by the strut's centering cams (unit 13.4); small aircraft may instead use an external roller or guide pin running in a wheel-well ramp/track that straightens the wheel as it stows.

</details>

<details>
<summary><strong>13.9 · System maintenance, bearings &amp; rigging</strong> (Ch. 13, "Landing Gear System Maintenance" / "Landing Gear Rigging and Adjustment" / "Landing Gear Retraction Test")</summary>

- The chapter's first maintenance rule: the most important job is **thorough, accurate inspection** — on cleaned surfaces, covering struts, trunnion and brace bearings, shimmy dampers, wheels, bearings, tires, brakes, indicators, lights and warning horns, with ground safety locks installed during wheel-well work.
- **Wheel bearings:** clean in the recommended solvent — never gasoline or jet fuel; dry with air directed between the rollers, never spun dry (an unlubricated bearing spun by air can fly apart); inspect for cracks, flaking, roughness, corrosion/pitting, heat discoloration, damaged cages and scored cups/cones — any defect means replacement; lubricate immediately after inspection. Packing by hand: press the bearing's larger-diameter side into grease on the palm and work around until grease passes completely through between rollers and cone.
- **Rigging and adjustment** covers switches, doors, linkages, latches and locks; replacing an actuator or changing a length means checking **over-travel** — the piston travel beyond what extension/retraction needs, which is what works the latch mechanisms. Worked examples in the chapter: a door-latch roller clearance of 1/8 ± 3/32 in, adjusted on serrated plates with elongated holes; a side-brace locking link adjusted so the brace sits firmly over-centre (.22 ± .03 in on the example gear), proven by holding the gear six inches inboard of down-and-locked and letting it free-fall into lock; down-lock spring tension checked with a spring scale (40–60 lb on the example).
- The **retraction test** ("swinging the gear") puts the aircraft on jacks and cycles the gear as in flight under close observation — after annual inspection, after any component replacement or linkage adjustment affecting the system, after a hard or overweight landing, and when hunting a malfunction. The emergency extension system is checked whenever the gear is swung. The six general checks: proper extension/retraction; switches, lights and warnings; door clearance and freedom from binding; linkage operation, adjustment and condition; alternate/emergency system operation; unusual sounds (rubbing, binding, chafing, vibration).

</details>

<details>
<summary><strong>13.10 · Steering &amp; shimmy dampers</strong> (Ch. 13, "Nose Wheel Steering Systems" / "Shimmy Dampers")</summary>

- Small aircraft steer through mechanical linkage from the rudder pedals — push-pull tubes to horns on the lower strut cylinder. Large aircraft steer hydraulically: tiller input runs through cables/drums to a **metering (control) valve** that ports pressure to steering actuators rotating the lower strut; a **follow-up mechanism** returns the metering valve to neutral exactly when the selected angle is reached. Rudder-pedal input is blended in for small, high-speed corrections on takeoff and landing.
- A **compensator** keeps the steering cylinders pressurized at all times (100 psi in the chapter's system), which is what lets the steering actuators double as shimmy dampers; safety valves relieve pressure on hydraulic failure so the wheel can swivel.
- **Shimmy** is the nose wheel's rapid self-oscillation; torque links alone cannot prevent it. A **shimmy damper** controls it by hydraulic damping while leaving normal steering free, and is active through all ground operation.
  - **Piston-type:** case on the upper strut, shaft and piston tied to the lower; shimmy forces fluid through a bleed hole in the piston and the restricted flow dissipates the oscillation. Must be kept filled to capacity and leak-free.
  - **Vane-type:** rotating vanes change chamber volumes only as fast as fluid passes the centre-shaft orifice; a spring-loaded replenishing reservoir keeps the chambers full (watch its fluid-level indicator rod).
  - **Non-hydraulic:** a rubber piston pressed against the housing bore damps by rubbing — **surface-effect damping** — with no fluid to service, ever.

</details>

<details>
<summary><strong>13.11 · Wheels</strong> (Ch. 13, "Aircraft Wheels" / "Wheel Construction" / "Wheel Inspection")</summary>

- Modern wheels are **two-piece**, cast or forged aluminium (some magnesium) alloy, bolted together — stiff modern tires cannot be stretched over a one-piece rim. An O-ring at the mating surface seals the rim for tubeless tires. The **bead seat** is the critical tensile-load area and is rolled during manufacture to prestress it with compressive stress.
- The **inboard half** is identified by its brake drive feature — tangs into steel-reinforced keyways, or bolted steel keys engaging the brake rotor slots. On high-performance wheels it also carries **thermal (fusible) plugs**: a low-melting alloy core that melts and deflates the tire before brake heat can explode the assembly — plus possibly an overinflation safety plug, a heat shield, and often the fill valve.
- The **outboard half** carries its bearing set, a cap against contamination, and — on anti-skid aircraft — the wheel-speed transducer; it also provides the valve-stem location for tubeless tires.
- **Axle nut torque** is a failure point in both directions: too loose → end play, **scalloping** of the races, bearing failure; too tight → the bearing cannot carry load properly and overheats. Always the manufacturer's procedure.
- Off-aircraft inspection discipline: **deflate before removing a wheel** (a defective wheel can explode as the nut comes off); let tires cool three hours or more; approach from front or rear, never broadside; remove only one wheel of a pair at a time. Break the bead with proper presses — never pry (a nick is a stress concentration). No impact tools on tie bolts.
- Bearing rejection vocabulary, each with its cause: **galling** (rubbing surfaces weld and tear), **spalling** (chipped hardened surface), **overheating** (bluish tint from lack of lubrication), **brinelling** (impact indentations in the cup), **false brinelling** (static vibration fret — frictional corrosion, rusty-coloured lubricant), **staining** (water, roller-spaced grey-black streaks — first stage of corrosion), **etching/corrosion** (reddish-brown), **bruising** (fine-particle contamination).
- Wheel-half inspection hotspots: bead seat cracks (dye penetrant is ineffective there — cracks close when the tire is off; **eddy current is required**), the brake disc drive key area (dye penetrant suffices; no corrosion permitted; keys must have no movement), tie bolts (stretch/cracks at threads and under the head — magnetic particle), and fusible plugs (any sign of core deformation → replace **all** plugs in the wheel). Factory balance weights are part of the wheel for life and go back in their original position.

</details>

<details>
<summary><strong>13.12 · Brakes — types &amp; construction</strong> (Ch. 13, "Aircraft Brakes" / "Types and Construction of Aircraft Brakes")</summary>

- Brakes convert the kinetic energy of motion into **heat** through friction. On most aircraft only the main wheels have brakes; pedal tops apply them (right pedal → right mains). Aircraft size, weight and landing speed choose the brake type.
- **Single disc:** one disc keyed or bolted to the wheel, squeezed by a fixed caliper. Two ways to equalize pressure on both faces: the **floating disc** slides in its key slots between piston pucks and stationary pucks; or the disc is fixed and the **caliper floats** on anchor bolts in torque-plate bushings (the Cleveland design — whose linings can be changed without removing the wheel). The caliper piston's **automatic adjusting pin** works through a friction pin grip: it holds piston travel constant as linings wear, and the pin stem protruding through the cylinder head is the **wear indicator**.
- **Dual disc:** two discs with a lining-carrying centre carrier between them.
- **Multiple disc:** an annular piston compresses a stack of stators keyed to the bearing carrier/torque tube against rotors keyed to the wheel; retractor springs and an automatic adjuster (which traps just enough fluid to hold correct clearance) reset the stack. Thin rotors/stators (~1/8 in) shed heat poorly and warp — the older transport pattern.
- **Segmented rotor:** the modern heavy brake — rotors built in slotted segments so heat dissipates and expansion cannot warp them; sintered-metal friction surfaces; stators with isolated lining blocks (the gaps help cooling); many individual piston cylinders, often fed alternately from two hydraulic sources so one failure leaves braking; adjuster pin/ball/tube mechanisms and reline indicator pins for wear.
- **Carbon brakes:** carbon-fibre rotors — about **40 percent lighter** than steel brakes, withstand temperatures about **50 percent higher**, dissipate heat faster, hold strength and dimensions hot, and last 20–50 percent longer; cost is the only barrier.
- **Expander tube:** the 1930s–50s drum brake — hydraulic pressure inflates a fabric-reinforced neoprene tube so brake blocks meet the drum; abandoned for disc brakes (takes a set when cold, swells with temperature, can drag).

</details>

<details>
<summary><strong>13.13 · Brake actuation</strong> (Ch. 13, "Brake Actuating Systems")</summary>

- Three actuating families: **independent** (not connected to the aircraft hydraulic system), **boosted** (system pressure augments foot pressure when needed), and **power brakes** (the aircraft hydraulic system is the source).
- **Independent master cylinders:** one per brake, mechanically tied to its rudder pedal; reservoirs built in or one remote reservoir for both. The **compensating port** is the detail that matters: open when the piston is fully retracted, it lets fluid expand into the reservoir with temperature instead of dragging the brakes or bursting a line; the piston seal closes it the moment the brakes are applied. Goodyear master-cylinder systems are bled **top down** so air trapped behind the piston is expelled. Parking brake = a ratchet holding the pedals applied, released by pressing the pedals further.
- **Boosted brakes:** the master cylinder starts the application; harder pedal moves a spring-loaded toggle and spool valve that admits system pressure behind the piston — boost only during heavy braking, for medium and larger aircraft that do not need full power brakes.
- **Power brakes:** a **brake control / metering valve** answers the pedal: its tapered slide covers the return port and meters supply pressure to the brakes in proportion to pedal force, while brake pressure fed into a compensating chamber pushes back to give pedal feel (a feel augmentation unit refines this). System furniture: hydraulic **fuses** that close on excessive flow (a severed line at the gear must not drain the system), shuttle valves for alternate sources, and an **autobrake** input that applies the brakes from the retraction line after takeoff to stop wheel rotation as the gear stows.
- **Emergency braking:** alternating independent sources and brake assemblies, plus the nitrogen-precharged **brake accumulator** upstream of the metering valve — enough stored fluid for an emergency stop; simpler systems feed an alternate source (even compressed air/nitrogen) straight to the brakes through a shuttle valve.
- **Parking brake (power systems):** apply with the pedals, pull the lever — the ratchet holds the metering valve and a shut-off valve closes in the common return line, trapping fluid in the brakes.
- **Brake deboosters** step system pressure down for brakes built for less: the same force spread over a larger piston area gives lower pressure and greater volume (the chapter's figure: 1,500 psi on 1 in² → 300 psi on 5 in²). If fluid is lost downstream, the piston over-travels, unseats a ball and replenishes the lower cylinder; a **lockout debooster** additionally works as a hydraulic fuse and must be manually reset after it closes — unreset, there is no braking.

</details>

<details>
<summary><strong>13.14 · Anti-skid &amp; auto brakes</strong> (Ch. 13, "Anti-Skid" / "Auto Brakes")</summary>

- Maximum braking efficiency is a wheel decelerating at the maximum rate **without skidding**; past that rate a skid is imminent. The anti-skid system watches each braked wheel's deceleration and, the instant it exceeds the preset rate, dumps brake pressure to the return line so the wheel spins back up — then holds the lower pressure that slows without skidding.
- Three components: **wheel speed sensors** (AC type: a stator coil in the axle and a lobed rotor driven by the wheel — reluctance changes induce an AC whose **frequency is proportional to wheel speed**; DC type: voltage magnitude proportional to speed), a **control unit** (the brain — converter, velocity reference loop, comparator, pressure bias modulator, summing amplifier, valve driver), and one **anti-skid control valve** per brake (torque-motor flapper first stage driving a spool second stage), placed downstream of the brake control valve and upstream of any debooster.
- In use: switches ON, the pilot holds full pedal after touchdown, and the system works automatically down to about **20 mph**, where manual braking takes over for taxi.
- **Touchdown protection:** brakes cannot apply at runway contact — until weight-on-wheels (squat switch) or a minimum wheel-speed signal says the aircraft is truly on the ground, the control valve holds the brakes ported to return. **Locked wheel protection:** a wheel detected not rotating gets its valve fully opened; paired-wheel logic also relieves pressure when one wheel of a pair turns **25 percent slower** than its mate. On takeoff a gear-selector switch shuts anti-skid off so the brakes can stop wheel rotation for stowing.
- **Auto brakes** use their own control valve (bypassing the metering valves) with the anti-skid system still trimming pressure — the pilot only selects the level.
- Maintenance reality: anti-skid components are tested through built-in test circuitry and system/component test switches; they are **not field-repaired** — faults are isolated to sensor, valve or control unit and the unit goes to the manufacturer or a certified repair station. Before blaming anti-skid, make sure the brakes themselves are bled, leak-free and functioning.

</details>

<details>
<summary><strong>13.15 · Brake service — wear, bleeding, malfunctions</strong> (Ch. 13, "Brake Inspection and Service" / "Brake Malfunctions and Damage")</summary>

- **Lining wear** is read four ways depending on the brake: a wear indicator pin (exposed length shrinks as linings wear — but *how* it is measured differs by manufacturer: through the adjuster nut on the Goodyear, from the back of the pressure plate with brakes applied on the Boeing pattern); the disc-to-housing distance with brakes applied; direct measurement on Cleveland brakes (a #40 twist drill, 0.098 in, approximates minimum lining thickness); and the pressure-plate-to-housing distance on multiple-disc brakes.
- **Air in the system = spongy pedals.** Two bleeding methods: **bottom-up pressure bleeding** (pressure pot pushing air-free fluid in at the brake bleed port until no bubbles show in the clear hose at the reservoir vent) and **top-down gravity bleeding** (pedal strokes expelling fluid and air at the brake, port closed before each release). Power brakes are bled **top down only** — bottom-up would force the trapped air into the main hydraulic system. Keep reservoirs and pots full throughout; bleed auxiliary and emergency systems too.
- **Fluid discipline:** the correct fluid only — mineral MIL-H-5606 must never mix with phosphate-ester Skydrol; a contaminated system is evacuated and **all seals replaced** before flight. Leaks are investigated, not just tightened (over-tightening damages fittings — MS flareless especially; a housing that seeps excessively comes off). Brake bolts are torqued with a calibrated wrench to the manufacturer's values.
- Off-aircraft inspection covers hardware condition (brake bolts are often special close-tolerance parts — no substitutes), disc condition (stationary-disc cracks run from the relief slots; key-slot wear has a maximum width; glazing causes squeal and chatter and may be resurfaced if the manufacturer allows), adjuster pins and grips (a dragging brake often starts here), torque tube (magnetic particle for cracks), housing (fluorescent dye penetrant; a crack = replacement) and seals (heat and pressure take a set and harden them; new seals by part number, in sealed packages, inside the typical three-year shelf life from cure date; back-up rings sit on the side of the O-ring **away from** the pressure).
- **Lining replacement** is a hangar job on the two common light brakes: Goodyear — jack, remove the wheel, swap the pucks in their housing cavities; Cleveland — no jack, no wheel removal: unbolt the cylinder from the backplate, slide the plates off the anchor bolts, knock out the rivets, rivet new linings with a clinching tool, reassemble, torque and safety, then burn-in by the manufacturer's taxi procedure.
- **Malfunctions:** *overheating* (remove and inspect — all seals replaced, housing checked for cracks/warpage/hardness, discs for warpage and surface transfer; mandatory after an aborted takeoff), *dragging* (failed return mechanism, warped disc, or air expanding with heat — bleed if no damage), *chattering/squealing* (warped or misaligned disc stack, or heat-damaged surface material transferred between discs — always investigate).

</details>

<details>
<summary><strong>13.16 · Tires &amp; tubes</strong> (Ch. 13, "Aircraft Tires and Tubes")</summary>

- Tires support the aircraft on the ground, give braking traction, and help absorb landing shock; an aircraft tire deflects **more than twice** as much as an automobile tire. Classification runs by type, ply rating, tube-type vs tubeless, and bias vs radial.
- **Types (Tire and Rim Association):** only Types I, III, VII and VIII remain in production. **Type III** — general aviation, landing speeds to 160 mph, low pressure, two-number size = section width – rim diameter (6.00-6). **Type VII** — jets, high pressure; two numbers with an X = overall diameter X section width (26 X 6.6). **Type VIII (three-part nomenclature)** — overall diameter X section width – rim diameter (18 X 4.25-10); radials replace the dash with **R** (30 X 8.8 R 15); dimensions may be metric. Prefix **B** = 60–70% rim-to-width ratio with 15° bead taper; **H** = same ratio, 5° taper.
- **Ply rating** states relative strength/load capacity — it is *not* the actual ply count in a modern tire.
- **Construction:** the **bead** (one to three high-strength steel wire bundles per side; radial tires have one) anchors the carcass and transfers loads to the rim; **carcass plies** of rubber-sandwiched nylon wrap around the beads into **ply turn-ups** — laid at 30°–60° for **bias** tires (flexible sidewalls) or at 90° for **radials** (strong, less deformation); tread reinforcing plies (bias) or undertread + protector ply (radial) guard the crown; the **tread** is grooved into ribs for cooling and water channelling (chine sidewalls on some nose tires deflect runway water away from fuselage-mounted engine intakes); the **sidewall** protects and carries the data — "tubeless" printed there means no tube is needed, and its vent holes (green or white dot) must stay open so seeped gas cannot separate the plies.
- **Inflation discipline:** use the aircraft manufacturer's data — never the sidewall figure, never appearance. Pressure is measured **loaded** (weight on the wheels); loaded vs unloaded readings differ up to 4 percent (a 160 psi tire can read 6.4 psi low unloaded). Pressure changes about **1 percent per 5 °F** of ambient change (the chapter's example: 100 °F Phoenix to 50 °F Vail = 10 percent loss on landing). Check with a calibrated gauge, at ambient temperature, after a **3-hour** cool-down from landing. Underinflation over-flexes the tire, overheats and destroys the carcass invisibly, creeps on the rim, and in a dual installation condemns **both** tires; overinflation wears the tread centre, cuts grip and invites bruises and blowout.
- **Tread inspection limits (on the aircraft):** remove when worn to the bottom of a groove over more than 1/8 of the circumference, or when protector/reinforcing ply shows over more than 1/8; centre wear = overinflation, shoulder wear = underinflation, one-sided wear = misalignment (or gear geometry — a serviceable tire may be turned around to even it). Round foreign-object holes are acceptable only at 3/8 in or less and never if cord/belt is penetrated; a cut across a rib, undercutting, a bulge or tread separation = removal; chevron cuts from grooved runways are allowed unless more than 1 square inch of reinforcing/protector ply is exposed (the same 1-square-inch rule for chipping/chunking); groove cracking exposing more than 1/4 in of ply is unacceptable; hydrocarbon contamination softens rubber — wash with denatured alcohol then soap and water, and remove a contaminated tire. Mark every defect **before** deflating — you will not find it again afterwards.
- **Removal safety:** a damaged or overheated assembly is treated as a bomb — cool it, approach obliquely toward the shoulder, deflate fully with a core/deflation tool standing clear of the core's trajectory, remove the core, keep tie bolts installed and tight while the bead is broken, and never use hydrocarbon lubricant on a tire (soapy solutions only). Overheat history alone (aborted takeoff, severe braking, melted thermal plug) scraps the tire — and its dual mate with it.
- **Off-aircraft & retreading:** bead-area damage beyond chafer surface damage, ply separation at the bead, kinked beads and sidewall cord exposure = scrap; damage within 40 percent of the plies, and small punctures (under 1/8 in inside, 1/4 in outside), can be repaired at retread. Retreads perform as new tires with **no fixed limit** on retread count — carcass integrity decides (shearography at the retread station). Storage: vertical on the tread, cool/dry/dark, away from ozone sources (motors, chargers, welding, fluorescent and mercury-vapour lights) and hydrocarbons; horizontal stacking only short-term — never more than 6 months, max four high (under 40 in diameter) or three (over 40 in); mounted inflated tires may be stored up to 25 percent below operating pressure; safe storage range 32–104 °F.
- **Tubes:** natural rubber, sized exactly to the tire; store in the carton (or talc'd inside its tire, just rounded out), never hung on a peg, never creased; leak-check inflated just to shape in water; discard for chafing-thinned rubber, cracks at the valve base, or a tube that has taken a set. Talc inside the tire and outside the tube before mounting.
- **Mounting:** tubeless — lubricate and inspect the wheel O-ring, clean the bead area with soap and water or denatured alcohol, align balance marks (wheel-half light marks opposite each other; wheel heavy spot to the tire's red light-spot mark, or to the valve if the wheel is unmarked), torque tie bolts in sequence with a calibrated hand wrench — **never an impact wrench** — and make the first inflation inside a **safety cage** from at least 30 feet away, preferably with dry nitrogen; then 12 hours unloaded at full pressure (a 5–10 percent stretch loss is normal; afterwards less than 5 percent per day). Tube-type — inflate fully, deflate completely, re-inflate, and hold 12 hours so wrinkles smooth and trapped air escapes. **Static balance** on a stand is all most assemblies need.
- **Handling & failure:** most tire failures happen on **takeoff** (foreign objects, flat spots from the taxi out, aborted-takeoff braking). Short, moderate taxi; do not ride the brakes; keep the inside wheel moving in turns instead of pivoting on a locked brake; keep ramps and hangar floors FOD-free. **Dynamic hydroplaning** lifts the tire onto a water film — steering and braking are lost and a held brake skids; **viscous hydroplaning** on a thin contaminated film can burn reverted rubber into the tread.

</details>

---

## 3 · Formulas & worked numbers

| Relation | Form | Workbook anchor | Typical error |
|---|---|---|---|
| Debooster pressure step-down | P_out = F ÷ A_large, with F = P_in × A_small (chapter figure: 1,500 psi × 1 in² = 1,500 lb → 1,500 lb ÷ 5 in² = **300 psi**) | Ch. 13, "Brake Deboosters" (Figure 13-104) | Expecting pressure to stay equal — the debooster trades pressure for volume |
| Tire pressure vs temperature | ≈ **1% per 5 °F** of ambient change (50 °F swing → 10%) | Ch. 13, "Inflation" (Phoenix–Vail example) | Checking pressure hot, or ignoring a big ambient change between departure and arrival |
| Loaded vs unloaded pressure | Up to **4%** difference (160 psi tire → 6.4 psi low unloaded) | Ch. 13, "Inflation" | Servicing to the book figure on jacks and flying overinflated — or the reverse |
| New-tire stretch | **5–10%** pressure loss in the first 12 h unloaded is normal; then **< 5% per day** | Ch. 13, "Tubeless Tires" (mounting) | Condemning a new tire for its normal stretch loss — or accepting a continuing leak |
| Door-latch roller clearance (example installation) | **1/8 ± 3/32 in** | Ch. 13, "Adjusting Landing Gear Latches" | Treating one aircraft's example dimension as a universal value |
| Side-brace over-centre (example gear) | **.22 ± .03 in**; down-lock spring **40–60 lb** by spring scale | Ch. 13, "Drag and Side Brace Adjustment" | Adjusting over-centre by feel instead of measurement + the free-fall proof |
| Strut service valves | AN6287-1: valve 3,000 psi, **core 2,000 psi** · MS28889-1: **5,000 psi**, no core | Ch. 13, "Shock Strut Operation" (Figure 13-24) | Assuming the core is rated with the valve — it is the weak part |
| Carbon vs steel brakes | ≈ **40% lighter**; ≈ **50% higher** temperature capability; **20–50%** longer life | Ch. 13, "Carbon Brakes" | Quoting the weight saving without the temperature and life figures that justify the cost |
| Anti-skid hand-back | Automatic anti-skid works down to ≈ **20 mph**, then manual braking | Ch. 13, "System Operation" (Anti-Skid) | Expecting anti-skid protection at taxi speed |
| Steering compensator pressure | **100 psi** held in the steering cylinders (chapter system) | Ch. 13, "Large Aircraft" (steering) | Reading the compensator as a pressure source rather than a keep-alive that also enables steering damping |

---

## 4 · Summary — the sheet on one screen

- The gear carries the whole aircraft on the ground and absorbs the landing: by spreading the load in time (spring gear) or by converting it to heat (the oleo strut — the only true shock absorber here).
- Tricycle gear wins because the CG sits ahead of the mains: hard braking without nosing over, visibility, no ground loop. Tail-draggers put the mains ahead of the CG; tandem gear frees the wings to flex.
- Inside the oleo: fluid below, gas above, a tapered metering pin in the orifice metering the fight between them; a recoil valve snubs the rebound; torque links keep the piston honest; the instruction plate governs servicing.
- Retraction is a locked geometry problem — trunnion to pivot, drag brace over-centre to hold — sequenced so doors and gear never fight, with free-fall or manual backup when hydraulics fail, and a squat switch that makes ground retraction impossible.
- Steering is follow-up hydraulics on big aircraft, pedal linkage on small ones; shimmy is killed by forcing fluid through a restriction (piston or vane damper), or by rubber friction in the non-hydraulic type.
- Wheels are two-piece because tires got too stiff for one piece; the inboard half drives the brake and carries the fusible plug that deflates the tire before heat can explode it. Axle-nut torque fails bearings in both directions.
- Brakes are friction turning motion into heat: single disc (floating disc or floating caliper), multiple disc, segmented rotor for heat, carbon for weight and temperature. The adjusting pin is both the self-adjuster and the wear gauge.
- Actuation climbs a ladder — independent master cylinders (mind the compensating port), boosted, then full power brakes with metering valves, fuses, deboosters and a nitrogen accumulator for the emergency stop.
- Anti-skid holds each wheel at maximum deceleration short of a skid, protects the touchdown and the locked wheel, and hands back to the pilot at about 20 mph.
- Tires are classified by type/size system, ply *rating* (not ply count) and bias vs radial; they live or die by inflation — measured loaded, cold, with a calibrated gauge, corrected 1% per 5 °F — and by the discipline of marking damage before deflation.

## 5 · Application & exam traps

- **"Absorbed by the tire"** — the tire takes only a small share. In an oleo strut the landing energy is absorbed by **oil forced through an orifice** (turned into heat) while the **compressed gas is the spring**. Any option giving the job to a coil spring or to the torque links is wrong.
- **Torque links do not absorb, steer or lock.** They align the piston with the cylinder and retain it at full extension. Steering turns the strut around them; locks and braces hold the gear down.
- **The squat switch rule is about strut extension, not weight switches on the panel:** the gear control cannot go UP until the strut is at **full extension** — which only happens with the weight off the gear.
- **Emergency extension never means "more pressure".** The real methods are a backup hydraulic source, stored nitrogen blow-down, manual/mechanical operation and free-fall. Over-pressurizing the failed main system is the invented option — and the dangerous one.
- **Shimmy has two addresses:** the damper itself (leakage, proper operation) and the **torque-link and damper bolts**, which wear loose under operational loads. Answers that send you to brakes, horns or main-wheel pressures miss both.
- **Towed past the steering limits = inspect the whole nose steering assembly**, stops included. "Limits are only guidance" is the trap; a broken stop sends the overload into structure and, on some types, the rudder system.
- **Centre tread wear = over-inflation; shoulder wear = under-inflation.** Side-to-side wear is alignment, not pressure. The pair of patterns is the chapter's and the AC's shared figure — do not swap them.
- **Discoloured brake discs = overheated brakes = replace** (the AC disposition the bank keys on); the workbook's full protocol adds removal, disassembly, new seals and hardness/warpage checks. "Clean and return to service" is never the answer for heat damage.
- **Axle nut: free rotation, no side play, no preload.** Both extremes destroy the bearing — over-tightening is not "safer". Where the procedure is two-step, seat at the higher torque, back off, finish at the lower, rotating the wheel while tightening.
- **Deflate completely before any wheel disassembly** — before tie bolts, before bead breaking, and never pull a valve core under pressure. The inflated wheel is stored energy; the chapter and the AC say it in the same words.
- **Bleeding direction follows the system:** master-cylinder brakes bleed top-down or bottom-up per the manual (Goodyear top down, to clear air from behind the piston); power brakes bleed **top down only**, so air can never be pushed into the main hydraulic system.
- **Back-up rings sit away from the pressure.** Reversed, the O-ring extrudes into the clearance and the seal fails — a favourite swapped-pair trap, like toe-in vs toe-out and bias (30°–60°) vs radial (90°) ply angles.

## 6 · Agency complements

- **Transport Canada (23.0):** the TC set in the bank (AF-230, draft conversions) tracks Chapter 13 for struts, torque links, safety switches and shimmy, and leans on AC 43.13-1B Chapter 9, Section 1 for its inspection-practice items (emergency methods, floats and skis, tire wear, wheel installation, disassembly safety) — every such item was confronted against the AC paragraph it cites. No TC-specific text displaces the workbook for this sheet.
- **FAA (AMA):** identical workbook scope. The FAA bank's own landing-gear set (`faa-airframe/05_landingGear.json`) is confronted in the FAA phase of the production plan, not in this wave.
- **ANAC (CEL.13):** the listing maps CEL.13 jointly to A09 and A10 (the ANAC set is a combined hydraulics/landing-gear file); its items are confronted in the ANAC phase, not in this wave.
- **EASA:** no complement claimed — Part-66 Appendix I has not been imported, so no EASA depth or badge is asserted (listing rule).

## 7 · References & traceability

- **Fonte workbook: FAA-H-8083-31B, Chapter 13, "Aircraft Landing Gear Systems"** — read in full for this sheet (gear types and arrangements · fixed and retractable gear · non-shock-absorbing gear · shock struts · strut operation, servicing and bleeding · alignment · support and retraction systems · emergency extension and safety devices · system maintenance, rigging and retraction test · nose wheel steering and shimmy dampers · wheels and wheel inspection · brakes and brake actuating systems · anti-skid and auto brakes · brake inspection, service and malfunctions · tires, tubes, mounting and handling).
- Declared confrontation co-source (not a teaching source): AC 43.13-1B Chapter 9, Section 1 — ¶9-1b, ¶9-4h, ¶9-5c, ¶9-6, ¶9-7b/e/f, ¶9-8a/b, ¶9-9a, ¶9-14g, ¶9-17, ¶9-21 — each verified verbatim in the confrontation report.
- Listing anchor: v2 listing §4.1 (A10, Class B, A/A/A · L2–3, TC Airframe 23.0 · FAA AMA · ANAC CEL.13) and §6.2 disposition table (31B Ch. 13 → A10, "Exame").
- Bank traceability: confrontation report `confronto-landing-gear.md` — 16 items confronted, proposed `sheetIds` per item.
- **Read the original in the Library: FAA-H-8083-31B, Chapter 13.**

**Three-review gate:** ① Technical fidelity — every teaching statement traced to Ch. 13 above; the flags (F-1/F-2/N-1/N-2) record exactly where the chapter ends and another register begins. ② Curricular — scope, depth A and badges match listing §4.1; EASA withheld per the listing rule. ③ Examiner — traps section built from the confronted bank's actual distractor patterns (oleo energy path, torque-link function, squat-switch rule, invented over-pressure method, wear-pattern pair, axle-nut extremes, deflate-first rule). **Gate: PASS WITH FLAGS** (F-1, F-2, N-1, N-2 as recorded).
