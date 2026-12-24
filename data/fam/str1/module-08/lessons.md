# AME One · Structures — Module 8: Sheet Metal Structures

*Sheet metal is where the structures rating becomes manual: alloy and temper chosen, a flat pattern laid out, a bend formed to radius, a row of rivets driven and judged, and — when service has damaged the skin — a repair designed within the repair manual's limits and built to carry load again. This module teaches the working core of the sheet-metal shop: materials and forming, the mathematics of the bend, riveting practice, and the assessment and repair of damage, all under the rule that governs the trade — the approved data decides, the technician executes.*

---

## Lesson 8.1 — Sheet Metal: Materials, Forming and Layout

The structures shop works in thin material that carries enormous load, and the first skill is knowing exactly what is in your hands. Aircraft sheet is identified by **alloy** and **temper**, and both halves of the designation matter. The alloy states the metal's family and composition: in aluminium, the shop's staple, the 2000 series — **2024** above all — offers high strength for skins and structure, while the 7000 series, **7075** chief among them, reaches higher strength still for highly loaded parts, each family with its own corrosion behaviour and working character. Much aircraft sheet is **clad**: a strong alloy core rolled with a thin surface layer of pure aluminium that sacrifices itself to corrosion and protects the core — material the technician must treat gently, because deep scratches and aggressive sanding cut through the protection into the metal it guards. **Temper** completes the identity: the heat treatment and work hardening the sheet has received, stated in its designation suffix, which fixes its strength and — just as important at the bench — how it may be formed, and whether it may be bent at all without cracking.

Identification is a professional act, not a formality. Sheet is marked by its maker with alloy and temper along its length, and the shop stores, issues and cuts it by that marking. Material whose identity is lost is scrap, however sound it looks: a repair built from an unknown alloy or the wrong temper is a repair of unknown strength, and no inspector can release it. The same discipline extends to thickness, verified by measurement and not by eye, because the repair data's calculations assume the gauge they specify.

**Forming** is the shaping of flat sheet into the part: angles, channels, ribs, curved skins. Two physical facts govern it. Metal being bent **stretches** on the outside of the bend and **compresses** on the inside; it therefore has a minimum **bend radius** — a limit, set by the alloy, temper and thickness in the standard data, below which the outer fibres crack instead of flowing. And metal remembers: it springs back after forming, work-hardens as it is worked, and fatigues if it is bent and straightened repeatedly at the same line. Forming is done by hand, over form blocks, and by machine — the brake for straight bends, shrinkers and stretchers for curved flanges — but every tool obeys the same metallurgy. Closely allied is **grain direction**: sheet is rolled, and it bends more kindly across the grain than along it; layout plans bends, wherever the part allows, so the bend line crosses the grain, and tight bends along the grain are where cracks are born.

Before anything is formed, it is **laid out**. **Layout** transfers the part's shape to the flat sheet: dimensions from the drawing or the repair data, bend lines marked where the bends will fall, holes located, material allowed for the bends themselves — the subject of Lesson 8.2. The layout is drawn with scriber and rule on the sheet's surface (lightly, and never with a hard pencil whose graphite invites corrosion, nor with scratches deep enough to become stress risers in their own right), and it is checked before it is cut, because layout is the last stage at which an error costs nothing. Cutting, drilling and deburring follow: holes drilled cleanly and perpendicular, edges dressed free of nicks and burrs, because in thin structure every rough edge is a crack applying for permission to start.

Materials, forming and layout are one continuous judgement: what is this metal, what may be done to it, and where exactly will the work fall? The technician who answers those three questions from the data — alloy and temper from the marking, limits from the tables, dimensions from the drawing — has done the thinking the rest of the module's skills depend on. The brake and the rivet gun only execute what layout decided.

**On the ramp:** before you cut, say the material's full name out loud — alloy, temper, thickness — from its marking, and check the bend plan against the grain. If any part of that sentence is a guess, the sheet goes back to the rack until it is not.

**Key terms:** *Alloy* — a metal composed of a base metal and other elements added for strength or other properties; identified by a series number in aluminium. *Temper* — the heat treatment and work-hardening condition of a metal, stated in its designation, fixing strength and formability. *Clad sheet* — sheet with a strong alloy core and a thin pure-aluminium surface layer for corrosion protection. *Layout* — the transfer of a part's dimensions, bend lines and hole locations onto flat sheet before cutting and forming.

<img 

<img src="/figures/originals/v-block-fig4-149-str1-8-1.jpg" alt="V-block forming" width="720" loading="lazy" decoding="async">

*Figure — V-block forming — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 4-149 (U.S. Government work, public domain).*


<img src="/figures/originals/hammer-mallet-fig4-55-str1-8-1.jpg" alt="Hammer and mallet forming" width="720" loading="lazy" decoding="async">

*Figure — Hammer and mallet forming — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 4-55 (U.S. Government work, public domain).*


<img src="/figures/originals/shrink-forming-fig4-118-str1-8-1.jpg" alt="Shrink forming metal" width="720" loading="lazy" decoding="async">

*Figure — Shrink forming metal — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 4-118 (U.S. Government work, public domain).*


<img src="/figures/originals/stretch-forming-fig4-117-str1-8-1.jpg" alt="Stretch forming metal" width="720" loading="lazy" decoding="async">

*Figure — Stretch forming metal — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 4-117 (U.S. Government work, public domain).*
src="/figures/originals/valve-spring-fig1-22-str1-8-1.jpg" alt="Stem keys forming a lock ring to hold valve spring retaining washers in place" width="720" loading="lazy" decoding="async">

*Figure — Stem keys forming a lock ring to hold valve spring retaining washers in place — the original figure from FAA-H-8083-32B, Aviation Maintenance Technician Handbook — Powerplant, Figure 1-22 (U.S. Government work, public domain).*

<img src="/figures/originals/joggle-blocks-fig4-163-str1-8-1.jpg" alt="Forming joggle using joggle blocks" width="720" loading="lazy" decoding="async">

*Figure — Forming joggle using joggle blocks — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 4-163 (U.S. Government work, public domain).*


---

## Lesson 8.2 — Bending: Bend Allowance, Setback and Radius

A bent part is a flat pattern plus mathematics, and the mathematics exists to answer one question: how much flat material does the bend consume? Get it wrong and the part is scrap — flanges too short to rivet, holes landing in the bend, a channel that will not fit its bay. This lesson teaches the geometry of the bend as the shop uses it; the numbers for any real job come from the standard charts and the repair data, but the concepts below are what the charts are built from.

Start with the anatomy. When sheet bends, the outer surface stretches and the inner surface compresses, and somewhere between them lies the **neutral axis** — the layer that neither stretches nor compresses, whose length through the bend is the true length of material the bend uses. The bend itself is defined by its **bend radius**, measured to the inside of the bend, its **bend angle**, and the material's thickness. The flat pattern is drawn not to the part's finished outline but to its **mold lines** — the lines where the outer surfaces of the two legs, extended, would meet at a sharp corner the real part does not have. Everything in bend calculation is the bookkeeping between the mold-line dimensions the drawing gives and the flat length the sheet must actually be.

The first correction is **setback**. The mold point — that imaginary sharp corner — is not where the bend begins. The bend begins at the **bend tangent line**, where the flat leg ends and the curve starts, and the distance from the mold point back to the tangent line is the setback: a function of the radius and thickness (for a right-angle bend, setback equals radius plus thickness). Mark the tangent lines wrong and every flange dimension downstream is wrong by the same error. The second correction is **bend allowance**: the length of material consumed by the curved portion itself, measured along the neutral axis — a function of the radius, the thickness, the bend angle and where the neutral axis sits within the thickness for that material and radius. Flat pattern length is then simply the sum of the flat legs, tangent line to tangent line, plus the bend allowance for each bend. The shop rarely derives this from first principles at the bench: standard **bend allowance charts**, published in the accepted data, tabulate the allowance per degree of bend for given radii and gauges, and the technician's skill is to use the right chart correctly, not to re-derive it.

On the machine, two more realities wait. **Springback**: the metal's elastic memory opens the bend slightly when the brake releases it, more in strong tempers and large radii, so the part is formed slightly past the target angle and checked against the drawing — by trial on scrap of the same material when the job justifies it, never by repeated re-bending of the finished part, which work-hardens and cracks the bend. And the **sight line**: the layout line, set one radius back from the tangent line, that the operator aligns with the brake's nose so the bend falls where the layout intended. A correct flat pattern bent on the wrong line is still a wrong part.

The discipline that binds the lesson is minimum radius. Every alloy and temper has a **minimum bend radius** for each thickness, tabulated in the standard data; bending tighter invites cracking on the outer fibres, sometimes visibly, sometimes as a latent crack the shop ships. Radius is therefore not an aesthetic choice and not negotiable against a tight installation: if the design radius is below the material's minimum, the answer is a different temper, a different material or an escalation to the data — never a harder push on the brake. Bend calculation is arithmetic, but bend judgement is airworthiness, and the examination expects the candidate to hold both.

**On the ramp:** prove the pattern before you commit the part: calculate the flat length, mark the tangent and sight lines, and form a test piece from scrap of the same alloy, temper and gauge. Two minutes of scrap is the cheapest inspection a bend will ever get.

**Key terms:** *Neutral axis* — the layer within a bend that neither stretches nor compresses; bend allowance is measured along it. *Setback* — the distance from the mold point to the bend tangent line, used to locate bends in the flat pattern. *Bend allowance* — the length of material consumed by the bend itself, measured along the neutral axis. *Minimum bend radius* — the smallest inside radius to which a material of given alloy, temper and thickness may be bent without cracking.

<img 

<img src="/figures/originals/neutral-axis-fig4-126-str1-8-2.jpg" alt="Neutral axis and stresses resulting from bending" width="720" loading="lazy" decoding="async">

*Figure — Neutral axis and stresses resulting from bending — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 4-126 (U.S. Government work, public domain).*


<img src="/figures/originals/bend-allowance-fig4-129-str1-8-2.jpg" alt="Bend allowance for bends less than 90°" width="720" loading="lazy" decoding="async">

*Figure — Bend allowance for bends less than 90° — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 4-129 (U.S. Government work, public domain).*


<img src="/figures/originals/bend-allowance-fig4-128-str1-8-2.jpg" alt="Bend allowance" width="720" loading="lazy" decoding="async">

*Figure — Bend allowance — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 4-128 (U.S. Government work, public domain).*


<img src="/figures/originals/bend-allowance-fig4-127-str1-8-2.jpg" alt="Bend allowance for a 90° bend" width="720" loading="lazy" decoding="async">

*Figure — Bend allowance for a 90° bend — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 4-127 (U.S. Government work, public domain).*
src="/figures/originals/bend-allowance-fig4-120-str1-8-2.jpg" alt="Bend allowance terminology" width="720" loading="lazy" decoding="async">

*Figure — Bend allowance terminology — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 4-120 (U.S. Government work, public domain).*


---

## Lesson 8.3 — Riveting Practice: Driving, Squeezing and Inspecting

The solid rivet is the structures shop's signature fastener: simple, light, inspectable, and entirely dependent on the hands that install it. This lesson covers the practice — how a rivet is set, by gun or by squeezer, and how the finished rivet is judged.


<img src="/figures/originals/rebites-fig4-97-str1-8-3.jpg" alt="Formed rivet heads, acceptable and defective: each defect has a cause and an action" width="720" loading="lazy" decoding="async">

*Figure — Formed rivet heads, acceptable and defective: each defect has a cause and an action — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 4-97 (U.S. Government work, public domain).*


A **solid rivet** is a shank with one manufactured head. It is inserted in a drilled, deburred hole, and the shank's protruding end is upset — formed — into a second head, the **shop head**, which clamps the sheets together. Two head styles dominate aircraft work: the **universal head** rivet, the general-purpose protruding head, and the **flush head** rivet, set into a countersink or dimple so the surface stays smooth where aerodynamics or appearance demand it. Rivets are specified by alloy, diameter and length, and length is a judgement in itself: the shank must protrude enough to form a full shop head — the standard practice figure is about one and a half diameters of protrusion — without excess that folds over or work-hardens before it forms.

Two tools form the head. The **rivet gun and bucking bar** work as a team of two people or two hands: the gun, fitted with a rivet set shaped to the head, strikes the manufactured head while the **bucking bar** — a shaped mass of steel held against the protruding shank — absorbs the blows and forms the shop head on the far side. Gun work demands coordination: the bar must sit square and stay seated, pressure and trigger control must match the rivet size, and driver and bucker communicate — by agreed signals where the structure swallows their voices — because a bar that slips scars the sheet and a gun that walks off the head cuts it. The **squeeze riveter** replaces impact with a steady compressive force between two dies, one on each head. Where access allows it, squeezing is the quieter, more consistent method: the heads form evenly, the sheet is undisturbed, and quality depends on setting the tool's stroke rather than on the rhythm of a hammer. Its limits are reach and capacity — deep or obstructed joints belong to the gun.

However it is formed, the rivet is then **inspected**, and inspection has criteria, not impressions. Standard practice judges the shop head by its dimensions: formed to roughly **one and a half diameters wide and half a diameter high**, centred on the shank, with the sheets drawn tightly together and no gap under either head. The defects have names and verdicts: a head cut or scarred by a slipped set; a head formed off-centre, leaning on one side of the shank; a head too flat, over-driven until the sheet around it is dished; a head too tall and narrow, under-driven, clamping nothing; cracks in the head, the mark of wrong alloy, wrong temper or abuse; and the sheet itself damaged — drill wander enlarging the hole, a smiley cut from the set, gaps showing the joint never closed. A defective rivet is not negotiated with. It is **drilled out** — carefully, on centre, without enlarging or elongating the hole — and replaced; and if the hole has suffered, the data decides whether an oversize rivet or a repair follows. Removal done badly converts one bad rivet into a damaged hole, which is a structural defect of a higher order.

Riveting is also planned before it is performed: **edge distance** — the rivet's distance from the sheet edge, conventionally about two diameters — and **pitch**, the spacing between rivets, conventionally about three diameters minimum, are set by the design and the repair data, because a rivet too close to an edge tears out and a row too closely pitched weakens the sheet it joins. The numbers on a real repair come from the SRM drawing, not from convention; convention is what lets the technician recognize when a drawing's figures make sense.

**On the ramp:** inspect your own rivets before anyone else does — head dimensions by eye and gauge, sheets closed, no damage around the hole. And drill out your mistakes immediately, while the hole is still the size the rivet left it. A bad rivet replaced costs a rivet; a bad rivet discovered at inspection costs the joint.

**Key terms:** *Solid rivet* — a fastener of a shank and one manufactured head, installed by upsetting the shank end into a shop head. *Shop head* — the head formed during installation on the protruding end of the rivet shank. *Bucking bar* — the shaped steel mass held against the shank to form the shop head under the rivet gun's blows. *Edge distance* — the distance from a rivet's centre to the edge of the sheet, conventionally about two rivet diameters.

<img src="/figures/originals/bucking-bars-fig4-83-str1-8-3.jpg" alt="Bucking bars" width="720" loading="lazy" decoding="async">

*Figure — Bucking bars — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 4-83 (U.S. Government work, public domain).*

<img src="/figures/originals/single-lap-fig4-5-str1-8-3.jpg" alt="Rivet hole spacing and edge distance for single-lap sheet splices" width="720" loading="lazy" decoding="async">

*Figure — Rivet hole spacing and edge distance for single-lap sheet splices — the original figure from FAA AC 43.13-1B, Acceptable Methods, Techniques, and Practices, Figure 4-5 (U.S. Government work, public domain).*


---

## Lesson 8.4 — Sheet Metal Repair: Damage Assessment and the Doubler

Structure in service gets damaged — dented by ground equipment, cracked by fatigue, thinned by corrosion, punctured by debris. The structures technician's repair work begins not with tools but with judgement: what is this damage, what does the data permit, and what repair restores the strength the part was designed with? This lesson teaches that sequence, and its classic product, the **doubler** repair.

**Damage assessment** starts with a clean, close look — Lesson 6.1's visual discipline applied to a defect. The damage is cleaned, paint around it removed as the data requires, and its full extent established: a dent measured for depth and diameter, a crack traced to its true ends (which are rarely its visible ends), corrosion probed to sound metal, because corrosion is always wider under the surface than it appears on it. The technician records the facts — type, dimensions, location, the structure involved — and then does the step that separates repair from improvisation: he takes those facts to the **structural repair manual**, the SRM, for that aircraft. The SRM classifies damage in its **allowable damage limits**: damage small enough to be dressed out and left in service, sometimes with a time limit; damage beyond those limits but within a published **repairable** scheme; and damage the manual does not cover, which is not the technician's to invent a repair for — it goes to the manufacturer or an approved engineering authority for an approved repair design. Working outside that classification, however skilled the metalwork, produces an unairworthy aeroplane with a shiny patch on it.

For a **crack**, the immediate standard act is to **stop-drill** its ends: a small hole drilled at each true tip of the crack, which blunts the sharp point where stress concentrates and arrests — temporarily — the crack's growth. Stop-drilling is first aid, not a repair: it buys time and prevents extension while the proper repair is prepared, and the crack must be verified at its tips first, since a stop hole drilled short of the true end leaves the crack alive beyond it. Whether a stop-drilled crack may fly, and for how long, is again the SRM's word, not the shop's custom.

The classic structural repair is the **doubler**: a patch plate, fitted over or in place of the damaged area, riveted around its perimeter so that the loads the damaged skin can no longer carry are picked up by the patch and returned to the sound structure beyond the damage. Its design follows principles the SRM's schemes embody. The damaged material is cut out to a clean, regular opening with generous corner radii — sharp corners in a cutout are new cracks waiting for load — or the damage is fully covered by the patch where the scheme allows. The doubler is of **compatible material**, alloy and temper suited to the parent structure, and of a thickness the scheme specifies — commonly equal to or greater than the skin it reinforces. Its **rivet pattern** — rows, pitch and edge distance — is sized to transfer the load gradually into the patch and back out, with enough rivets, properly spaced, between the damage and the patch's edge; the patch extends well beyond the damage in every direction, because load needs distance to change paths. Where the surface must stay smooth, the repair is made **flush**, the patch fitted into the cutout with a doubler behind it; where the scheme permits, an external patch is simpler and fully acceptable. The repair is finished as structure, not as metalwork alone: edges sealed and the whole repair **corrosion-protected** — surface treatment, primer and sealant as the data directs — because a repair that traps moisture against bare metal has scheduled the next defect, and the work is recorded in the aircraft's records with its data reference, so the next technician knows the repair exists and what approves it.

Every step of that sequence — assess, classify against the SRM, arrest, repair to a published scheme or escalate beyond it, protect, record — is the same argument this whole course has made in different materials: the technician's hands supply the skill, but the approved data supplies the design, the limits and the authority. A doubler is a piece of aluminium. A repair is a doubler the data stands behind.

**On the ramp:** on your next damage assessment, write the classification before you touch a tool: allowable, repairable per the SRM scheme you can cite, or beyond the manual and escalated. If you cannot complete that sentence, the repair has not started — only the metalwork has.

**Key terms:** *Structural repair manual (SRM)* — the manufacturer's approved manual classifying damage and publishing repair schemes for an aircraft's structure. *Allowable damage* — damage within published limits that may remain in service, dressed out, sometimes with a time limit. *Stop-drilling* — drilling a small hole at each true tip of a crack to blunt stress concentration and arrest its growth temporarily. *Doubler* — a patch plate riveted over or into damaged structure to restore the load path around the damage.

**Licence bridge:** this module, with Modules 6 and 7, serves the technical examinations for the **Structures (S)** rating set out in **TP 14038**, Transport Canada's *Study and Reference Guide — Aircraft Maintenance Engineer Technical Examinations*, where sheet metal work stands as its own examined topic for the structures candidate. The written examinations are passed at **70 percent**, and they examine the principles taught here — materials, bend geometry, riveting criteria and repair classification — not the figures of any one aeroplane. Keep the proportion straight: this course covers the whole subject so the technician understands the trade, the examination samples the published syllabus, and on the hangar floor the **SRM and the manufacturer's approved data** govern every real repair — its classification, its scheme, its materials and its limits. Learn the principles here; obey the manual out there.

## Module 8 Glossary

| Term | Meaning |
|---|---|
| Alloy | A metal of a base element combined with others for strength or other properties |
| Temper | The heat-treatment and work-hardening condition of a metal, fixing strength and formability |
| Clad sheet | Sheet with a strong alloy core and a thin pure-aluminium surface layer protecting against corrosion |
| Grain direction | The direction of rolling in sheet metal; bends are preferably made across the grain |
| Layout | Transferring a part's dimensions, bend lines and hole locations onto flat sheet |
| Neutral axis | The layer in a bend that neither stretches nor compresses; bend allowance is measured along it |
| Bend radius | The radius of the inside of a bend |
| Setback | The distance from the mold point to the bend tangent line |
| Bend allowance | The length of material consumed by the bend itself, along the neutral axis |
| Minimum bend radius | The smallest radius a given alloy, temper and thickness may be bent to without cracking |
| Springback | The partial opening of a bend when forming pressure is released, due to elastic memory |
| Solid rivet | A fastener with a shank and one manufactured head, upset in place to form a shop head |
| Shop head | The head formed on the rivet shank during installation |
| Bucking bar | The shaped steel mass held against a rivet shank to form the shop head under gun blows |
| Edge distance | The distance from a rivet's centre to the sheet edge, conventionally about two diameters |
| Doubler | A patch plate riveted over or into damaged structure to restore the load path |

<img src="/figures/originals/stop-drilling-fig7-93-str1-8-4.jpg" alt="Stop drilling of cracks" width="720" loading="lazy" decoding="async">

*Figure — Stop drilling of cracks — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 7-93 (U.S. Government work, public domain).*

<img src="/figures/originals/stop-drilling-fig4-170-str1-8-4.jpg" alt="Repair of cracks by stop-drilling" width="720" loading="lazy" decoding="async">

*Figure — Repair of cracks by stop-drilling — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 4-170 (U.S. Government work, public domain).*

<img src="/figures/originals/stresses-aircraft-fig4-1-str1-8-4.jpg" alt="Stresses in aircraft structures" width="720" loading="lazy" decoding="async">

*Figure — Stresses in aircraft structures — the original figure from FAA-H-8083-31B, Aviation Maintenance Technician Handbook — Airframe, Figure 4-1 (U.S. Government work, public domain).*
