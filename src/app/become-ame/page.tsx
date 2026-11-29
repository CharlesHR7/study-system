'use client';

import React from 'react';
import Link from 'next/link';
import {
  GraduationCap,
  ShieldCheck,
  FileText,
  Clock,
  AlertTriangle,
  ArrowLeft,
  Mail,
  ListChecks,
} from 'lucide-react';

import { ROUTES } from '@/lib/routes';
import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="chip-std">
      {children}
    </span>
  );
}

export default function BecomeAMEPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col">
      <SiteHeader />
      <div className="page-shell flex-1 w-full">
        {/* Top bar */}
        <div className="page-topbar">
          <Button asChild variant="outline" className="btn-outline-light">
            <Link href={ROUTES.landing} className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </Link>
          </Button>

          <div className="section-tag">Guide · Transport Canada</div>
        </div>

        {/* Header */}
        <div className="page-header">
          <div className="flex items-start gap-3">
            <div className="page-header-icon">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <div className="eyebrow">How to become an AME</div>
              <h1 className="page-title">
                How to obtain an AME licence in Canada
              </h1>
              <p className="page-intro">
                Educational overview of the typical path (always confirm with Transport Canada).
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <Badge>No credits</Badge>
                <Badge>Informational</Badge>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 items-start">
          {/* What is AME */}
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <ShieldCheck className="h-5 w-5" />
                What is an AME licence?
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                Certification to sign and release aircraft maintenance in Canada (within scope).
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-[#334155]">
                An AME licence confirms you meet experience, knowledge, and competency requirements
                for a given category.
              </p>

              <div className="inset-panel">
                <div className="text-sm font-semibold text-[#0d213f]">
                  Licence categories
                </div>
                <ul className="mt-2 text-sm text-[#334155] space-y-1">
                  <li>
                    <b>M1</b> — smaller aircraft (per category scope)
                  </li>
                  <li>
                    <b>M2</b> — larger/complex aircraft (per category scope)
                  </li>
                  <li>
                    <b>E</b> — Avionics
                  </li>
                  <li>
                    <b>S</b> — Structures
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Disclaimer */}
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                Disclaimer (important)
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                Read before taking action.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="callout-amber">
                <p className="text-sm text-[#0d213f]">
                  <b>Educational information only.</b> Requirements, forms, and policies may change.
                  Always confirm using official Transport Canada sources and your regional office
                  guidance before making decisions.
                </p>
              </div>
              <p className="text-sm text-[#334155]">
                Tip: keep a well-organized “dossier” with documents, translations, experience evidence,
                and training history to reduce back-and-forth.
              </p>
            </CardContent>
          </Card>

          {/* Path for Canadians */}
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <ListChecks className="h-5 w-5" />
                Typical path for Canadians
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                High-level overview (varies by case).
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="text-sm text-[#334155] space-y-2">
                <li>1) Complete applicable training (e.g., approved school/program when required)</li>
                <li>2) Build documented practical experience</li>
                <li>3) Meet exam/knowledge requirements</li>
                <li>4) Submit application package to Transport Canada</li>
              </ul>

              <div className="inset-panel">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0d213f]">
                  <Clock className="h-4 w-4" />
                  Typical timelines
                </div>
                <p className="mt-2 text-sm text-[#334155]">
                  Timelines depend on region, office workload, and how complete/clear your package is.
                  A strong package usually moves faster.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Path for foreigners */}
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Typical path for foreign applicants
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                The focus is proving equivalency through documentation.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="text-sm text-[#334155] space-y-2">
                <li>1) Organize work history (companies, aircraft types, scope of tasks)</li>
                <li>2) Gather training evidence (certificates, courses, logbooks, letters)</li>
                <li>3) Obtain certified translations when applicable</li>
                <li>4) Submit package and respond to any follow-up requests</li>
              </ul>

              <div className="inset-panel">
                <div className="text-sm font-semibold text-[#0d213f]">
                  Certified translations (when applicable)
                </div>
                <p className="mt-2 text-sm text-[#334155]">
                  If documents are not in English or French, you may need certified translations
                  accepted by authorities. Confirm requirements with your regional office.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Documents + Form */}
        <div className="grid gap-4 md:grid-cols-2 items-start">
          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Document checklist (common items)
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                Adjust based on your case and official guidance.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="text-sm text-[#334155] space-y-2">
                <li>• Valid identification</li>
                <li>• Experience evidence (letters, records, logbook)</li>
                <li>• Training certificates and course records</li>
                <li>• Task evidence (ATA/scope when available)</li>
                <li>• Certified translations (if applicable)</li>
              </ul>

              <div className="inset-panel">
                <div className="text-sm font-semibold text-[#0d213f]">
                  Form 26-0638E
                </div>
                <p className="mt-2 text-sm text-[#334155]">
                  Include it when required/requested. The correct version and usage may change—
                  confirm with Transport Canada.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="card-std">
            <CardHeader>
              <CardTitle className="text-[#0d213f] flex items-center gap-2">
                <Mail className="h-5 w-5" />
                Example email to Transport Canada
              </CardTitle>
              <CardDescription className="text-[#64748b]">
                Copy, edit, and personalize.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="inset-panel">
                <p className="text-sm text-[#334155]">
                  <b>Subject:</b> AME Licence Application – Request for guidance
                </p>
                <p className="mt-3 text-sm text-[#334155]">
                  Hello,
                  <br />
                  <br />
                  I would like to request guidance regarding the process and documentation required
                  to apply for an AME licence in Canada (category: M1/M2/E/S).
                  <br />
                  <br />
                  I can provide my work experience records, training certificates, and any other
                  supporting documentation as required. Could you please confirm the current
                  requirements, forms to submit (including 26-0638E if applicable), and the
                  recommended next steps?
                  <br />
                  <br />
                  Thank you,
                  <br />
                  [Your full name]
                  <br />
                  [Phone]
                  <br />
                  [City/Province]
                </p>
              </div>

              <div className="callout-amber">
                <div className="text-sm font-semibold text-[#0d213f]">
                  Important notes
                </div>
                <p className="mt-2 text-sm text-[#0d213f]">
                  Some regions may have <b>pilot projects</b>, specific local interpretations,
                  and requirements about <b>approved schools/programs</b>. Always confirm.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-wrap gap-2 justify-end">
          <Button asChild variant="outline" className="btn-outline-light">
            <Link href={ROUTES.instructions}>App Instructions</Link>
          </Button>

          <Button asChild className="btn-amber">
            <Link href={ROUTES.help}>Support / Help</Link>
          </Button>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
