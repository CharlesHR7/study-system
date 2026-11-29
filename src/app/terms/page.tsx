import Link from 'next/link';
import { ArrowLeft, FileText } from 'lucide-react';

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

export default function TermsPage() {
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
              <FileText className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <div className="eyebrow">Legal</div>
              <h1 className="page-title">Terms of Use</h1>
              <p className="page-intro">
                Last updated: {LAST_UPDATED}
              </p>
            </div>
          </div>
        </div>

        <Card className="card-std">
          <CardHeader>
            <CardTitle className="font-display text-[#0d213f]">TERMS OF USE — AME ONE</CardTitle>
            <CardDescription className="text-[#64748b]">Effective as of {LAST_UPDATED}</CardDescription>
          </CardHeader>

          <CardContent className="space-y-8 text-sm leading-relaxed text-[#334155]">
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">Purpose of the App</h2>
              <p>
                AME ONE is an educational platform designed to help users prepare
                for aviation maintenance exams, including Transport Canada AME
                examinations.
              </p>
              <p>
                AME ONE is not affiliated with, endorsed by, or operated by
                Transport Canada or any government authority.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">Educational Use Only</h2>
              <p>
                All content provided in AME ONE is for study and educational
                purposes only.
              </p>
              <p>
                The app does not guarantee exam success, certification,
                licensing, or employment.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">User Accounts</h2>
              <p>
                Users are responsible for maintaining the confidentiality of
                their account.
              </p>
              <p>You must provide accurate information during registration.</p>
              <p>
                Accounts may be suspended or terminated if misuse or abuse is
                detected.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">Credits and Payments</h2>
              <p>
                AME ONE uses a credit-based system to access certain features.
              </p>
              <p>
                Credits are consumed when starting specific activities (e.g.
                practice tests).
              </p>
              <p>Credits are non-refundable, unless required by applicable law.</p>
              <p>
                Users are responsible for confirming actions before spending
                credits.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">Intellectual Property</h2>
              <p>
                All content, including questions, explanations, layouts, and
                branding, is the property of AME ONE or its content partners.
              </p>
              <p>
                Content may not be copied, redistributed, or resold without
                permission.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">Limitation of Liability</h2>
              <p>AME ONE is provided “as is”.</p>
              <p>
                AME ONE is not responsible for exam results, licensing
                decisions, career outcomes, or errors or omissions in content.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">Changes to the Service</h2>
              <p>
                AME ONE may update features, content, pricing, or these Terms at
                any time.
              </p>
              <p>
                Continued use of the app constitutes acceptance of the updated
                Terms.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-semibold text-[#0d213f]">Governing Law</h2>
              <p>These Terms are governed by the laws of Canada.</p>
            </section>

            {/* Bottom cross-link */}
            <section className="pt-6 border-t border-[#d7dee8]">
              <div className="inset-panel space-y-3">
                <p className="text-sm text-[#64748b]">
                  For details on how personal information is collected, used,
                  and protected, please review our Privacy Policy.
                </p>

                <Button asChild variant="outline" className="btn-outline-light">
                  <Link href={ROUTES.privacy}>View Privacy Policy</Link>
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
