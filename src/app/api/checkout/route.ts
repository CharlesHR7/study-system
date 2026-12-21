import { NextRequest, NextResponse } from 'next/server';
import { getSessionUserId } from '@/lib/serverAuth';
import { getStripe, LICENCE_PRICE_ENV, LICENCE_MONTHLY_PRICE_ENV, SUBSCRIPTION_LICENCES } from '@/lib/stripe';
import { getProduct } from '@/lib/families';
import { resolveLogbookAlreadyActive, resolveUpgrade } from '@/lib/upgradeServer';
import { recordFunnelEvent } from '@/lib/funnel.server';

// Cria a sessão de checkout do Stripe pro passe de uma licença (ou o pacote).
export async function POST(req: NextRequest) {
  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ ok: false, error: 'Payments are not configured yet' }, { status: 501 });
  }

  // F9 (Missão 4): resolução de sessão partilhada — antes era uma cópia
  // inline da sequência cookie→Session→expiração; a rota só precisa do
  // userId (metadata do Stripe), nunca lê a linha User.
  const userId = await getSessionUserId();
  if (!userId) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json().catch(() => ({} as any));
  const licence = String(body?.licence ?? '');

  // Guarda de família 'coming' (auditoria do Agente 05, 12/dez/2026 —
  // P4, MÉDIA CONFIRMADA): a protecção de uma família por lançar NÃO
  // pode ser só "ainda não há preços". Se as envs STRIPE_PRICE_* de
  // uma família 'coming' forem definidas ANTES do flip (ordem normal
  // de lançamento: preços primeiro, flip depois), um POST directo
  // autenticado venderia passes de módulos fechados — pago mas
  // trancado, receita de chargeback. Por isso a rota resolve o
  // produto no REGISTRO (lib/families) e recusa qualquer produto cuja
  // família esteja 'coming': a venda só abre com o flip da família,
  // por construção. Produto desconhecido segue o caminho de sempre
  // ("Invalid licence or price not configured" abaixo).
  // Study Sheets avulsas: fora de venda desde 21/dez/2026 (decisão do
  // dono) — as folhas estão incluídas no passe da licença. Recusa no
  // servidor, não só na vitrine: POST direto também não compra.
  // (Os produtos/pagamentos antigos no Stripe ficam intactos; quem
  // comprou mantém o acesso pelo webhook/entitlement.)
  if (licence.startsWith('sheets-')) {
    return NextResponse.json(
      { ok: false, error: 'Study Sheets are included in the licence pass and are no longer sold separately' },
      { status: 400 },
    );
  }
  const registryEntry = getProduct(licence);
  if (registryEntry && registryEntry.family.status === 'coming') {
    return NextResponse.json(
      { ok: false, error: 'This product is not available yet' },
      { status: 400 },
    );
  }
  // Plano: sem o campo `plan` (ou 'one-time') o comportamento é o de hoje —
  // passe único, ou assinatura no caso do logbook. 'monthly' é a opção
  // mensal dos passes de licença (assinatura com o preço mensal).
  const plan = String(body?.plan ?? 'one-time');

  let price: string | undefined;
  let mode: 'payment' | 'subscription';
  let planType: string;

  if (plan === 'monthly') {
    // Sem preço mensal no mapa → rejeita aqui, antes de qualquer
    // chamada. Desde 21/dez/2026 todos os produtos vendidos têm
    // mensal no mapa (FAM e logbook incluídos).
    const monthlyEnvName = LICENCE_MONTHLY_PRICE_ENV[licence];
    if (!monthlyEnvName) {
      return NextResponse.json({ ok: false, error: 'Monthly plan is not available for this product' }, { status: 400 });
    }
    price = process.env[monthlyEnvName];
    if (!price) {
      return NextResponse.json({ ok: false, error: 'Monthly plan is not available yet' }, { status: 400 });
    }
    mode = 'subscription';
    planType = 'monthly';
  } else {
    const envName = LICENCE_PRICE_ENV[licence];
    price = envName ? process.env[envName] : undefined;
    if (!price) {
      return NextResponse.json({ ok: false, error: 'Invalid licence or price not configured' }, { status: 400 });
    }
    mode = SUBSCRIPTION_LICENCES.includes(licence) ? 'subscription' : 'payment';
    planType = mode === 'subscription' ? 'subscription' : 'one-time';
  }

  // F17 (decisão + emenda do dono, 3/dez/2026) + extensão e correcção
  // do dono (3/dez/2026, 15:58/16:00): guardas de coexistência
  // único × mensal NO SERVIDOR (a UI só antecipa; quem manda é aqui):
  //  - mensal com passe único activo na mesma licença → recusado
  //    (MONTHLY_BLOCKED_BY_PASS);
  //  - mensal com mensal já activo na mesma licença → recusado
  //    (MONTHLY_ALREADY_ACTIVE — segundo mensal = cobrança dupla);
  //  - único com mensal activo na mesma licença → UPGRADE: desconto
  //    proporcional pelos dias não usados (calculado da subscrição
  //    real) aplicado uma vez via cupão de valor, e as subscrições
  //    mensais seguem no metadata para o webhook as cancelar ao
  //    activar; o passe das licenças convertidas começa NA COMPRA
  //    (não estende do fim do período mensal — no upgrade, só o
  //    desconto; correcção do dono, 3/dez/2026, ~16:30);
  //  - único com passe único já activo → RENOVAÇÃO: a compra segue;
  //    a concessão no webhook SOMA a duração ao fim actual de cada
  //    licença coberta, e a revisão de compra mostrou o aviso com as
  //    datas (via /api/checkout/renewal-quote) antes do pagamento.
  //  - único que toca mas não substitui um bundle mensal vivo
  //    (english-bundle M+English / licence-math-bundle M+Math /
  //    math-bundle M+English+Math) → recusado (ENGLISH_BUNDLE_ACTIVE
  //    / LICENCE_MATH_BUNDLE_ACTIVE / MATH_BUNDLE_ACTIVE); 'math'
  //    único sobre o english-bundle e 'english' único sobre o
  //    licence-math-bundle são add-ons e passam; 'metrology' único
  //    (C$39,90/12m) é add-on sobre QUALQUER bundle — não toca
  //    m/english/math, passa sempre (recompra renova somando tempo);
  //  - logbook avulso: fora das guardas F17 (não tem as duas formas),
  //    mas com guarda própria anti-duplicado (09-SEX-01, 18/dez/2026,
  //    decisão do proprietário): quem já tem as funções do logbook
  //    activas — assinatura anual vigente ou incluídas num passe —
  //    não compra outra vez (LOGBOOK_ALREADY_ACTIVE, segunda
  //    subscrição pelo mesmo acesso = cobrança dupla). Acesso
  //    vencido passa: é renovação legítima.
  let upgradeCoupon: string | undefined;
  let upgradeFrom: string | undefined;
  let upgradeDiscountCents = 0;
  if (licence === 'logbook') {
    if (await resolveLogbookAlreadyActive(userId)) {
      return NextResponse.json(
        {
          ok: false,
          code: 'LOGBOOK_ALREADY_ACTIVE',
          error:
            'You already have the logbook active on your account — there is no need to buy it again.',
        },
        { status: 409 },
      );
    }
  } else {
    const resolution = await resolveUpgrade(
      stripe,
      userId,
      licence,
      plan === 'monthly' ? 'monthly' : 'one-time',
    );
    if (resolution.decision.kind === 'block-monthly') {
      return NextResponse.json(
        {
          ok: false,
          code: 'MONTHLY_BLOCKED_BY_PASS',
          error:
            'Monthly is not available for this licence while your 12-month pass is active.',
        },
        { status: 409 },
      );
    }
    if (resolution.decision.kind === 'block-monthly-duplicate') {
      return NextResponse.json(
        {
          ok: false,
          code: 'MONTHLY_ALREADY_ACTIVE',
          error: 'You already have an active monthly plan for this licence.',
        },
        { status: 409 },
      );
    }
    if (resolution.decision.kind === 'block-english-bundle-overlap') {
      return NextResponse.json(
        {
          ok: false,
          code: 'ENGLISH_BUNDLE_ACTIVE',
          error:
            'Your Licence M + English monthly bundle already includes this — buying it again would charge you twice. Cancel the bundle first if you want to switch to a 12-month pass.',
        },
        { status: 409 },
      );
    }
    if (resolution.decision.kind === 'block-licence-math-bundle-overlap') {
      return NextResponse.json(
        {
          ok: false,
          code: 'LICENCE_MATH_BUNDLE_ACTIVE',
          error:
            'Your Licence M + Math monthly bundle already includes this — buying it again would charge you twice. Cancel the bundle first if you want to switch to a 12-month pass.',
        },
        { status: 409 },
      );
    }
    if (resolution.decision.kind === 'block-math-bundle-overlap') {
      return NextResponse.json(
        {
          ok: false,
          code: 'MATH_BUNDLE_ACTIVE',
          error:
            'Your Licence M + English + Math monthly bundle already includes this — buying it again would charge you twice. Cancel the bundle first if you want to switch to a 12-month pass.',
        },
        { status: 409 },
      );
    }
    if (resolution.decision.kind === 'upgrade' && resolution.subscriptions.length > 0) {
      upgradeFrom = resolution.subscriptions.map((s) => s.id).join(',');
      if (resolution.discountCents > 0) {
        // O desconto nunca pode comer o preço até zero: fica sempre
        // pelo menos C$0.50 de cobrança (mínimo prático do Stripe).
        let cap = resolution.discountCents;
        try {
          const priceObj: any = await stripe.prices.retrieve(price as string);
          const unit = Number(priceObj?.unit_amount);
          if (Number.isFinite(unit) && unit > 50) cap = Math.min(cap, unit - 50);
        } catch { /* sem preço legível, vale o desconto calculado */ }
        if (cap > 0) {
          const coupon = await stripe.coupons.create({
            amount_off: cap,
            currency: resolution.currency,
            duration: 'once',
            name: 'Upgrade discount — unused monthly days',
            metadata: { userId, licence, purpose: 'f17-upgrade-discount' },
          });
          upgradeCoupon = coupon.id;
          upgradeDiscountCents = cap;
        }
      }
    }
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? req.nextUrl.origin;
  const checkout = await stripe.checkout.sessions.create({
    mode,
    line_items: [{ price, quantity: 1 }],
    // Campo de código promocional no Stripe: é onde os cupons do Hub
    // One (emitidos pelo admin contra o saldo de pontos do usuário)
    // são aplicados na compra (30/nov/2026). Com o cupão do desconto de
    // upgrade, o Stripe não aceita os dois mecanismos na mesma sessão
    // — o desconto entra pelo cupão, directo no preço.
    ...(upgradeCoupon
      ? { discounts: [{ coupon: upgradeCoupon }] }
      : { allow_promotion_codes: true }),
    success_url: `${appUrl}/app/hub?checkout=success`,
    cancel_url: `${appUrl}/pricing?checkout=cancelled`,
    metadata: {
      userId,
      licence,
      planType,
      ...(upgradeFrom
        ? { upgradeFrom, upgradeDiscountCents: String(upgradeDiscountCents) }
        : {}),
    },
    ...(mode === 'subscription'
      ? { subscription_data: { metadata: { userId, licence, planType } } }
      : // Compras únicas também geram fatura no Stripe (assinatura já
        // fatura automaticamente) — é a fatura do histórico de compras.
        { invoice_creation: { enabled: true } }),
  });

  // D6: início de checkout (a sessão do Stripe nasceu). A compra em
  // si vive em Purchase/webhook — aqui grava-se só o passo do funil.
  // Fail-soft: nunca pode partir uma venda.
  await recordFunnelEvent({
    name: 'checkout_start',
    userId,
    path: '/app/checkout',
    meta: { licence, planType },
  });

  return NextResponse.json({ ok: true, url: checkout.url });
}
