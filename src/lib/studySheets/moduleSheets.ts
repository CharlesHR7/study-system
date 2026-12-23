// src/lib/studySheets/moduleSheets.ts
//
// Índice LEVE módulo → folhas desenhadas (gerado de sheets.json em
// 20/dez/2026, fase do interior): só id, títulos PT/EN e a contagem
// de questões ligadas de cada folha a cada módulo (bankLinks) — sem
// o conteúdo das folhas, para poder viver em componentes de cliente
// como o AdvancedEngine. Regenerar quando os bankLinks mudarem:
// derivar de src/lib/studySheets/sheets.json (campo bankLinks).

import { COMPASS_SHEETS } from '@/lib/compassSheetsIndex';
import { progressModule } from '@/lib/progress';
import { EASA_MODULE_SHEETS } from '@/lib/stitching/easaModuleSheets';

export type ModuleSheetLink = {
  sheetId: string;
  titlePt: string;
  titleEn: string;
  /** Questões do banco deste módulo ligadas à folha. */
  count: number;
};

/** Chave: `${deckLicense}:${deckModule}` — a chave do DECK no servidor
 * (a mesma de /api/study/deck), NÃO o par cru (licenseId, moduleId)
 * que a página do módulo passa ao AdvancedEngine. Os dois pares só
 * coincidem em parte das licenças: a página E de Standard Practices
 * passa moduleId "standard-practices-avionics" mas o deck é
 * "standard-practices"; a página REGS passa "regs"/"regs" mas o deck
 * é "regs"/"core"; Balloons passa "balloons"/"balloons" mas o deck é
 * "balloons"/"bregs". A tradução página → deck é a de
 * progressModule (lib/progress.ts) — a mesma que o motor já usa para
 * a chave do deck — e acontece em sheetIndexKey() abaixo, dentro de
 * sheetsForModule/ownSheetsForModule. Sem ela, a aba Curso destas
 * páginas mostrava "sem folhas" tendo-as registadas (auditoria de
 * cobertura, 21/dez/2026: E-SP 26 folhas, S-SP 16, REGS 5, BREGS 1
 * invisíveis). Guarda: scripts/test-module-sheets-keys.mjs. */
export const MODULE_SHEETS: Record<string, ModuleSheetLink[]> = {
  "anac-avi:avi": [
    { sheetId: "C10", titlePt: "Eletricidade básica", titleEn: "Basic Electricity", count: 2 },
    { sheetId: "C12", titlePt: "Inspeção, método e documentação", titleEn: "Inspection Workflow & Maintenance Documentation Method", count: 8 },
    { sheetId: "P05", titlePt: "Ignição e partida de motores alternativos", titleEn: "Engine Ignition & Starting (FAA Powerplant showcase)", count: 10 },
    { sheetId: "P10", titlePt: "Proteção contra fogo do motor", titleEn: "Engine Fire Protection", count: 3 },
    { sheetId: "V01", titlePt: "Instrumentos, pitot-estático, bússola e dados de ar", titleEn: "Instruments, Pitot-Static, Compass & Air Data", count: 39 },
    { sheetId: "V02", titlePt: "Comunicação e navegação: antenas, VOR, DME, ILS e GNSS", titleEn: "Communication & Navigation: Antennas, VOR, DME, ILS, GNSS", count: 19 },
    { sheetId: "V03", titlePt: "Vigilância e proteção: radar, transponder, TCAS, GPWS e rádio-altímetro", titleEn: "Surveillance & Protection: Radar, Transponder, TCAS, GPWS, Radio Altimeter", count: 7 },
    { sheetId: "V04", titlePt: "Ecrãs, EFIS, eletrónica digital e barramentos de dados", titleEn: "Displays, EFIS, Digital Electronics, Data Buses & Integration", count: 32 },
    { sheetId: "V07", titlePt: "Cablagem de aviónica, ligação à massa, blindagem, distribuição de energia e análise de carga", titleEn: "Avionics Wiring, Bonding, Shielding, Power Distribution & Load Analysis", count: 42 },
    { sheetId: "D-ANAC02", titlePt: "Terminologia PT-BR e exemplos métricos", titleEn: "ANAC PT-BR Terminology & Metric Worked Examples", count: 95 },
    { sheetId: "R-ANAC03", titlePt: "Inglês técnico por habilitação: uma língua, quatro profundidades", titleEn: "Technical English by MMA Track", count: 20 },
  ],
  "anac-basico:basico": [
    { sheetId: "C01", titlePt: "Matemática, física e conversões", titleEn: "Mathematics, Physics & Conversions", count: 13 },
    { sheetId: "C02", titlePt: "Desenhos, diagramas e estações", titleEn: "Drawings, Diagrams, Charts & Station Systems", count: 20 },
    { sheetId: "C03", titlePt: "Materiais e metalurgia", titleEn: "Aircraft Materials & Metallurgy", count: 20 },
    { sheetId: "C04", titlePt: "Hardware, torque e travamento", titleEn: "Hardware, Fasteners, Safetying & Torque", count: 4 },
    { sheetId: "C05", titlePt: "Linhas de fluido e conexões", titleEn: "Fluid Lines, Fittings, Hoses & Tubing", count: 19 },
    { sheetId: "C06", titlePt: "Corrosão", titleEn: "Corrosion", count: 25 },
    { sheetId: "C08", titlePt: "Ferramentas manuais e medição", titleEn: "Tools, Measuring Devices, Calibration & Tool Control", count: 12 },
    { sheetId: "C09", titlePt: "Peso e balanceamento", titleEn: "Weight & Balance", count: 18 },
    { sheetId: "C10", titlePt: "Eletricidade básica", titleEn: "Basic Electricity", count: 50 },
    { sheetId: "C11", titlePt: "Operações de solo, serviços e fogo", titleEn: "Ground Handling, Servicing, Fluids & Fire Safety", count: 28 },
    { sheetId: "C13", titlePt: "Aerodinâmica, atmosfera e esforços", titleEn: "Aerodynamics, Atmosphere, Loads & Stress/Strain", count: 29 },
    { sheetId: "C14", titlePt: "Fatores humanos", titleEn: "Human Factors", count: 15 },
    { sheetId: "A01", titlePt: "Estruturas da aeronave e caminho das cargas", titleEn: "Aircraft Structures, Load Paths, Construction & Damage Logic", count: 5 },
    { sheetId: "A03", titlePt: "Estruturas de madeira e entelagem", titleEn: "Wood, Fabric Covering, Dope & Finishing Materials", count: 2 },
    { sheetId: "A07", titlePt: "Comandos de voo e rigging", titleEn: "Flight Controls, Rigging, Symmetry & Surface Balance", count: 1 },
    { sheetId: "A11", titlePt: "Sistema de combustível da célula", titleEn: "Airframe Fuel: Storage, Distribution, Quantity & Safety", count: 7 },
    { sheetId: "D-ANAC02", titlePt: "Terminologia PT-BR e exemplos métricos", titleEn: "ANAC PT-BR Terminology & Metric Worked Examples", count: 66 },
    { sheetId: "R-ANAC01", titlePt: "RBAC 65: a licença de MMA e as suas três habilitações", titleEn: "RBAC 65: MMA Licensing, Ratings & Exam Frame", count: 20 },
    { sheetId: "R-ANAC02", titlePt: "Execução, organizações e registos (ANAC): três perguntas, três livros", titleEn: "ANAC Maintenance Execution, Organisations & Records Framework", count: 20 },
    { sheetId: "R-ANAC03", titlePt: "Inglês técnico por habilitação: uma língua, quatro profundidades", titleEn: "Technical English by MMA Track", count: 20 },
  ],
  "anac-cel:cel": [
    { sheetId: "A01", titlePt: "Estruturas da aeronave e caminho das cargas", titleEn: "Aircraft Structures, Load Paths, Construction & Damage Logic", count: 42 },
    { sheetId: "A02", titlePt: "Chapa metálica, rebites e cálculos de reparo", titleEn: "Sheet Metal, Riveted Joints & Metallic Repair Calculations", count: 52 },
    { sheetId: "A03", titlePt: "Estruturas de madeira e entelagem", titleEn: "Wood, Fabric Covering, Dope & Finishing Materials", count: 15 },
    { sheetId: "A04", titlePt: "Compósitos avançados e plásticos", titleEn: "Composites, Honeycomb, Thermoplastics & Transparencies", count: 39 },
    { sheetId: "A05", titlePt: "Soldadura, brasagem e reparo de tubos de aço", titleEn: "Welding & Tubular Structures", count: 35 },
    { sheetId: "A06", titlePt: "Pintura e acabamento", titleEn: "Painting, Coating & Finishing", count: 27 },
    { sheetId: "A07", titlePt: "Comandos de voo e rigging", titleEn: "Flight Controls, Rigging, Symmetry & Surface Balance", count: 28 },
    { sheetId: "A09", titlePt: "Hidráulica e pneumática", titleEn: "Hydraulics & Pneumatics", count: 19 },
    { sheetId: "A10", titlePt: "Trem de pouso, travões e pneus", titleEn: "Landing Gear, Oleo, Wheels, Tyres, Brakes & Steering", count: 25 },
    { sheetId: "A11", titlePt: "Sistema de combustível da célula", titleEn: "Airframe Fuel: Storage, Distribution, Quantity & Safety", count: 1 },
    { sheetId: "A12", titlePt: "Atmosfera de cabine: pressurização, ar condicionado e oxigénio", titleEn: "Cabin Atmosphere: Pressurization, Air Conditioning, Heating & Oxygen", count: 17 },
    { sheetId: "A13", titlePt: "Proteção contra gelo, chuva e fogo", titleEn: "Ice/Rain Protection & Airframe Fire Protection", count: 28 },
    { sheetId: "V01", titlePt: "Instrumentos, pitot-estático, bússola e dados de ar", titleEn: "Instruments, Pitot-Static, Compass & Air Data", count: 24 },
    { sheetId: "V02", titlePt: "Comunicação e navegação: antenas, VOR, DME, ILS e GNSS", titleEn: "Communication & Navigation: Antennas, VOR, DME, ILS, GNSS", count: 14 },
    { sheetId: "V06", titlePt: "Gravadores, ELT, BITE e isolamento de falhas", titleEn: "Recorders, ELT, BITE & Fault Isolation", count: 2 },
    { sheetId: "V07", titlePt: "Cablagem de aviónica, ligação à massa, blindagem, distribuição de energia e análise de carga", titleEn: "Avionics Wiring, Bonding, Shielding, Power Distribution & Load Analysis", count: 30 },
    { sheetId: "D-ANAC02", titlePt: "Terminologia PT-BR e exemplos métricos", titleEn: "ANAC PT-BR Terminology & Metric Worked Examples", count: 23 },
    { sheetId: "R-ANAC03", titlePt: "Inglês técnico por habilitação: uma língua, quatro profundidades", titleEn: "Technical English by MMA Track", count: 20 },
  ],
  "anac-gmp:gmp": [
    { sheetId: "P01", titlePt: "Motores alternativos — teoria e construção", titleEn: "Reciprocating Engines: Theory, Construction & Performance", count: 39 },
    { sheetId: "P02", titlePt: "Motores a turbina — ciclo, compressores e tipos", titleEn: "Turbine Engines: Cycle, Compressors, Spools & Engine Types", count: 33 },
    { sheetId: "P03", titlePt: "Admissão, escape, sobrealimentação e gelo no carburador", titleEn: "Induction, Exhaust, Supercharging, Turbocharging & Carb Ice", count: 31 },
    { sheetId: "P04", titlePt: "Combustível do motor, medição e controlo", titleEn: "Engine Fuel, Metering & Control", count: 49 },
    { sheetId: "P05", titlePt: "Ignição e partida de motores alternativos", titleEn: "Engine Ignition & Starting (FAA Powerplant showcase)", count: 62 },
    { sheetId: "P06", titlePt: "Lubrificação, arrefecimento, filtros e análise de óleo", titleEn: "Engine Lubrication, Cooling, Filters & Oil Analysis", count: 35 },
    { sheetId: "P08", titlePt: "Hélices e governo de velocidade constante", titleEn: "Propellers & Constant-Speed Governing", count: 41 },
    { sheetId: "P09", titlePt: "Inspeção, remoção, instalação e operação do motor", titleEn: "Engine Inspection, Removal, Installation & Operation", count: 79 },
    { sheetId: "D-ANAC02", titlePt: "Terminologia PT-BR e exemplos métricos", titleEn: "ANAC PT-BR Terminology & Metric Worked Examples", count: 23 },
    { sheetId: "R-ANAC03", titlePt: "Inglês técnico por habilitação: uma língua, quatro profundidades", titleEn: "Technical English by MMA Track", count: 20 },
  ],
  "balloons:bregs": [
    { sheetId: "R-TC05", titlePt: "Balões: um orçamento de ar quente, dentro da lei", titleEn: "Balloons/BREGS: Technical, Operations & Maintenance Frame", count: 40 },
  ],
  "e:rating-avionics": [
    { sheetId: "P05", titlePt: "Ignição e partida de motores alternativos", titleEn: "Engine Ignition & Starting (FAA Powerplant showcase)", count: 5 },
    { sheetId: "V01", titlePt: "Instrumentos, pitot-estático, bússola e dados de ar", titleEn: "Instruments, Pitot-Static, Compass & Air Data", count: 45 },
    { sheetId: "V02", titlePt: "Comunicação e navegação: antenas, VOR, DME, ILS e GNSS", titleEn: "Communication & Navigation: Antennas, VOR, DME, ILS, GNSS", count: 38 },
    { sheetId: "V03", titlePt: "Vigilância e proteção: radar, transponder, TCAS, GPWS e rádio-altímetro", titleEn: "Surveillance & Protection: Radar, Transponder, TCAS, GPWS, Radio Altimeter", count: 36 },
    { sheetId: "V04", titlePt: "Ecrãs, EFIS, eletrónica digital e barramentos de dados", titleEn: "Displays, EFIS, Digital Electronics, Data Buses & Integration", count: 16 },
    { sheetId: "V05", titlePt: "Voo automático, diretor de voo, FMS e aterragem automática", titleEn: "Autoflight, Flight Director, FMS & Autoland", count: 32 },
    { sheetId: "V06", titlePt: "Gravadores, ELT, BITE e isolamento de falhas", titleEn: "Recorders, ELT, BITE & Fault Isolation", count: 72 },
    { sheetId: "V07", titlePt: "Cablagem de aviónica, ligação à massa, blindagem, distribuição de energia e análise de carga", titleEn: "Avionics Wiring, Bonding, Shielding, Power Distribution & Load Analysis", count: 162 },
    { sheetId: "D-TC02", titlePt: "Eletricidade em profundidade E", titleEn: "TC-E Electrical Depth", count: 7 },
  ],
  "e:standard-practices": [
    { sheetId: "C02", titlePt: "Desenhos, diagramas e estações", titleEn: "Drawings, Diagrams, Charts & Station Systems", count: 16 },
    { sheetId: "C04", titlePt: "Hardware, torque e travamento", titleEn: "Hardware, Fasteners, Safetying & Torque", count: 6 },
    { sheetId: "C06", titlePt: "Corrosão", titleEn: "Corrosion", count: 10 },
    { sheetId: "C07", titlePt: "Inspeção e ensaios não destrutivos (NDT)", titleEn: "Inspection Methods & NDT: Capability and Blindness", count: 10 },
    { sheetId: "C08", titlePt: "Ferramentas manuais e medição", titleEn: "Tools, Measuring Devices, Calibration & Tool Control", count: 1 },
    { sheetId: "C09", titlePt: "Peso e balanceamento", titleEn: "Weight & Balance", count: 16 },
    { sheetId: "C11", titlePt: "Operações de solo, serviços e fogo", titleEn: "Ground Handling, Servicing, Fluids & Fire Safety", count: 15 },
    { sheetId: "C13", titlePt: "Aerodinâmica, atmosfera e esforços", titleEn: "Aerodynamics, Atmosphere, Loads & Stress/Strain", count: 17 },
    { sheetId: "A01", titlePt: "Estruturas da aeronave e caminho das cargas", titleEn: "Aircraft Structures, Load Paths, Construction & Damage Logic", count: 16 },
    { sheetId: "A02", titlePt: "Chapa metálica, rebites e cálculos de reparo", titleEn: "Sheet Metal, Riveted Joints & Metallic Repair Calculations", count: 16 },
    { sheetId: "A04", titlePt: "Compósitos avançados e plásticos", titleEn: "Composites, Honeycomb, Thermoplastics & Transparencies", count: 1 },
    { sheetId: "A07", titlePt: "Comandos de voo e rigging", titleEn: "Flight Controls, Rigging, Symmetry & Surface Balance", count: 16 },
    { sheetId: "A09", titlePt: "Hidráulica e pneumática", titleEn: "Hydraulics & Pneumatics", count: 10 },
    { sheetId: "A10", titlePt: "Trem de pouso, travões e pneus", titleEn: "Landing Gear, Oleo, Wheels, Tyres, Brakes & Steering", count: 10 },
    { sheetId: "A11", titlePt: "Sistema de combustível da célula", titleEn: "Airframe Fuel: Storage, Distribution, Quantity & Safety", count: 10 },
    { sheetId: "A12", titlePt: "Atmosfera de cabine: pressurização, ar condicionado e oxigénio", titleEn: "Cabin Atmosphere: Pressurization, Air Conditioning, Heating & Oxygen", count: 10 },
    { sheetId: "A13", titlePt: "Proteção contra gelo, chuva e fogo", titleEn: "Ice/Rain Protection & Airframe Fire Protection", count: 25 },
    { sheetId: "P01", titlePt: "Motores alternativos — teoria e construção", titleEn: "Reciprocating Engines: Theory, Construction & Performance", count: 8 },
    { sheetId: "P02", titlePt: "Motores a turbina — ciclo, compressores e tipos", titleEn: "Turbine Engines: Cycle, Compressors, Spools & Engine Types", count: 8 },
    { sheetId: "P05", titlePt: "Ignição e partida de motores alternativos", titleEn: "Engine Ignition & Starting (FAA Powerplant showcase)", count: 30 },
    { sheetId: "P10", titlePt: "Proteção contra fogo do motor", titleEn: "Engine Fire Protection", count: 1 },
    { sheetId: "V01", titlePt: "Instrumentos, pitot-estático, bússola e dados de ar", titleEn: "Instruments, Pitot-Static, Compass & Air Data", count: 9 },
    { sheetId: "V02", titlePt: "Comunicação e navegação: antenas, VOR, DME, ILS e GNSS", titleEn: "Communication & Navigation: Antennas, VOR, DME, ILS, GNSS", count: 4 },
    { sheetId: "V04", titlePt: "Ecrãs, EFIS, eletrónica digital e barramentos de dados", titleEn: "Displays, EFIS, Digital Electronics, Data Buses & Integration", count: 9 },
    { sheetId: "V07", titlePt: "Cablagem de aviónica, ligação à massa, blindagem, distribuição de energia e análise de carga", titleEn: "Avionics Wiring, Bonding, Shielding, Power Distribution & Load Analysis", count: 18 },
    { sheetId: "D-TC02", titlePt: "Eletricidade em profundidade E", titleEn: "TC-E Electrical Depth", count: 17 },
  ],
  "faa-airframe:airframe": [
    { sheetId: "C06", titlePt: "Corrosão", titleEn: "Corrosion", count: 1 },
    { sheetId: "C07", titlePt: "Inspeção e ensaios não destrutivos (NDT)", titleEn: "Inspection Methods & NDT: Capability and Blindness", count: 2 },
    { sheetId: "C12", titlePt: "Inspeção, método e documentação", titleEn: "Inspection Workflow & Maintenance Documentation Method", count: 21 },
    { sheetId: "A01", titlePt: "Estruturas da aeronave e caminho das cargas", titleEn: "Aircraft Structures, Load Paths, Construction & Damage Logic", count: 20 },
    { sheetId: "A02", titlePt: "Chapa metálica, rebites e cálculos de reparo", titleEn: "Sheet Metal, Riveted Joints & Metallic Repair Calculations", count: 28 },
    { sheetId: "A03", titlePt: "Estruturas de madeira e entelagem", titleEn: "Wood, Fabric Covering, Dope & Finishing Materials", count: 19 },
    { sheetId: "A04", titlePt: "Compósitos avançados e plásticos", titleEn: "Composites, Honeycomb, Thermoplastics & Transparencies", count: 22 },
    { sheetId: "A05", titlePt: "Soldadura, brasagem e reparo de tubos de aço", titleEn: "Welding & Tubular Structures", count: 8 },
    { sheetId: "A06", titlePt: "Pintura e acabamento", titleEn: "Painting, Coating & Finishing", count: 6 },
    { sheetId: "A07", titlePt: "Comandos de voo e rigging", titleEn: "Flight Controls, Rigging, Symmetry & Surface Balance", count: 42 },
    { sheetId: "A08", titlePt: "Fundamentos de asa rotativa", titleEn: "Rotary-Wing Fundamentals, Controls, Tracking & Drivetrain", count: 25 },
    { sheetId: "A09", titlePt: "Hidráulica e pneumática", titleEn: "Hydraulics & Pneumatics", count: 45 },
    { sheetId: "A10", titlePt: "Trem de pouso, travões e pneus", titleEn: "Landing Gear, Oleo, Wheels, Tyres, Brakes & Steering", count: 45 },
    { sheetId: "A11", titlePt: "Sistema de combustível da célula", titleEn: "Airframe Fuel: Storage, Distribution, Quantity & Safety", count: 38 },
    { sheetId: "A12", titlePt: "Atmosfera de cabine: pressurização, ar condicionado e oxigénio", titleEn: "Cabin Atmosphere: Pressurization, Air Conditioning, Heating & Oxygen", count: 33 },
    { sheetId: "A13", titlePt: "Proteção contra gelo, chuva e fogo", titleEn: "Ice/Rain Protection & Airframe Fire Protection", count: 46 },
    { sheetId: "V01", titlePt: "Instrumentos, pitot-estático, bússola e dados de ar", titleEn: "Instruments, Pitot-Static, Compass & Air Data", count: 27 },
    { sheetId: "V02", titlePt: "Comunicação e navegação: antenas, VOR, DME, ILS e GNSS", titleEn: "Communication & Navigation: Antennas, VOR, DME, ILS, GNSS", count: 14 },
    { sheetId: "V03", titlePt: "Vigilância e proteção: radar, transponder, TCAS, GPWS e rádio-altímetro", titleEn: "Surveillance & Protection: Radar, Transponder, TCAS, GPWS, Radio Altimeter", count: 7 },
    { sheetId: "V07", titlePt: "Cablagem de aviónica, ligação à massa, blindagem, distribuição de energia e análise de carga", titleEn: "Avionics Wiring, Bonding, Shielding, Power Distribution & Load Analysis", count: 36 },
    { sheetId: "D-FAA04", titlePt: "Valores e exemplos trabalhados FAA", titleEn: "FAA Handbook Values & Worked Examples", count: 68 },
    { sheetId: "R-FAA02", titlePt: "Inspeções, registos, formulários e regresso ao serviço (FAA)", titleEn: "FAA Inspection, Records, Forms, Publications & Return-to-Service", count: 15 },
    { sheetId: "R-FAA04", titlePt: "Água e resíduos: aquecer o caminho, não a carga", titleEn: "Water & Waste Systems", count: 8 },
  ],
  "faa-general:general": [
    { sheetId: "C01", titlePt: "Matemática, física e conversões", titleEn: "Mathematics, Physics & Conversions", count: 7 },
    { sheetId: "C02", titlePt: "Desenhos, diagramas e estações", titleEn: "Drawings, Diagrams, Charts & Station Systems", count: 30 },
    { sheetId: "C03", titlePt: "Materiais e metalurgia", titleEn: "Aircraft Materials & Metallurgy", count: 12 },
    { sheetId: "C04", titlePt: "Hardware, torque e travamento", titleEn: "Hardware, Fasteners, Safetying & Torque", count: 21 },
    { sheetId: "C05", titlePt: "Linhas de fluido e conexões", titleEn: "Fluid Lines, Fittings, Hoses & Tubing", count: 17 },
    { sheetId: "C06", titlePt: "Corrosão", titleEn: "Corrosion", count: 34 },
    { sheetId: "C07", titlePt: "Inspeção e ensaios não destrutivos (NDT)", titleEn: "Inspection Methods & NDT: Capability and Blindness", count: 10 },
    { sheetId: "C08", titlePt: "Ferramentas manuais e medição", titleEn: "Tools, Measuring Devices, Calibration & Tool Control", count: 2 },
    { sheetId: "C09", titlePt: "Peso e balanceamento", titleEn: "Weight & Balance", count: 20 },
    { sheetId: "C10", titlePt: "Eletricidade básica", titleEn: "Basic Electricity", count: 23 },
    { sheetId: "C11", titlePt: "Operações de solo, serviços e fogo", titleEn: "Ground Handling, Servicing, Fluids & Fire Safety", count: 28 },
    { sheetId: "C12", titlePt: "Inspeção, método e documentação", titleEn: "Inspection Workflow & Maintenance Documentation Method", count: 17 },
    { sheetId: "C13", titlePt: "Aerodinâmica, atmosfera e esforços", titleEn: "Aerodynamics, Atmosphere, Loads & Stress/Strain", count: 2 },
    { sheetId: "C14", titlePt: "Fatores humanos", titleEn: "Human Factors", count: 45 },
    { sheetId: "D-FAA04", titlePt: "Valores e exemplos trabalhados FAA", titleEn: "FAA Handbook Values & Worked Examples", count: 120 },
    { sheetId: "R-FAA01", titlePt: "Part 65: o privilégio do mecânico FAA e as suas quatro fronteiras", titleEn: "FAA Mechanic Regulation: Part 65 Privileges, Limitations & ACS Frame", count: 22 },
    { sheetId: "R-FAA02", titlePt: "Inspeções, registos, formulários e regresso ao serviço (FAA)", titleEn: "FAA Inspection, Records, Forms, Publications & Return-to-Service", count: 28 },
  ],
  "faa-powerplant:powerplant": [
    { sheetId: "P01", titlePt: "Motores alternativos — teoria e construção", titleEn: "Reciprocating Engines: Theory, Construction & Performance", count: 46 },
    { sheetId: "P02", titlePt: "Motores a turbina — ciclo, compressores e tipos", titleEn: "Turbine Engines: Cycle, Compressors, Spools & Engine Types", count: 51 },
    { sheetId: "P03", titlePt: "Admissão, escape, sobrealimentação e gelo no carburador", titleEn: "Induction, Exhaust, Supercharging, Turbocharging & Carb Ice", count: 34 },
    { sheetId: "P04", titlePt: "Combustível do motor, medição e controlo", titleEn: "Engine Fuel, Metering & Control", count: 47 },
    { sheetId: "P05", titlePt: "Ignição e partida de motores alternativos", titleEn: "Engine Ignition & Starting (FAA Powerplant showcase)", count: 44 },
    { sheetId: "P06", titlePt: "Lubrificação, arrefecimento, filtros e análise de óleo", titleEn: "Engine Lubrication, Cooling, Filters & Oil Analysis", count: 51 },
    { sheetId: "P07", titlePt: "Instrumentos do motor, indicação e monitorização", titleEn: "Engine Instruments, Indication, Recording & Trend Monitoring", count: 14 },
    { sheetId: "P08", titlePt: "Hélices e governo de velocidade constante", titleEn: "Propellers & Constant-Speed Governing", count: 42 },
    { sheetId: "P09", titlePt: "Inspeção, remoção, instalação e operação do motor", titleEn: "Engine Inspection, Removal, Installation & Operation", count: 45 },
    { sheetId: "P10", titlePt: "Proteção contra fogo do motor", titleEn: "Engine Fire Protection", count: 16 },
    { sheetId: "D-FAA04", titlePt: "Valores e exemplos trabalhados FAA", titleEn: "FAA Handbook Values & Worked Examples", count: 97 },
    { sheetId: "R-FAA03", titlePt: "APU: o controlo de combustível que segura a queda constante", titleEn: "Auxiliary Power Units", count: 8 },
    { sheetId: "R-FAA05", titlePt: "Motores light-sport: onde não há certificado de tipo, manda o livro do fabricante", titleEn: "Light-Sport Aircraft Engines", count: 44 },
  ],
  "m:airframe": [
    { sheetId: "C03", titlePt: "Materiais e metalurgia", titleEn: "Aircraft Materials & Metallurgy", count: 9 },
    { sheetId: "C04", titlePt: "Hardware, torque e travamento", titleEn: "Hardware, Fasteners, Safetying & Torque", count: 3 },
    { sheetId: "C06", titlePt: "Corrosão", titleEn: "Corrosion", count: 11 },
    { sheetId: "C09", titlePt: "Peso e balanceamento", titleEn: "Weight & Balance", count: 2 },
    { sheetId: "C10", titlePt: "Eletricidade básica", titleEn: "Basic Electricity", count: 26 },
    { sheetId: "C11", titlePt: "Operações de solo, serviços e fogo", titleEn: "Ground Handling, Servicing, Fluids & Fire Safety", count: 5 },
    { sheetId: "C12", titlePt: "Inspeção, método e documentação", titleEn: "Inspection Workflow & Maintenance Documentation Method", count: 5 },
    { sheetId: "C13", titlePt: "Aerodinâmica, atmosfera e esforços", titleEn: "Aerodynamics, Atmosphere, Loads & Stress/Strain", count: 94 },
    { sheetId: "A01", titlePt: "Estruturas da aeronave e caminho das cargas", titleEn: "Aircraft Structures, Load Paths, Construction & Damage Logic", count: 66 },
    { sheetId: "A02", titlePt: "Chapa metálica, rebites e cálculos de reparo", titleEn: "Sheet Metal, Riveted Joints & Metallic Repair Calculations", count: 29 },
    { sheetId: "A03", titlePt: "Estruturas de madeira e entelagem", titleEn: "Wood, Fabric Covering, Dope & Finishing Materials", count: 47 },
    { sheetId: "A04", titlePt: "Compósitos avançados e plásticos", titleEn: "Composites, Honeycomb, Thermoplastics & Transparencies", count: 9 },
    { sheetId: "A05", titlePt: "Soldadura, brasagem e reparo de tubos de aço", titleEn: "Welding & Tubular Structures", count: 22 },
    { sheetId: "A06", titlePt: "Pintura e acabamento", titleEn: "Painting, Coating & Finishing", count: 22 },
    { sheetId: "A07", titlePt: "Comandos de voo e rigging", titleEn: "Flight Controls, Rigging, Symmetry & Surface Balance", count: 95 },
    { sheetId: "A08", titlePt: "Fundamentos de asa rotativa", titleEn: "Rotary-Wing Fundamentals, Controls, Tracking & Drivetrain", count: 91 },
    { sheetId: "A09", titlePt: "Hidráulica e pneumática", titleEn: "Hydraulics & Pneumatics", count: 66 },
    { sheetId: "A10", titlePt: "Trem de pouso, travões e pneus", titleEn: "Landing Gear, Oleo, Wheels, Tyres, Brakes & Steering", count: 65 },
    { sheetId: "A11", titlePt: "Sistema de combustível da célula", titleEn: "Airframe Fuel: Storage, Distribution, Quantity & Safety", count: 25 },
    { sheetId: "A12", titlePt: "Atmosfera de cabine: pressurização, ar condicionado e oxigénio", titleEn: "Cabin Atmosphere: Pressurization, Air Conditioning, Heating & Oxygen", count: 80 },
    { sheetId: "A13", titlePt: "Proteção contra gelo, chuva e fogo", titleEn: "Ice/Rain Protection & Airframe Fire Protection", count: 30 },
    { sheetId: "P08", titlePt: "Hélices e governo de velocidade constante", titleEn: "Propellers & Constant-Speed Governing", count: 1 },
    { sheetId: "P10", titlePt: "Proteção contra fogo do motor", titleEn: "Engine Fire Protection", count: 9 },
    { sheetId: "V01", titlePt: "Instrumentos, pitot-estático, bússola e dados de ar", titleEn: "Instruments, Pitot-Static, Compass & Air Data", count: 31 },
    { sheetId: "V02", titlePt: "Comunicação e navegação: antenas, VOR, DME, ILS e GNSS", titleEn: "Communication & Navigation: Antennas, VOR, DME, ILS, GNSS", count: 17 },
    { sheetId: "V03", titlePt: "Vigilância e proteção: radar, transponder, TCAS, GPWS e rádio-altímetro", titleEn: "Surveillance & Protection: Radar, Transponder, TCAS, GPWS, Radio Altimeter", count: 11 },
    { sheetId: "V04", titlePt: "Ecrãs, EFIS, eletrónica digital e barramentos de dados", titleEn: "Displays, EFIS, Digital Electronics, Data Buses & Integration", count: 2 },
    { sheetId: "V05", titlePt: "Voo automático, diretor de voo, FMS e aterragem automática", titleEn: "Autoflight, Flight Director, FMS & Autoland", count: 30 },
    { sheetId: "V06", titlePt: "Gravadores, ELT, BITE e isolamento de falhas", titleEn: "Recorders, ELT, BITE & Fault Isolation", count: 7 },
    { sheetId: "V07", titlePt: "Cablagem de aviónica, ligação à massa, blindagem, distribuição de energia e análise de carga", titleEn: "Avionics Wiring, Bonding, Shielding, Power Distribution & Load Analysis", count: 15 },
    { sheetId: "D-TC03", titlePt: "Estruturas em profundidade S", titleEn: "TC-S Structures Depth", count: 5 },
  ],
  "m:powerplant": [
    { sheetId: "C03", titlePt: "Materiais e metalurgia", titleEn: "Aircraft Materials & Metallurgy", count: 1 },
    { sheetId: "C04", titlePt: "Hardware, torque e travamento", titleEn: "Hardware, Fasteners, Safetying & Torque", count: 2 },
    { sheetId: "C13", titlePt: "Aerodinâmica, atmosfera e esforços", titleEn: "Aerodynamics, Atmosphere, Loads & Stress/Strain", count: 2 },
    { sheetId: "P01", titlePt: "Motores alternativos — teoria e construção", titleEn: "Reciprocating Engines: Theory, Construction & Performance", count: 55 },
    { sheetId: "P02", titlePt: "Motores a turbina — ciclo, compressores e tipos", titleEn: "Turbine Engines: Cycle, Compressors, Spools & Engine Types", count: 49 },
    { sheetId: "P03", titlePt: "Admissão, escape, sobrealimentação e gelo no carburador", titleEn: "Induction, Exhaust, Supercharging, Turbocharging & Carb Ice", count: 38 },
    { sheetId: "P04", titlePt: "Combustível do motor, medição e controlo", titleEn: "Engine Fuel, Metering & Control", count: 55 },
    { sheetId: "P05", titlePt: "Ignição e partida de motores alternativos", titleEn: "Engine Ignition & Starting (FAA Powerplant showcase)", count: 51 },
    { sheetId: "P06", titlePt: "Lubrificação, arrefecimento, filtros e análise de óleo", titleEn: "Engine Lubrication, Cooling, Filters & Oil Analysis", count: 59 },
    { sheetId: "P07", titlePt: "Instrumentos do motor, indicação e monitorização", titleEn: "Engine Instruments, Indication, Recording & Trend Monitoring", count: 44 },
    { sheetId: "P08", titlePt: "Hélices e governo de velocidade constante", titleEn: "Propellers & Constant-Speed Governing", count: 108 },
    { sheetId: "P09", titlePt: "Inspeção, remoção, instalação e operação do motor", titleEn: "Engine Inspection, Removal, Installation & Operation", count: 34 },
    { sheetId: "P10", titlePt: "Proteção contra fogo do motor", titleEn: "Engine Fire Protection", count: 24 },
    { sheetId: "V04", titlePt: "Ecrãs, EFIS, eletrónica digital e barramentos de dados", titleEn: "Displays, EFIS, Digital Electronics, Data Buses & Integration", count: 1 },
    { sheetId: "V06", titlePt: "Gravadores, ELT, BITE e isolamento de falhas", titleEn: "Recorders, ELT, BITE & Fault Isolation", count: 3 },
    { sheetId: "R-TC06", titlePt: "Injeção de água: a potência alugada do tanque", titleEn: "Water Injection Systems (Legacy TC Topic)", count: 16 },
  ],
  "m:standard-practices": [
    { sheetId: "C01", titlePt: "Matemática, física e conversões", titleEn: "Mathematics, Physics & Conversions", count: 66 },
    { sheetId: "C02", titlePt: "Desenhos, diagramas e estações", titleEn: "Drawings, Diagrams, Charts & Station Systems", count: 15 },
    { sheetId: "C03", titlePt: "Materiais e metalurgia", titleEn: "Aircraft Materials & Metallurgy", count: 8 },
    { sheetId: "C04", titlePt: "Hardware, torque e travamento", titleEn: "Hardware, Fasteners, Safetying & Torque", count: 19 },
    { sheetId: "C05", titlePt: "Linhas de fluido e conexões", titleEn: "Fluid Lines, Fittings, Hoses & Tubing", count: 3 },
    { sheetId: "C06", titlePt: "Corrosão", titleEn: "Corrosion", count: 20 },
    { sheetId: "C07", titlePt: "Inspeção e ensaios não destrutivos (NDT)", titleEn: "Inspection Methods & NDT: Capability and Blindness", count: 26 },
    { sheetId: "C08", titlePt: "Ferramentas manuais e medição", titleEn: "Tools, Measuring Devices, Calibration & Tool Control", count: 20 },
    { sheetId: "C09", titlePt: "Peso e balanceamento", titleEn: "Weight & Balance", count: 32 },
    { sheetId: "C10", titlePt: "Eletricidade básica", titleEn: "Basic Electricity", count: 42 },
    { sheetId: "C11", titlePt: "Operações de solo, serviços e fogo", titleEn: "Ground Handling, Servicing, Fluids & Fire Safety", count: 33 },
    { sheetId: "C13", titlePt: "Aerodinâmica, atmosfera e esforços", titleEn: "Aerodynamics, Atmosphere, Loads & Stress/Strain", count: 17 },
    { sheetId: "C14", titlePt: "Fatores humanos", titleEn: "Human Factors", count: 20 },
    { sheetId: "A02", titlePt: "Chapa metálica, rebites e cálculos de reparo", titleEn: "Sheet Metal, Riveted Joints & Metallic Repair Calculations", count: 10 },
    { sheetId: "A03", titlePt: "Estruturas de madeira e entelagem", titleEn: "Wood, Fabric Covering, Dope & Finishing Materials", count: 8 },
    { sheetId: "A04", titlePt: "Compósitos avançados e plásticos", titleEn: "Composites, Honeycomb, Thermoplastics & Transparencies", count: 5 },
    { sheetId: "A05", titlePt: "Soldadura, brasagem e reparo de tubos de aço", titleEn: "Welding & Tubular Structures", count: 4 },
    { sheetId: "A07", titlePt: "Comandos de voo e rigging", titleEn: "Flight Controls, Rigging, Symmetry & Surface Balance", count: 3 },
    { sheetId: "A09", titlePt: "Hidráulica e pneumática", titleEn: "Hydraulics & Pneumatics", count: 1 },
    { sheetId: "A11", titlePt: "Sistema de combustível da célula", titleEn: "Airframe Fuel: Storage, Distribution, Quantity & Safety", count: 5 },
    { sheetId: "P06", titlePt: "Lubrificação, arrefecimento, filtros e análise de óleo", titleEn: "Engine Lubrication, Cooling, Filters & Oil Analysis", count: 1 },
    { sheetId: "V07", titlePt: "Cablagem de aviónica, ligação à massa, blindagem, distribuição de energia e análise de carga", titleEn: "Avionics Wiring, Bonding, Shielding, Power Distribution & Load Analysis", count: 6 },
    { sheetId: "D-TC02", titlePt: "Eletricidade em profundidade E", titleEn: "TC-E Electrical Depth", count: 5 },
  ],
  "regs:core": [
    { sheetId: "C06", titlePt: "Corrosão", titleEn: "Corrosion", count: 1 },
    { sheetId: "R-TC01", titlePt: "O mapa das CARs: lei, regulamento e norma", titleEn: "CARs Framework: Parts I–VII, Regulations vs Standards", count: 405 },
    { sheetId: "R-TC02", titlePt: "Licença, AMO, PRM e RCA: quem pode assinar o quê", titleEn: "TC Licensing, AMO, PRM & RCA", count: 17 },
    { sheetId: "R-TC03", titlePt: "Controlo, inspeções, programas e a liberação", titleEn: "TC Maintenance Control, Inspection, Schedules & Release", count: 32 },
    { sheetId: "R-TC04", titlePt: "Registos, peças, ADs e manutenção especializada", titleEn: "TC Records, Parts, ADs, Modifications, NDT & Specialized Maintenance", count: 85 },
  ],
  "s:rating-structures": [
    { sheetId: "C03", titlePt: "Materiais e metalurgia", titleEn: "Aircraft Materials & Metallurgy", count: 9 },
    { sheetId: "C04", titlePt: "Hardware, torque e travamento", titleEn: "Hardware, Fasteners, Safetying & Torque", count: 3 },
    { sheetId: "C05", titlePt: "Linhas de fluido e conexões", titleEn: "Fluid Lines, Fittings, Hoses & Tubing", count: 18 },
    { sheetId: "C06", titlePt: "Corrosão", titleEn: "Corrosion", count: 18 },
    { sheetId: "C07", titlePt: "Inspeção e ensaios não destrutivos (NDT)", titleEn: "Inspection Methods & NDT: Capability and Blindness", count: 19 },
    { sheetId: "A02", titlePt: "Chapa metálica, rebites e cálculos de reparo", titleEn: "Sheet Metal, Riveted Joints & Metallic Repair Calculations", count: 9 },
    { sheetId: "A03", titlePt: "Estruturas de madeira e entelagem", titleEn: "Wood, Fabric Covering, Dope & Finishing Materials", count: 18 },
    { sheetId: "A04", titlePt: "Compósitos avançados e plásticos", titleEn: "Composites, Honeycomb, Thermoplastics & Transparencies", count: 36 },
    { sheetId: "A05", titlePt: "Soldadura, brasagem e reparo de tubos de aço", titleEn: "Welding & Tubular Structures", count: 18 },
    { sheetId: "A07", titlePt: "Comandos de voo e rigging", titleEn: "Flight Controls, Rigging, Symmetry & Surface Balance", count: 2 },
    { sheetId: "D-TC03", titlePt: "Estruturas em profundidade S", titleEn: "TC-S Structures Depth", count: 1 },
  ],
  "s:standard-practices": [
    { sheetId: "C01", titlePt: "Matemática, física e conversões", titleEn: "Mathematics, Physics & Conversions", count: 10 },
    { sheetId: "C02", titlePt: "Desenhos, diagramas e estações", titleEn: "Drawings, Diagrams, Charts & Station Systems", count: 11 },
    { sheetId: "C03", titlePt: "Materiais e metalurgia", titleEn: "Aircraft Materials & Metallurgy", count: 5 },
    { sheetId: "C04", titlePt: "Hardware, torque e travamento", titleEn: "Hardware, Fasteners, Safetying & Torque", count: 23 },
    { sheetId: "C06", titlePt: "Corrosão", titleEn: "Corrosion", count: 21 },
    { sheetId: "C07", titlePt: "Inspeção e ensaios não destrutivos (NDT)", titleEn: "Inspection Methods & NDT: Capability and Blindness", count: 18 },
    { sheetId: "C08", titlePt: "Ferramentas manuais e medição", titleEn: "Tools, Measuring Devices, Calibration & Tool Control", count: 7 },
    { sheetId: "C09", titlePt: "Peso e balanceamento", titleEn: "Weight & Balance", count: 11 },
    { sheetId: "C12", titlePt: "Inspeção, método e documentação", titleEn: "Inspection Workflow & Maintenance Documentation Method", count: 4 },
    { sheetId: "C13", titlePt: "Aerodinâmica, atmosfera e esforços", titleEn: "Aerodynamics, Atmosphere, Loads & Stress/Strain", count: 1 },
    { sheetId: "C14", titlePt: "Fatores humanos", titleEn: "Human Factors", count: 21 },
    { sheetId: "A01", titlePt: "Estruturas da aeronave e caminho das cargas", titleEn: "Aircraft Structures, Load Paths, Construction & Damage Logic", count: 24 },
    { sheetId: "A02", titlePt: "Chapa metálica, rebites e cálculos de reparo", titleEn: "Sheet Metal, Riveted Joints & Metallic Repair Calculations", count: 2 },
    { sheetId: "A07", titlePt: "Comandos de voo e rigging", titleEn: "Flight Controls, Rigging, Symmetry & Surface Balance", count: 7 },
    { sheetId: "A09", titlePt: "Hidráulica e pneumática", titleEn: "Hydraulics & Pneumatics", count: 17 },
    { sheetId: "D-TC03", titlePt: "Estruturas em profundidade S", titleEn: "TC-S Structures Depth", count: 18 },
  ],
  // Costura F0 (23/dez/2026): as ligações EASA nascem do crosswalk
  // D-EASA01 (desenho §2.8) — geradas de easaModuleSheets.ts a
  // partir dos sheetIds retro-preenchidos nos bancos EASA. É este
  // espalhar que cria as chaves `easa-<trilha>:m<n>` e, por
  // SHEET_LICENCE_LINKS, a granularidade EASA das folhas (incl.
  // R-FAA03↔EASA, decisão D6). Os ponteiros P1/P2 da EASA acendem
  // na Fase 3; as ligações de acesso valem desde já.
  ...EASA_MODULE_SHEETS,
};

/**
 * Chave do índice para o par (licenseId, moduleId) que a página do
 * módulo passa: traduz para a chave do deck via progressModule (o
 * mapa que já ligava a página ao deck de /api/study/deck) e cai no
 * par cru quando o módulo não está no registo de progresso (ex.:
 * módulos EASA, que não têm folhas ligadas).
 */
export function sheetIndexKey(licenseId?: string, moduleId?: string): string | null {
  if (!licenseId || !moduleId) return null;
  const pm = progressModule(licenseId, moduleId);
  return pm ? `${pm.deckLicense}:${pm.deckModule}` : `${licenseId}:${moduleId}`;
}

export function sheetsForModule(licenseId?: string, moduleId?: string): ModuleSheetLink[] {
  const key = sheetIndexKey(licenseId, moduleId);
  if (!key) return [];
  return MODULE_SHEETS[key] ?? [];
}

// ---------------------------------------------------------------------------
// Grupo (a "matéria-mãe") de cada folha + os grupos PRÓPRIOS de cada
// módulo (dono, 21/dez/2026 11:14 — "o mastered mostrar só o que for
// relacionado a matéria. Tipo AF mostrar só o que for de AF").
//
// O índice de ligações acima (bankLinks) é TRANSVERSAL: uma folha de
// Powerplant (P10, proteção contra fogo do motor) tem questões no
// deck de Airframe, e por isso aparecia como "tópico" na página de
// Airframe — tópico de OUTRA matéria. A repartição das Dominadas da
// página do módulo passa a listar SÓ as folhas do(s) grupo(s) da
// própria matéria, onde o grupo de cada folha é o do índice Compass
// (general · airframe · powerplant · avionics · regulation · maps ·
// extensions — a mesma organização dos volumes das casas em
// volumes.ts) e os grupos de cada módulo seguem a composição dos
// volumes da sua casa: AME/ANAC um grupo por módulo; na FAA o volume
// Airframe (31B) junta célula + aviônicos, como o handbook manda.
// Módulo fora deste mapa (ex.: módulos EASA, que nem têm folhas
// ligadas) não é filtrado. A lista completa de folhas ligadas
// continua a servir o seletor de folhas do curso — isto é só a
// régua da REPARTIÇÃO por tópico.
// ---------------------------------------------------------------------------

const SHEET_GROUP = new Map<string, string>(COMPASS_SHEETS.map((s) => [s.id, s.group]));

/** Grupo da folha (a matéria a que a folha pertence), se conhecido. */
export function sheetGroupOf(sheetId: string): string | null {
  return SHEET_GROUP.get(sheetId.trim().toUpperCase()) ?? null;
}

/** Grupos próprios de cada módulo, na mesma chave de deck do índice
 * (`${deckLicense}:${deckModule}` — ver MODULE_SHEETS). */
export const MODULE_SHEET_GROUPS: Record<string, readonly string[]> = {
  'm:standard-practices': ['general'],
  'm:airframe': ['airframe'],
  'm:powerplant': ['powerplant'],
  'e:standard-practices': ['general'],
  'e:rating-avionics': ['avionics'],
  's:standard-practices': ['general'],
  's:rating-structures': ['airframe'],
  'faa-general:general': ['general'],
  'faa-airframe:airframe': ['airframe', 'avionics'],
  'faa-powerplant:powerplant': ['powerplant'],
  'anac-basico:basico': ['general'],
  'anac-cel:cel': ['airframe'],
  'anac-gmp:gmp': ['powerplant'],
  'anac-avi:avi': ['avionics'],
  'regs:core': ['regulation'],
  'balloons:bregs': ['regulation'],
};

/**
 * As folhas ligadas ao módulo que são DA matéria dele (grupo
 * próprio). Módulo sem mapa de grupos → a lista completa, sem
 * filtro (comportamento anterior).
 */
export function ownSheetsForModule(
  licenseId?: string,
  moduleId?: string,
): ModuleSheetLink[] {
  const all = sheetsForModule(licenseId, moduleId);
  const key = sheetIndexKey(licenseId, moduleId);
  if (!key) return all;
  const groups = MODULE_SHEET_GROUPS[key];
  if (!groups) return all;
  return all.filter((ms) => {
    const g = sheetGroupOf(ms.sheetId);
    return g !== null && groups.includes(g);
  });
}
