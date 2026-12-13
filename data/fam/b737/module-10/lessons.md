# FAM One · B737 — Module 10: Pneumatics

*Familiarization level. This module teaches the 737NG pneumatic system the way a ramp and transit mechanic meets it: where the air comes from, how it is tamed before it travels, who uses it, and what its warnings mean. It is NOT a type course and it does NOT certify you on the type. The anchor variant is the 737NG.*

*Start-from-zero brief: bleed air is the aircraft's hot, pressurized breath. Engines make too much of it at the wrong pressure and temperature, the APU makes it on the ground, and a cart can lend it — so the system's real work is regulation: staging, pressure control, cooling and protection, before the air is allowed to condition the cabin, start engines and keep ice off the wing.*

---

## Lesson 10.1 — Bleed Sources: Engines, APU and Ground Cart

The pneumatic manifold can be fed from **three sources: either engine's bleed system, the APU bleed system, or a ground pneumatic cart** connected at the pneumatic ground connector. Engine bleed is tapped from the **high pressure compressor at two stages — a lower stage for normal running and a higher stage that supports the supply when engine speed is low** and lower-stage pressure falls away. A **check valve at the lower-stage port** stops higher-stage air from flowing backwards into it.

The **APU is the normal ground source**: with no engines running, its bleed feeds the **air conditioning packs** and provides the air to **start an engine**. The ground cart does the same jobs when the APU is unavailable — which is why the manifold, not the source, is the system's centre: any source can serve any user once the valves are set.

**On the ramp:** know which source is live before you work around the aircraft. A manifold fed by a cart or the APU is a pressurized, hot system even with both engines silent — "engines off" does not mean "pneumatics safe".

**Key terms:** *Bleed air* — hot compressed air tapped from a compressor. *Manifold* — the duct system distributing bleed air to the users. *Ground connector* — the coupling where a pneumatic cart joins the manifold. *Check valve* — a one-way valve preventing reverse flow between stages.

---

## Lesson 10.2 — Bleed Architecture and Regulation

Raw compressor bleed is unusable as it comes: its pressure swings with engine speed and it is far too hot. Each engine's bleed is therefore governed before it enters the manifold. The **bleed air regulator (BAR)** drives the **pressure regulating and shutoff valve (PRSOV)**, which **holds the delivered pressure at its regulated value and closes to shut the engine's bleed off entirely**. Upstream, the **high stage regulator and high stage valve** bring the higher-stage port in when the lower stage cannot hold pressure, and downstream the **precooler** — an air-to-air heat exchanger bathed in fan air, metered by its own control valve — **brings the bleed temperature down to its controlled value**.

The manifold itself is built as **two sides, left and right, joined by the bleed air isolation valve**. With the valve closed, each engine feeds its own side; with it **open, one source can feed both sides** — the configuration behind crossbleed starting (Lesson 10.3) and single-source operation. Protection watches over the whole arrangement: **bleed trip sensors** stand guard against overtemperature and overpressure (Lesson 10.4).

**On the ramp:** most pneumatic defects are regulation defects — a valve not staging, a regulator not holding, a precooler not cooling. The architecture tells you where to look: source, staging, pressure, temperature, in that order along the duct.

**Key terms:** *BAR* — bleed air regulator, controlling the PRSOV. *PRSOV* — pressure regulating and shutoff valve. *High stage valve* — admits higher-stage air at low engine speed. *Precooler* — fan-air heat exchanger cooling the bleed. *Isolation valve* — the bridge between the manifold's two sides.

---

## Lesson 10.3 — Pneumatic Users and Priorities

The user list is short, and every user is a reason the system exists. The **air conditioning packs** are the large continuous user in flight and on the ground. The **engine starters** are the large intermittent user: starting consumes so much air that the packs are normally off for a start, so the starter gets what it needs. **Wing anti-ice** heats the inner wing leading edges in flight. Behind them work the quiet users: **hydraulic reservoir pressurisation**, keeping the pumps positively fed, and **potable water tank pressurisation**, pushing water to galleys and lavatories.

Priority shows itself in the configurations. A **crossbleed start** — bleed from a running engine, across the **open isolation valve**, to the other engine's starter — is the system's party trick, and it only works because the manifold was built in two halves with a bridge. When a source is lost, the same bridge lets the remaining source carry both sides, at reduced capacity: users are shed by configuration and procedure, not by the air deciding for itself.

**On the ramp:** if a start is planned on APU or crossbleed air, the pneumatic configuration is part of the start brief — which source, which valves, packs off. A starter that turns slowly is often a pneumatic story before it is a starter story.

**Key terms:** *Pack* — air conditioning unit, the main continuous bleed user. *Crossbleed start* — starting an engine with the other engine's bleed via the isolation valve. *Wing anti-ice* — bleed heating of the inner wing leading edges. *Reservoir pressurisation* — air pressure keeping hydraulic fluid feeding its pumps.

---

## Lesson 10.4 — Indications and Abnormal Logic

The crew's picture is simple and sufficient: a **dual duct pressure indicator** showing the pressure in each side of the manifold, the bleed switch positions, and the warning lights the protection logic drives. **BLEED TRIP OFF** is the headline: the **trip sensors have detected an overtemperature or overpressure, and the PRSOV has been closed**, taking that engine's bleed off line. The trip is a protection success, not a nuisance — and a reset is only attempted once the condition has had a chance to clear.

The **DUAL BLEED light** guards a configuration, not a component: it lights when **APU bleed is feeding the manifold while an engine bleed path is also open** — the normal picture during an APU-fed engine start, but a configuration that carries a **thrust restriction while it lasts**, because APU air must never be pushed back toward the APU. Reading the system is then plain logic: **one duct pressure at zero with the isolation valve closed means that side has lost its own source** — off, tripped or failed — and the gauges localise the defect before a single panel is opened.

**On the ramp:** report pneumatic warnings with the configuration attached — which sources were on, what the duct pressures read, which side tripped. "A light came on" starts nobody's troubleshooting; the configuration is half the diagnosis.

**Key terms:** *Duct pressure* — pressure shown for each side of the manifold. *Bleed trip* — automatic PRSOV closure on overtemperature or overpressure. *Dual bleed* — APU bleed and an engine bleed path open together; thrust-restricted. *Trip reset* — the guarded attempt to restore a tripped bleed after the cause clears.

---

## Lesson 10.5 — Pneumatic Safety and Servicing

Bleed air injures in two ways at once: it is **hot enough to burn and pressurized enough to cut**, and a pinhole leak is invisible and silent at ramp noise levels. So the first rule is absolute: **never search for a duct leak by running a bare hand along the duct**. Leaks are found from indications and **overheat warnings for the zone** — a hot-air leak announces itself as an overheat, and the response **isolates the affected bleed** to starve it — supported by careful visual inspection of ducting, insulation and clamps.

Ground work follows the same respect. Connecting a **ground cart** is joining a live system: **communicate with the flight deck first, connect at the ground connector, and know which of the aircraft's own sources are open** before cart air is applied. Duct bays and the areas around the precooler and manifold are treated as hot and pressurized whenever any source — engine, APU or cart — is live.

**On the ramp:** the pneumatic system's dangers are quiet ones — no noise, no motion, just heat and pressure in a duct. The transit habit is: sources known, warnings read with their configuration, leaks hunted by indication and eye, never by touch.

**Key terms:** *Overheat warning* — zone warning triggered by escaping hot bleed air. *Ground cart* — external pneumatic supply unit. *Isolation (of a leak)* — closing the affected bleed source to starve a leak. *Duct bay* — the compartments carrying the bleed ducting.

---

## Licence bridge — Module 10

ATA 36 in the licence syllabus is built on the skeleton drilled here: multiple bleed sources feeding a common manifold, staged compressor offtakes, pressure regulation and shutoff at the source, precooling, an isolation valve between manifold halves, and trip protection against overtemperature and overpressure. The 737NG's component names — BAR, PRSOV, precooler, dual bleed — are type colour on that universal pneumatic architecture.

## Module 10 Glossary (entry layer)

| Term | Meaning |
|---|---|
| Bleed air | Hot, pressurized air tapped from an engine or APU compressor |
| Manifold | The duct system carrying bleed air to its users |
| PRSOV | Pressure regulating and shutoff valve at each engine bleed source |
| BAR | Bleed air regulator driving the PRSOV |
| High stage valve | Admits higher-stage compressor air when lower-stage pressure is low |
| Check valve | Prevents higher-stage air flowing back into the lower-stage port |
| Precooler | Fan-air heat exchanger bringing bleed temperature to its controlled value |
| Isolation valve | Valve joining or separating the left and right sides of the manifold |
| Crossbleed start | Engine start using the other engine's bleed through the isolation valve |
| Bleed trip | Automatic closure of the PRSOV on overtemperature or overpressure |
| Dual bleed | APU bleed in the manifold together with an open engine bleed path; thrust-restricted |
| Duct pressure | Indicated pressure in each side of the manifold |
| Ground cart | External unit supplying pneumatic air at the ground connector |
