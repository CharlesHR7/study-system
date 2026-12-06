import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { redirect } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

import { getHubUser } from '@/lib/hub/server';
import { isAdminEmail } from '@/lib/adminAuth';
import { isSiteAdmin } from '@/lib/siteAdmin';
import { prisma } from '@/lib/prisma';
import { ROUTES } from '@/lib/routes';

export const dynamic = 'force-dynamic';

/**
 * Painel do dono (Charles, 2026-11-29): a porta única de TODOS os
 * controles de admin. Cada cartão é UM destino (regra dele: um controle
 * por destino) — o painel não duplica funcionalidade, só reúne as
 * ferramentas que já existiam espalhadas + os controles novos
 * (especialistas, moderadores, admins). Não é linkado em nenhuma
 * navegação: quem não é admin nem sabe que isto existe.
 *
 * Gate: admin do site (ADMIN_EMAILS ou AdminGrant ativo). O cartão
 * "Admin access" só aparece pro DONO (ADMIN_EMAILS) — conceder admin
 * é o controle mais protegido da casa.
 */
export default async function AdminPanelPage() {
  const user = await getHubUser();
  if (!user) redirect(ROUTES.login);
  if (!(await isSiteAdmin(user.email))) {
    return <div className="p-6 text-[#334155]">This page is for the site admin only.</div>;
  }
  const isOwner = isAdminEmail(user.email);

  // NF-01: contagem de feedback novo no cartão — leitura barata
  // (count indexado por status não é; mas a tabela é pequena) e
  // tolerante a falha: sem contagem, o cartão aparece na mesma.
  let feedbackNew = 0;
  try {
    feedbackNew = await prisma.feedback.count({ where: { status: 'NEW' } });
  } catch {
    feedbackNew = 0;
  }

  // Disputas abertas no cartão (política de 4/dez/2026) — mesma
  // leitura barata e tolerante a falha: enquanto o SQL da tabela
  // Dispute não for colado no Neon, o cartão aparece sem selo.
  let disputesOpen = 0;
  try {
    disputesOpen = await prisma.dispute.count({ where: { status: 'open' } });
  } catch {
    disputesOpen = 0;
  }

  const cards: { href: string; title: string; body: string; ownerOnly?: boolean; badge?: string }[] = [
    {
      href: '/app/admin/reviewers',
      title: 'Access grants',
      body: 'Grant premium access per product (licences, FAM courses, logbook) or full reviewer access, with the duration you set. See who has what, when it expires and who has gone inactive — and revoke per person.',
    },
    {
      href: '/app/admin/merit',
      title: 'Merit grants',
      body: 'Record licence-ranking merit for the two manual paths: a contributed question accepted into the bank, or a real exam result shared and accepted. The member is notified in-app, with his ranking position when he makes the board. Exam merit (above 90% in the app) is automatic and never granted here.',
    },
    {
      href: '/app/admin/feedback',
      title: 'Feedback',
      body: 'The inbox for everything members send: question reports from the study engine, real exam reports and general messages. Read them, follow the link to the reported question, and mark each one handled.',
      badge: feedbackNew > 0 ? `${feedbackNew} new` : undefined,
    },
    {
      href: '/app/admin/disputes',
      title: 'Payment disputes',
      body: 'Bank disputes (chargebacks) on Stripe payments, read-only: opening one pauses the pass, a win restores it with the paused days added, a loss revokes it and cancels the subscription. Evidence is presented in the Stripe dashboard — each dispute links there.',
      badge: disputesOpen > 0 ? `${disputesOpen} open` : undefined,
    },
    {
      href: '/app/admin/specialists',
      title: 'Hub Specialists',
      body: 'Designate Aircraft Specialists per aircraft (the founding designations). A designated Specialist validates and marks winning replies in that aircraft, exactly like an earned one.',
    },
    {
      href: '/app/admin/moderators',
      title: 'Hub Moderators',
      body: 'Appoint and revoke Hub One moderators. The ladder stands: a moderator is appointed from the Specialists (earned or designated).',
    },
    {
      href: '/app/admin/hub',
      title: 'Hub admin log',
      body: 'Every final validation, logged (who, which post, when, points). Annul a validation to reverse its points, and issue coupons against a member’s credit balance.',
    },
    {
      href: '/app/hub-one',
      title: 'Hub moderation queue',
      body: 'Flags, aircraft merge proposals and space management — the live moderation queue inside Hub One.',
    },
    {
      href: '/app/admin/rooms',
      title: 'Member rooms',
      body: 'Community Rooms (Hub One, third area): every member room, the reserved-names list the house edits without a deploy, and the bridge-room metrics readout. House powers over a room run on the room page itself, each one audit-logged.',
    },
    {
      href: '/admin/modules',
      title: 'Module control',
      body: 'Licence and module flags (active / coming soon / maintenance) for the whole family of products.',
    },
    {
      href: '/app/admin/news',
      title: 'Aviation News',
      body: 'Post the dated news of the Aviation News section (newest first). Editorial content is always in English. Drafts stay invisible until published.',
    },
    {
      href: '/app/admin/releases',
      title: 'Release notices',
      body: 'Broadcast a short “what’s new” note to every user’s mailbox. Owner rule: every deploy with user-visible changes gets one — what changed for THEM, in plain language. One slug per notice; re-sending never duplicates.',
    },
    {
      href: '/app/admin/history',
      title: 'History of Aviation',
      body: 'Feed the chronological timeline — manufacturers and aircraft, ordered by year. Editorial content is always in English. Drafts stay invisible until published.',
    },
    {
      href: '/app/admin/library',
      title: 'Reference Library',
      body: 'Public reference documents hosted for download (FAA handbooks, advisory circulars) — always the current edition. Copyright rule: public-domain or officially redistributable only, official source URL required.',
    },
    {
      href: '/app/admin/admins',
      title: 'Admin access',
      body: 'Owner only: grant or revoke the admin role itself. Every grant and revoke is logged. One day, this is how a new admin is promoted.',
      ownerOnly: true,
    },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <Button asChild variant="outline" className="btn-outline-light">
          <Link href={ROUTES.appHome}>
            <ArrowLeft className="h-4 w-4" /> Back to the Lobby
          </Link>
        </Button>
      </div>
      <div>
        <h1 className="text-xl font-bold text-[#0d213f]">Admin panel</h1>
        <p className="text-sm text-[#64748b]">
          One front door for every owner control. Signed in as {user.email}
          {isOwner ? ' (owner)' : ' (admin)'}.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {cards
          .filter((c) => !c.ownerOnly || isOwner)
          .map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="block rounded-[30px] border border-[#d7dee8] bg-white p-5 shadow-sm transition hover:border-[#0d213f]/40 hover:shadow"
            >
              <div className="flex items-center gap-2">
                <div className="text-base font-bold text-[#0d213f]">{c.title}</div>
                {c.badge ? (
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800">
                    {c.badge}
                  </span>
                ) : null}
              </div>
              <p className="mt-1 text-sm text-[#64748b]">{c.body}</p>
            </Link>
          ))}
      </div>
    </div>
  );
}
