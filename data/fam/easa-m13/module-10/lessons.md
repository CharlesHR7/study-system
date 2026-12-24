# EASA One · Module 13 — Module 10: 13.9 Lights (ATA 33)

*Sub-module 13.9 covers the aircraft's lighting at Level 3 — and, like 13.5, belongs to the B2L basic requirements. External lights by which the aircraft is seen and sees, internal lights by which it is worked and flown, and the emergency lighting that guides an evacuation in smoke and darkness: a small sub-module with a complete electrical system inside it.*

---

## Lesson 10.1 — External Lights: Being Seen and Seeing

External lighting divides by purpose. Lights to **be seen**: the **navigation lights** — red at the left wingtip, green at the right, white at the tail — whose geometry tells another crew the aircraft's orientation at a glance; the **anti-collision** pair, the red rotating/flashing **beacons** (on whenever engines run or the aircraft moves) and the high-intensity white **strobes** at the wingtips and tail that mark the aircraft in daylight haze and darkness alike. Lights to **see**: **landing lights** (fixed or retractable, now commonly LED), **taxi and runway turnoff lights**, **wing inspection lights** that let the crew check the wing's leading edge for ice at night, and the **logo lights** that illuminate the tail for the company's colours — and, usefully, for being identified.

The technology has changed the maintenance: incandescent and discharge lamps have given way to **LED** units with electronic drivers, longer lives and different failure signatures (a driver fault kills a string, not a filament), while the classic rules survive — a strobe's capacitor holds its charge after switch-off (the system bites the careless hand), lens condition and aiming are airworthiness items, and light switching logic (gear position, engine running, door state) is tested as a system, not lamp by lamp.

**On the ramp:** beacon on means the aircraft is alive — engines running or about to move. Ramp discipline reads the lights as the aircraft's own warning: treat a lit beacon as a running engine until proved otherwise.

**Key terms:** *Navigation lights* — The position lights: red (left/port), green (right/starboard), white (tail), showing the aircraft's orientation. *Anti-collision beacon* — The red flashing/rotating light(s) operated whenever the aircraft is powered, moving or engines are running. *Strobe lights* — High-intensity white flashing lights at wingtips/tail for conspicuity in flight. *Wing inspection light* — The light illuminating the wing leading edge so the crew can check for ice at night. *LED driver* — The electronic unit powering and controlling an LED light assembly, whose failure extinguishes a string of emitters.

---

## Lesson 10.2 — Internal Lights: Cockpit, Cabin and Cargo

Inside, lighting is layered. The **flight deck** combines integral instrument lighting, flood and dome lighting, storm lighting (the bright flood that saves night vision in lightning), map and glareshield lights — dimmable in groups, with the discipline that the deck's brightness is a night-vision system, not a comfort. The **cabin** layers general, reading (in the PSUs of 13.6), lavatory and galley work lights, with attendant-controlled scenes for boarding, cruise, night and meal service — today computed by the cabin system (13.21) through addressable light units. **Cargo and service compartments** carry their own loading lights, and every bay the mechanic opens at night has its service lighting on the same design logic.

The modern cabin light is a network node: LED units with addresses, controlled over the cabin data bus, reporting their health to the cabin system — which is why a 'lights' defect on a modern type is as likely to be a configuration or bus fault as a failed unit. Emergency-adjacent internal lighting — the lights that must survive on battery or emergency power — is specified here and delivered in the next lesson.

**On the ramp:** on the flight deck at night, lighting is an instrument. A failed dimming bus or a flood stuck bright is a visibility defect in the only cockpit the crew has.

**Key terms:** *Integral lighting* — Instrument and panel lighting built into the panels and controls themselves. *Storm light* — The bright flight-deck floodlight used in lightning to preserve the crew's adaptation and readability. *Cabin lighting scenes* — Pre-set cabin lighting states (boarding, cruise, night, service) commanded by the cabin system. *Addressable light unit* — A modern LED cabin light controlled and monitored individually over the cabin data bus. *Dome light* — The general flood lighting of the flight deck or compartment.

---

## Lesson 10.3 — Emergency Lighting: The Way Out in the Dark

When the cabin fills with smoke or the electrics die at the worst moment, **emergency lighting** is the system that still speaks. It is independent by design: **emergency light power supplies** with their own batteries charge from the aircraft and fire their loads on loss of normal power or on command — the **exit signs** and markers, the overwing and door area lights, the escape-path lighting at floor level (photoluminescent strips or electric floor-proximity lights that remain visible under smoke, because smoke rises and the way out is low), and the exterior emergency lights that illuminate the slides and the ground beside the exits.

The system is armed in flight (its switch's ARMED position is a departure-check item), self-testing at the panel, and maintained on its batteries' calendar like all survival equipment: a power supply whose battery has aged out is an emergency system that will light the cabin for minutes instead of the required duration. The lesson's rule is the sub-module's rule: emergency lighting is tested as a system — command, power loss, duration, coverage — because the night it is needed, it is needed whole.

**On the ramp:** floor-level escape path lighting exists because smoke takes the ceiling first. When you test it, crouch: judge the system from the height of the person crawling to the exit.

**Key terms:** *Emergency lighting* — The independent lighting system guiding evacuation: exit signs, area lights and floor-level escape path lighting. *Emergency power supply unit (EPSU)* — The battery-backed supply that charges from the aircraft and powers its emergency lights on power loss or command. *Escape path lighting* — Floor-level lighting (electric or photoluminescent) marking the route to the exits, visible below smoke. *Photoluminescent strip* — A light-storing material strip that glows after charging, marking escape paths without power. *Exit sign* — The illuminated sign marking each emergency exit, powered by the emergency lighting system.

---

## Lesson 10.4 — Light Control, Testing and the LED Generation

Control closes the sub-module. Switching is logical, not merely electrical: landing lights interlocked or advised with gear state on some types, beacons slaved to engine running and door logic, taxi lights that extinguish with gear retraction so they do not blind from the bays, cabin scenes commanded from attendant panels, and the flight deck's dimming architecture that keeps one failed rheostat from darkening a panel. **Testing** is built in where the system is electronic — the cabin system's light tests, the emergency system's self-test — and manual where it is not: the pre-flight external light check remains a walk-around item because no sensor sees a cracked lens.

<img src="/figures/originals/standard-taxi-fig1-22-easa-m13-10-4.jpg" alt="Standard taxi light signals" width="720" loading="lazy" decoding="async">

*Figure — Standard taxi light signals — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 1-22 (U.S. Government work, public domain).*


<img src="/figures/originals/pulse-echo-fig10-22-easa-m13-10-4.jpg" alt="Pulse-echo angle beam testing" width="720" loading="lazy" decoding="async">

*Figure — Pulse-echo angle beam testing — the original figure from FAA-H-8083-30B, Aviation Maintenance Technician Handbook — General, Figure 10-22 (U.S. Government work, public domain).*


<img src="/figures/originals/ultrasonic-testing-fig7-25-easa-m13-10-4.jpg" alt="Ultrasonic testing methods" width="720" loading="lazy" decoding="async">

*Figure — Ultrasonic testing methods — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 7-25 (U.S. Government work, public domain).*


The **LED generation** changed the failure book: no filaments to break, but drivers to fail, colour shift with age, and thermal management in sealed units; lives are counted in tens of thousands of hours, so lighting defects have moved from the lamp box to the data bus. Night-vision-compatible lighting on military and HEMS derivatives — lights that do not blind goggle users — completes the official list as a special case of the same discipline: the right light, of the right colour, in the right place, working on the worst night.

**On the ramp:** a walk-around at dusk with the lights on is worth a shelf of test equipment for this ATA: lenses, aiming, colour and symmetry are judged by the only calibrated sensor for them — your eyes.

**Key terms:** *Dimming bus* — The controlled supply varying flight-deck lighting brightness in groups. *Light test* — The built-in or panel test that exercises a lighting system to verify its units and logic. *NVG-compatible lighting* — Lighting designed not to degrade night-vision goggle performance, used on military/HEMS aircraft. *Lamp life (LED)* — The long rated life of LED units, whose failures are typically electronic (driver) rather than emitter wear. *Taxi light interlock* — The logic extinguishing taxi lights on gear retraction on types so equipped.

**Licence bridge:** Appendix I assigns **sub-module 13.9, Lights (ATA 33), Level 3 for Category B2 and Level 3 in the B2L basic requirements**. The Module 13 examination, under Appendix II to Part-66, is: **Category B2 — 188 multiple-choice questions in 235 minutes**; the B2L basic-requirements paper (sub-modules 13.1, 13.2, 13.5 and 13.9) is **32 questions in 40 minutes**, at a pass mark of **75 percent**, with **no essay questions**. Module 13 does not exist in the Category A, B1 or B3 tracks.


---

## Module 10 Glossary

| Term | Meaning |
|---|---|
| Navigation lights | The position lights: red (left/port), green (right/starboard), white (tail), showing the aircraft's orientation. |
| Anti-collision beacon | The red flashing/rotating light(s) operated whenever the aircraft is powered, moving or engines are running. |
| Strobe lights | High-intensity white flashing lights at wingtips/tail for conspicuity in flight. |
| Wing inspection light | The light illuminating the wing leading edge so the crew can check for ice at night. |
| LED driver | The electronic unit powering and controlling an LED light assembly, whose failure extinguishes a string of emitters. |
| Integral lighting | Instrument and panel lighting built into the panels and controls themselves. |
| Storm light | The bright flight-deck floodlight used in lightning to preserve the crew's adaptation and readability. |
| Cabin lighting scenes | Pre-set cabin lighting states (boarding, cruise, night, service) commanded by the cabin system. |
| Addressable light unit | A modern LED cabin light controlled and monitored individually over the cabin data bus. |
| Dome light | The general flood lighting of the flight deck or compartment. |
| Emergency lighting | The independent lighting system guiding evacuation: exit signs, area lights and floor-level escape path lighting. |
| Emergency power supply unit (EPSU) | The battery-backed supply that charges from the aircraft and powers its emergency lights on power loss or command. |
| Escape path lighting | Floor-level lighting (electric or photoluminescent) marking the route to the exits, visible below smoke. |
| Photoluminescent strip | A light-storing material strip that glows after charging, marking escape paths without power. |
| Exit sign | The illuminated sign marking each emergency exit, powered by the emergency lighting system. |
| Dimming bus | The controlled supply varying flight-deck lighting brightness in groups. |
| Light test | The built-in or panel test that exercises a lighting system to verify its units and logic. |
| NVG-compatible lighting | Lighting designed not to degrade night-vision goggle performance, used on military/HEMS aircraft. |
| Lamp life (LED) | The long rated life of LED units, whose failures are typically electronic (driver) rather than emitter wear. |
| Taxi light interlock | The logic extinguishing taxi lights on gear retraction on types so equipped. |
