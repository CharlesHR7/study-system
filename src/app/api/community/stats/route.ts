import { NextResponse } from 'next/server';

import { getCommunityStats } from '@/lib/communityStatsServer';

export const runtime = 'nodejs';

// GET /api/community/stats — PÚBLICO (sem autenticação), Missão 4 · NF-02.
//
// Devolve APENAS os dois agregados { registered, online } — nenhum id,
// email ou qualquer dado pessoal; é impossível reconstruir contas a
// partir da resposta. Os números são contagens reais da BD (critério
// "online" = sessão não expirada, documentado em lib/communityStats.ts).
//
// Cache: 60 s em memória no servidor (lib/communityStatsServer) +
// `s-maxage=60` para a CDN. Se a BD falhar → 503 e o cliente esconde o
// bloco; NUNCA se devolvem números fabricados.
export async function GET() {
  try {
    const stats = await getCommunityStats();
    return NextResponse.json(stats, {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120',
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Community stats unavailable' },
      { status: 503 },
    );
  }
}
