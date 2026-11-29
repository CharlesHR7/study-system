import Link from 'next/link';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib/routes';
import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';

const LAST_UPDATED = '2026-01-01';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <div className="page-shell flex-1 w-full">
        {/* Top bar */}
        <div className="page-topbar">
          <Button asChild variant="outline" className="btn-outline-light">
            <Link href={ROUTES.landing} className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </Button>

          <div className="section-tag">Legal</div>
        </div>

        {/* Header */}
        <div className="page-header">
          <div className="flex items-start gap-3">
            <div className="page-header-icon">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <div className="eyebrow">Legal</div>
              <h1 className="page-title">Privacy Policy</h1>
              <p className="page-intro">
                Last updated: {LAST_UPDATED}
              </p>
            </div>
          </div>
        </div>

        <Card className="card-std">
          <CardHeader>
            <CardTitle className="font-display text-[#0d213f]">PRIVACY POLICY — AME ONE</CardTitle>
            <CardDescription className="text-[#64748b]">Effective as of {LAST_UPDATED}</CardDescription>
          </CardHeader>

          <CardContent className="space-y-8 text-sm leading-relaxed text-[#334155]">
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">Information We Collect</h2>
              <p>
                We may collect: name and email address, account login
                information, usage data (modules accessed, progress, credits
                used), and feedback voluntarily provided by users.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">How We Use Information</h2>
              <p>
                Your data is used to provide and improve the AME ONE service,
                track study progress, respond to support requests, and improve
                content quality.
              </p>
              <p>We do not sell user data.</p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">
                Data Storage &amp; Security
              </h2>
              <p>
                User data is stored securely using industry-standard practices.
              </p>
              <p>
                We take reasonable measures to protect personal information from
                unauthorized access.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">Sharing of Information</h2>
              <p>
                We do not share personal data with third parties, except when
                required by law or necessary to operate the service (e.g. hosting
                providers).
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">User Rights</h2>
              <p>
                Depending on your jurisdiction (including Canada – PIPEDA), you
                may request access, correction, or deletion of your data, and
                close your account at any time.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">Cookies &amp; Analytics</h2>
              <p>
                AME ONE may use cookies or analytics tools to improve user
                experience.
              </p>
              <p>These tools do not collect sensitive personal information.</p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">Changes to This Policy</h2>
              <p>This Privacy Policy may be updated periodically.</p>
              <p>
                Continued use of the app indicates acceptance of the updated
                policy.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">Contact</h2>
              <p>
                For privacy-related questions, contact:{' '}
                <span className="font-medium text-[#0d213f]">privacy@ameone.app</span>
              </p>
            </section>

            {/* Bottom cross-link */}
            <section className="pt-6 border-t border-[#d7dee8]">
              <div className="inset-panel space-y-3">
                <p className="text-sm text-[#64748b]">
                  For general terms and conditions governing the use of AME ONE,
                  please review our Terms of Use.
                </p>

                <Button asChild variant="outline" className="btn-outline-light">
                  <Link href={ROUTES.terms}>View Terms of Use</Link>
                </Button>
              </div>
            </section>
          </CardContent>
        </Card>
      </div>
      <SiteFooter />
    </div>
  );
}
