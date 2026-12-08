import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { WaitlistForm } from "@/components/forms/WaitlistForm";
import { CTASection } from "@/components/blocks/CTASection";

export const metadata: Metadata = {
  title: "Ad Audit · Coming soon",
  description:
    "An ad audit built only on your real data: the tracking on your site, your live ads, and your accounts with read-only access. Join the waitlist.",
};

const findings = [
  {
    label: "Tracking check",
    body: "Which pixels and tags are actually firing on your site, and which conversions your ad platforms can't see.",
  },
  {
    label: "Live ads",
    body: "What you're running right now, read from the Meta Ad Library: how many ads, how long they've run, how often they change.",
  },
  {
    label: "Account review",
    body: "With read-only access to your ad accounts: spend that isn't converting, structure problems, and what to change first.",
  },
  {
    label: "Your numbers only",
    body: "Every finding comes from data we collected. Where something can't be measured, the report says so.",
  },
];

export default function AdAuditPage() {
  return (
    <>
      <section className="py-24 md:py-32 border-b border-border">
        <Container size="wide">
          <Link
            href="/tools"
            className="font-mono text-xs uppercase tracking-[0.18em] text-text-tertiary hover:text-accent transition-colors mb-8 inline-block"
          >
            ← All tools
          </Link>
          <Badge variant="accent" className="mb-6">
            Tool · Free · Coming soon
          </Badge>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.02] text-text-primary mb-8 tracking-tight">
            Where is the{" "}
            <span className="italic text-text-secondary">wastage?</span>
          </h1>
          <p className="text-lg md:text-xl text-text-secondary max-w-2xl leading-relaxed mb-12">
            We&rsquo;re rebuilding our ad audit so every finding comes from
            your real data: the tracking on your site, the ads you&rsquo;re
            running, and your accounts with read-only access. Join the list
            and we&rsquo;ll run yours first.
          </p>
        </Container>
      </section>

      <section className="py-24">
        <Container size="default">
          <div className="grid md:grid-cols-[1.2fr_1fr] gap-16 items-start">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent mb-8">
                What you get
              </p>
              <dl className="space-y-8">
                {findings.map((f) => (
                  <div key={f.label}>
                    <dt className="font-serif text-xl text-text-primary mb-2">
                      {f.label}
                    </dt>
                    <dd className="text-text-secondary leading-relaxed">
                      {f.body}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <aside className="p-8 rounded-lg border border-border-strong bg-surface md:sticky md:top-24">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent mb-4">
                Free audit
              </p>
              <h2 className="font-serif text-2xl text-text-primary mb-4">
                Get yours first
              </h2>
              <p className="text-text-secondary mb-6 leading-relaxed">
                Leave your details and we&rsquo;ll run your audit as soon as
                it&rsquo;s ready, then send you the findings.
              </p>
              <WaitlistForm tool="ad-audit" ctaLabel="Join the waitlist" />
            </aside>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
