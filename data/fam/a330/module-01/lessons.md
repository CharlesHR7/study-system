# FAM One · A330 — Module 1: Electrical Power (ATA 24)

*Start from zero: an airliner makes its own electricity with engine-driven generators, backs it up with an APU generator and ground power, stores a last reserve in batteries, and — if the main buses are lost — keeps only the essential buses alive. This module refreshes that picture on the A330 and then goes hands-on with the one electrical servicing task the source teaches in full: IDG oil.*

*Source: A330-200 Freighter Technical Training Manual, ATA 24 (Line Mechanics Course, RR Trent 700).*

---

## Lesson 1.1 — The Normal Picture: A Split Bus System

In the normal configuration each engine generator feeds **its own** AC busbar independently — generator 1 feeds AC BUS 1, generator 2 feeds AC BUS 2. Airbus calls this a **split bus** arrangement: the two sides normally work in parallel independence, not tied together.

Because several sources can feed a bus, the system follows a fixed **supply priority** for each bus:

- **AC BUS 1:** GEN 1 first, then APU GEN, then EXT B, then EXT A, then GEN 2
- **AC BUS 2:** GEN 2 first, then EXT A, then APU GEN, then EXT B, then GEN 1

Read the logic, not just the list: a bus prefers its own engine generator, then a ground/APU source, and only last the other engine's generator. Note the external-power order is mirrored between the buses — EXT B ranks ahead of EXT A for bus 1, and EXT A ahead of EXT B for bus 2.

**On the ramp:** when you connect ground power or start the APU, you are not "adding power everywhere" — you are moving buses down a priority ladder the system already knows. Watch the bus indications, not your assumption.

**Key terms:** *IDG* — integrated drive generator, the engine-driven generator unit (constant-speed drive + generator). *EXT A / EXT B* — the two external (ground) power connections. *Split bus* — each main bus normally supplied independently by its own generator.

---

## Lesson 1.2 — Emergency Configuration: Losing Both Main AC Buses

If **both** AC BUS 1 and AC BUS 2 are lost, the emergency generator (EMER GEN, also called the CSM/G) starts **automatically**. The sequence takes about **7 to 10 seconds** — and the aircraft is not dark in the meantime: during those seconds the **batteries** supply the AC ESS BUS and the DC ESS BUS.

Once available, the EMER GEN supplies the AC ESS BUS directly and the DC ESS BUS **through the ESS TR** (essential transformer rectifier). It then keeps supplying the essential buses **until the end of the flight**.

**On the ramp:** an essential-bus-only aircraft is a deliberately reduced aircraft. Expect shed loads and dark non-essential systems — that is the design working, not a second failure to chase.

**Key terms:** *CSM/G* — constant speed motor/generator, the emergency generator. *ESS TR* — essential transformer rectifier, converts AC to DC for the DC essential bus. *AC ESS / DC ESS BUS* — the essential buses that stay alive in emergency configuration.

---

## Lesson 1.3 — Batteries Only: The Last Reserve

Fully charged batteries can carry the aircraft alone, in flight or on the ground, after a total loss of the normal sources.

- **In flight** (above 50 kt) fully charged batteries supply the aircraft for a **minimum of 30 minutes**. The batteries are connected **in parallel** and feed the DC ESS BUS directly and the AC ESS BUS **via the static inverter (STAT INV)**.
- **On the ground** the batteries feed the DC ESS BUS, the **DC BAT BUS** and the AC ESS BUS via the static inverter, and there is **complete discharge protection** for the batteries.
- In both cases the **AC ESS SHED and DC ESS SHED buses are shed** — the system deliberately drops those loads to stretch the battery endurance.

**On the ramp:** battery-only time is a countdown, not a condition. If you are working on a battery-powered aircraft, work efficiently, and remember the shed buses are off by design.

**Key terms:** *STAT INV* — static inverter, converts battery DC to AC for the AC essential bus. *Shed bus* — a bus deliberately disconnected to reduce load. *DC BAT BUS* — the bus fed directly from the batteries on ground.

---

## Lesson 1.4 — IDG Oil Level: Reading the Sight Glass Correctly

The IDG (one per engine generator) runs in oil, and its level is checked visually at the **sight glass** — but only after the oil system has been properly filled and settled:

- Before the check, if any oil-system component was replaced (filter, external component, drain plug), a **dry motoring is necessary first** for a leak check and to fill the external system.
- To get maximum filling of the external IDG oil system: **2 minutes of engine dry motoring**, or an engine start at minimum idle as the alternative.
- Then **wait five minutes** for a stable level before reading the sight glass.

Now read the bands — and note that temperature changes the answer:

- **After dry motoring (cold oil):** level inside the **green band** = no servicing needed. Below or above the green band = service it.
- **After an engine start (hot oil):** level inside the **green or yellow band** = no servicing needed. Below the green band or above the yellow band = service it.

**On the ramp:** the classic trap is reading the glass too early or judging hot oil by the cold rule. Motoring, five-minute wait, correct band for the oil state — in that order.

**Key terms:** *Dry motoring* — turning the engine with the starter without ignition/fuel, to circulate oil. *Sight glass* — the visual oil-level window on the IDG.

---

## Lesson 1.5 — IDG Servicing and the DPI: Filling Without Damaging Anything

Servicing follows the AMM, with warnings the source states plainly: beware **hot temperature and remaining oil pressure after engine stop**, wear proper safety protection, make sure **nobody can start the engines** (open, safety and tag the related circuit breakers), use **approved tooling and approved oil types and brands only**, use only **new oil cans**, and take care with solvents and water to prevent contamination. A **disconnected IDG must be troubleshot before any servicing**.

The filling sequence, in outline:

1. **Depressurize the IDG case** through the overflow drain valve — connect the overflow drain hose fitting into a container first (some oil can come out on connection), and never use hard metal objects such as screwdrivers on the valve: they can damage the overflow drain valve seat.
2. **Fill** through the pressure fill valve with **filtered oil**, respecting the maximum filling pressure, until the quantity collected from the overflow drain hose is above the minimum required.
3. **Remove the hoses in order:** disconnect the pressure fill hose; when only drops come out of the overflow drain hose, disconnect it too; **refit the dust caps** on their valves.
4. **Finish with an inspection:** re-check the oil level, and **reset the oil level sensor** by an action in the cockpit on the related generator pushbutton switch.

**The filter DPI.** The IDG oil filter has a **differential pressure indicator (DPI)**. The check is simple: make sure the **red DPI is not extended** — use a lamp or a mirror if you need a better view. If the red DPI **is** extended, the TSM governs: its alternate procedure allows a **DPI reset as an alternative to replacing the IDG**, with a **maximum of 3 resets**. At **each** reset you must also replace **both the oil filter and the IDG oil filter** elements covered by the task — and if, after a reset, the DPI does not extend again between two scheduled oil/filter changes, the reset count returns to zero.

**On the ramp:** an extended red DPI is information, not an invitation to push it back and forget it. Reset is a counted, conditional TSM procedure with filter changes attached — not a line shortcut.

**Licence bridge:** IDG servicing is the licence subjects of electrical generation and scheduled/unscheduled servicing meeting in one task — generation theory tells you why the IDG exists; servicing discipline (approved fluids, contamination control, tagging) is exactly what practical examinations assess.

## Module 1 Glossary (entry layer)

| Term | Meaning |
|---|---|
| AC BUS 1 / 2 | The two main alternating-current busbars |
| APU GEN | The auxiliary power unit generator |
| CSM/G (EMER GEN) | Constant speed motor/generator — the emergency generator |
| DPI | Differential pressure indicator on the IDG oil filter; red element extends when the filter is clogging |
| ESS TR | Essential transformer rectifier |
| EXT A / EXT B | External (ground) power connections A and B |
| IDG | Integrated drive generator |
| STAT INV | Static inverter — battery DC to AC essential bus |
| Shed | Deliberately disconnected (load shedding) to protect a limited source |
