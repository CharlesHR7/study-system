# Deep dive — EASA orders A350-900 flight-control software upgrade over alpha-protection weakness

Prototype content for the news "Deep dive" section (branch
`news-deep-dive-prototipo`, 19 Dec 2026). Original Hangar 101 writing.
Paste the text below the line into the admin "Deep dive" field of the
A350 post once Charles approves publishing.

---

## What happened

On 18 December 2026 EASA issued Airworthiness Directive 2026-0242,
effective 1 January 2027, for Airbus A350-941 aeroplanes (the standard
A350-900) that have not yet embodied Airbus modification 120338. The
directive requires operators to upgrade the Flight Control and Guidance
System (FCGS) software to the Avionics Batch 8 standard, which carries
FCGS version X15, within 11 months of the effective date.

Nothing failed in service. The weakness surfaced on the ground: while
Airbus was verifying and validating the new X15 software, desktop
simulations and pilot-in-the-loop simulator sessions showed that the
alpha protection on aircraft running earlier FCGS standards was not as
robust as it should be. EASA's concern is that, left uncorrected, the
condition could produce marginal longitudinal behaviour and, in the
worst case, contribute to a loss of control. The larger A350-1000
(A350-1041) is not listed in the applicability.

## The system: alpha protection

Alpha is the angle of attack — the angle between the wing and the
airflow meeting it. Lift grows with alpha up to a critical value;
beyond it, the wing stalls. That critical angle can be reached at any
speed and in any attitude, which is why modern aircraft measure angle
of attack directly with vanes on the forward fuselage instead of
trusting airspeed alone.

On Airbus fly-by-wire aircraft the pilot's sidestick does not move the
surfaces directly: it asks the flight-control computers for a response,
and in Normal Law the computers keep the aircraft inside a protected
envelope. High angle-of-attack protection is one of those envelope
protections. As alpha rises toward a threshold called alpha prot, the
control law changes character — sidestick deflection starts commanding
angle of attack rather than load factor, auto-trim stops, and the
aircraft will hold that alpha even if the stick is released. Push
further and alpha floor can command maximum thrust automatically;
alpha max, just short of the 1g stall, is the hard limit the computers
will not let the aircraft exceed in Normal Law. In plain terms: the
protection exists so that a startled or overloaded crew, pulling hard
at low speed, gets maximum usable lift instead of a stall.

All of that depends on software. The FCGS computers read the angle-of-
attack vanes and other air data, compute where the thresholds sit for
the current configuration and conditions, and shape the elevator and
stabiliser commands accordingly. If the computation is not robust —
if, in some corner of the envelope, the protection engages late,
weakly, or inconsistently — the guarantee the crew thinks they have is
thinner than the design intended.

## The weakness

That is what the X15 validation campaign found in the earlier software
standards: not a broken sensor or a failed computer, but a lack of
robustness in the alpha protection itself, revealed by simulation
before it ever showed up on a line flight. This is the system working
as intended at the programme level — new software is verified against
the old behaviour, differences are investigated, and a finding in the
simulator becomes a fleet action instead of an incident report. It is
also a reminder that in a fly-by-wire aircraft, a software standard is
as much a part of the type design as a spar or an actuator: changing
the version changes the aircraft.

## The fix

The AD makes the cure mandatory and time-bound. Within 11 months of
1 January 2027, affected A350-941s must be brought to the Avionics
Batch 8 software standard — the package introduced by Airbus Service
Bulletins A350-42-P023 (18 May 2026) and A350-42-P030 (17 July 2026),
which includes FCGS X15. Four concurrent service bulletins must be
embodied before or together with the upgrade (A350-27-P078,
A350-31-P064, A350-42-P022 and A350-46-P029), because avionics batches
are certified as a set: flight controls, indicating systems and
communications software have to match the tested combination. Once an
aircraft is upgraded, installing any FCGS software earlier than X15 is
prohibited — no downgrading back into the weak standard. A later
approved Batch 8 standard is acceptable provided every component
reaches at least the level the bulletin defines.

## What an AME should take from this

First, configuration control is airworthiness. On a modern aircraft
the software part number loaded in a computer is a controlled item:
verify the standard before and after every load, record it, and never
treat a downgrade as harmless — this AD explicitly forbids one.

Second, protections are only as good as their inputs. Alpha protection
lives on angle-of-attack vanes, air data and inertial references.
Vane damage, contamination, incorrect rigging or a mis-calibrated
sensor does not just light a warning; it can quietly erode the
envelope protection the crew is counting on. Treat those sensors with
the same respect as the computers they feed.

Third, read ADs for the story behind the task. This one asks for a
software load, but the reason — a robustness gap found in simulation,
in a protection that exists for the worst day of a crew's life — is
the part worth remembering. Knowing why the fleet is being changed is
what separates a technician who loads software from one who maintains
an aircraft.

Source: EASA Airworthiness Directive 2026-0242, issued 18 December
2026, effective 1 January 2027 (proposed as PAD 26-141, 18 November
2026); Airbus Service Bulletins A350-42-P023 and A350-42-P030.
