import { NextResponse } from 'next/server';

// RETIRED (pre-launch audit A4 + product decision, Nov 28 2026): the
// vestigial credit system is gone. Module access comes only from the
// licence-plan map (Stripe passes, admin grants, reviewer grants) —
// credits no longer unlock anything, anywhere.
export async function POST() {
  return NextResponse.json(
    { ok: false, error: 'Credit unlocks have been retired. Access is plan-based.' },
    { status: 410 },
  );
}
