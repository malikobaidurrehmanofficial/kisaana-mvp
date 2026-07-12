import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bell,
  Bot,
  Building2,
  CheckCircle2,
  Database,
  Leaf,
  LockKeyhole,
  MapPinned,
  ShieldCheck,
  Users,
  Warehouse,
  Wheat,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const stats = [
  ["36", "Punjab districts"],
  ["3.26M", "Wheat acres tracked"],
  ["312", "Procurement centers"],
  ["87.4%", "AI readiness score"],
];

const features: Array<[string, string, LucideIcon]> = [
  ["Farmer registry", "Register farmers, CNIC identity, family, documents, and land links.", Users],
  ["Land intelligence", "Track khasra records, irrigation source, crop status, and GIS readiness.", MapPinned],
  ["Procurement control", "Monitor collection centers, receipts, quality checks, and payment state.", Building2],
  ["Storage visibility", "Compare government and private storage capacity, utilization, and movement.", Warehouse],
  ["Alerts", "Flag hoarding, low production, weather risk, illegal movement, and mismatch cases.", Bell],
  ["Analytics", "Review production trends, district comparisons, yield gaps, and reports.", BarChart3],
];

const workflow = [
  "Register farmer",
  "Verify land",
  "Monitor crop",
  "Procure wheat",
  "Store stock",
  "Report insights",
];

const modules = [
  "Farmer Registration",
  "Land Registration",
  "Crop Monitoring",
  "Expected Production",
  "Actual Production",
  "Procurement Centers",
  "Government Storage",
  "Private Storage",
  "Reports",
  "Administration",
];

const faqs = [
  ["Is this connected to a real government database?", "No. This MVP uses localStorage so the UI can be evaluated without a backend."],
  ["Are official Punjab logos used?", "No. The interface includes neutral placeholders for government branding only."],
  ["Where will AI fit later?", "AI placeholders prepare disease detection, yield prediction, smart alerts, assistant, and weather intelligence screens."],
  ["How does this support HCI evaluation?", "The screens demonstrate visibility, consistency, error prevention, clear feedback, progressive disclosure, and accessibility."],
];

function PlaceholderLogo({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex size-10 items-center justify-center rounded-lg border bg-primary text-primary-foreground">
        <Leaf className="size-5" />
      </span>
      <span className="font-heading text-sm font-semibold">{label}</span>
    </div>
  );
}

export default function LandingPage() {
  return (
    <main className="min-h-[100dvh] bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:px-6">
          <PlaceholderLogo label="Kisaana" />
          <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            <a href="#features" className="hover:text-foreground">Features</a>
            <a href="#workflow" className="hover:text-foreground">Workflow</a>
            <a href="#modules" className="hover:text-foreground">Modules</a>
            <a href="#faq" className="hover:text-foreground">FAQ</a>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/login" className={buttonVariants({ variant: "outline", size: "sm" })}>
              Login
            </Link>
            <Link href="/dashboard" className={cn(buttonVariants({ size: "sm" }), "hidden sm:inline-flex")}>
              Open MVP
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </header>

      <section className="mx-auto grid min-h-[calc(100dvh-4rem)] max-w-7xl items-center gap-10 px-4 py-12 md:px-6 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="space-y-7">
          <div className="flex flex-wrap gap-3">
            <Badge variant="outline" className="border-primary/20 bg-primary/5 text-primary">
              Government of Punjab placeholder
            </Badge>
            <Badge variant="outline" className="border-kisaana-gold/30 bg-accent text-accent-foreground">
              AI-ready MVP
            </Badge>
          </div>
          <div className="space-y-5">
            <h1 className="font-heading text-4xl font-semibold tracking-tight md:text-6xl">
              Kisaana
            </h1>
            <p className="max-w-2xl text-xl font-medium text-foreground/88">
              Punjab Smart Agriculture Intelligence Platform
            </p>
            <p className="max-w-2xl text-base leading-8 text-muted-foreground">
              A modern agriculture command platform for digitally monitoring wheat cultivation,
              procurement, storage, distribution, alerts, and analytics across Punjab.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/dashboard" className={buttonVariants({ size: "lg" })}>
              View dashboard
              <ArrowRight className="size-4" />
            </Link>
            <Link href="/login" className={buttonVariants({ variant: "outline", size: "lg" })}>
              Secure login
              <LockKeyhole className="size-4" />
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-2xl border bg-card p-3 shadow-[0_24px_60px_-40px_rgba(27,94,32,0.55)]">
            <div className="rounded-xl border bg-background p-4">
              <div className="flex items-center justify-between border-b pb-4">
                <PlaceholderLogo label="Punjab Agriculture Command" />
                <Badge className="bg-primary text-primary-foreground">Live season</Badge>
              </div>
              <div className="grid gap-4 py-4 md:grid-cols-4">
                {stats.map(([value, label]) => (
                  <div key={label} className="rounded-lg border bg-card p-3">
                    <p className="font-mono text-2xl font-semibold">{value}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{label}</p>
                  </div>
                ))}
              </div>
              <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
                <div className="rounded-lg border bg-card p-4">
                  <div className="flex h-44 items-end gap-2">
                    {[42, 58, 51, 72, 64, 86, 77, 91].map((height, index) => (
                      <div key={index} className="flex flex-1 items-end">
                        <div
                          className="w-full rounded-t bg-primary"
                          style={{ height: `${height}%`, opacity: 0.45 + index * 0.05 }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  {["Storage mismatch", "Procurement sync", "Weather signal"].map((item, index) => (
                    <div key={item} className="rounded-lg border bg-card p-3">
                      <div className="flex items-center gap-2">
                        <span className="size-2 rounded-full bg-kisaana-gold" />
                        <p className="text-sm font-medium">{item}</p>
                      </div>
                      <p className="mt-2 text-xs text-muted-foreground">
                        {index === 0 ? "Needs review" : index === 1 ? "Completed" : "Monitoring"}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y bg-card">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-6 md:grid-cols-4 md:px-6">
          {stats.map(([value, label]) => (
            <div key={label}>
              <p className="font-mono text-3xl font-semibold">{value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-4 py-20 md:px-6">
        <div className="max-w-2xl space-y-3">
          <Badge variant="outline">Platform features</Badge>
          <h2 className="font-heading text-3xl font-semibold tracking-tight">Built for Punjab wheat governance</h2>
          <p className="leading-7 text-muted-foreground">
            The MVP focuses on clarity, officer efficiency, auditability, and future backend replacement.
          </p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map(([title, description, Icon]) => (
            <Card key={title} className="rounded-lg">
              <CardHeader>
                <Icon className="size-5 text-primary" />
                <CardTitle>{title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-6 text-muted-foreground">{description}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-card" id="workflow">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-6">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="space-y-3">
              <Badge variant="outline">Agriculture monitoring workflow</Badge>
              <h2 className="font-heading text-3xl font-semibold tracking-tight">
                Why Punjab needs this platform
              </h2>
              <p className="leading-7 text-muted-foreground">
                Wheat decisions depend on timely farmer registration, land verification,
                production estimates, procurement center activity, and transparent storage records.
              </p>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {workflow.map((item, index) => (
                <div key={item} className="flex items-center gap-3 rounded-lg border bg-background p-4">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground font-mono">
                    {index + 1}
                  </span>
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="modules" className="mx-auto max-w-7xl px-4 py-20 md:px-6">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-4">
            <Badge variant="outline">AI-ready platform</Badge>
            <h2 className="font-heading text-3xl font-semibold tracking-tight">
              Future intelligence without pretending the AI is already built
            </h2>
            <p className="leading-7 text-muted-foreground">
              Disease detection, crop image upload, yield prediction, smart alerts, assistant,
              and weather intelligence are represented as honest UI placeholders for the MVP.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {[Bot, Wheat, ShieldCheck, Database].map((Icon, index) => (
                <div key={index} className="rounded-lg border bg-card p-4">
                  <Icon className="size-5 text-primary" />
                  <p className="mt-3 text-sm font-medium">
                    {["Disease detection", "Yield prediction", "Smart alerts", "Recommendation engine"][index]}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-lg border bg-card p-4">
            <h3 className="font-heading text-lg font-semibold">Platform modules</h3>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {modules.map((module) => (
                <div key={module} className="flex items-center gap-2 rounded-lg bg-secondary px-3 py-2 text-sm">
                  <CheckCircle2 className="size-4 text-primary" />
                  {module}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y bg-card">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-6">
          <div className="max-w-2xl space-y-3">
            <Badge variant="outline">Screens preview</Badge>
            <h2 className="font-heading text-3xl font-semibold tracking-tight">Dashboard and module workspaces</h2>
          </div>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {["Dashboard", "Farmer table", "Alert details"].map((screen) => (
              <div key={screen} className="rounded-lg border bg-background p-4">
                <div className="mb-4 flex items-center gap-2">
                  <span className="size-2 rounded-full bg-destructive" />
                  <span className="size-2 rounded-full bg-kisaana-gold" />
                  <span className="size-2 rounded-full bg-primary" />
                </div>
                <div className="h-40 rounded-lg bg-secondary p-3">
                  <div className="h-4 w-1/2 rounded bg-primary/25" />
                  <div className="mt-4 grid gap-2">
                    {Array.from({ length: 5 }).map((_, row) => (
                      <div key={row} className="h-4 rounded bg-background" style={{ width: `${92 - row * 8}%` }} />
                    ))}
                  </div>
                </div>
                <p className="mt-3 text-sm font-medium">{screen}</p>
                <p className="mt-1 text-xs text-muted-foreground">Responsive, keyboard-friendly, and HCI-ready.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-7xl px-4 py-20 md:px-6">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <Badge variant="outline">FAQ</Badge>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight">Evaluation-ready answers</h2>
          </div>
          <div className="grid gap-3">
            {faqs.map(([question, answer]) => (
              <div key={question} className="rounded-lg border bg-card p-4">
                <p className="font-medium">{question}</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-14 md:grid-cols-[1fr_auto] md:px-6 md:items-center">
          <div>
            <h2 className="font-heading text-3xl font-semibold">Ready to inspect the MVP?</h2>
            <p className="mt-2 max-w-2xl text-primary-foreground/72">
              Open the dashboard, test localStorage modules, and present the HCI decisions with confidence.
            </p>
          </div>
          <Link href="/dashboard" className={buttonVariants({ variant: "secondary", size: "lg" })}>
            Open platform
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <footer id="contact" className="border-t bg-card">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-3 md:px-6">
          <PlaceholderLogo label="Kisaana footer logo" />
          <div className="text-sm leading-6 text-muted-foreground">
            <p className="font-medium text-foreground">Contact placeholder</p>
            <p>Punjab Agriculture Digital Initiative</p>
            <p>support@kisaana.local</p>
          </div>
          <div className="text-sm leading-6 text-muted-foreground md:text-right">
            <p>Government logo placeholder only.</p>
            <p>No official marks are used in this MVP.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
