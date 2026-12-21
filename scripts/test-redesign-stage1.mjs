/* Etapa 1 do redesign (16/dez/2026, aprovação do dono — "Manda ver" /
   "Aprovado"; mock auditoria/mock-limpeza-2026-12-16/conta.html +
   montra.html; veredicto §3, §5, §10, §11). Guarda no código:
   (1) cabeçalho enxuto: marca contextual + caixa (única casa, com
   fetch de não lidos) + idioma compacto + avatar; SEM Worlds, SEM
   troféu, SEM fileira de idiomas, SEM botão My Account, SEM
   LogoutButton;
   (2) painel do avatar: identidade de /api/me/profile, atalhos para
   a conta e as suas âncoras (#billing, #achievements) e o ÚNICO
   Sign Out da moldura (POST /api/auth/logout);
   (3) sidebar: zona My Hangar SEM caixa e SEM sign out (o resto fica
   até à Etapa 2);
   (4) conta: UM Refresh visível (o da página) que dispara também o
   snapshot de planos (refreshSignal → PlansSection, que esconde o
   seu botão com hideRefreshButton); quatro secções primárias com
   âncoras profile/billing/achievements; detalhe de acessos dentro
   de <details>; ProgressCard INTEIRO na secção Achievements (a sua
   mudança é a Etapa 3); Hub/Logbook/Admin continuam na página;
   (5) PlansSection: grupos por família nascem colapsados no resumo
   ("N of M active" = plGroupSummary) — detalhe por passe só na
   expansão;
   (6) montra: FamilyStrip enxuta — SEM contagens (pvQuestions /
   familyUniqueQuestions fora do cartão), preço "passes from" do
   registo e UMA acção pvViewPlans para /pricing; a faixa de
   fundador (foundingEndsNote) foi ABOLIDA a 21/dez/2026 — nenhuma
   página comercial a renderiza; o /pricing tem pill própria
   Continuing Training (painel 'training', selo /emblems/training.png).
   Run from the repo root:  node scripts/test-redesign-stage1.mjs
*/
import fs from 'node:fs';

let failures = 0;
function check(label, cond, extra = '') {
  if (cond) console.log(`  ok  ${label}`);
  else {
    failures += 1;
    console.log(`FAIL  ${label} ${extra}`);
  }
}
const read = (p) => fs.readFileSync(p, 'utf8');

const layout = read('src/app/app/layout.tsx');
const sidebar = read('src/components/layout/AppSidebar.tsx');
const account = read('src/app/app/account/page.tsx');
const plans = read('src/components/student/PlansSection.tsx');
const home = read('src/components/home/HomePage.tsx');
const pricing = read('src/app/pricing/page.tsx');
const i18n = read('src/lib/i18n.tsx');

/* (1) cabeçalho enxuto */
check('header: caixa de correspondência presente com fetch de não lidos',
  layout.includes('NotificationMailbox') && layout.includes("fetch('/api/notifications'"));
check('header: idioma compacto (CompactLanguageMenu sobre LANGS)',
  layout.includes('CompactLanguageMenu') && layout.includes('LANGS.map'));
check('header: avatar presente (AvatarMenu)',
  layout.includes('AvatarMenu'));
check('header: SEM Worlds, SEM troféu, SEM fileira de idiomas, SEM LogoutButton',
  !layout.includes('WorldsMenu') && !layout.includes('Trophy') &&
  !layout.includes('LanguageSwitcher') && !layout.includes('<LogoutButton') &&
  !layout.includes("components/auth/LogoutButton'"));
check('header: marca contextual da área preservada (wordmark EASA ONE)',
  layout.includes("wordmark: 'EASA ONE'") && layout.includes("pathname?.startsWith('/app/easa')"));
check('header: guarda de sessão /api/auth/me intacta',
  layout.includes("fetch('/api/auth/me'"));

/* (2) painel do avatar */
check('avatar: identidade de /api/me/profile (username + email)',
  layout.includes("fetch('/api/me/profile'") && layout.includes('j.user.username') && layout.includes('j.user.email'));
check('avatar: iniciais derivadas do utilizador (initialsOf)',
  layout.includes('function initialsOf'));
check('avatar: atalhos My Profile / Account Settings para a conta',
  layout.includes("t('hdrProfile')") && layout.includes("t('hdrSettings')") && layout.includes('ROUTES.account'));
check('avatar: Billing & Purchases → âncora #billing; Achievements → #achievements',
  layout.includes('/app/account#billing') && layout.includes('/app/account#achievements') &&
  layout.includes("t('hdrBilling')") && layout.includes("t('hdrAchievements')"));
check('avatar: Sign Out é o POST /api/auth/logout (único da moldura)',
  layout.includes("fetch('/api/auth/logout'") && layout.includes("t('sbSignOut')"));

/* (3) sidebar desduplicada */
check('sidebar: SEM item de caixa e SEM sign out na zona My Hangar',
  !sidebar.includes('ROUTES.notifications') && !sidebar.includes('sbSignOut') &&
  !sidebar.includes('/api/auth/logout'));
// Etapa 2 do redesign (16/dez/2026): a zona My Hangar da Etapa 1 foi
// substituída pela rota real (ver test-redesign-stage2.mjs) — os itens
// pessoais (conta) vivem agora na página da conta/painel do avatar e o
// Ranking na Shelf 05. Da Etapa 1 fica: prateleiras + ranking presente.
check('sidebar: prateleiras intactas e ranking presente (movido p/ Shelf 05 na Etapa 2)',
  sidebar.includes("id: 'exams'") && sidebar.includes('ROUTES.ranking'));

/* (4) conta — Refresh único + quatro secções */
check('conta: Refresh da página incrementa o sinal de planos',
  account.includes('setPlansRefreshSignal'));
check('conta: PlansSection montada sem botão próprio e com o sinal',
  account.includes('<PlansSection hideRefreshButton refreshSignal={plansRefreshSignal} />'));
check('conta: quatro secções primárias com âncoras',
  account.includes('id="profile"') && account.includes('id="billing"') && account.includes('id="achievements"') &&
  account.includes("t('acnProfileSettings')") && account.includes("t('acnPurchasesAccess')") &&
  account.includes("t('acnAchievementsTitle')"));
check('conta: detalhe de acessos dentro de <details> + grant como linha discreta',
  account.includes('<details>') && account.includes("t('acnAccessDetails')") && account.includes("t('acnReviewerTitle')"));
check('conta: password (ChangePassword) e nota de idioma na secção Profile',
  account.includes('<ChangePassword />') && account.includes("t('acnLangNote')"));
check('conta: ProgressCard INTEIRO na página (mudança = Etapa 3)',
  account.includes('<ProgressCard'));
check('conta: Hub One, Logbook e Admin continuam na página',
  account.includes("t('acnHubTitle')") && account.includes("t('acnLogbookTitle')") && account.includes('data.admin?.isSiteAdmin'));
check('conta: Billing continua com o portal Stripe (ManageBilling)',
  account.includes('<ManageBilling />'));

/* (5) PlansSection */
check('plans: hideRefreshButton esconde o Refresh próprio; refreshSignal dispara refresh',
  plans.includes('hideRefreshButton') && plans.includes('refreshSignal > 0') && plans.includes('!hideRefreshButton'));
check('plans: grupos nascem colapsados no resumo por família',
  plans.includes('const collapsible = true;') && plans.includes("t('plGroupSummary')"));

/* (6) montra — landing NOVA (21/dez/2026): a FamilyStrip saiu da
   landing; a secção de preços própria mostra a tabela final e os
   cartões apontam para os painéis existentes do /pricing. */
check('montra nova: sem FamilyStrip na landing',
  !home.includes('function FamilyStrip'));
check('montra nova: tabela final 21/dez na landing (AME 128.2/248.2) + CTA → /pricing',
  home.includes('128.2') && home.includes('248.2') && home.includes('ROUTES.pricing'));
check('pricing: faixa de fundador ABOLIDA (21/dez/2026) — foundingEndsNote não renderiza',
  !pricing.includes("t('foundingEndsNote')"));
check('pricing: pill Continuing Training própria no alternador (painel training + selo)',
  pricing.includes("'training'") && pricing.includes('/emblems/training.png') &&
  pricing.includes("panel === 'training'") && pricing.includes('<TrainingPanel />'));

/* i18n das chaves novas ×4 */
for (const key of ['hdrProfile', 'hdrSettings', 'hdrBilling', 'hdrAchievements', 'hdrLanguage',
  'acnProfileSettings', 'acnPurchasesAccess', 'acnAchievementsTitle', 'acnLangNote',
  'acnAccessDetails', 'acnAchSummary', 'pvViewPlans']) {
  const count = (i18n.match(new RegExp(`    ${key}:`, 'g')) ?? []).length;
  check(`i18n: ${key} presente ×4`, count === 4, `encontrado ×${count}`);
}

console.log(failures === 0 ? '\nSTAGE1 GUARD: ALL PASS' : `\nSTAGE1 GUARD: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
