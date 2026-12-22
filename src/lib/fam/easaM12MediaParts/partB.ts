// src/lib/fam/easaM12MediaParts/partB.ts
//
// Media das lições dos Módulos 6–12 do curso EASA Module 12
// (easa-m12) que ficam com diagrama: cada lição tem UM diagrama exacto
// desenhado pela casa a partir dos Key terms da própria lição.
// Em dúvida sobre direitos, a imagem não entra (regra da casa) — aqui
// são só diagramas de texto da casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_B: Record<string, Hf1MediaEntry> = {
  '6.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Bleed air",
          "lines": [
            "Hot compressed air tapped from an engine compressor",
            "for heating, air conditioning and other air",
            "services."
          ]
        },
        {
          "title": "Ground cart",
          "lines": [
            "Ground equipment supplying conditioned or pneumatic",
            "air to the aircraft on the ground for servicing and",
            "testing."
          ]
        },
        {
          "title": "Air supply",
          "lines": [
            "The sources and ducting that furnish air for the",
            "helicopter's heating, cooling and ventilation."
          ]
        },
        {
          "title": "Bleed valve",
          "lines": [
            "The valve regulating extraction of bleed air from",
            "the engine and its delivery to the air system."
          ]
        }
      ]
    }
  },
  '6.2': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Vapour-cycle system",
          "lines": [
            "A refrigerant air-conditioning system: compressor,",
            "condenser, expansion device and evaporator",
            "circulating refrigerant to remove cabin heat."
          ]
        },
        {
          "title": "Air-cycle machine",
          "lines": [
            "Air-conditioning equipment that cools bleed air by",
            "expansion through a turbine."
          ]
        },
        {
          "title": "Condenser",
          "lines": [
            "The heat exchanger rejecting the refrigerant's heat",
            "to the outside air."
          ]
        },
        {
          "title": "Evaporator",
          "lines": [
            "The heat exchanger in which refrigerant absorbs heat",
            "from the cabin air."
          ]
        }
      ]
    }
  },
  '6.3': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Distribution system",
          "lines": [
            "The ducting, plenums and outlets delivering",
            "conditioned air to cabin, cockpit and windscreen."
          ]
        },
        {
          "title": "Temperature control",
          "lines": [
            "The sensors, selectors and mixing/control valves",
            "governing delivered air temperature."
          ]
        },
        {
          "title": "Mixing valve",
          "lines": [
            "A valve blending hot and cold air to achieve the",
            "selected delivery temperature."
          ]
        },
        {
          "title": "Flow control valve",
          "lines": [
            "A valve regulating the quantity of air admitted to",
            "the conditioning/distribution system."
          ]
        }
      ]
    }
  },
  '6.4': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Overheat protection",
          "lines": [
            "Sensing and shut-down devices that protect ducts,",
            "bays and heaters against excessive temperature."
          ]
        },
        {
          "title": "Thermal switch",
          "lines": [
            "A temperature-actuated switch that opens or closes a",
            "circuit at a set temperature, used in protection and",
            "control."
          ]
        },
        {
          "title": "Pressure relief",
          "lines": [
            "A device or regulation limiting air-system pressure",
            "to a safe maximum."
          ]
        },
        {
          "title": "Heater shut-off",
          "lines": [
            "The protective fuel/air shut-down of a combustion",
            "heater on overheat or malfunction."
          ]
        }
      ]
    }
  },
  '7.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Pitot-static system",
          "lines": [
            "The pressure-sensing system (pitot and static",
            "sources and lines) feeding altimeter, airspeed and",
            "vertical speed indicators."
          ]
        },
        {
          "title": "Vertical speed indicator",
          "lines": [
            "The instrument presenting rate of climb or descent",
            "from the rate of change of static pressure."
          ]
        },
        {
          "title": "Turn coordinator",
          "lines": [
            "A gyro instrument presenting rate of turn and roll",
            "information, with an inclinometer for balance."
          ]
        },
        {
          "title": "Remote-reading compass",
          "lines": [
            "A compass system in which a remote magnetic detector",
            "slaves a gyro-stabilised heading indicator."
          ]
        }
      ]
    }
  },
  '7.2': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "HUMS",
          "lines": [
            "Health and usage monitoring system: accelerometers,",
            "acquisition and recording that monitor vibration,",
            "health and usage of rotors, transmission and",
            "engines."
          ]
        },
        {
          "title": "Glass cockpit",
          "lines": [
            "A flight deck in which electronic displays replace",
            "mechanical instruments for flight, engine and",
            "systems information."
          ]
        },
        {
          "title": "Exceedance",
          "lines": [
            "A recorded excursion beyond a monitored limit",
            "(torque, temperature, vibration, rpm) retained by",
            "the monitoring system for maintenance action."
          ]
        },
        {
          "title": "Data acquisition unit",
          "lines": [
            "The HUMS/display-system unit collecting sensor",
            "inputs for indication, recording and download."
          ]
        }
      ]
    }
  },
  '7.3': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Autoflight (ATA 22)",
          "lines": [
            "Automatic flight control functions — stability",
            "augmentation, autopilot and flight director — fitted",
            "to the helicopter."
          ]
        },
        {
          "title": "ELT",
          "lines": [
            "Emergency locator transmitter: the beacon that",
            "transmits a distress signal after an accident or on",
            "activation."
          ]
        },
        {
          "title": "CVR",
          "lines": [
            "Cockpit voice recorder: the crash-protected recorder",
            "of flight-deck audio."
          ]
        },
        {
          "title": "Radio altimeter",
          "lines": [
            "The instrument measuring height above the surface",
            "directly by radio reflection — a primary height",
            "source in helicopter operations."
          ]
        }
      ]
    }
  },
  '7.4': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "BITE",
          "lines": [
            "Built-in test equipment: self-test and fault-history",
            "functions designed into a unit or system, read",
            "through its test provisions."
          ]
        },
        {
          "title": "Pitot-static test set",
          "lines": [
            "Ground equipment applying calibrated pressures to",
            "test and leak-check the pitot-static system and its",
            "instruments."
          ]
        },
        {
          "title": "ESD precautions",
          "lines": [
            "Electrostatic discharge protective measures (straps,",
            "mats, packaging) used when handling electronic units",
            "and cards."
          ]
        },
        {
          "title": "LRU",
          "lines": [
            "Line replaceable unit: a unit designed for removal",
            "and replacement on the line, repaired in the",
            "workshop."
          ]
        }
      ]
    }
  },
  '8.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Battery",
          "lines": [
            "The rechargeable store of electrical energy used for",
            "starting and essential backup power."
          ]
        },
        {
          "title": "Starter-generator",
          "lines": [
            "A DC machine performing both engine starting and DC",
            "generation duties on turbine helicopters."
          ]
        },
        {
          "title": "Voltage regulation",
          "lines": [
            "The control of generator output voltage to its",
            "specified value across load and speed."
          ]
        },
        {
          "title": "Loadmeter",
          "lines": [
            "An instrument showing a generator's output as a",
            "proportion of its rated capacity."
          ]
        }
      ]
    }
  },
  '8.2': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Emergency power",
          "lines": [
            "The power available after loss of main generation —",
            "principally the battery, with load shedding to",
            "extend its endurance."
          ]
        },
        {
          "title": "Circuit protection",
          "lines": [
            "Devices (breakers, fuses, electronic limiters) that",
            "disconnect a faulty circuit before damage spreads."
          ]
        },
        {
          "title": "Load shedding",
          "lines": [
            "The automatic or manual removal of non-essential",
            "loads to preserve essential power."
          ]
        },
        {
          "title": "Circuit breaker",
          "lines": [
            "A resettable protective device that opens a circuit",
            "on overcurrent."
          ]
        }
      ]
    }
  },
  '8.3': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Bus",
          "lines": [
            "A distribution point (busbar) from which a group of",
            "services is fed and protected."
          ]
        },
        {
          "title": "Inverter",
          "lines": [
            "A device converting DC to AC power."
          ]
        },
        {
          "title": "Transformer-rectifier unit (TRU)",
          "lines": [
            "A unit converting AC power to regulated DC for the",
            "DC buses."
          ]
        },
        {
          "title": "Bus tie",
          "lines": [
            "The connection allowing one source or bus to feed",
            "another bus, used in normal sharing and emergency",
            "reconfiguration."
          ]
        }
      ]
    }
  },
  '8.4': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "External power",
          "lines": [
            "Ground-supplied electrical power connected through",
            "the aircraft's external receptacle for ground",
            "operation of its systems."
          ]
        },
        {
          "title": "GPU",
          "lines": [
            "Ground power unit: the ground equipment supplying",
            "external electrical power."
          ]
        },
        {
          "title": "External power receptacle",
          "lines": [
            "The aircraft connector and associated",
            "contactor/interlocks through which ground power is",
            "accepted."
          ]
        },
        {
          "title": "Isolation",
          "lines": [
            "The deliberate disconnection or protection of a",
            "power source or circuit before work, proven and",
            "recorded."
          ]
        }
      ]
    }
  },
  '9.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Emergency equipment",
          "lines": [
            "The equipment required to be carried for use in",
            "emergencies — first aid, fire, location, flotation",
            "and survival items as the operation requires."
          ]
        },
        {
          "title": "Configuration control",
          "lines": [
            "The discipline ensuring the aircraft's installed",
            "equipment matches its approved and required",
            "configuration."
          ]
        },
        {
          "title": "Serviceability (equipment)",
          "lines": [
            "The state of an item being present, functional, in",
            "date and correctly stowed."
          ]
        },
        {
          "title": "Survival equipment",
          "lines": [
            "Equipment carried to sustain occupants after a",
            "forced landing in the terrain overflown."
          ]
        }
      ]
    }
  },
  '9.2': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Harness",
          "lines": [
            "The multi-strap restraint (typically four or five",
            "point) securing an occupant to the seat."
          ]
        },
        {
          "title": "Inertia reel",
          "lines": [
            "The device allowing belt webbing to extend freely in",
            "normal use but locking under sudden deceleration."
          ]
        },
        {
          "title": "Rescue hoist",
          "lines": [
            "The powered winch installation for raising and",
            "lowering personnel outside the cabin, with cable,",
            "hook and emergency cut provisions."
          ]
        },
        {
          "title": "Cargo hook",
          "lines": [
            "The installation for carrying underslung external",
            "loads, with controlled and emergency release."
          ]
        }
      ]
    }
  },
  '9.3': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Emergency flotation system",
          "lines": [
            "Inflatable floats, their bottles and deployment",
            "mechanisms, keeping a ditched helicopter upright and",
            "afloat for evacuation."
          ]
        },
        {
          "title": "Cargo retention",
          "lines": [
            "The nets, straps, fittings and tie-downs restraining",
            "cargo and baggage to their rated loads."
          ]
        },
        {
          "title": "Tie-down point",
          "lines": [
            "A rated floor or structure fitting to which",
            "retention equipment is attached."
          ]
        },
        {
          "title": "Ditching",
          "lines": [
            "A controlled emergency landing on water."
          ]
        }
      ]
    }
  },
  '9.4': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Cabin furnishing",
          "lines": [
            "The seats, liners, trim and role equipment installed",
            "in the cabin to approved data."
          ]
        },
        {
          "title": "Flammability requirements",
          "lines": [
            "The material standards governing fire behaviour of",
            "cabin materials by zone."
          ]
        },
        {
          "title": "Role equipment",
          "lines": [
            "Interchangeable equipment fitted for a specific",
            "mission configuration (medevac, utility, SAR)."
          ]
        },
        {
          "title": "Installation data",
          "lines": [
            "The approved instructions defining how an item is",
            "fitted, attached and tested."
          ]
        }
      ]
    }
  },
  '10.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Fire detection loop",
          "lines": [
            "A continuous sensing element around a fire zone that",
            "detects overheat/fire along its length."
          ]
        },
        {
          "title": "Spot detector",
          "lines": [
            "A detector sensing temperature at a single defined",
            "point (thermal switch, bimetal unit)."
          ]
        },
        {
          "title": "Smoke detector",
          "lines": [
            "A sensor detecting smoke particles in a bay or",
            "compartment, by photoelectric or ionisation",
            "principle."
          ]
        },
        {
          "title": "Fire warning",
          "lines": [
            "The unambiguous crew alert (caption, bell, voice)",
            "generated by the detection system."
          ]
        }
      ]
    }
  },
  '10.2': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Extinguishing bottle",
          "lines": [
            "The pressure vessel storing the fire-extinguishing",
            "agent, discharged through its outlet by a fired",
            "cartridge."
          ]
        },
        {
          "title": "Squib",
          "lines": [
            "The electrically fired explosive cartridge that",
            "opens a bottle's discharge path."
          ]
        },
        {
          "title": "Fire handle",
          "lines": [
            "The guarded crew control that isolates an engine",
            "compartment (fuel, air, electrics) and controls",
            "extinguishing discharge."
          ]
        },
        {
          "title": "Discharge line",
          "lines": [
            "The pipework distributing agent from bottle to",
            "compartment nozzles."
          ]
        }
      ]
    }
  },
  '10.3': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Detection test",
          "lines": [
            "The test exercising the detection chain from",
            "simulated signal to warning, including fault states."
          ]
        },
        {
          "title": "Squib circuit test",
          "lines": [
            "The current-limited continuity test proving the",
            "firing circuit without discharging the bottle."
          ]
        },
        {
          "title": "Pyrotechnic safety",
          "lines": [
            "The prescribed precautions for work on explosive",
            "cartridges and charged bottles."
          ]
        },
        {
          "title": "MEL deferral",
          "lines": [
            "The controlled, time-limited operation with an",
            "inoperative item strictly as the Minimum Equipment",
            "List permits."
          ]
        }
      ]
    }
  },
  '10.4': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Portable extinguisher",
          "lines": [
            "A hand-held fire extinguisher carried at defined",
            "cockpit/cabin locations for first response."
          ]
        },
        {
          "title": "Seal (extinguisher)",
          "lines": [
            "The tamper seal showing the unit has not been",
            "discharged or partially used."
          ]
        },
        {
          "title": "Agent type",
          "lines": [
            "The extinguishing medium of a portable unit,",
            "approved for its location and intended fire classes."
          ]
        },
        {
          "title": "Inspection interval",
          "lines": [
            "The scheduled period at which a portable unit's",
            "condition and charge are verified."
          ]
        }
      ]
    }
  },
  '11.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Bladder cell",
          "lines": [
            "A flexible, crash-resistant fuel tank fitted into a",
            "structure bay."
          ]
        },
        {
          "title": "System layout",
          "lines": [
            "The arrangement of tanks, lines, pumps and valves by",
            "which fuel is stored and delivered."
          ]
        },
        {
          "title": "Sump",
          "lines": [
            "The low point of a tank or system where water and",
            "sediment collect and are drained/sampled."
          ]
        },
        {
          "title": "Crash-resistant tank",
          "lines": [
            "A tank installation designed to retain fuel in a",
            "survivable impact (bladders, frangible fittings,",
            "self-sealing features)."
          ]
        }
      ]
    }
  },
  '11.2': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Boost pump",
          "lines": [
            "A tank or line pump giving positive fuel pressure to",
            "the engine-driven pump, suppressing vapour",
            "formation."
          ]
        },
        {
          "title": "Shut-off valve",
          "lines": [
            "The valve isolating fuel supply, including the fire-",
            "operated engine fuel shut-off."
          ]
        },
        {
          "title": "Filter bypass",
          "lines": [
            "The relief path allowing fuel flow past a clogged",
            "filter, with warning — flow preserved at the price",
            "of cleanliness."
          ]
        },
        {
          "title": "Non-return valve",
          "lines": [
            "A valve permitting flow in one direction only,",
            "keeping lines primed and systems separated."
          ]
        }
      ]
    }
  },
  '11.3': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Vent system",
          "lines": [
            "The system keeping tank pressure near ambient during",
            "consumption and altitude/temperature change, with",
            "flame and siphon protection."
          ]
        },
        {
          "title": "Dumping (jettison)",
          "lines": [
            "The provision to discharge fuel in flight to reduce",
            "to a safe landing weight, where fitted."
          ]
        },
        {
          "title": "Cross-feed",
          "lines": [
            "The arrangement allowing an engine to be fed from a",
            "non-normal tank or tank group."
          ]
        },
        {
          "title": "Transfer",
          "lines": [
            "The movement of fuel between tanks, by pump or",
            "gravity, automatic or selected."
          ]
        }
      ]
    }
  },
  '11.4': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Quantity indication",
          "lines": [
            "The gauging of tank contents (float/capacitance",
            "systems), with defined accuracy and unusable-fuel",
            "allowances."
          ]
        },
        {
          "title": "Unusable fuel",
          "lines": [
            "The fuel remaining in the tanks that cannot be",
            "reliably delivered to the engines, excluded from",
            "usable contents."
          ]
        },
        {
          "title": "Low-level warning",
          "lines": [
            "The independent warning of critically low fuel in a",
            "tank or system."
          ]
        },
        {
          "title": "Bonding (refuelling)",
          "lines": [
            "The electrical connection of aircraft and refueller",
            "to equalise potential before fuel flows."
          ]
        }
      ]
    }
  },
  '12.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Hydraulic fluid",
          "lines": [
            "The specified liquid transmitting power in the",
            "system; types are not interchangeable or mixable."
          ]
        },
        {
          "title": "Reservoir",
          "lines": [
            "The store of hydraulic fluid feeding the pumps and",
            "receiving system returns, with quantity indication."
          ]
        },
        {
          "title": "Accumulator",
          "lines": [
            "A gas-charged vessel storing hydraulic pressure",
            "energy for smoothing, shock absorption and reserve",
            "duties."
          ]
        },
        {
          "title": "Precharge",
          "lines": [
            "The gas pressure set in an accumulator (without",
            "hydraulic pressure) to its specified value."
          ]
        }
      ]
    }
  },
  '12.2': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Engine-driven pump",
          "lines": [
            "The main hydraulic pump driven mechanically from the",
            "engine/transmission, turning with the rotor drive."
          ]
        },
        {
          "title": "Emergency pressure generation",
          "lines": [
            "The standby sources (second system, electric pump,",
            "accumulator) preserving control power after a",
            "failure."
          ]
        },
        {
          "title": "Clogging indicator",
          "lines": [
            "The device showing that a filter element is",
            "approaching or has reached its blockage limit."
          ]
        },
        {
          "title": "Relief valve",
          "lines": [
            "The valve limiting system pressure by returning",
            "fluid to reservoir at the set maximum."
          ]
        }
      ]
    }
  },
  '12.3': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Power distribution (hydraulic)",
          "lines": [
            "The routing of pressure from pumps to users through",
            "manifolds, valves and lines."
          ]
        },
        {
          "title": "Dual servo",
          "lines": [
            "A flight-control actuator powered by two independent",
            "hydraulic systems, so one loss leaves powered",
            "control."
          ]
        },
        {
          "title": "Low-pressure warning",
          "lines": [
            "The caution generated when a system's pressure falls",
            "below its safe threshold."
          ]
        },
        {
          "title": "Isolation valve",
          "lines": [
            "A valve separating a system or branch for failure",
            "containment or maintenance."
          ]
        }
      ]
    }
  },
  '12.4': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Contamination control",
          "lines": [
            "The servicing discipline keeping foreign particles",
            "out of the hydraulic system (sealed fluid, filtered",
            "filling, capped lines)."
          ]
        },
        {
          "title": "Injection injury",
          "lines": [
            "The surgical emergency caused by high-pressure fluid",
            "penetrating skin at a leak."
          ]
        },
        {
          "title": "Bleeding (hydraulic)",
          "lines": [
            "Removing air from the system after disturbance so",
            "actuation is firm and correct."
          ]
        },
        {
          "title": "Depressurisation",
          "lines": [
            "The prescribed removal of hydraulic and accumulator",
            "pressure before opening the system."
          ]
        }
      ]
    }
  }
};
