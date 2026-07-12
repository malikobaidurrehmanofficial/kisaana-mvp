"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Bell, CloudSun, MapPinned, Plus, ShieldAlert, Warehouse } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

const productionTrend = [
  { month: "Feb", expected: 12.4, actual: 0 },
  { month: "Mar", expected: 22.8, actual: 0 },
  { month: "Apr", expected: 41.6, actual: 31.2 },
  { month: "May", expected: 58.9, actual: 52.4 },
  { month: "Jun", expected: 71.8, actual: 66.7 },
];

const storageTrend = [
  { district: "LHR", government: 72, private: 61 },
  { district: "MLT", government: 81, private: 88 },
  { district: "BWP", government: 76, private: 69 },
  { district: "FSD", government: 68, private: 73 },
  { district: "SWL", government: 64, private: 58 },
];

const recentAlerts = [
  ["Critical", "Possible hoarding cluster", "Bahawalpur", "11 min ago"],
  ["High", "Storage mismatch detected", "Multan", "38 min ago"],
  ["Medium", "Late harvest rainfall risk", "Faisalabad", "2 hr ago"],
];

const notifications = [
  "312 procurement centers submitted daily stock movement.",
  "District reports for Multan and Lahore are ready for export.",
  "AI yield confidence refreshed for southern Punjab.",
];

export function DashboardInsights() {
  return (
    <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
      <Card className="rounded-lg">
        <CardHeader>
          <CardTitle>Production trend</CardTitle>
          <CardDescription>Expected vs actual wheat production in million maunds</CardDescription>
        </CardHeader>
        <CardContent className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={productionTrend}>
              <defs>
                <linearGradient id="expected" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.28} />
                  <stop offset="95%" stopColor="var(--primary)" stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="actual" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor="var(--kisaana-gold)" stopOpacity={0.36} />
                  <stop offset="95%" stopColor="var(--kisaana-gold)" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={12} />
              <YAxis stroke="var(--muted-foreground)" fontSize={12} />
              <Tooltip />
              <Area type="monotone" dataKey="expected" stroke="var(--primary)" fill="url(#expected)" />
              <Area type="monotone" dataKey="actual" stroke="var(--kisaana-gold)" fill="url(#actual)" />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="rounded-lg">
        <CardHeader>
          <CardTitle>Weather</CardTitle>
          <CardDescription>Field conditions for active wheat districts</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="flex items-center gap-4 rounded-lg bg-secondary p-4">
            <CloudSun className="size-10 text-primary" />
            <div>
              <p className="font-mono text-3xl font-semibold">31.7 C</p>
              <p className="text-sm text-muted-foreground">Lahore, partly cloudy, light wind</p>
            </div>
          </div>
          {[
            ["Rainfall variance", "Moderate"],
            ["Harvest window", "6 days"],
            ["Disease risk", "Low"],
          ].map(([label, value]) => (
            <div key={label} className="flex items-center justify-between border-b pb-3 text-sm">
              <span className="text-muted-foreground">{label}</span>
              <span className="font-medium">{value}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="rounded-lg">
        <CardHeader>
          <CardTitle>District map placeholder</CardTitle>
          <CardDescription>GIS heat map area for HCI and future map integration</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative min-h-72 overflow-hidden rounded-lg border bg-secondary p-5">
            <div className="absolute inset-0 grid grid-cols-6 grid-rows-5 gap-1 p-5 opacity-70">
              {Array.from({ length: 30 }).map((_, index) => (
                <div
                  key={index}
                  className="rounded border border-primary/10 bg-primary/10"
                  style={{ opacity: 0.25 + ((index * 17) % 60) / 100 }}
                />
              ))}
            </div>
            <div className="relative flex h-full min-h-60 flex-col justify-between">
              <MapPinned className="size-8 text-primary" />
              <div>
                <Badge className="bg-primary text-primary-foreground">36 districts reporting</Badge>
                <p className="mt-3 max-w-sm text-sm leading-6 text-muted-foreground">
                  Boundaries, district heat maps, parcel verification, and tehsil-level drilldowns
                  will render here when GIS data is connected.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-lg">
        <CardHeader>
          <CardTitle>Storage utilization</CardTitle>
          <CardDescription>Government vs private storage pressure</CardDescription>
        </CardHeader>
        <CardContent className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={storageTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="district" stroke="var(--muted-foreground)" fontSize={12} />
              <YAxis stroke="var(--muted-foreground)" fontSize={12} />
              <Tooltip />
              <Bar dataKey="government" fill="var(--primary)" radius={[6, 6, 0, 0]} />
              <Bar dataKey="private" fill="var(--kisaana-gold)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="rounded-lg">
        <CardHeader>
          <CardTitle>Recent alerts</CardTitle>
          <CardDescription>Highest-priority system and field alerts</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {recentAlerts.map(([severity, title, district, time]) => (
            <div key={title} className="flex gap-3 rounded-lg border bg-background p-3">
              <ShieldAlert className="mt-0.5 size-4 shrink-0 text-destructive" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate text-sm font-medium">{title}</p>
                  <Badge variant="outline" className="ml-auto">
                    {severity}
                  </Badge>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {district} · {time}
                </p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="rounded-lg">
        <CardHeader>
          <CardTitle>Notifications and quick actions</CardTitle>
          <CardDescription>Fast paths for experienced users</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            {notifications.map((item) => (
              <div key={item} className="flex gap-2 rounded-lg border bg-background p-3 text-sm">
                <Bell className="mt-0.5 size-4 shrink-0 text-primary" />
                <span className="leading-6">{item}</span>
              </div>
            ))}
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <Link href="/farmers/new" className={cn(buttonVariants(), "justify-start")}>
              <Plus className="size-4" />
              Add farmer
            </Link>
            <Link href="/storage" className={cn(buttonVariants({ variant: "outline" }), "justify-start")}>
              <Warehouse className="size-4" />
              Review storage
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
