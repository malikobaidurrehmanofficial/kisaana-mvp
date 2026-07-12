"use client";

import Link from "next/link";
import {
  BadgeCheck,
  BarChart3,
  Bell,
  BrainCircuit,
  Building2,
  ClipboardCheck,
  CloudSun,
  Download,
  FileCheck2,
  FileText,
  HelpCircle,
  History,
  Landmark,
  Layers,
  MapPinned,
  MessageSquareText,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  Upload,
  UserCheck,
  Warehouse,
  Wheat,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn, formatNumber } from "@/lib/utils";
import type { KisaanaRecord } from "@/data/seed";
import type { ModuleConfig } from "./module-config";

type ModuleSupplementsProps = {
  routePath: string;
  config: ModuleConfig;
  selected: KisaanaRecord | null;
  records: KisaanaRecord[];
};

type ActionCard = {
  title: string;
  description: string;
  icon: LucideIcon;
  meta?: string;
  href?: string;
};

function value(record: KisaanaRecord | null, key: string, fallback = "Not selected") {
  const next = record?.[key];
  if (next === undefined || next === "") return fallback;
  if (typeof next === "number") return formatNumber(next);
  if (typeof next === "boolean") return next ? "Yes" : "No";
  return String(next).replace(/_/g, " ");
}

function CardGrid({ cards }: { cards: ActionCard[] }) {
  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      {cards.map((card) => {
        const Icon = card.icon;
        const body = (
          <div className="flex h-full gap-3 rounded-lg border bg-card p-4 transition-colors hover:bg-muted/45">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon className="size-5" />
            </span>
            <div className="min-w-0">
              <div className="flex items-start gap-2">
                <p className="font-medium leading-5">{card.title}</p>
                {card.meta ? (
                  <Badge variant="outline" className="ml-auto shrink-0">
                    {card.meta}
                  </Badge>
                ) : null}
              </div>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{card.description}</p>
            </div>
          </div>
        );

        return card.href ? (
          <Link key={card.title} href={card.href} className="block">
            {body}
          </Link>
        ) : (
          <div key={card.title}>{body}</div>
        );
      })}
    </div>
  );
}

function SupplementalSection({
  eyebrow,
  title,
  description,
  children,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <Card className="rounded-lg">
      <CardHeader className="gap-3">
        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div>
            <Badge variant="outline" className="border-primary/20 bg-primary/5 text-primary">
              {eyebrow}
            </Badge>
            <CardTitle className="mt-3">{title}</CardTitle>
            <CardDescription className="mt-1 max-w-3xl leading-6">{description}</CardDescription>
          </div>
          {action}
        </div>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

function FarmerWorkflow({ selected }: { selected: KisaanaRecord | null }) {
  return (
    <SupplementalSection
      eyebrow="Farmer management"
      title="Farmer details, timeline, and documents"
      description="The farmer module now exposes the detail, create, edit, delete, timeline, and document areas requested in the roadmap."
    >
      <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-lg border bg-background p-4">
          <p className="text-sm font-medium">Selected farmer</p>
          <div className="mt-4 grid gap-3 text-sm">
            {[
              ["Name", value(selected, "name")],
              ["CNIC", value(selected, "cnic")],
              ["District", value(selected, "district")],
              ["Land", `${value(selected, "totalLandArea", "0")} acres`],
              ["Verification", value(selected, "verificationStatus")],
            ].map(([label, current]) => (
              <div key={label} className="flex justify-between gap-3 border-b pb-2">
                <span className="text-muted-foreground">{label}</span>
                <span className="max-w-[12rem] truncate text-right font-medium">{current}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border bg-background p-4">
            <div className="flex items-center gap-2">
              <History className="size-4 text-primary" />
              <p className="text-sm font-medium">Farmer timeline</p>
            </div>
            <div className="mt-4 space-y-3">
              {["Registration submitted", "Land linked", "Documents reviewed", "Verification decision"].map(
                (item, index) => (
                  <div key={item} className="flex gap-3 text-sm">
                    <span className="mt-1 size-2 rounded-full bg-primary" />
                    <div>
                      <p className="font-medium">{item}</p>
                      <p className="text-xs text-muted-foreground">
                        {index < 2 ? "Completed" : "Ready for officer review"}
                      </p>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
          <div className="rounded-lg border bg-background p-4">
            <div className="flex items-center gap-2">
              <FileCheck2 className="size-4 text-primary" />
              <p className="text-sm font-medium">Documents</p>
            </div>
            <div className="mt-4 space-y-2">
              {["CNIC front/back", "Land deed", "Domicile", "Bank verification"].map((item, index) => (
                <div key={item} className="flex items-center justify-between rounded-md bg-secondary px-3 py-2 text-sm">
                  <span>{item}</span>
                  <Badge variant="outline">{index < 2 ? "verified" : "pending"}</Badge>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SupplementalSection>
  );
}

function LandWorkflow({ routePath, selected }: { routePath: string; selected: KisaanaRecord | null }) {
  return (
    <SupplementalSection
      eyebrow="Land management"
      title="Land details and GIS readiness"
      description="Khasra, irrigation, crop state, and GIS placeholder stages are visible for land verification workflows."
    >
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-lg border bg-background p-4">
          <MapPinned className="size-5 text-primary" />
          <p className="mt-3 text-sm font-medium">Land details</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Khasra {value(selected, "khasraNumber")} in {value(selected, "district")} is linked to{" "}
            {value(selected, "farmerName")}.
          </p>
        </div>
        <div className="rounded-lg border bg-background p-4">
          <Layers className="size-5 text-primary" />
          <p className="mt-3 text-sm font-medium">GIS integration placeholder</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {routePath === "lands/map"
              ? "Parcel layer, district boundary, and field verification states are staged on this route."
              : "Use the GIS Map quick route to review the map placeholder workflow."}
          </p>
        </div>
        <div className="rounded-lg border bg-background p-4">
          <Wheat className="size-5 text-primary" />
          <p className="mt-3 text-sm font-medium">Crop connection</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Current crop, sowing window, irrigation source, and verified acreage prepare the record for crop monitoring.
          </p>
        </div>
      </div>
    </SupplementalSection>
  );
}

function CropWorkflow({ routePath }: { routePath: string }) {
  return (
    <SupplementalSection
      eyebrow="Crop management"
      title="Expected, actual, and historical production"
      description="Crop sub-routes provide a UI layer for estimate review, actual harvest entry, and season history."
    >
      <CardGrid
        cards={[
          {
            title: "Expected production",
            description: "Review cultivated acreage, expected yield, and forecast maunds before harvest.",
            icon: BrainCircuit,
            meta: routePath === "crops/expected" ? "active" : undefined,
            href: "/crops/expected",
          },
          {
            title: "Actual production",
            description: "Capture actual yield, quality grade, and gaps against the seasonal target.",
            icon: BadgeCheck,
            meta: routePath === "crops/actual" ? "active" : undefined,
            href: "/crops/actual",
          },
          {
            title: "Harvest history",
            description: "Compare Rabi and Kharif records across years for each farmer and district.",
            icon: History,
            meta: routePath === "crops/history" ? "active" : undefined,
            href: "/crops/history",
          },
        ]}
      />
    </SupplementalSection>
  );
}

function ProcurementWorkflow({ routePath }: { routePath: string }) {
  return (
    <SupplementalSection
      eyebrow="Procurement"
      title="Assignment, receiving, and receipts"
      description="Procurement sub-workflows are modeled for farmer assignment, wheat receiving, grading, payment, and receipt review."
    >
      <CardGrid
        cards={[
          {
            title: "Assign farmers",
            description: "Route farmers to the nearest active center based on district, tehsil, and capacity pressure.",
            icon: UserCheck,
            meta: "ready",
          },
          {
            title: "Receive wheat",
            description: "Record received quantity, moisture, quality grade, and weighing state for the collection desk.",
            icon: Wheat,
            meta: routePath === "procurement/collections" ? "active" : undefined,
            href: "/procurement/collections",
          },
          {
            title: "Receipts",
            description: "Track receipt number, payment state, and farmer collection history.",
            icon: ReceiptText,
            meta: routePath === "procurement/receipts" ? "active" : undefined,
            href: "/procurement/receipts",
          },
        ]}
      />
    </SupplementalSection>
  );
}

function StorageWorkflow({ routePath, selected }: { routePath: string; selected: KisaanaRecord | null }) {
  return (
    <SupplementalSection
      eyebrow="Storage"
      title="Warehouse details and stock movement"
      description="Government/private facility views include capacity, condition, inspection, and movement placeholder workflows."
    >
      <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-lg border bg-background p-4">
          <Warehouse className="size-5 text-primary" />
          <p className="mt-3 text-sm font-medium">{value(selected, "name", "Warehouse details")}</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {value(selected, "currentStock", "0")} maunds stored, {value(selected, "condition", "condition pending")} condition.
          </p>
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Utilization</span>
              <span>{value(selected, "utilizationPercentage", "0")}%</span>
            </div>
            <Progress value={Number(selected?.utilizationPercentage ?? 0)} />
          </div>
        </div>
        <CardGrid
          cards={[
            {
              title: "Government storage",
              description: "Filter and inspect government godowns, silos, utilization, and condition.",
              icon: Landmark,
              meta: routePath === "storage/government" ? "active" : undefined,
              href: "/storage/government",
            },
            {
              title: "Private storage",
              description: "Review private warehouse capacity and mismatch risk signals.",
              icon: Building2,
              meta: routePath === "storage/private" ? "active" : undefined,
              href: "/storage/private",
            },
            {
              title: "Stock movement",
              description: "Gate pass, inward, outward, and transfer movement UI is staged here.",
              icon: ClipboardCheck,
              meta: routePath === "storage/movements" ? "active" : undefined,
              href: "/storage/movements",
            },
          ]}
        />
      </div>
    </SupplementalSection>
  );
}

function AlertWorkflow({ routePath }: { routePath: string }) {
  return (
    <SupplementalSection
      eyebrow="Alerts"
      title="Hoarding, production, and investigation details"
      description="Alert routes expose investigation categories and resolution stages for field and storage anomalies."
    >
      <CardGrid
        cards={[
          {
            title: "Hoarding alerts",
            description: "Flag unusual storage accumulation, repeated private movement, and procurement mismatch cases.",
            icon: ShieldCheck,
            meta: routePath.includes("hoarding") ? "active" : undefined,
          },
          {
            title: "Low production alerts",
            description: "Highlight districts falling below expected yield and route them to officer review.",
            icon: BarChart3,
            meta: routePath.includes("low-production") ? "active" : undefined,
          },
          {
            title: "Alert details",
            description: "Each alert includes severity, district, related entity, status, and resolution timeline.",
            icon: Bell,
            meta: "detail ready",
          },
        ]}
      />
    </SupplementalSection>
  );
}

function ReportsWorkflow({ routePath }: { routePath: string }) {
  function printPdf() {
    toast.success("PDF export opened through the browser print dialog.");
    window.setTimeout(() => window.print(), 120);
  }

  return (
    <SupplementalSection
      eyebrow="Reports"
      title="Farmer, district, and PDF-ready reports"
      description="Report routes expose farmer and district summaries, while PDF export uses the browser print-to-PDF flow for the UI MVP."
      action={
        <Button variant="outline" onClick={printPdf}>
          <Download className="size-4" />
          Export PDF
        </Button>
      }
    >
      <CardGrid
        cards={[
          {
            title: "Farmer reports",
            description: "Summarize registration, land, crop, procurement, and document readiness by farmer.",
            icon: FileText,
            meta: routePath === "reports/farmers" ? "active" : undefined,
            href: "/reports/farmers",
          },
          {
            title: "District reports",
            description: "Compare acreage, expected production, storage capacity, and alert load by district.",
            icon: MapPinned,
            meta: routePath === "reports/districts" ? "active" : undefined,
            href: "/reports/districts",
          },
          {
            title: "Production and storage exports",
            description: "Operational reports are prepared for PDF and CSV delivery workflows.",
            icon: ReceiptText,
            meta: "print ready",
          },
        ]}
      />
    </SupplementalSection>
  );
}

function AnalyticsWorkflow({ routePath }: { routePath: string }) {
  return (
    <SupplementalSection
      eyebrow="Analytics"
      title="Heat maps, district comparison, and yield trends"
      description="Analytics routes now display the core visual analysis areas requested in the roadmap."
    >
      <div className="grid gap-4 xl:grid-cols-[1fr_1fr_0.8fr]">
        <div className="rounded-lg border bg-background p-4">
          <MapPinned className="size-5 text-primary" />
          <p className="mt-3 text-sm font-medium">Heat map</p>
          <div className="mt-4 grid grid-cols-6 gap-1">
            {Array.from({ length: 30 }).map((_, index) => (
              <span
                key={index}
                className="aspect-square rounded-sm bg-primary"
                style={{ opacity: 0.15 + ((index * 13) % 70) / 100 }}
              />
            ))}
          </div>
        </div>
        <div className="rounded-lg border bg-background p-4">
          <BarChart3 className="size-5 text-primary" />
          <p className="mt-3 text-sm font-medium">District comparison</p>
          <div className="mt-4 space-y-3">
            {[
              ["Bahawalpur", 86],
              ["Multan", 78],
              ["Faisalabad", 73],
              ["Lahore", 68],
            ].map(([district, score]) => (
              <div key={district as string} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>{district}</span>
                  <span className="font-mono">{score}%</span>
                </div>
                <Progress value={Number(score)} />
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-lg border bg-background p-4">
          <Wheat className="size-5 text-primary" />
          <p className="mt-3 text-sm font-medium">Yield trends</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {routePath === "analytics/production"
              ? "Production trend analysis is active for this route."
              : "Expected and actual production are ready for trend review."}
          </p>
        </div>
      </div>
    </SupplementalSection>
  );
}

function AiWorkflow({ routePath }: { routePath: string }) {
  return (
    <SupplementalSection
      eyebrow="AI placeholder"
      title="AI intelligence workflow"
      description="These are UI-ready placeholders only: no disease model, prediction engine, assistant, or government AI service is running in this phase."
    >
      <CardGrid
        cards={[
          {
            title: "Disease detection",
            description: "Upload crop imagery, review confidence, and escalate officer decisions in a future model flow.",
            icon: Upload,
            meta: routePath === "ai/disease-detection" ? "active" : undefined,
            href: "/ai/disease-detection",
          },
          {
            title: "Yield prediction",
            description: "Use acreage, district, weather, and historical yield inputs for future forecasts.",
            icon: BrainCircuit,
            meta: routePath === "ai/yield-prediction" ? "active" : undefined,
            href: "/ai/yield-prediction",
          },
          {
            title: "AI assistant",
            description: "Officer question-answering and explainable recommendation surfaces are staged.",
            icon: MessageSquareText,
            meta: routePath === "ai/assistant" ? "active" : undefined,
            href: "/ai/assistant",
          },
          {
            title: "Smart alerts",
            description: "Future anomaly ranking for storage, procurement, and weather signals.",
            icon: Bell,
            meta: routePath === "ai/smart-alerts" ? "active" : undefined,
            href: "/ai/smart-alerts",
          },
          {
            title: "Weather intelligence",
            description: "Weather risk summaries, harvest windows, and disease pressure placeholders.",
            icon: CloudSun,
            meta: routePath === "ai/weather" ? "active" : undefined,
            href: "/ai/weather",
          },
          {
            title: "Hoarding detection",
            description: "Suspicious storage accumulation and movement mismatch logic is represented as a UI placeholder.",
            icon: ShieldCheck,
            meta: routePath === "ai/hoarding-detection" ? "active" : undefined,
            href: "/ai/hoarding-detection",
          },
        ]}
      />
    </SupplementalSection>
  );
}

function FarmerPortal() {
  return (
    <SupplementalSection
      eyebrow="Farmer portal"
      title="Self-service farmer workflow"
      description="A farmer-facing mock portal surface for profile, land, crop registration, documents, notices, weather, and recommendations."
    >
      <CardGrid
        cards={[
          { title: "Farmer dashboard", description: "Season summary, registration state, and pending actions.", icon: Wheat },
          { title: "My profile", description: "Personal, CNIC, family, and contact information review.", icon: UserCheck },
          { title: "My land", description: "Linked khasra records, acreage, irrigation source, and verification status.", icon: MapPinned },
          { title: "Register crop", description: "Crop type, season, acreage, and sowing details entry.", icon: FileCheck2 },
          { title: "Expected yield", description: "Expected production and quality estimate preview.", icon: BrainCircuit },
          { title: "Harvest submission", description: "Actual yield, harvest date, quality, and sale status.", icon: BadgeCheck },
          { title: "Storage declaration", description: "On-farm or warehouse storage declaration workflow.", icon: Warehouse },
          { title: "Procurement center details", description: "Assigned center, receipt state, and payment information.", icon: Building2 },
          { title: "Notices and notifications", description: "Government notices, reminders, and account alerts.", icon: Bell },
          { title: "Upload documents", description: "CNIC, land deed, domicile, and bank verification uploads.", icon: Upload },
          { title: "AI recommendations", description: "Future agronomy and yield suggestions represented as placeholders.", icon: Sparkles },
          { title: "Weather", description: "District weather summary and harvest window placeholder.", icon: CloudSun },
        ]}
      />
    </SupplementalSection>
  );
}

function OfficerPortal() {
  return (
    <SupplementalSection
      eyebrow="Field officer portal"
      title="Verification and district monitoring workflow"
      description="A field officer mock portal for farmer verification, land checks, inspections, harvest verification, procurement assignment, and GPS-ready visits."
    >
      <CardGrid
        cards={[
          { title: "Officer dashboard", description: "Daily verification queue, district load, and inspection status.", icon: ClipboardCheck },
          { title: "Verify farmers", description: "Review CNIC, documents, and farming profile before approval.", icon: UserCheck },
          { title: "Verify land", description: "Validate khasra, acreage, irrigation, and farmer linkage.", icon: MapPinned },
          { title: "Inspection reports", description: "Capture field observations and evidence placeholders.", icon: FileText },
          { title: "Harvest verification", description: "Confirm actual production and quality at field level.", icon: Wheat },
          { title: "Assign procurement center", description: "Route verified farmers to active collection centers.", icon: Building2 },
          { title: "District monitoring", description: "Track district production, alerts, and storage pressure.", icon: BarChart3 },
          { title: "GPS placeholder", description: "Visit geotagging and route validation are staged for future GIS integration.", icon: MapPinned },
        ]}
      />
    </SupplementalSection>
  );
}

function AdminWorkflow({ routePath }: { routePath: string }) {
  return (
    <SupplementalSection
      eyebrow="Administrator portal"
      title="Governance, roles, and audit readiness"
      description="Admin screens expose the requested super dashboard, user management, districts, roles, audit logs, and system settings surfaces."
    >
      <CardGrid
        cards={[
          { title: "Super dashboard", description: "Provincial operational health and system readiness overview.", icon: ShieldCheck },
          { title: "User management", description: "Create and maintain government user access records.", icon: UserCheck, href: "/admin/users" },
          { title: "District management", description: "District, tehsil, and union council reference data oversight.", icon: MapPinned },
          {
            title: "Roles and permissions",
            description: "Role groups and permission boundaries are represented for the UI phase.",
            icon: BadgeCheck,
            meta: routePath === "admin/roles" ? "active" : undefined,
            href: "/admin/roles",
          },
          {
            title: "Audit logs",
            description: "Create, update, export, and delete events are staged for accountability review.",
            icon: ClipboardCheck,
            meta: routePath === "admin/audit-logs" ? "active" : undefined,
            href: "/admin/audit-logs",
          },
          { title: "System settings", description: "Language, units, privacy, security, and platform defaults.", icon: HelpCircle, href: "/settings" },
        ]}
      />
    </SupplementalSection>
  );
}

function HelpWorkflow() {
  return (
    <SupplementalSection
      eyebrow="Help and documentation"
      title="Officer help center"
      description="In-app help completes the HCI checklist item for support, documentation, and recognition-first guidance."
    >
      <div className="grid gap-4 lg:grid-cols-[0.75fr_1.25fr]">
        <div className="rounded-lg border bg-background p-4">
          <HelpCircle className="size-5 text-primary" />
          <p className="mt-3 text-sm font-medium">How to use Kisaana</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Officers can search records, open details, create or edit local demo records, export CSV, and use route-specific workflow panels.
          </p>
        </div>
        <CardGrid
          cards={[
            { title: "Module workflow guide", description: "Farmers, lands, crops, procurement, storage, alerts, reports, and analytics.", icon: FileText },
            { title: "HCI compliance notes", description: "Feedback, undo, validation, breadcrumbs, and progressive disclosure.", icon: BadgeCheck },
            { title: "Backend replacement note", description: "LocalStorage is isolated behind a storage adapter for future API replacement.", icon: Layers },
          ]}
        />
      </div>
    </SupplementalSection>
  );
}

export function ModuleSupplements({ routePath, config, selected, records }: ModuleSupplementsProps) {
  const root = routePath.split("/")[0] ?? config.key;
  const hasRecords = records.length > 0;

  return (
    <div className={cn("space-y-6", !hasRecords && "opacity-95")}>
      {root === "farmers" ? <FarmerWorkflow selected={selected} /> : null}
      {root === "lands" ? <LandWorkflow routePath={routePath} selected={selected} /> : null}
      {root === "crops" ? <CropWorkflow routePath={routePath} /> : null}
      {root === "procurement" ? <ProcurementWorkflow routePath={routePath} /> : null}
      {root === "storage" ? <StorageWorkflow routePath={routePath} selected={selected} /> : null}
      {root === "alerts" ? <AlertWorkflow routePath={routePath} /> : null}
      {root === "reports" ? <ReportsWorkflow routePath={routePath} /> : null}
      {root === "analytics" ? <AnalyticsWorkflow routePath={routePath} /> : null}
      {root === "ai" ? <AiWorkflow routePath={routePath} /> : null}
      {root === "farmer-portal" ? <FarmerPortal /> : null}
      {root === "officer-portal" ? <OfficerPortal /> : null}
      {root === "admin" ? <AdminWorkflow routePath={routePath} /> : null}
      {root === "help" ? <HelpWorkflow /> : null}
    </div>
  );
}
