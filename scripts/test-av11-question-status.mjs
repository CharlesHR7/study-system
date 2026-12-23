// AV-11 (Mission 4) — evidence guard: the question-bank `status` field
// is DEAD metadata. Nothing in the served path filters on it:
//  - src/lib/study/decks.server.ts (all deck builders) never mentions
//    `status` — files are read whole and served whole;
//  - src/app/api/study/deck/route.ts gates by entitlement/usage only
//    (its `status:` hits are HTTP status codes);
//  - src/app/api/question-by-id/route.ts gates by entitlement scope only;
//  - AdvancedEngine only DECLARES the field in RawQuestion
//    ('draft' | 'validated' | 'published' — note the data also carries
//    "approved" on 15 M items, a value the type does not even admit,
//    which proves nothing enforces it) and never compares it.
// If a future change starts filtering served questions by `status`,
// this guard fails and the change must be reviewed as a behaviour
// change, not a cleanup. Counts below document the audited state.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

let checks = 0, failures = 0;
function check(cond, label) {
  checks++;
  if (!cond) { failures++; console.error("FAIL:", label); }
}

const decks = readFileSync("src/lib/study/decks.server.ts", "utf8");
check(!/\.status/.test(decks), "decks.server.ts never reads question .status");

const engine = readFileSync("src/components/study/AdvancedEngine.tsx", "utf8");
check(!/\.status\s*===?\s*['\"](draft|validated|published|approved)/.test(engine)
   && !/status\s*===?\s*['\"]/.test(engine.replace(/res\.status/g, "")),
  "AdvancedEngine never compares question status");

for (const route of ["src/app/api/study/deck/route.ts", "src/app/api/question-by-id/route.ts"]) {
  const src = readFileSync(route, "utf8");
  check(!/raw\.status|q\.status|question\.status/.test(src), `${route} never reads question status`);
}

// Corpus counts (audited state, 2026-12-12, later): 17,286 draft + 15
// approved (2026-12-12: +4,000 draft — EASA One Lot 2 (practice and
// materials) FULL production from official public sources only (owner
// word 2026-12-12 ~19:40, "Agora podemos retomar o EASA"; standing
// regime of 12 Dec ~17:48 — modules open inside existing passes):
// 1,040 unique questions (M4 160, M5 260, M6 300, M7 320), each
// materialised identically in the track folders that carry the module
// (M4 ×3 tracks easa-{b1,b2,b3}; M5/M6/M7 ×4 tracks) — the shared bank
// per module, so the walk counts 160×3 + 260×4 + 300×4 + 320×4.
// Every module passed an independent audit (key verification, tag
// verification against Appendix I, Category-A level honesty) before
// assembly; see easa-lot2-staging/m<N>/audit-report.md.)
// Corpus counts (audited state, 2026-12-12, later): 13,286 draft + 15
// approved (2026-12-12: +293 draft — FAM One B737 Familiarization FULL
// production (owner approval of scope B, 12 Dec 2026; queue moved ahead
// of EASA lot 2 by owner decision ~19:05): 17 modules, 293 questions in
// data/fam/b737/module-*/ (148 Lot 1 + 145 Lot 2, each lot
// double-audited — technical + editorial — with corrections applied;
// see auditoria/relatorio-fam-b737-lote1.md and
// relatorio-fam-b737-lote2.md). Integrated on branch
// fam-b737-production behind the unpublished state; the merge to main
// (publication) is the owner's final word.)
// Corpus counts (audited state, 2026-12-12, later): 12,993 draft + 15
// approved (2026-12-12: +242 draft — FAM One ATR 72 Familiarization FULL
// production (owner approval of scope B, 12 Dec 2026): 14 modules,
// 242 questions in data/fam/atr72/module-*/ (116 Lot 1 + 126 Lot 2, each
// lot double-audited — technical + editorial — with corrections and a
// scripted re-keying pass; see auditoria/relatorio-fam-atr72-lote1.md
// and relatorio-fam-atr72-lote2.md). Integrated on branch
// fam-atr72-production behind the unpublished state; the merge to main
// (publication) is the owner's final word.)
// Corpus counts (audited state, 2026-12-12): 10,915 draft + 15 approved
// (2026-12-12: +3,760 draft — EASA One Lot 1, common-core banks produced
//  from official public sources only (owner decision 2026-12-12, "dá pra
//  lançar com o que já temos"): 940 unique questions (M1 120, M2 200,
//  M3 220, M8 100, M9 120, M10 180), each materialised identically in the
//  four track folders data/easa-{a,b1,b2,b3}/<module>/ — the shared bank
//  per module, so the walk counts 940 × 4. Modules stay coming_soon;
//  audited per module (independent audit pass) before assembly.)
// Corpus counts (audited state, 2026-12-06): 7,155 draft + 15 approved
// (Dangerous Goods One FULL production merged to main, 2026-12-06;
//  Chemical Safety One FULL production merged on top, 2026-12-06).
// (2026-12-03: 6,399 draft; +94 on 2026-12-06 — Eismin Study Guide package, bank E;
//  +191 later on 2026-12-06 — Eismin Study Guide package batch 2, bank E;
//  +27 later on 2026-12-06 — Human Factors One pilot pair, FAM course questions
//  on the preview branch hf-one-pilot-preview, NOT in production;
//  +210 on 2026-12-06 — Human Factors One FULL production (owner approval):
//  90 course questions (Modules 1, 2, 4–7) + 120 bank items
//  (ANAC BAS.15 +15, FAA AMG.I.L +45, TC M/E/S +20 each);
//  +27 later on 2026-12-06 — Dangerous Goods One PILOT PAIR (K-18, owner
//  approval of design + Alternative F): 27 course questions (Modules 0 + 2)
//  on the preview branch dgr-one-pilot-preview, NOT in production;
//  +90 on 2026-12-06 — Dangerous Goods One FULL production (K-18, owner
//  approval): the remaining six modules (1, 3–7) at 15 questions each,
//  merged to main — course complete at 117 questions;
//  +27 later on 2026-12-06 — Chemical Safety One PILOT PAIR (K-19, owner
//  approval of design + Alternative F): 27 course questions (Modules 0 + 2)
//  on the preview branch cs-one-pilot-preview, NOT in production;
//  +90 on 2026-12-06 — Chemical Safety One FULL production (K-19, owner
//  approval of the pilot pair): the remaining six modules (1, 3–7) at 15
//  questions each — course complete at 117 questions, merged to main.)
// (2026-12-13: +117 draft — Aircraft Inspection One FULL production
//  (owner approval of Option B, 13 Dec 2026): 8 modules, 117 questions
//  in data/fam/insp1/module-*/ (15 per module, 12 in the capstone
//  module 7), double-audited (technical + editorial) before assembly;
//  see auditoria/relatorio-insp1-producao.md. Integrated on branch
//  training-insp1-production behind the unpublished state; the merge
//  to main (publication) is the owner's final word.)
let draft = 0, approved = 0, other = 0;
function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== "drafts") walk(p); }
    else if (e.name.endsWith(".json") && e.name !== "metadata.json") {
      let items;
      try { items = JSON.parse(readFileSync(p, "utf8")); } catch { continue; }
      if (!Array.isArray(items)) continue;
      for (const it of items) {
        if (!it || typeof it !== "object" || !("status" in it)) continue;
        if (it.status === "draft") draft++;
        else if (it.status === "approved") approved++;
        else other++;
      }
    }
  }
}
walk("data");
// 17,403 → 17,407 a 14/dez/2026: +4 questões AF-140-033..036 (lote
// helicópteros batch 2, secção 14 do Airframe–M), ordem do dono.
// 17,641 → 17,758 a 16/dez/2026: +117 questões do Winter Operations
// One (wops1, Training — plano de ataque item 2), aprovação do dono.
// 17,524 → 17,641 a 16/dez/2026: +117 questões do EWIS One (ewis1,
// Training — plano de ataque item 2), aprovação do dono.
// 17,407 → 17,524 a 16/dez/2026: +117 questões do Fuel Tank Safety
// One (fts1, Training — plano de ataque item 2), aprovação do dono.
// 17,758 → 17,803 a 16/dez/2026: +45 questões do reforço Standard
// Practices (ordem do dono — primeira turma pagante, exame TC SP a
// 13/jan/2027): +38 no deck M (170→208: lote tie-down/mooring SP-080
// + lacunas de syllabus SPM 2.10–2.19/1.x/3.x/10.x) e +7 no deck S
// (140→147: espelho tie-down ST-090-011..017). Dupla auditoria e
// reequilíbrio de comprimento dos 170 existentes no relatório
// auditoria/relatorio-reforco-standard-practices-2026-12-16.md.
// 17,803 → 17,809 a 16/dez/2026: +6 questões do pente fino Standard
// Practices (adendo do dono): amarração de hidroavião EM TERRA —
// +3 no deck M (SP-080-032..034, 208→211) e +3 no deck S
// (ST-090-018..020, 147→150). Relatório em
// auditoria/relatorio-pente-fino-standard-practices-2026-12-16.md.
// 17,809 → 17,849 a 16/dez/2026: +40 questões do engrossamento por
// profundidade Standard Practices (ordem do dono — «cobrir os
// assuntos a 100% sem encher linguiça»): +21 no deck M (211→232:
// células vazias SPM 2.9/2.11 + tópicos a 1 item) e +19 no deck S
// (150→169: células SPS vazias 4.2/4.4/4.6/4.7/9.2/9.3/10.3/11.2/
// 11.3/11.4/12.3/12.5 + espelhos). Relatório em
// auditoria/relatorio-engrossamento-profundidade-sp-2026-12-16.md.
// Ondas 1+2 do programa «Superar o M2 Canada» (directriz do dono,
// 16/dez/2026, 17:45) — 17,849 → 18,167 itens no total:
// Onda 1 (+128 draft): turbinas Powerplant-M §§36–39 (62→150) e
// helicópteros Airframe-M §14 (36→76). Relatório em
// auditoria/relatorio-onda1-turbinas-helicopteros-2026-12-16.md.
// Onda 2 (+110 draft, +65 approved): hélices §42 +65 approved
// (45→110), pressurização/AC/oxigénio §24 +65 draft (15→80),
// física/matemática SP §1 +45 draft (20→65). Auditoria técnica
// independente de 100% das chaves novas das duas ondas antes do
// merge. Relatório em
// auditoria/relatorio-onda2-superar-m2canada-2026-12-16.md.
// Onda 3 do mesmo programa (16/dez/2026, em branch — deploy único
// final à palavra do dono, instrução das 18:06): +851 draft →
// 18,938. Frentes: §§11/13 controlos e aerodinâmica (+160), §§22/23
// hidráulica/trem/freios (+100), estruturas §§12,16–20 (+44),
// eléctrica/instrumentos §§27–30 + combustível §25 (+75), hardware
// SP §§3,6,7,9,10 + peso e balanceamento §5 (+64), sistemas de
// motor §§33,35,40 (+46), REGS Partes I/II/IV (+159), Parte V (+118),
// Partes VI/VII (+85). Auditoria técnica independente de 100% das
// chaves novas antes da consolidação. Relatório em
// auditoria/relatorio-onda3-superar-m2canada-2026-12-16.md.
// Piloto INSP One nível de referência (16/dez/2026, branch
// piloto-insp-nivel-referencia-2026-12-16): +36 draft → 18,974.
// O curso Training piloto do enquadramento FAA cresce de 117 para
// 153 questões (12 lições novas: NDT I/II, medição, sentidos,
// corrosão I/II, registos I/II, eventos anormais, reparações,
// heavy check, capstone de registos) rumo às ≥8 h medidas.
// Camada de revisão do INSP One (16/dez/2026, branch
// insp-revisao-referencia-2026-12-16, decisão do dono «seguindo a
// referência» + a lição de revisão final que a referência não tem):
// +27 draft → 19,001. O curso cresce de 153 para 180 questões e de
// 51 para 60 lições (8 lições Key Points de fim de módulo + 1 lição
// Final Review, 3 questões cada) — horas medidas 8,1 h → 9,4 h,
// certificado H101-INSP1-v3.
check(draft === 28269, `draft count is 28,269 (got ${draft})`); // 28,233 + 36 perguntas de curso da ponte de Práticas Padrão do tce1 (módulos 12–14, 23/dez/2026, ordem do dono «Construir a ponte no curso E» — fecha a Classe A da auditoria de cobertura; ver auditoria/costura-curso-folhas-2026-12-23.md); antes: 28,189 + 44 questões do banco FAA Powerplant cap. 11 (Light-Sport, secção AMP.XIII da casa, ficheiro 13_lightSport.json — fecha o zero da folha R-FAA05, ordem do dono 22/dez/2026 «faz banco pra treinar onde não existir um»; auditoria independente de chaves contra o FAA-H-8083-32B cap. 11; ver auditoria/bancos-em-falta-2026-12-22.md); antes: 28,081 + 108 perguntas de curso do ancavi1 (curso ANAC Aviônicos, 22/dez/2026); antes: 27,895 + 186 questões do banco S (publicação dos rascunhos S1/S2/S3 após reequilíbrio de comprimento e auditoria independente de chaves, 22/dez/2026 — banco de exame, NÃO perguntas de curso; ver auditoria/banco-s-rascunhos-publicados-2026-12-22.md); antes: 27,763 + 132 do ancgmp1
check(approved === 80, `approved count is 80 (got ${approved})`);
check(other === 0, `no other status values (got ${other})`);

console.log(`AV-11 guard: ${checks - failures}/${checks} checks passed (draft=${draft}, approved=${approved})`);
if (failures) process.exit(1);
