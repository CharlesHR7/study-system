// src/lib/fam/easaM11MediaParts/partF.ts
//
// Media das lições dos Módulos 20–22 do curso EASA Module 11
// (easa-m11) que ficam com diagrama: cada lição tem UM diagrama exacto
// desenhado pela casa a partir dos Key terms da própria lição.
// Em dúvida sobre direitos, a imagem não entra (regra da casa) — aqui
// são só diagramas de texto da casa, sem fontes externas.

import type { Hf1MediaEntry } from '../hf1Media';

export const PART_F: Record<string, Hf1MediaEntry> = {
  '20.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Integrated modular avionics",
          "lines": [
            "An architecture in which many avionics functions",
            "share common standardised computing modules."
          ]
        },
        {
          "title": "Partitioning",
          "lines": [
            "The guaranteed separation of applications in time",
            "and memory on a shared platform (ARINC 653 model)."
          ]
        },
        {
          "title": "Hosted function",
          "lines": [
            "An avionics application running on a shared IMA",
            "module."
          ]
        },
        {
          "title": "Line-replaceable module",
          "lines": [
            "A standardised module within an IMA cabinet,",
            "replaceable on the line."
          ]
        }
      ]
    }
  },
  '20.2': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Core system",
          "lines": [
            "The IMA cabinets of processing and I/O modules with",
            "their power and backplane."
          ]
        },
        {
          "title": "Remote data concentrator",
          "lines": [
            "A unit digitising signals near their source for",
            "transmission over the avionics network."
          ]
        },
        {
          "title": "Backplane",
          "lines": [
            "The cabinet structure carrying power and data",
            "between its modules."
          ]
        },
        {
          "title": "Configuration table",
          "lines": [
            "The loaded data defining which applications run on",
            "which IMA resources."
          ]
        }
      ]
    }
  },
  '20.3': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "AFDX (ARINC 664)",
          "lines": [
            "The deterministic switched Ethernet network standard",
            "of modern avionics."
          ]
        },
        {
          "title": "Virtual link",
          "lines": [
            "A guaranteed-bandwidth logical connection over the",
            "shared avionics network."
          ]
        },
        {
          "title": "End system",
          "lines": [
            "The network interface through which a unit or module",
            "joins the avionics network."
          ]
        },
        {
          "title": "Gateway",
          "lines": [
            "A unit translating data between different bus or",
            "network standards."
          ]
        }
      ]
    }
  },
  '20.4': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Hosted application fault",
          "lines": [
            "A fault isolated to one software function on a",
            "shared module."
          ]
        },
        {
          "title": "Common resource",
          "lines": [
            "A shared platform service — power, cooling, network",
            "— whose failure affects many functions."
          ]
        },
        {
          "title": "Module interchangeability",
          "lines": [
            "The property that a standard module can replace",
            "another of its type once configured."
          ]
        },
        {
          "title": "Rack (cabinet) condition",
          "lines": [
            "The physical state of the avionics cabinet: seating,",
            "locking, cooling and bonding."
          ]
        }
      ]
    }
  },
  '21.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Cabin intercommunication data system (CIDS)",
          "lines": [
            "The duplicated cabin system managing interphone, PA,",
            "signs, lighting logic and cabin fault reporting."
          ]
        },
        {
          "title": "Cabin network server",
          "lines": [
            "The server hosting entertainment content, cabin",
            "applications and configuration for the cabin",
            "network."
          ]
        },
        {
          "title": "Director (CIDS)",
          "lines": [
            "One of the duplicated control units of the cabin",
            "intercommunication data system."
          ]
        },
        {
          "title": "Passenger address",
          "lines": [
            "The system for crew announcements to the cabin."
          ]
        }
      ]
    }
  },
  '21.2': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "In-flight entertainment (IFE)",
          "lines": [
            "The cabin entertainment system of content, seat",
            "units, displays and streaming."
          ]
        },
        {
          "title": "Cabin mass memory",
          "lines": [
            "The storage serving cabin content and data, updated",
            "under configuration control."
          ]
        },
        {
          "title": "Departure information system",
          "lines": [
            "The system presenting gate and connection",
            "information to passengers."
          ]
        },
        {
          "title": "Fuel camera system",
          "lines": [
            "The camera installation allowing observation of the",
            "fuelling operation."
          ]
        }
      ]
    }
  },
  '21.3': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Door and slide management",
          "lines": [
            "The cabin system's monitoring and presentation of",
            "door and slide armed/closed states."
          ]
        },
        {
          "title": "Cabin video monitoring",
          "lines": [
            "The camera surveillance of cabin, cargo and",
            "flight-deck door areas."
          ]
        },
        {
          "title": "Flight-deck door surveillance",
          "lines": [
            "The camera system letting the crew identify a person",
            "requesting flight-deck entry."
          ]
        },
        {
          "title": "Waste tank camera",
          "lines": [
            "A camera installation monitoring the waste tank",
            "area."
          ]
        }
      ]
    }
  },
  '21.4': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Pattern (fault)",
          "lines": [
            "The distribution of a cabin fault — seat, row, zone,",
            "side or whole cabin — indicating its level in the",
            "system."
          ]
        },
        {
          "title": "Cabin fault report",
          "lines": [
            "The maintenance-system record of a cabin system",
            "fault from the CIDS or server."
          ]
        },
        {
          "title": "Seat electronic unit",
          "lines": [
            "The unit at a seat group serving its displays,",
            "lights and controls."
          ]
        },
        {
          "title": "Zone unit",
          "lines": [
            "A cabin network unit serving a row or zone of seats."
          ]
        }
      ]
    }
  },
  '22.1': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Information system (ATA 46)",
          "lines": [
            "The units storing, updating and retrieving the",
            "digital information traditionally provided on paper."
          ]
        },
        {
          "title": "Electronic library (ATA 46)",
          "lines": [
            "The digital collection of manuals and operational",
            "documents replacing the paper library."
          ]
        },
        {
          "title": "Data currency",
          "lines": [
            "The state of information being at its current",
            "version; staleness is a defect."
          ]
        },
        {
          "title": "Crew device",
          "lines": [
            "A portable or installed device hosting the crew's",
            "information applications."
          ]
        }
      ]
    }
  },
  '22.2': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "NOTAM",
          "lines": [
            "Notices to airmen: the time-critical aeronautical",
            "information on temporary changes and hazards."
          ]
        },
        {
          "title": "Operational performance",
          "lines": [
            "The data and applications for take-off and landing",
            "performance calculations."
          ]
        },
        {
          "title": "Effective date",
          "lines": [
            "The date from which a database or document version",
            "is valid."
          ]
        },
        {
          "title": "Update cycle",
          "lines": [
            "The scheduled rhythm at which a database or library",
            "is renewed."
          ]
        }
      ]
    }
  },
  '22.3': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Network domain",
          "lines": [
            "A segregated region of the aircraft's networks —",
            "flight-critical, operational or passenger —",
            "separated by design."
          ]
        },
        {
          "title": "ACARS",
          "lines": [
            "The digital data link system exchanging messages",
            "between aircraft and ground."
          ]
        },
        {
          "title": "Maintenance port",
          "lines": [
            "A controlled connection point for maintenance",
            "devices into the aircraft's systems."
          ]
        },
        {
          "title": "Segregation",
          "lines": [
            "The separation of network domains so a fault or",
            "intrusion cannot cross between them."
          ]
        }
      ]
    }
  },
  '22.4': {
    "kind": "diagram",
    "diagram": {
      "kind": "cols",
      "cols": [
        {
          "title": "Mass memory (information)",
          "lines": [
            "The storage holding the information system's library",
            "and databases."
          ]
        },
        {
          "title": "Checksum",
          "lines": [
            "A computed value verifying that stored or loaded",
            "data is complete and uncorrupted."
          ]
        },
        {
          "title": "Effectivity",
          "lines": [
            "The applicability of data or a part to a specific",
            "aircraft or operator."
          ]
        },
        {
          "title": "Atomic update",
          "lines": [
            "An update that replaces a version completely or not",
            "at all, never leaving a mixture of versions."
          ]
        },
        {
          "title": "Version page",
          "lines": [
            "The system's display of its loaded data versions for",
            "verification."
          ]
        }
      ]
    }
  }
};
