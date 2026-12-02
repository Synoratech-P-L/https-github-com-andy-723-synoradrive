import { createFileRoute, Link } from "@tanstack/react-router";
import { ClosingCta } from "@/components/closing-cta";
import { PageHero } from "@/components/marketing";
import { ArrowRight, Building2, CheckCircle2, CircleDashed, Clock3, FileText, Lock, Server, ShieldCheck } from "lucide-react";

import { SITE_URL } from "@/lib/site";
import { TRUST_COMPLIANCE, TRUST_CONTROL_GROUPS, TRUST_REVIEWED, TRUST_SUBPROCESSORS, type ControlStatus, trustSummary } from "@/lib/trust-center";

export const Route = createFileRoute("/trust")({
  head: () => ({
    meta: [
      { title: "Trust Centre, SynoraDrive" },
      { name: "description", content: "SynoraDrive Trust Centre: our security controls and their status, SOC 2 and ISO 27001 readiness, data residency in Australia and subprocessors." },
      { property: "og:title", content: "Trust Centre, SynoraDrive" },
      { property: "og:description", content: "Security controls and their live status, SOC 2 and ISO 27001 readiness, AWS Sydney data residency and the full subprocessor list." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/trust` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/trust` }],
  }),
  component: TrustPage,
});

const GROUP_ICONS = { infrastructure: Server, product: Lock, data: ShieldCheck, organisation: Building2 } as const;

const STATUS_STYLE: Record<ControlStatus, { label: string; className: string; Icon: typeof CheckCircle2 }> = {
  "in-place": { label: "In place", className: "text-emerald-600 dark:text-emerald-400", Icon: CheckCircle2 },
  "in-progress": { label: "In progress", className: "text-amber-600 dark:text-amber-400", Icon: Clock3 },
  planned: { label: "Planned", className: "text-muted-foreground", Icon: CircleDashed },
};

function StatusPill({ status }: { status: ControlStatus }) {
  const { label, className, Icon } = STATUS_STYLE[status];
  return (
    <span className={`inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold ${className}`}>
      <Icon className="size-3.5" aria-hidden="true" />
      {label}
    </span>
  );
}

function TrustPage() {
  const summary = trustSummary();
  return (
    <>
      <section className="light-section bg-background text-foreground">
        <PageHero
          eyebrow="Trust Centre"
          title="Our Security Controls, Shown As They Stand."
          intro={`We are building SynoraDrive's controls against SOC 2 and ISO/IEC 27001 before we are audited, and we show their real status here. ${summary.inPlace} of ${summary.total} controls are in place today. Last reviewed ${TRUST_REVIEWED}.`}
        >
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow">
              Request security documents <ArrowRight className="size-4" />
            </Link>
            <Link to="/security" className="inline-flex items-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-accent">
              How the platform is secured
            </Link>
          </div>
        </PageHero>

        <div className="mx-auto max-w-7xl space-y-16 px-6 py-16 lg:px-8">
          <section aria-labelledby="trust-compliance">
            <h2 id="trust-compliance" className="text-2xl font-semibold">Compliance</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {TRUST_COMPLIANCE.map((item) => (
                <div key={item.name} className="rounded-xl border bg-card p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-semibold">{item.name}</h3>
                    <StatusPill status={item.status} />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              SynoraDrive is not yet SOC 2 or ISO 27001 certified. AWS's certifications cover the data centres and cloud services we run on, not SynoraDrive itself.
            </p>
          </section>

          <section aria-labelledby="trust-controls">
            <h2 id="trust-controls" className="text-2xl font-semibold">Controls</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {summary.inPlace} in place, {summary.inProgress} in progress, {summary.planned} planned.
            </p>
            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              {TRUST_CONTROL_GROUPS.map((group) => {
                const Icon = GROUP_ICONS[group.id];
                return (
                  <div key={group.id} className="rounded-xl border bg-card p-6">
                    <div className="flex items-center gap-3">
                      <Icon className="size-5 text-primary-glow" aria-hidden="true" />
                      <h3 className="font-semibold">{group.title}</h3>
                    </div>
                    <ul className="mt-4 divide-y">
                      {group.controls.map((control) => (
                        <li key={control.name} className="flex items-start justify-between gap-4 py-3">
                          <div>
                            <p className="text-sm font-medium">{control.name}</p>
                            <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{control.detail}</p>
                          </div>
                          <StatusPill status={control.status} />
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>

          <section aria-labelledby="trust-subprocessors">
            <h2 id="trust-subprocessors" className="text-2xl font-semibold">Subprocessors</h2>
            <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
              Dealership deal data, customer documents and backups are stored in AWS Sydney. These providers support the platform; optional add-ons are only used when a dealer group switches them on.
            </p>
            <div className="mt-6 overflow-x-auto rounded-xl border">
              <table className="w-full text-left text-sm">
                <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">Provider</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Purpose</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Data it handles</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {TRUST_SUBPROCESSORS.map((row) => (
                    <tr key={row.name}>
                      <th scope="row" className="px-4 py-3 font-medium">{row.name}</th>
                      <td className="px-4 py-3 text-muted-foreground">{row.purpose}</td>
                      <td className="px-4 py-3 text-muted-foreground">{row.data}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section aria-labelledby="trust-documents" className="rounded-xl border bg-card p-6">
            <div className="flex items-center gap-3">
              <FileText className="size-5 text-primary-glow" aria-hidden="true" />
              <h2 id="trust-documents" className="font-semibold">Documents on request</h2>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Architecture and data-flow overview, completed security questionnaires and our information security policies are available to dealer groups on request. Our{" "}
              <Link to="/privacy" className="underline underline-offset-4">Privacy Policy</Link> and{" "}
              <Link to="/terms" className="underline underline-offset-4">Terms</Link> are public.{" "}
              <Link to="/contact" className="underline underline-offset-4">Contact us</Link> to request documents or report a security concern.
            </p>
          </section>
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
