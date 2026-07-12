"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Download,
  Eye,
  FileText,
  Filter,
  Loader2,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  X,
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { seedKisaanaData, type DataValue, type KisaanaRecord } from "@/data/seed";
import { StorageAdapter } from "@/lib/storage";
import { useAccess } from "@/store/access-context";
import { cn, formatDate, formatNumber, generateId } from "@/lib/utils";
import type { ModuleConfig, ModuleField } from "./module-config";
import { ModuleSupplements } from "./module-supplements";

type SortState = {
  key: string;
  direction: "asc" | "desc";
};

type ModuleWorkspaceProps = {
  config: ModuleConfig;
  pageTitle: string;
  routePath: string;
  childLinks?: Array<{ title: string; href: string }>;
};

function normalize(value: DataValue) {
  if (value === undefined) return "";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value === "number") return formatNumber(value);
  return value.replace(/_/g, " ");
}

function makeInitialForm(fields: ModuleField[], record?: KisaanaRecord) {
  return fields.reduce<Record<string, string>>((acc, field) => {
    const value = record?.[field.name];
    acc[field.name] = value === undefined ? "" : String(value);
    return acc;
  }, {});
}

function exportCsv(filename: string, records: KisaanaRecord[]) {
  if (records.length === 0) return;

  const columns = Object.keys(records[0]).filter((key) => key !== "id");
  const escape = (value: DataValue) => `"${String(value ?? "").replace(/"/g, '""')}"`;
  const rows = [
    columns.join(","),
    ...records.map((record) => columns.map((column) => escape(record[column])).join(",")),
  ];
  const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${filename}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

function FormControl({
  field,
  value,
  error,
  onChange,
}: {
  field: ModuleField;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  const id = `field-${field.name}`;
  const baseClass =
    "h-9 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

  return (
    <div className="space-y-2">
      <Label htmlFor={id}>
        {field.label}
        {field.required && <span className="ml-1 text-destructive">*</span>}
      </Label>
      {field.type === "select" ? (
        <select id={id} className={baseClass} value={value} onChange={(event) => onChange(event.target.value)}>
          <option value="">Select {field.label.toLowerCase()}</option>
          {field.options?.map((option) => (
            <option key={option} value={option}>
              {option.replace(/_/g, " ")}
            </option>
          ))}
        </select>
      ) : field.type === "textarea" ? (
        <Textarea
          id={id}
          value={value}
          placeholder={field.helper}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : (
        <Input
          id={id}
          value={value}
          type={field.type}
          placeholder={field.helper}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
      {field.helper && !error && <p className="text-xs text-muted-foreground">{field.helper}</p>}
      {error && <p className="text-xs font-medium text-destructive">{error}</p>}
    </div>
  );
}

export function ModuleWorkspace({ config, pageTitle, routePath, childLinks }: ModuleWorkspaceProps) {
  const [records, setRecords] = useState<KisaanaRecord[]>([]);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sort, setSort] = useState<SortState>({ key: config.tableColumns[0]?.key ?? "createdAt", direction: "asc" });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);
  const [selected, setSelected] = useState<KisaanaRecord | null>(null);
  const [editing, setEditing] = useState<KisaanaRecord | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<KisaanaRecord | null>(null);
  const [formValues, setFormValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { roleDefinition, getAccess } = useAccess();
  const moduleAccess = getAccess(config.key);
  const canWrite = moduleAccess.write;
  const canDelete = moduleAccess.delete;
  const canExport = moduleAccess.export;

  useEffect(() => {
    let alive = true;
    seedKisaanaData();
    const timer = window.setTimeout(() => {
      if (!alive) return;
      const stored = StorageAdapter.getAll<KisaanaRecord>(config.collection);
      setRecords(stored);
      setSelected(stored[0] ?? null);
      setLoading(false);
    }, 220);

    return () => {
      alive = false;
      window.clearTimeout(timer);
    };
  }, [config.collection]);

  const statusOptions = useMemo(() => {
    const values = new Set(
      records
        .map((record) => record.status)
        .filter((value): value is string => typeof value === "string" && value.length > 0)
    );
    return Array.from(values);
  }, [records]);

  const filteredRecords = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return records
      .filter((record) => {
        if (statusFilter !== "all" && record.status !== statusFilter) return false;
        if (!normalizedQuery) return true;

        return config.searchFields.some((field) =>
          String(record[field] ?? "").toLowerCase().includes(normalizedQuery)
        );
      })
      .sort((a, b) => {
        const aValue = a[sort.key];
        const bValue = b[sort.key];

        if (aValue === bValue) return 0;
        if (aValue === undefined) return 1;
        if (bValue === undefined) return -1;

        const comparison = aValue < bValue ? -1 : 1;
        return sort.direction === "asc" ? comparison : -comparison;
      });
  }, [config.searchFields, query, records, sort, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredRecords.length / pageSize));
  const visibleRecords = filteredRecords.slice((page - 1) * pageSize, page * pageSize);

  function persist(nextRecords: KisaanaRecord[]) {
    setRecords(nextRecords);
    StorageAdapter.saveAll(config.collection, nextRecords);
  }

  function openCreate() {
    setEditing(null);
    setFormValues(makeInitialForm(config.fields));
    setErrors({});
    setFormOpen(true);
  }

  function openEdit(record: KisaanaRecord) {
    setEditing(record);
    setFormValues(makeInitialForm(config.fields, record));
    setErrors({});
    setFormOpen(true);
  }

  function validate() {
    const nextErrors: Record<string, string> = {};

    config.fields.forEach((field) => {
      const value = formValues[field.name]?.trim() ?? "";
      if (field.required && !value) {
        nextErrors[field.name] = `${field.label} is required.`;
      }
      if (field.name === "cnic" && value && value.replace(/\D/g, "").length !== 13) {
        nextErrors[field.name] = "CNIC must contain exactly 13 digits.";
      }
      if (field.type === "number" && value && Number.isNaN(Number(value))) {
        nextErrors[field.name] = `${field.label} must be a number.`;
      }
    });

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function submitForm() {
    if (!validate()) {
      toast.error("Please fix the highlighted fields.");
      return;
    }

    setSaving(true);
    window.setTimeout(() => {
      const now = new Date().toISOString();
      const payload = config.fields.reduce<Record<string, DataValue>>((acc, field) => {
        const value = formValues[field.name]?.trim() ?? "";
        acc[field.name] = field.type === "number" && value !== "" ? Number(value) : value;
        return acc;
      }, {});

      if (editing) {
        const updated = records.map((record) =>
          record.id === editing.id ? { ...record, ...payload, updatedAt: now } : record
        );
        persist(updated);
        setSelected(updated.find((record) => record.id === editing.id) ?? null);
        toast.success(`${pageTitle} updated.`);
      } else {
        const record: KisaanaRecord = {
          id: generateId(),
          createdAt: now,
          updatedAt: now,
          ...payload,
        };
        persist([record, ...records]);
        setSelected(record);
        toast.success(`${pageTitle} created.`);
      }

      setSaving(false);
      setFormOpen(false);
    }, 350);
  }

  function confirmDelete() {
    if (!deleteTarget) return;
    const removed = deleteTarget;
    const nextRecords = records.filter((record) => record.id !== removed.id);
    persist(nextRecords);
    setSelected(nextRecords[0] ?? null);
    setDeleteTarget(null);
    toast.warning("Record deleted.", {
      action: {
        label: "Undo",
        onClick: () => {
          const restored = [removed, ...StorageAdapter.getAll<KisaanaRecord>(config.collection)];
          persist(restored);
          setSelected(removed);
          toast.success("Delete reversed.");
        },
      },
    });
  }

  function toggleSort(key: string) {
    setSort((current) =>
      current.key === key
        ? { key, direction: current.direction === "asc" ? "desc" : "asc" }
        : { key, direction: "asc" }
    );
  }

  const aiMode = routePath.startsWith("ai");
  const mapMode = routePath === "lands/map";

  return (
    <div className="space-y-7">
      <section className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-start">
        <div className="max-w-3xl space-y-3">
          <Badge variant="outline" className="border-primary/20 bg-primary/5 text-primary">
            Local storage MVP
          </Badge>
          <div className="space-y-2">
            <h1 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">
              {pageTitle}
            </h1>
            <p className="text-base leading-7 text-muted-foreground">{config.description}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" disabled={!canExport || filteredRecords.length === 0} onClick={() => exportCsv(config.collection, filteredRecords)}>
            <Download className="size-4" />
            Export
          </Button>
          <Button onClick={openCreate} disabled={!canWrite}>
            <Plus className="size-4" />
            New record
          </Button>
        </div>
      </section>

      <div className="flex flex-col gap-3 rounded-lg border bg-card p-4 text-sm md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-medium">Local role access: {roleDefinition.label}</p>
          <p className="mt-1 text-muted-foreground">{roleDefinition.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge variant={moduleAccess.read ? "secondary" : "outline"}>Read {moduleAccess.read ? "on" : "off"}</Badge>
          <Badge variant={canWrite ? "secondary" : "outline"}>Write {canWrite ? "on" : "off"}</Badge>
          <Badge variant={canDelete ? "secondary" : "outline"}>Delete {canDelete ? "on" : "off"}</Badge>
          <Badge variant={canExport ? "secondary" : "outline"}>Export {canExport ? "on" : "off"}</Badge>
        </div>
      </div>
      {(aiMode || mapMode) && (
        <Card className="rounded-lg border-primary/15 bg-primary text-primary-foreground">
          <CardHeader>
            <CardTitle className="text-primary-foreground">
              {aiMode ? "Future AI module placeholder" : "GIS map placeholder"}
            </CardTitle>
            <CardDescription className="text-primary-foreground/72">
              {aiMode
                ? "This screen demonstrates the AI-ready direction without running machine learning in the MVP."
                : "Satellite overlays, parcel boundaries, and district heat maps will connect here later."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 md:grid-cols-3">
              {[
                aiMode ? "Model input" : "Parcel layer",
                aiMode ? "Confidence review" : "District boundaries",
                aiMode ? "Officer decision" : "Field verification",
              ].map((item, index) => (
                <div key={item} className="rounded-lg bg-primary-foreground/10 p-4">
                  <p className="font-mono text-2xl font-semibold">{index + 1}</p>
                  <p className="mt-2 text-sm font-medium">{item}</p>
                  <p className="mt-1 text-xs leading-5 text-primary-foreground/68">
                    UI-only workflow stage prepared for HCI demonstration.
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <ModuleSupplements
        routePath={routePath}
        config={config}
        selected={selected}
        records={records}
      />

      <section className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        <Card className="rounded-lg">
          <CardHeader>
            <CardTitle>{config.pluralTitle}</CardTitle>
            <CardDescription>
              Search, sort, filter, paginate, export, and manage records from one table.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3 lg:grid-cols-[1fr_auto_auto]">
              <div className="flex items-center rounded-lg border bg-background px-2">
                <Search className="size-4 shrink-0 text-muted-foreground" />
                <Input
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setPage(1);
                  }}
                  className="h-9 border-0 px-2 shadow-none focus-visible:ring-0"
                  placeholder={`Search ${config.pluralTitle.toLowerCase()}`}
                />
              </div>
              <label className="flex items-center gap-2 rounded-lg border bg-background px-2">
                <Filter className="size-4 text-muted-foreground" />
                <select
                  value={statusFilter}
                  onChange={(event) => {
                    setStatusFilter(event.target.value);
                    setPage(1);
                  }}
                  className="h-9 bg-transparent text-sm outline-none"
                >
                  <option value="all">All statuses</option>
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>
                      {status.replace(/_/g, " ")}
                    </option>
                  ))}
                </select>
              </label>
              <select
                value={pageSize}
                onChange={(event) => {
                  setPageSize(Number(event.target.value));
                  setPage(1);
                }}
                className="h-9 rounded-lg border bg-background px-3 text-sm outline-none"
              >
                {[5, 8, 12, 20].map((size) => (
                  <option key={size} value={size}>
                    {size} rows
                  </option>
                ))}
              </select>
            </div>

            {loading ? (
              <div className="space-y-2">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div key={index} className="h-11 animate-pulse rounded-lg bg-muted" />
                ))}
              </div>
            ) : visibleRecords.length === 0 ? (
              <div className="flex min-h-64 flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
                <FileText className="size-10 text-muted-foreground" />
                <h2 className="mt-4 font-heading text-lg font-semibold">{config.emptyTitle}</h2>
                <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                  {config.emptyDescription}
                </p>
                <Button className="mt-4" onClick={openCreate} disabled={!canWrite}>
                  <Plus className="size-4" />
                  Add record
                </Button>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    {config.tableColumns.map((column) => (
                      <TableHead key={column.key}>
                        <button
                          type="button"
                          className="inline-flex items-center gap-1 font-medium"
                          onClick={() => toggleSort(column.key)}
                        >
                          {column.label}
                          {sort.key === column.key &&
                            (sort.direction === "asc" ? (
                              <ArrowUp className="size-3" />
                            ) : (
                              <ArrowDown className="size-3" />
                            ))}
                        </button>
                      </TableHead>
                    ))}
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {visibleRecords.map((record) => (
                    <TableRow key={record.id} className={cn(selected?.id === record.id && "bg-muted/50")}>
                      {config.tableColumns.map((column) => (
                        <TableCell
                          key={column.key}
                          className={cn(column.numeric && "font-mono tabular-nums")}
                        >
                          {column.key === "status" || column.key.includes("Status") || column.key === "severity" ? (
                            <Badge variant="outline">{normalize(record[column.key])}</Badge>
                          ) : (
                            normalize(record[column.key])
                          )}
                        </TableCell>
                      ))}
                      <TableCell>
                        <div className="flex justify-end gap-1">
                          <Button variant="ghost" size="icon-sm" onClick={() => setSelected(record)}>
                            <Eye className="size-4" />
                            <span className="sr-only">View details</span>
                          </Button>
                          <Button variant="ghost" size="icon-sm" disabled={!canWrite} onClick={() => openEdit(record)}>
                            <Pencil className="size-4" />
                            <span className="sr-only">Edit record</span>
                          </Button>
                          <Button variant="ghost" size="icon-sm" disabled={!canDelete} onClick={() => setDeleteTarget(record)}>
                            <Trash2 className="size-4" />
                            <span className="sr-only">Delete record</span>
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}

            <div className="flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted-foreground">
                Showing {visibleRecords.length} of {filteredRecords.length} records
              </p>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(page - 1)}>
                  Previous
                </Button>
                <span className="font-mono text-sm text-muted-foreground">
                  {page} / {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page === totalPages}
                  onClick={() => setPage(page + 1)}
                >
                  Next
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="rounded-lg">
            <CardHeader>
              <CardTitle>Details</CardTitle>
              <CardDescription>Recognition-first record summary and related workflow areas.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {selected ? (
                <>
                  <div className="rounded-lg bg-secondary p-4">
                    <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
                      Selected record
                    </p>
                    <p className="mt-2 font-heading text-lg font-semibold">
                      {normalize(selected[config.primaryField])}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Updated {formatDate(selected.updatedAt)}
                    </p>
                  </div>
                  <div className="grid gap-2">
                    {config.tableColumns.slice(0, 5).map((column) => (
                      <div key={column.key} className="flex justify-between gap-4 border-b py-2 text-sm">
                        <span className="text-muted-foreground">{column.label}</span>
                        <span className="max-w-[12rem] truncate text-right font-medium">
                          {normalize(selected[column.key])}
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <p className="text-sm text-muted-foreground">Select a record to view details.</p>
              )}
            </CardContent>
          </Card>

          <Card className="rounded-lg">
            <CardHeader>
              <CardTitle>Workflow</CardTitle>
              <CardDescription>Prepared HCI-friendly areas for the module.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {config.detailSections.map((section) => (
                <div key={section.title} className="rounded-lg border bg-background p-3">
                  <p className="text-sm font-medium">{section.title}</p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">{section.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {childLinks && childLinks.length > 0 && (
            <Card className="rounded-lg">
              <CardHeader>
                <CardTitle>Quick routes</CardTitle>
                <CardDescription>Progressive disclosure for this module.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {childLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="block rounded-lg border bg-background px-3 py-2 text-sm font-medium hover:bg-muted"
                  >
                    {link.title}
                  </a>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {formOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-background/72 p-4 backdrop-blur-sm">
          <div className="max-h-[min(90dvh,48rem)] w-full max-w-3xl overflow-y-auto rounded-xl border bg-popover shadow-xl">
            <div className="sticky top-0 flex items-start justify-between gap-4 border-b bg-popover p-5">
              <div>
                <h2 className="font-heading text-lg font-semibold">
                  {editing ? `Edit ${pageTitle}` : `New ${pageTitle}`}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Required fields are marked. Validation prevents incomplete records.
                </p>
              </div>
              <Button variant="ghost" size="icon-sm" onClick={() => setFormOpen(false)}>
                <X className="size-4" />
                <span className="sr-only">Close form</span>
              </Button>
            </div>
            <div className="grid gap-4 p-5 md:grid-cols-2">
              {config.fields.map((field) => (
                <FormControl
                  key={field.name}
                  field={field}
                  value={formValues[field.name] ?? ""}
                  error={errors[field.name]}
                  onChange={(value) => setFormValues((current) => ({ ...current, [field.name]: value }))}
                />
              ))}
            </div>
            <div className="sticky bottom-0 flex flex-col-reverse gap-2 border-t bg-popover p-5 sm:flex-row sm:justify-end">
              <Button variant="outline" onClick={() => setFormOpen(false)}>
                Cancel
              </Button>
              <Button onClick={submitForm} disabled={saving}>
                {saving ? <Loader2 className="size-4 animate-spin" /> : null}
                {saving ? "Saving" : "Save record"}
              </Button>
            </div>
          </div>
        </div>
      )}

      {deleteTarget && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-background/72 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-xl border bg-popover p-5 shadow-xl">
            <div className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
                <Trash2 className="size-5" />
              </span>
              <div>
                <h2 className="font-heading text-base font-semibold">Delete this record?</h2>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  This action removes the local record. You can undo immediately after deletion.
                </p>
              </div>
            </div>
            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button variant="outline" onClick={() => setDeleteTarget(null)}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={confirmDelete}>
                <Trash2 className="size-4" />
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="rounded-lg border bg-card p-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2 font-medium text-foreground">
          <RotateCcw className="size-4" />
          HCI note
        </div>
        <p className="mt-2 leading-6">
          This workspace demonstrates visibility of system status, error prevention, user control,
          recognition over recall, progressive disclosure, and reversible destructive actions.
        </p>
      </div>
    </div>
  );
}
