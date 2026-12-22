# EASA One · Module 5 — Module 13: 5.11 Electronic Displays

*Sub-module 5.11 is where the module becomes visible: electronic displays. The CRT that started it, the LED and LCD that replaced it, and the display unit as a system — brightness, failure behaviour, and the maintenance pages through which it talks back.*

---

## Lesson 13.1 — The Cathode Ray Tube: The First Glass

The **cathode ray tube (CRT)** brought glass to the cockpit first, and the syllabus keeps it because thousands still fly. An electron gun fires a beam at a phosphor-coated screen; deflection coils (or plates) steer the beam to paint the picture — either **raster** fashion, scanning line by line like a television, refreshing fast enough that the eye sees a steady image, or **stroke** fashion, drawing the symbols directly as lines. Colour CRTs use three guns and a shadow mask. The CRT's virtues were brightness, contrast and viewing angle; its costs are the syllabus's list of sorrows: **depth and weight** (the tube is a long glass bottle), **high voltages** (tens of kilovolts at the anode — a stored charge that survives power-off and commands respect), and **ageing** — phosphor burn-in of the symbols that never move, and fading guns.

Maintenance notes follow from the physics: never open a CRT unit's high-voltage areas without the discharge procedure; judge a tube by its symptoms — burn-in is history written on the phosphor, jitter is deflection or supply, a shrinking picture is high voltage sagging. The CRT is a valve-era device maintained with valve-era respect, inside a digital system.

**On the ramp:** a CRT holds its charge after power-off like a grudge. Discharge per the manual before your hands go anywhere near the anode cap — the tube does not know the aircraft is powered down.

**Key terms:** *Cathode ray tube (CRT)* — A display in which an electron beam paints an image on a phosphor screen, steered by deflection fields. *Raster scan* — Picture formation by scanning the beam in a fixed line pattern over the whole screen, refreshing continuously. *Phosphor* — The screen coating that emits light when struck by the electron beam; its colour and persistence characterise the display. *Burn-in* — Permanent phosphor damage from a static image — the ghost of symbols that never moved, visible on aged CRTs.

---

## Lesson 13.2 — LED and LCD: The Flat Panel Family

The **light-emitting diode** display builds its picture from LEDs — as discrete indicators, as seven-segment and dot-matrix characters, and in modern practice as the **backlight** and increasingly the pixels themselves. LEDs are efficient, fast, long-lived and readable, with colour set by their semiconductor material (Module 4). The **liquid crystal display (LCD)** works oppositely: its pixels emit nothing — liquid crystals twist under an electric field to block or pass light from a backlight through polarisers, each pixel a shutter. LCDs are thin, light and frugal with power, and their historic weaknesses — viewing angle, contrast in cold, response speed — have been engineered down generation by generation until the LCD (and its LED backlight) became the default cockpit display.

Between them sits the technology the fleet is retiring to: the active-matrix LCD of every modern EFIS/ECAM display unit — a glass sandwich of a million shutters, driven by the symbol generator's data over the buses of 5.4. Its failure vocabulary is its own: dead pixels and lines (the matrix), backlight ageing (the brightness), and the polariser's sun damage — each distinguishable at a glance by a maintainer who knows which layer failed.

**On the ramp:** name the layer before you name the part: pixels, backlight or polariser present differently, age differently and are priced differently. The display unit is three devices wearing one bezel.

**Key terms:** *Liquid crystal display (LCD)* — A display whose pixels are shutters: liquid crystals twist under a field to pass or block backlight through polarisers. *Backlight* — The light source behind an LCD (fluorescent in older units, LED in modern ones) that the pixels modulate. *Active matrix* — An LCD construction in which each pixel has its own transistor switch, giving the contrast and speed cockpit displays require. *LED display* — A display built from light-emitting diodes as pixels, segments or characters — efficient, fast and long-lived.

---

## Lesson 13.3 — Display Units in the System: Brightness, Dimming and Failure

A cockpit display unit is a system in a bezel: the panel, its **brightness control** — manual by the crew's knobs, automatic by a photocell that reads the flight deck's light and sets the panel to match, because a display perfect at noon is a torch at midnight — its cooling (conduction to the case, sometimes a fan, always a thermal design that the installation must respect), and its failure behaviours from 5.1: flag, blank, or revert. Modern units add **dimming curves** matched to night-vision requirements on some types, and bezel keys whose presses travel the buses as discretes and data.

The maintainer's display checks are functional poetry: brightness through its range without flicker or banding, photocell response with a shaded hand, colours true (a red warning that renders orange is a failed display, however crisp), and the reversion demonstrated, not assumed. Displays are the crew's only window into everything this module teaches; their standard is not 'working' but 'trustworthy at a glance in sunlight and in darkness'.

**On the ramp:** test a display at both ends of its world: full sunlight simulation and full dim. Most display complaints live at the extremes, and the bench's comfortable middle light hides them both.

**Key terms:** *Photocell (display)* — The light sensor by which a display unit automatically adjusts its brightness to ambient light. *Dimming* — The controlled reduction of display brightness for low-light operation, following a designed curve. *Bezel keys* — The keys around a display's frame whose selections are sent to the system as data.

---

## Lesson 13.4 — Reading Displays as a Maintainer: Pages, Tests and BITE

The display system talks back. Every modern installation offers **maintenance pages** — system status, BITE results, configuration and identification data (including the software part numbers of 5.13) — presented on the same glass the crew flies with, through the MCDU or the display controls. The maintainer's literacy is navigating them: which computer owns which page, how a fault message expands into its snapshot data, how a **display test** exercises pixels, colours and lamps in a known pattern that separates panel faults from data faults at a glance.

That separation is the sub-module's closing skill. A test pattern perfect on a display whose flight data is wrong acquits the panel and indicts the data chain — generator, bus, source (5.1–5.4). A test pattern defective acquits the data and indicts the glass. Two minutes with the test page thus do what an hour of box-swapping cannot: place the fault on the correct side of the bezel. The displays, uniquely in this module, are both the patient and the diagnostic instrument — learn their test pages first.

**Licence bridge:** this module teaches **sub-module 5.11, Electronic Displays**, of Appendix I to Part-66. Its official levels are: **Category A — level 1; Category B3 — level 1; Category B1 — level 2; Category B2 and B2L — level 2**. The Module 5 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 40 in 50 minutes; Category B2 and B2L — 72 in 90 minutes; Category B3 — 20 in 25 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 5 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** the display test page is the cheapest analyser in the avionics bay: panel or data, answered before any panel is opened or any LRU is pulled.

**Key terms:** *Maintenance page* — A display format presenting system status, BITE results and configuration data for maintenance use. *Display test* — A built-in pattern exercising a display's pixels, colours and functions to verify the panel itself. *MCDU* — The multipurpose control and display unit — the keyboard-and-screen terminal through which crew and maintainers converse with the aircraft's systems.

---

## Module 13 Glossary

| Term | Meaning |
|---|---|
| Cathode ray tube (CRT) | A display in which an electron beam paints an image on a phosphor screen, steered by deflection fields. |
| Raster scan | Picture formation by scanning the beam in a fixed line pattern over the whole screen, refreshing continuously. |
| Phosphor | The screen coating that emits light when struck by the electron beam; its colour and persistence characterise the display. |
| Burn-in | Permanent phosphor damage from a static image — the ghost of symbols that never moved, visible on aged CRTs. |
| Liquid crystal display (LCD) | A display whose pixels are shutters: liquid crystals twist under a field to pass or block backlight through polarisers. |
| Backlight | The light source behind an LCD (fluorescent in older units, LED in modern ones) that the pixels modulate. |
| Active matrix | An LCD construction in which each pixel has its own transistor switch, giving the contrast and speed cockpit displays require. |
| LED display | A display built from light-emitting diodes as pixels, segments or characters — efficient, fast and long-lived. |
| Photocell (display) | The light sensor by which a display unit automatically adjusts its brightness to ambient light. |
| Dimming | The controlled reduction of display brightness for low-light operation, following a designed curve. |
| Bezel keys | The keys around a display's frame whose selections are sent to the system as data. |
| Maintenance page | A display format presenting system status, BITE results and configuration data for maintenance use. |
| Display test | A built-in pattern exercising a display's pixels, colours and functions to verify the panel itself. |
| MCDU | The multipurpose control and display unit — the keyboard-and-screen terminal through which crew and maintainers converse with the aircraft's systems. |
