# EASA One · Module 5 — Module 12: 5.10 Fibre Optics

*Sub-module 5.10 carries data on light: fibre optics. Total internal reflection, the honest comparison with copper, the fibre-optic bus and its terminations, and the couplers and terminals of the aircraft's optical networks.*

---

## Lesson 12.1 — Light in a Thread of Glass: Total Internal Reflection

A **fibre-optic** cable guides light the way a pipe guides water, but the mechanism is reflection, not containment. The fibre has two glasses: a **core** of high refractive index and a **cladding** of lower index around it. Light launched into the core at a shallow enough angle strikes the core–cladding boundary and reflects completely — **total internal reflection** — bouncing its way down the fibre, round gentle bends, to the far end. Fibres come as **multimode** (a wide core, many light paths, shorter reaches) and **single-mode** (a core so fine that one path survives, for the longest, fastest links); aircraft installations favour robust multimode fibres of generous diameter, because the aircraft's links are short and its connectors must survive maintainers.

At the ends sit the converters: a transmitter (LED or laser diode) turning electrical data into light pulses, and a receiver (photodiode) turning light back into electricity. The data does not care that its middle journey was optical — the bus protocols of 5.4 ride unchanged — which is why fibre enters aircraft systems one link at a time, exactly where its advantages pay.

**On the ramp:** a fibre is not a wire that glows. It is a mirrored tunnel for light, and it fails like optics — dirt, scratches, tight bends — not like copper. Adjust your instincts at the connector face.

**Key terms:** *Optical fibre* — A glass (or plastic) filament that guides light along its length by total internal reflection. *Core and cladding* — The fibre's two glasses: the core carries the light; the lower-index cladding keeps it reflecting inside. *Total internal reflection* — The complete reflection of light at a boundary when it strikes from the higher-index side at a shallow enough angle. *Multimode / single-mode* — Fibre types: multimode carries many light paths in a wider core; single-mode carries one path in a fine core, for longer, faster links.

---

## Lesson 12.2 — Advantages and Disadvantages: Fibre versus Copper

The AMC1 demands the comparison honestly, both directions. **Fibre's advantages**: **immunity** — light in glass neither picks up electromagnetic interference nor radiates it, and carries no lightning current and no spark risk, which is why fibre is beloved in fuel-quantity and other intrinsically sensitive systems; **bandwidth** — a fibre carries orders of magnitude more data than a copper pair; **weight and size** — a fibre loom is a fraction of the copper it replaces; **isolation** — no ground loops, no galvanic path between boxes. **Fibre's disadvantages**: **fragility** — bend it too tightly and it breaks or leaks light; **termination difficulty** — ends must be cleaved, polished and aligned to micrometres; **dirt** — a dust speck that copper would ignore can blind a fibre face; **repair** — no twisting wires together at midnight: splicing is a workshop skill with workshop tools.

The balance explains the fleet: fibre where EMI, weight or bandwidth dominate (in-flight entertainment backbones, some fly-by-wire and sensor links, fuel systems), copper where robustness and field repair dominate. The trend is one-directional — each new type flies more light than the last — and the maintainer's fibre skills move with it from specialism to literacy.

**On the ramp:** fibre's immunity cuts both ways in troubleshooting: it will not pick up interference, and it will not forgive handling. When a fibre link fails, your suspects are faces, bends and breaks — not the electromagnetic weather.

**Key terms:** *Intrinsic safety (fibre)* — Fibre carries no electrical energy, so it cannot spark — valuable in fuel vapour environments. *Ground loop* — An unwanted current path through multiple ground connections — impossible on a fibre link, which has no conductive path. *Bend radius* — The minimum radius a fibre may be bent without loss or damage — a hard installation limit. *Splice* — A permanent joint between two fibres, made by fusion or mechanical alignment in workshop conditions.

---

## Lesson 12.3 — The Fibre-Optic Data Bus and Its Terminations

A **fibre-optic data bus** is a bus (5.4) whose medium is light: the same labelled words, the same protocols, carried between an optical transmitter and receiver instead of copper drivers. The physical craft is in the **terminations**: the fibre end is stripped, cleaved flat, polished, and held in a connector ferrule that aligns core to core with micrometre precision. Contamination is the standing enemy — the core of an aircraft multimode fibre is tens of micrometres across, and a fingerprint's oil film or a single dust grain at the face attenuates or scatters the light. Hence the liturgy: **inspect, clean, inspect again, cap** — microscope inspection of every face, approved cleaning materials only, dust caps on every disconnected end, always.

Loss is budgeted like money: the system has an **optical power budget** — transmitter output minus receiver sensitivity — spent on connectors, splices and bends along the way. The maintainer measures with an **optical power meter** and light source, link by link, and the budget tells whether the link as built can work. A link that 'should work' but does not is usually a budget spent on one filthy connector — findable in minutes with the meter, invisible to every other tool.

**On the ramp:** cap it the second it is disconnected — before you turn around, before you answer the question, before anything. Most fibre contamination is acquired in the ten seconds a face spends uncapped on a busy line.

**Key terms:** *Termination (fibre)* — The prepared end of a fibre — cleaved, polished and fitted with a connector — that aligns its core with the mating fibre or device. *Optical power budget* — The total loss a fibre link may accumulate (connectors, splices, bends) between transmitter output and receiver sensitivity and still work. *Optical power meter* — The instrument that measures light power in a fibre link, used with a light source for loss testing. *Ferrule* — The precision part of a fibre connector that holds and aligns the fibre's end.

---

## Lesson 12.4 — Couplers, Terminals and Aircraft Applications

Fibre networks borrow their topology from their copper cousins. A **coupler** splits or combines light — the star coupler at the centre of a passive optical network letting one transmitter reach many receivers, the optical analogue of 429's broadcast. In bus architectures modelled on 1553, the **control terminal** directs the conversation and **remote terminals** answer it, their optical interfaces replacing electrical ones. The roles are protocol roles; the light merely carries them — which is why the AMC1 lists couplers and terminals alongside the bus itself: the architecture survives the change of medium intact.

Applications in service: **in-flight entertainment and cabin networks** (bandwidth), **fly-by-wire and engine control links** on types that prize the EMI immunity, **fuel quantity** (intrinsic safety), **video and sensor links** (cameras, and increasingly, structural and engine monitoring), and the growing backbones of integrated modular avionics. Each application bought fibre for one of the advantages of the earlier lesson and accepted its handling discipline as the price — a discipline this sub-module exists to teach before the price is paid in scratched faces.

**Licence bridge:** this module teaches **sub-module 5.10, Fibre Optics**, of Appendix I to Part-66. Its official levels are: **Category A — not required (—); Category B3 — not required (—); Category B1 — level 1; Category B2 and B2L — level 2**. The Module 5 examination, under Appendix II, is: **Category A — 20 multiple-choice questions in 25 minutes; Category B1 — 40 in 50 minutes; Category B2 and B2L — 72 in 90 minutes; Category B3 — 20 in 25 minutes**, at a pass mark of **75 percent**, with **no essay questions**. The Module 5 bank on this site is preparation, not the examination; only a pass recorded through the competent authority's or a Part-147 organisation's examination counts toward the licence.

**On the ramp:** treat every fibre connector like a lens, because it is one. The maintainer who handles fibre like wiring will spend the fleet's optical budget one face at a time.

**Key terms:** *Coupler (optical)* — A device that splits light from one fibre into several, or combines several into one — the hub of a star optical network. *Control terminal / remote terminal* — The directing and responding roles of a command/response bus architecture, carried optically on a fibre bus. *Star topology* — A network layout in which all nodes connect to a central point — a coupler, in the optical case.

---

## Module 12 Glossary

| Term | Meaning |
|---|---|
| Optical fibre | A glass (or plastic) filament that guides light along its length by total internal reflection. |
| Core and cladding | The fibre's two glasses: the core carries the light; the lower-index cladding keeps it reflecting inside. |
| Total internal reflection | The complete reflection of light at a boundary when it strikes from the higher-index side at a shallow enough angle. |
| Multimode / single-mode | Fibre types: multimode carries many light paths in a wider core; single-mode carries one path in a fine core, for longer, faster links. |
| Intrinsic safety (fibre) | Fibre carries no electrical energy, so it cannot spark — valuable in fuel vapour environments. |
| Ground loop | An unwanted current path through multiple ground connections — impossible on a fibre link, which has no conductive path. |
| Bend radius | The minimum radius a fibre may be bent without loss or damage — a hard installation limit. |
| Splice | A permanent joint between two fibres, made by fusion or mechanical alignment in workshop conditions. |
| Termination (fibre) | The prepared end of a fibre — cleaved, polished and fitted with a connector — that aligns its core with the mating fibre or device. |
| Optical power budget | The total loss a fibre link may accumulate (connectors, splices, bends) between transmitter output and receiver sensitivity and still work. |
| Optical power meter | The instrument that measures light power in a fibre link, used with a light source for loss testing. |
| Ferrule | The precision part of a fibre connector that holds and aligns the fibre's end. |
| Coupler (optical) | A device that splits light from one fibre into several, or combines several into one — the hub of a star optical network. |
| Control terminal / remote terminal | The directing and responding roles of a command/response bus architecture, carried optically on a fibre bus. |
| Star topology | A network layout in which all nodes connect to a central point — a coupler, in the optical case. |
