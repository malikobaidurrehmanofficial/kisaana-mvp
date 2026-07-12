import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  Database,
  Sprout,
  Users,
  Warehouse,
  Wheat,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DashboardInsights } from "@/features/dashboard/dashboard-insights";
import { formatNumber } from "@/lib/utils";

const metrics = [
  {
    label: "Registered farmers",
    value: 148620,
    delta: "+4.8%",
    detail: "8,214 pending verification",
    icon: Users,
    tone: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  },
  {
    label: "Cultivated wheat area",
    value: 3264187,
    suffix: " acres",
    delta: "+2.1%",
    detail: "Rabi season coverage",
    icon: Wheat,
    tone: "bg-amber-500/12 text-amber-700 dark:text-amber-300",
  },
  {
    label: "Expected production",
    value: 71894621,
    suffix: " maunds",
    delta: "91.7%",
    detail: "against seasonal target",
    icon: Sprout,
    tone: "bg-sky-500/10 text-sky-700 dark:text-sky-300",
  },
  {
    label: "Procured wheat",
    value: 4281376,
    suffix: " maunds",
    delta: "+12.4%",
    detail: "through active centers",
    icon: Building2,
    tone: "bg-orange-500/10 text-orange-700 dark:text-orange-300",
  },
];

const districtRows = [
  { name: "Bahawalpur", area: 418260, production: 9418200, readiness: 86 },
  { name: "Rahim Yar Khan", area: 384710, production: 8794300, readiness: 82 },
  { name: "Multan", area: 226850, production: 5219600, readiness: 77 },
  { name: "Faisalabad", area: 219460, production: 5078800, readiness: 73 },
  { name: "Sahiwal", area: 187320, production: 4387700, readiness: 69 },
];

const operations = [
  {
    title: "Storage capacity pressure",
    description: "Three southern districts are above 78% utilization.",
    status: "Review",
    icon: Warehouse,
  },
  {
    title: "Procurement center sync",
    description: "312 centers reported stock movement today.",
    status: "Live",
    icon: CheckCircle2,
  },
  {
    title: "Weather-sensitive sowing zones",
    description: "Rainfall variance flagged for 19 tehsils.",
    status: "Watch",
    icon: AlertTriangle,
  },
];

function formatMetric(value: number, suffix = "") {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(2)}M${suffix}`;
  }

  return `${formatNumber(value)}${suffix}`;
}

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <section className="grid gap-6 lg:grid-cols-[1.45fr_0.9fr]">
        <div className="space-y-4">
          <Badge variant="outline" className="border-primary/20 bg-primary/5 text-primary">
            Provincial command view
          </Badge>
          <div className="max-w-3xl space-y-3">
            <h1 className="font-heading text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              Punjab wheat intelligence dashboard
            </h1>
            <p className="text-base leading-7 text-muted-foreground">
              Monitor cultivation, procurement, storage utilization, and AI-ready alerts across
              Punjab from one operational surface.
            </p>
          </div>
        </div>

        <Card className="rounded-lg border-primary/15 bg-primary text-primary-foreground">
          <CardHeader>
            <CardTitle className="text-primary-foreground">Season signal</CardTitle>
            <CardDescription className="text-primary-foreground/72">
              Current Rabi cycle confidence score
            </CardDescription>
            <CardAction>
              <Database className="size-5 text-primary-foreground/72" />
            </CardAction>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-end gap-3">
              <span className="font-mono text-5xl font-semibold leading-none">87.4</span>
              <span className="pb-1 text-sm text-primary-foreground/70">/ 100</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-primary-foreground/16">
              <div className="h-full w-[87.4%] rounded-full bg-kisaana-gold" />
            </div>
            <p className="text-sm leading-6 text-primary-foreground/78">
              Strong coverage, with storage and weather anomalies requiring district-level review.
            </p>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <Card key={metric.label} className="rounded-lg">
              <CardHeader>
                <div className={`flex size-10 items-center justify-center rounded-lg ${metric.tone}`}>
                  <Icon className="size-5" />
                </div>
                <CardAction>
                  <Badge variant="secondary" className="font-mono">
                    {metric.delta}
                  </Badge>
                </CardAction>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="font-mono text-2xl font-semibold tracking-tight">
                  {formatMetric(metric.value, metric.suffix)}
                </div>
                <div>
                  <p className="text-sm font-medium">{metric.label}</p>
                  <p className="text-xs text-muted-foreground">{metric.detail}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card className="rounded-lg">
          <CardHeader>
            <CardTitle>District production readiness</CardTitle>
            <CardDescription>Highest-impact wheat districts in the current cycle</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-5">
              {districtRows.map((district) => (
                <div
                  key={district.name}
                  className="grid gap-3 md:grid-cols-[10rem_1fr_8rem] md:items-center"
                >
                  <div>
                    <p className="text-sm font-medium">{district.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatNumber(district.area)} acres
                    </p>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${district.readiness}%` }}
                    />
                  </div>
                  <div className="font-mono text-sm text-muted-foreground md:text-right">
                    {formatMetric(district.production)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-lg">
          <CardHeader>
            <CardTitle>Operational queue</CardTitle>
            <CardDescription>Items that need attention before the next sync window</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {operations.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="flex gap-3 rounded-lg border bg-background p-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                    <Icon className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-medium">{item.title}</p>
                      <Badge variant="outline" className="ml-auto">
                        {item.status}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </section>

      <DashboardInsights />

      <section className="grid gap-6 lg:grid-cols-3">
        <Card className="rounded-lg lg:col-span-2">
          <CardHeader>
            <CardTitle>AI intelligence pipeline</CardTitle>
            <CardDescription>Data readiness for prediction, detection, and anomaly models</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-3">
            {[
              ["Farmer records", "94.2%", "CNIC and ownership validation"],
              ["GIS parcels", "81.6%", "Boundary and crop linking"],
              ["Storage telemetry", "76.9%", "Movement reconciliation"],
            ].map(([label, score, detail]) => (
              <div key={label} className="rounded-lg border bg-background p-4">
                <p className="font-mono text-2xl font-semibold">{score}</p>
                <p className="mt-2 text-sm font-medium">{label}</p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">{detail}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="rounded-lg">
          <CardHeader>
            <CardTitle>Field coverage</CardTitle>
            <CardDescription>District, tehsil, and union council data flow</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              ["Districts reporting", "36 / 36", 100],
              ["Tehsil data health", "141 / 156", 90],
              ["Union councils synced", "3,214 / 3,502", 91],
            ].map(([label, value, width]) => (
              <div key={label as string} className="space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-medium">{label}</span>
                  <span className="font-mono text-xs text-muted-foreground">{value}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-kisaana-gold"
                    style={{ width: `${width}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
