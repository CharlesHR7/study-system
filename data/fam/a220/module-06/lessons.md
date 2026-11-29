# FAM One · A220 — Module 6: Fuel & Inerting

*Familiarization level. Fuel is the system you will touch on almost every turnaround: you will check its quantity, watch it being loaded, and work panels while a truck is connected. This module covers where the fuel lives, how it is measured and moved, how refuelling and defuelling work at the panel, the safety rules that surround every fuel task — and the inerting system that quietly makes the tanks safer by filling their empty space with nitrogen-enriched air.*

---

## Lesson 6.1 — Fuel System From Zero: Tank Layout

Start from zero. An aircraft fuel system has one primary job: **to keep a continuous supply of fuel flowing to the engines and the APU, at the right rate and pressure, in every normal operating condition**. To do that it must store fuel, protect the tanks, feed the engines, move fuel between tanks, and tell the crew exactly how much is on board. On the A220 those jobs are divided into subsystems: **storage, venting, refuel/defuel, engine feed, APU feed, transfer, and quantity indication**.

**Where the fuel lives.** There are **three tanks**, and all of them are **integral tanks** — the tank is not a bag or a box inside the structure; the sealed wing and fuselage structure *is* the tank:

- **Left main tank** — inside the outer wing box of the left wing
- **Right main tank** — inside the outer wing box of the right wing
- **Center tank** — the center wing section, extending into the inboard wing box of both wings

You met the sizes in Module 1: the center tank is by far the biggest (about **14,190 L** on the CS100, against about **3,807 L in each wing**). In usable weight terms (CS100): each main tank about **3,070 kg**, the center tank about **11,480 kg**, total about **17,630 kg** of fuel.

**The smaller spaces inside the layout** — these names appear on panels, synoptics and snag reports, so learn what each one is for:

- **Surge tanks** — one outboard of each main tank. They catch fuel that sloshes or expands outward and are the tanks' connection to the outside air through the vent system (next paragraphs).
- **Collector tanks** — small tanks that hold the fuel actually used to **feed the engine and the APU**. The feed pumps live here, so the engines are always fed from a small, always-full pocket even while the main tank's fuel moves around in manoeuvres.
- **Dry bays** — one above each engine strut, inside the main tanks. A dry bay holds **no fuel**: if a main tank is ruptured near the engine, the dry bay keeps fuel from spilling onto the engine.

**The tanks must breathe.** Fuel leaves the tanks in flight and air must replace it, or the pressure difference could damage the wing structure. The **vent system** keeps tank pressure near outside pressure: the surge tanks open to the outside through **vent scoops** (which keep a slight positive pressure in flight), vent lines connect the surge tanks to all the fuel tanks, and float valves keep fuel from blocking the vent lines. Two last lines of defence: **pressure-relief valves** protect the structure against excessive positive or negative pressure, and **flame arrestors** make sure a fire outside cannot travel into a tank through the vent system.

**On the ramp:** three tanks, center biggest; pumps feed from the collector tanks; the surge tanks at the wingtips are the tanks' breathing holes — which is why a vent scoop is never blocked, covered or ignored when it drips.

**Key terms:** *Integral tank* — tank formed by the sealed aircraft structure itself. *Ullage* — the space above the fuel inside a tank (you will need this word in Lesson 6.5). *Collector tank* — small tank from which the engines and APU are fed. *Dry bay* — fuel-free space above each engine strut. *Surge tank* — outboard tank that handles overflow and venting.

---

## Lesson 6.2 — Pumps and Quantity Indication

Fuel does not flow uphill by wishing. This lesson covers the pumps that move it to the engines, and the measurement system that tells everyone how much there is.

**Feeding the engines.** Each **collector tank** holds two pumps:

- An **engine feed ejector pump** — the normal feed pump. An ejector pump has no motor and no moving parts of its own: a jet of fuel from the engine-driven fuel pump (the *motive flow*) drags tank fuel along with it and delivers it to the engine. Simple, light, and very reliable.
- An **AC boost pump** — an electrically driven pump, there as the backup and the helper. If an ejector pump fails, **both AC boost pumps switch on**. The AC pumps also do the **crossfeed** job — feeding fuel to the opposite engine — and they are the pumps used to push fuel out during pressure defuelling (Lesson 6.3).

And if *both* the ejector and the AC boost pump fail on one side? The engine can still **suction-feed** — drawing fuel through the AC boost pump inlet by its own pump's suction. Last protection: an **engine feed shutoff valve** in each feed line closes off fuel to an engine in case of engine fire.

**Feeding the APU.** The APU is supplied from the **left engine fuel feed line**, normally pressurized by the **left AC boost pump** when the left engine is not running (the right AC pump can also feed it). Its shutoff valve opens when the APU is selected to START and closes at shutdown; in an emergency, the APU FIRE pushbutton closes it.

**Moving fuel between tanks** (the transfer system, in one paragraph): fuel normally moves **automatically from the center tank to the main tanks** through transfer ejector pumps and float valves. If the main tanks become imbalanced, the AC boost pump in the heavier tank feeds both engines until balance returns. There is also a **gravity crossflow** between the main tanks, controlled from the FUEL panel, that lets levels equalize by gravity. Manual transfers are set up from the flight deck.

**How quantity is measured.** The brain is the **fuel quantity computer (FQC)**, located in the **mid equipment bay**. It has **two identical channels** that back each other up. Its inputs come from **capacitance-type fuel probes** in each tank — probes whose electrical capacitance changes with fuel level — read through remote data concentrators (RDCs), together with fuel temperature sensors. From those signals the FQC works out the **quantity in each tank**, and it does much more than indicate: it **controls refuelling and defuelling**, controls fuel transfer, and generates crew alerts — including **low-fuel warnings** and **fuel imbalance** messages. The crew sees quantities and temperatures on **EICAS** and the **FUEL synoptic page**, and the same quantity information appears on the **refuel/defuel panel** when that panel is powered.

Day-to-day control of pumps and transfer is from the **FUEL panel** on the flight deck overhead panel.

**On the ramp:** when a quantity looks wrong, remember the chain — probes in the tank, RDCs, FQC, displays. And when the APU is running on the ground with engines off, it is drinking through the left AC boost pump: that pump running is normal, not a snag.

**Key terms:** *Ejector pump* — jet pump driven by a motive flow of fuel, no moving parts. *AC boost pump* — electrically driven fuel pump. *Crossfeed* — feeding an engine from the opposite side's tank. *FQC* — fuel quantity computer. *RDC* — remote data concentrator. *EICAS* — engine indication and crew alerting system.

---

## Lesson 6.3 — Refuel and Defuel: Panel Work

This is the lesson you will use most often. Almost every A220 refuelling is a **single-point pressure refuel**: one hose, one adapter, and a panel that distributes the fuel to the tanks.

**The hardware:**

- **Refuel adapter** — on the **right wing leading edge** (a left-wing adapter exists as an option). One connection point fuels the whole aircraft.
- **REFUEL/DEFUEL PANEL** — on the fuselage, near the **inboard right wing leading edge** (the refuel/defuel door on the belly/right side from your Module 1 servicing map). From here the operator selects tanks, sets quantities and starts and stops the operation. Individual tanks can be refuelled by selecting the appropriate tank switch on this panel.

**Automatic refuel — the normal mode.** The operator enters the **total fuel quantity required** on the panel. The **FQC** then runs the show: it opens and closes the **refuel shutoff valves** automatically so each tank receives the correct amount and the load is distributed correctly, and it stops each tank at its target. The panel displays the tank quantities as they rise.

**Manual refuel.** The FQC still operates the shutoff valves, but now it follows the **position of the refuel valve switches** on the panel: the operator watches each tank's quantity and selects that tank's refuel valve switch **closed when the required level is reached**. Manual mode means *you* are the automatic system — attention is not optional, because overfilling a tank pushes fuel toward the surge tanks and vents.

**Defuelling** — taking fuel off — works the other way:

- **Pressure defuel** is controlled manually at the refuel/defuel panel and works from **both main tanks**: the **defuel/transfer isolation valve** connects the engine feed manifold to the fueling manifold, and the main tank **AC boost pumps pump the fuel out** through the adapter.
- **Center tank fuel cannot be pressure-defuelled directly** — it must first be **transferred to the main tanks**.
- **Suction defuel** is the no-AC-power option: the ground equipment sucks the fuel out through the AC boost pumps with the isolation valve open. For the center tank there is a **manual defuel valve** that allows suction defuelling without transferring the fuel to the wings first.

**On the ramp:** right wing, one adapter, one panel. In automatic mode the FQC distributes and stops; in manual mode *you* stop each tank. For defuel, remember the center tank's rule: transfer first (pressure) or use its manual valve (suction).

**Key terms:** *Single-point pressure refuelling* — refuelling all tanks through one pressurized connection. *Refuel shutoff valve* — valve the FQC opens/closes to control fuel entering each tank. *Defuel/transfer isolation valve* — valve linking the engine feed manifold to the fueling manifold for defuel and manual transfer. *Preselect* — the target quantity entered on the refuel panel.

---

## Lesson 6.4 — Fuel Servicing Safety

Fuel work is routine, and that is exactly why it is dangerous: the hazards do not take days off. The manual's safety list for the fuel system is short — learn it word for word in meaning.

- **Ground the aircraft.** The aircraft must be **grounded at all times when working on the fuel system**, and grounded for refuelling (Module 1: ground points are on all three landing gear struts). Fuel flowing through a hose builds static electricity; bonding and grounding give that charge a safe path instead of a spark. The fuel truck/equipment is bonded to the aircraft as part of the same discipline — no bond, no fuel.
- **Watch clearances.** **Observe clearance under the wings and fuselage while refuelling.** Fuel, hoses, a truck, people and a rising fuel load (the wing settles as weight increases) share a small space — know where the truck is, where the hose runs, and never place yourself where a moving vehicle or a settling wing can trap you.
- **No HF radio, no weather radar during refuelling.** **Do not operate HF radios or the weather radar during refuelling operations.** Both radiate energy that has no place near fuel vapour and an open fueling operation.

**Fuel grade discipline.** The aircraft takes **jet fuel only** — the placard at the refuel panel says exactly that: **"JET FUEL ONLY"** (Module 1). Before any uplift, the grade on the truck and the delivery documentation must match what the aircraft requires; a wrong-grade uplift is a grounding defect, not a paperwork issue. If there is any doubt about what is in the truck, the refuel does not start.

**Spill awareness.** Fuel on the ground is a fire risk, an environmental incident and a slippery hazard at the same time:

- **Small drip or major spill — stop and report.** Stop the operation if fuel is escaping where it should not; a leak at the adapter, panel or vent during refuelling means the uplift pauses until it is understood.
- **Vent drips matter.** Fuel appearing at a surge tank vent during or after refuelling can mean overfill — report it, do not just wipe it.
- **Never ignore fuel smell or wetness** on the walkaround under wings and center section: tanks are integral, and a stain on the lower wing skin can be the first sign of a leak.
- Follow your operator's spill procedure and local airport rules for containment and notification — those steps are part of the job, not an overreaction.

**Personal basics that go with all of it:** no ignition sources near the operation, fuel-soaked clothing or rags handled as the fire risk they are, and fuel on skin washed off — jet fuel is not kind to skin.

**On the ramp:** grounded, bonded, correct grade confirmed, clearances watched, radios and radar silent — then fuel may move. Any spill, any doubt about grade, any missing bond: the operation stops.

---

## Lesson 6.5 — Why Inerting Exists

An "empty" fuel tank is not empty. It always holds some **unusable fuel** that the pumps cannot reach — and in hot conditions that fuel evaporates. The space above the fuel in the tank, the **ullage**, then contains a mixture of **air (with its oxygen) and fuel vapour**. Add any ignition source inside the tank, and that mixture can ignite. That is the whole problem inerting exists to solve.

This is not theory. The investigation that followed the **TWA Flight 800 accident in 1996** drove the FAA and the industry to find ways to reduce fuel tank flammability, and the result was the **fuel tank inerting system (FTIS)**. Regulations now require inerting systems on new aircraft entering production, and retrofit on aircraft already in service.

**The idea, in plain words:** you cannot easily remove the fuel vapour, and you cannot remove every possible ignition source — but you *can* remove the third side of the triangle: **oxygen**. If the ullage is filled with a gas that contains very little oxygen, the vapour cannot burn, ignition source or not.

**How the A220 does it.** The FTIS takes **engine or APU bleed air** (Module 5) and separates it, producing **nitrogen-enriched air (NEA)** — air with most of its oxygen removed. That NEA is fed continuously into the tanks, flooding the ullage and holding the **oxygen concentration at 12% or less** — below the level that supports combustion of the vapour. The tank is not filled with pure nitrogen from bottles; the aircraft *manufactures* its inert gas in flight, from bleed air it already has.

Two language points that will save you confusion in the manuals:

- The ATA chapter is titled **"Liquid Nitrogen"** — but there are **no nitrogen bottles or liquid nitrogen tanks** in this system. The training documentation uses "Liquid Nitrogen" and "Fuel Tank Inerting" for the *same* system, to match the maintenance publications. The nitrogen is made on board, as NEA gas.
- The word is **inerting**: making the tank atmosphere *inert* — unable to support burning.

**On the ramp:** inerting is invisible and automatic, but it explains hardware you will see — ducts running to the tanks, and air leaving the vents that is *not* normal air (next lesson's warning). A tank being inert is a tank whose empty space cannot burn.

**Key terms:** *FTIS* — fuel tank inerting system. *NEA* — nitrogen-enriched air. *Ullage* — the space above the fuel in a tank, containing air and vapour. *Flammability* — how easily a vapour/air mixture can ignite.

---

## Lesson 6.6 — The Inerting System on the Ramp

The FTIS runs **automatically** — there is no panel work for it in a transit. Your job is to know what the parts are, what the system protects, and the one warning that directly concerns anyone working around the aircraft.

**How NEA is made — the generation chain, in order:**

1. **Bleed air enters** from the bleed air manifold through an **inlet isolation valve (IIV)**. Together with a **temperature isolation valve (TIV)**, it protects the downstream equipment: both close if the air gets too hot.
2. **Ozone converter** — reduces the ozone level in the bleed air, because ozone attacks the heart of the system.
3. **Heat exchanger** — cools the bleed air to the temperature the separator needs. In flight it is cooled by **ram air**; on the ground and during approach, a **ground cooling fan** does the job when the controller commands it.
4. **Filter** — cleans the air; the separator's membranes are sensitive to air quality as well as to temperature and pressure.
5. **Air separation module (ASM)** — the heart of the system. Inside it, bundles of **hollow permeable membrane fibres** let oxygen pass out of the air stream faster than nitrogen, so what comes out one end is **nitrogen-enriched air (NEA)** — and the oxygen-rich waste air is discharged **overboard**.

The whole process is supervised by the **inerting control unit (ICU)**, which holds temperature and pressure within limits and monitors the **oxygen concentration** of the NEA output. If temperature, pressure or oxygen concentration goes out of limits, the controller **shuts the system down** — a degraded FTIS is a dispatch item, not a ramp repair.

**Distribution — NEA to the tanks.** The **nitrogen-enriched air distribution system (NEADS)** delivers NEA to **all the fuel tanks through a single entry point**, then through a network of pipes inside the tanks so the NEA floods the ullage and mixes with the tank air; it eventually leaves through the vent system. The distribution system has a second, protective job: **stopping fuel from flowing back into the FTIS**. Pipe routing minimizes the chance of fuel entering the lines, **check valves** add protection, and an **in-line flame arrestor** at the tank entry point reduces the chance of fire reaching the tanks. The design also ensures **hot bleed air can never reach the fuel tanks**. Maintenance ports in the distribution lines allow inspection and testing.

**The warning that concerns you directly:**

- **Nitrogen-enriched air can be harmful.** It cannot support breathing — that is the same property that stops it supporting burning. NEA leaves the tanks through the vent system, so **stay clear of the surge tank NACA vent scoops**: NEA may exit at those points. Never put your head or breathing zone at a vent outlet, and treat any work inside or at the opening of a fuel tank as the confined-space, breathing-hazard task the manual says it is — tank entry is never a transit job.

**On the ramp:** you will never switch the FTIS on or off, and there is nothing to service on a transit. Know the chain — bleed air in, ozone converter, heat exchanger, filter, ASM, NEA out to the tanks — respect the vent scoops, and report FTIS faults through the normal defect process: the system protects the aircraft quietly, and it only works if its faults are reported, not ignored.

**Key terms:** *ASM* — air separation module. *ICU* — inerting control unit. *IIV / TIV* — inlet isolation valve / temperature isolation valve. *NEADS* — nitrogen-enriched air distribution system. *NACA scoop* — flush vent inlet/outlet in the wing surface.

---

## Licence bridge

Fuel is one of the most heavily examined systems in the licence syllabus (ATA 28, with inerting at ATA 47): tank construction and venting, pump types and feed logic, quantity indication principles, refuel/defuel procedures and fuel safety are core knowledge for the M, E and S categories alike, and fuel handling discipline is assessed practically as well as on paper. This module's map — three integral tanks, ejector-plus-boost feed, FQC-controlled refuelling, and NEA inerting — is the foundation; licence study adds the schematics, limits and test procedures on top of it.

---

## Module 6 Glossary (entry layer)

| Term | Meaning |
|---|---|
| AC boost pump | Electrically driven fuel pump in each collector tank — backup feed, crossfeed and defuel pump |
| ASM | Air separation module — membrane unit that produces nitrogen-enriched air from bleed air |
| Collector tank | Small tank from which the engine and APU are fed; houses the feed pumps |
| Crossfeed | Feeding an engine with fuel from the opposite side's tank |
| Dry bay | Fuel-free space above each engine strut, protecting the engine if a tank ruptures |
| Ejector pump | Jet pump with no moving parts, driven by a motive flow of fuel — the normal engine feed pump |
| Flame arrestor | Device that stops flame travelling through a vent or distribution line |
| FQC | Fuel quantity computer — measures quantity, controls refuel/defuel and transfer, generates fuel alerts |
| FTIS | Fuel tank inerting system |
| ICU | Inerting control unit — controls and monitors the FTIS |
| Integral tank | Fuel tank formed by the sealed aircraft structure itself |
| NEA | Nitrogen-enriched air — air with most oxygen removed, used to inert the tanks |
| NEADS | Nitrogen-enriched air distribution system |
| RDC | Remote data concentrator — converts probe signals for the FQC |
| Surge tank | Outboard tank that collects overflow and connects the tanks to the vent system |
| Ullage | The space above the fuel inside a tank, containing air and fuel vapour |
