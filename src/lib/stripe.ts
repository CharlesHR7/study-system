import Stripe from 'stripe';

// Cliente Stripe preguiçoso: sem a chave no ambiente, retorna null
// e as rotas respondem "pagamentos ainda não configurados".
export function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  return new Stripe(key);
}

export const LICENCE_PRICE_ENV: Record<string, string> = {
  m: 'STRIPE_PRICE_M',
  e: 'STRIPE_PRICE_E',
  s: 'STRIPE_PRICE_S',
  balloons: 'STRIPE_PRICE_BALLOONS',
  regs: 'STRIPE_PRICE_REGS',
  bundle: 'STRIPE_PRICE_BUNDLE',
  logbook: 'STRIPE_PRICE_LOGBOOK',
  // FAM One (linha separada das licenças): cursos de familiarização,
  // compra única. Sem a env definida, o checkout responde "price not
  // configured" (degrada bem).
  'fam-a220': 'STRIPE_PRICE_FAM_A220',
  'fam-b767': 'STRIPE_PRICE_FAM_B767',
  'fam-a320': 'STRIPE_PRICE_FAM_A320',
  'fam-a330': 'STRIPE_PRICE_FAM_A330',
  'fam-b727': 'STRIPE_PRICE_FAM_B727',
  'fam-a350': 'STRIPE_PRICE_FAM_A350',
  'fam-atr72': 'STRIPE_PRICE_FAM_ATR72',
  'fam-b737': 'STRIPE_PRICE_FAM_B737',
  // Training (21/dez/2026): os 6 cursos Training ganham rota de
  // compra pela primeira vez (antes abriam com o acesso do curso) +
  // o pacote dos 6. Preços da tabela final: cursos C$29,90 (Inspection
  // C$39,90); pacote C$119,00. Validade do passe único: 12 meses
  // (purchaseRules), ao contrário dos 6 do FAM aeronave.
  'fam-dgr1': 'STRIPE_PRICE_TRAINING_DGR1',
  'fam-cs1': 'STRIPE_PRICE_TRAINING_CS1',
  'fam-insp1': 'STRIPE_PRICE_TRAINING_INSP1',
  'fam-fts1': 'STRIPE_PRICE_TRAINING_FTS1',
  'fam-ewis1': 'STRIPE_PRICE_TRAINING_EWIS1',
  'fam-wops1': 'STRIPE_PRICE_TRAINING_WOPS1',
  'training-bundle': 'STRIPE_PRICE_TRAINING_BUNDLE',
  // FAA One (LIVE 30/nov/2026): um passe por prova escrita + o pacote
  // A&P (as três). Tabela final 21/dez/2026: prova C$47,20; pacote
  // C$122,40. Sem a env definida, o checkout responde "price not
  // configured" (degrada bem, padrão FAM).
  'faa-general': 'STRIPE_PRICE_FAA_GENERAL',
  'faa-airframe': 'STRIPE_PRICE_FAA_AIRFRAME',
  'faa-powerplant': 'STRIPE_PRICE_FAA_POWERPLANT',
  'faa-bundle': 'STRIPE_PRICE_FAA_BUNDLE',
  // ANAC One (LIVE 30/nov/2026): um passe por módulo + o pacote MMA
  // completo. Tabela final 21/dez/2026: módulo C$17,20; pacote
  // C$47,20. Sem a env definida, o checkout responde "price not
  // configured" (degrada bem, padrão FAM/FAA).
  'anac-basico': 'STRIPE_PRICE_ANAC_BASICO',
  'anac-cel': 'STRIPE_PRICE_ANAC_CELULA',
  'anac-gmp': 'STRIPE_PRICE_ANAC_GMP',
  'anac-avi': 'STRIPE_PRICE_ANAC_AVIONICOS',
  'anac-bundle': 'STRIPE_PRICE_ANAC_BUNDLE',
  // EASA One: um passe por trilha Part-66 (A/B1/B2/B3) + o pacote
  // das 4 trilhas. Tabela final 21/dez/2026: trilha C$47,20; pacote
  // C$122,40. Sem a env definida, o checkout responde "price not
  // configured" (degrada bem, padrão FAM/FAA/ANAC).
  'easa-a': 'STRIPE_PRICE_EASA_A',
  'easa-b1': 'STRIPE_PRICE_EASA_B1',
  'easa-b2': 'STRIPE_PRICE_EASA_B2',
  'easa-b3': 'STRIPE_PRICE_EASA_B3',
  'easa-bundle': 'STRIPE_PRICE_EASA_BUNDLE',
  // English for Mechanics (aprovado Charles 19/dez/2026): sozinho
  // C$39,90 uma vez / 12 meses. Sem env, degrada bem.
  english: 'STRIPE_PRICE_ENGLISH',
  // Math for Mechanics (aprovado Charles 19/dez/2026, deploy
  // autorizado 20/dez/2026): sozinho C$39,90 uma vez / 12 meses,
  // mesmo padrão do English. Sem env, degrada bem.
  math: 'STRIPE_PRICE_MATH',
  // Metrology for Mechanics (aprovado Charles 20/dez/2026): avulso
  // C$39,90 uma vez / 12 meses, add-on sobre qualquer bundle; mensal
  // C$5,90 desde 21/dez/2026 (mapa mensal abaixo). Sem env, degrada.
  metrology: 'STRIPE_PRICE_METROLOGY',
  // Study Sheets (aprovado Charles 20/dez/2026): pack avulso por
  // licença C$39,90 uma vez / 12 meses — as folhas da licença (tronco
  // comum incluído). Quem tem o passe da licença já as tem incluídas;
  // o pack é pra quem quer só as folhas. Sem mensal. Sem env, degrada.
  'sheets-ame': 'STRIPE_PRICE_SHEETS_AME',
  'sheets-faa': 'STRIPE_PRICE_SHEETS_FAA',
  'sheets-anac': 'STRIPE_PRICE_SHEETS_ANAC',
  'sheets-easa': 'STRIPE_PRICE_SHEETS_EASA',
};

// Produtos vendidos como assinatura (o resto é pagamento único).
export const SUBSCRIPTION_LICENCES = ['logbook'];

// Opção MENSAL dos passes (decisão do Charles, 28/nov/2026; tabela
// final 21/dez/2026: mensal em TUDO o que se vende — licenças, FAM,
// Training, Skills avulsos e logbook). Sem a env definida, o checkout
// responde "monthly not available" e a UI degrada sem quebrar.
export const LICENCE_MONTHLY_PRICE_ENV: Record<string, string> = {
  m: 'STRIPE_PRICE_M_MONTHLY',
  e: 'STRIPE_PRICE_E_MONTHLY',
  s: 'STRIPE_PRICE_S_MONTHLY',
  balloons: 'STRIPE_PRICE_BALLOONS_MONTHLY',
  regs: 'STRIPE_PRICE_REGS_MONTHLY',
  bundle: 'STRIPE_PRICE_BUNDLE_MONTHLY',
  // Logbook mensal NOVO (21/dez/2026): C$5,40/mês ao lado da
  // assinatura anual (o passe único segue em SUBSCRIPTION_LICENCES).
  logbook: 'STRIPE_PRICE_LOGBOOK_MONTHLY',
  // FAA One: pacote A&P C$17,20 + mensais NOVOS das provas avulsas
  // C$7,20 (21/dez/2026 — antes eram compra única).
  'faa-general': 'STRIPE_PRICE_FAA_GENERAL_MONTHLY',
  'faa-airframe': 'STRIPE_PRICE_FAA_AIRFRAME_MONTHLY',
  'faa-powerplant': 'STRIPE_PRICE_FAA_POWERPLANT_MONTHLY',
  'faa-bundle': 'STRIPE_PRICE_FAA_BUNDLE_MONTHLY',
  // ANAC One: pacote MMA C$7,20 + mensais NOVOS dos módulos avulsos
  // C$4,90 (21/dez/2026 — antes eram compra única).
  'anac-basico': 'STRIPE_PRICE_ANAC_BASICO_MONTHLY',
  'anac-cel': 'STRIPE_PRICE_ANAC_CELULA_MONTHLY',
  'anac-gmp': 'STRIPE_PRICE_ANAC_GMP_MONTHLY',
  'anac-avi': 'STRIPE_PRICE_ANAC_AVIONICOS_MONTHLY',
  'anac-bundle': 'STRIPE_PRICE_ANAC_BUNDLE_MONTHLY',
  // FAM One: mensal NOVO C$8,40 por aeronave (21/dez/2026 — antes era
  // compra única). A concessão mensal corre enquanto a assinatura
  // estiver ativa (webhook renova pelo período da subscrição).
  'fam-a220': 'STRIPE_PRICE_FAM_A220_MONTHLY',
  'fam-b767': 'STRIPE_PRICE_FAM_B767_MONTHLY',
  'fam-a320': 'STRIPE_PRICE_FAM_A320_MONTHLY',
  'fam-a330': 'STRIPE_PRICE_FAM_A330_MONTHLY',
  'fam-b727': 'STRIPE_PRICE_FAM_B727_MONTHLY',
  'fam-a350': 'STRIPE_PRICE_FAM_A350_MONTHLY',
  'fam-atr72': 'STRIPE_PRICE_FAM_ATR72_MONTHLY',
  'fam-b737': 'STRIPE_PRICE_FAM_B737_MONTHLY',
  // Training: mensal NOVO C$5,90 por curso; pacote C$21,20.
  'fam-dgr1': 'STRIPE_PRICE_TRAINING_DGR1_MONTHLY',
  'fam-cs1': 'STRIPE_PRICE_TRAINING_CS1_MONTHLY',
  'fam-insp1': 'STRIPE_PRICE_TRAINING_INSP1_MONTHLY',
  'fam-fts1': 'STRIPE_PRICE_TRAINING_FTS1_MONTHLY',
  'fam-ewis1': 'STRIPE_PRICE_TRAINING_EWIS1_MONTHLY',
  'fam-wops1': 'STRIPE_PRICE_TRAINING_WOPS1_MONTHLY',
  'training-bundle': 'STRIPE_PRICE_TRAINING_BUNDLE_MONTHLY',
  // Skills avulsos: mensal NOVO C$5,90 (English, Math, Metrology —
  // 21/dez/2026; antes eram compra única).
  english: 'STRIPE_PRICE_ENGLISH_MONTHLY',
  math: 'STRIPE_PRICE_MATH_MONTHLY',
  metrology: 'STRIPE_PRICE_METROLOGY_MONTHLY',
  // EASA One: ao contrário do FAA/ANAC, o mensal existe em CADA
  // trilha E no pacote (decisão do proprietário, 12/dez/2026):
  // trilha fundador C$13,20 / regular C$17,20; pacote fundador
  // C$17,20 / regular C$22,40.
  'easa-a': 'STRIPE_PRICE_EASA_A_MONTHLY',
  'easa-b1': 'STRIPE_PRICE_EASA_B1_MONTHLY',
  'easa-b2': 'STRIPE_PRICE_EASA_B2_MONTHLY',
  'easa-b3': 'STRIPE_PRICE_EASA_B3_MONTHLY',
  'easa-bundle': 'STRIPE_PRICE_EASA_BUNDLE_MONTHLY',
  // Bundle licença M + inglês C$14,90/mês (11,20+3,70).
  'english-bundle': 'STRIPE_PRICE_ENGLISH_BUNDLE_MONTHLY',
  // Bundle licença M + inglês + matemática C$16,90/mês (14,90+2,00).
  // O english-bundle C$14,90 fica como está (grandfathered, SEM
  // matemática) — quem o tem e quer matemática compra o passe único
  // 'math' como add-on, ou cancela e assina este.
  'math-bundle': 'STRIPE_PRICE_MATH_BUNDLE_MONTHLY',
  // Bundle licença M + matemática C$14,90/mês (espelho do
  // english-bundle, SEM inglês). Sem a env definida, o checkout
  // responde "monthly not available yet" (degrada bem).
  'licence-math-bundle': 'STRIPE_PRICE_LICENCE_MATH_BUNDLE_MONTHLY',
};

// As 5 licenças: o bundle libera todas (decisão do Charles, 28/nov/2026:
// bundle inclui REGS) e o logbook avulso marca o logbook em todas.
export const ALL_LICENCES = ['m', 'e', 's', 'balloons', 'regs'];

// FAA One: o "A&P Bundle" (licence 'faa-bundle' no checkout) concede as
// três provas escritas — o webhook usa esta lista como alvo do pacote.
// Os ids individuais estão nos mapas de preço acima desde o lançamento
// (30/nov/2026); os produtos/preços LIVE no Stripe são criados pelo dono
// (a chave live mora só na Vercel) — sem as envs STRIPE_PRICE_FAA_*, o
// checkout degrada pra "price not configured", como o FAM antes dos
// preços existirem.
export const ALL_FAA_LICENCES = ['faa-general', 'faa-airframe', 'faa-powerplant'];

// ANAC One (LIVE 30/nov/2026): the four ANAC tracks — the Básico
// common core plus the CEL/GMP/AVI habilitações. The "MMA Bundle"
// (licence 'anac-bundle' no checkout) concede os quatro módulos — o
// webhook usa esta lista como alvo do pacote. Os produtos/preços LIVE
// no Stripe são criados pelo dono (a chave live mora só na Vercel) —
// sem as envs STRIPE_PRICE_ANAC_*, o checkout degrada pra "price not
// configured", como o FAA antes dos preços existirem. Gateway é o
// Stripe em CAD (decisão dele de 30/nov/2026 — Hotmart superada).
export const ALL_ANAC_LICENCES = ['anac-basico', 'anac-cel', 'anac-gmp', 'anac-avi'];

// EASA One (fiação comercial 12/dez/2026): as quatro trilhas Part-66
// (A, B1, B2, B3). O pacote EASA (licence 'easa-bundle' no checkout)
// concede as quatro — o webhook usa esta lista como alvo do pacote.
// Os produtos/preços LIVE no Stripe são criados pelo dono (a chave
// live mora só na Vercel) — sem as envs STRIPE_PRICE_EASA_*, o
// checkout degrada pra "price not configured", como o FAA/ANAC antes
// dos preços existirem.
export const ALL_EASA_LICENCES = ['easa-a', 'easa-b1', 'easa-b2', 'easa-b3'];
