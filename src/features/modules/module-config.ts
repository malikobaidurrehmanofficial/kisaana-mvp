import { getDistrictNames } from "@/constants/districts";

export type FieldType = "text" | "number" | "select" | "textarea" | "date";

export type ModuleField = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  helper?: string;
  options?: string[];
};

export type ModuleColumn = {
  key: string;
  label: string;
  numeric?: boolean;
};

export type DetailSection = {
  title: string;
  description: string;
};

export type ModuleConfig = {
  key: string;
  collection: string;
  title: string;
  pluralTitle: string;
  description: string;
  primaryField: string;
  searchFields: string[];
  tableColumns: ModuleColumn[];
  fields: ModuleField[];
  detailSections: DetailSection[];
  emptyTitle: string;
  emptyDescription: string;
};

const districts = getDistrictNames();
const statuses = ["active", "inactive", "pending", "suspended"];

export const moduleConfigs: Record<string, ModuleConfig> = {
  farmers: {
    key: "farmers",
    collection: "farmers",
    title: "Farmer registry",
    pluralTitle: "Farmers",
    description: "Register, verify, and manage farmer records for wheat cultivation tracking.",
    primaryField: "name",
    searchFields: ["name", "cnic", "phone", "district", "village"],
    tableColumns: [
      { key: "name", label: "Farmer" },
      { key: "cnic", label: "CNIC" },
      { key: "district", label: "District" },
      { key: "totalLandArea", label: "Land", numeric: true },
      { key: "verificationStatus", label: "Verification" },
      { key: "status", label: "Status" },
    ],
    fields: [
      { name: "name", label: "Farmer name", type: "text", required: true, helper: "Use the name printed on CNIC." },
      { name: "fatherName", label: "Father name", type: "text", required: true },
      { name: "cnic", label: "CNIC", type: "text", required: true, helper: "13 digits without dashes." },
      { name: "phone", label: "Phone", type: "text", required: true },
      { name: "district", label: "District", type: "select", required: true, options: districts },
      { name: "tehsil", label: "Tehsil", type: "text", required: true },
      { name: "village", label: "Village", type: "text" },
      { name: "totalLandArea", label: "Total land area", type: "number", required: true, helper: "Area in acres." },
      { name: "primaryCrop", label: "Primary crop", type: "select", required: true, options: ["wheat", "rice", "cotton", "maize", "sugarcane"] },
      { name: "verificationStatus", label: "Verification", type: "select", required: true, options: ["pending", "verified", "rejected"] },
      { name: "status", label: "Status", type: "select", required: true, options: statuses },
    ],
    detailSections: [
      { title: "Documents", description: "CNIC, land deed, domicile, and bank verification placeholders." },
      { title: "Family details", description: "Household members involved in farming can be linked here." },
      { title: "Harvest history", description: "Seasonal wheat and crop production history appears in this timeline." },
      { title: "Storage information", description: "Storage allocation and procurement receipts are connected here." },
    ],
    emptyTitle: "No farmers registered",
    emptyDescription: "Add the first verified farmer record to begin linking land and crop data.",
  },
  lands: {
    key: "lands",
    collection: "lands",
    title: "Land records",
    pluralTitle: "Land records",
    description: "Manage khasra records, irrigation source, crop state, and GIS-ready land details.",
    primaryField: "khasraNumber",
    searchFields: ["farmerName", "khasraNumber", "district", "tehsil", "village"],
    tableColumns: [
      { key: "khasraNumber", label: "Khasra" },
      { key: "farmerName", label: "Farmer" },
      { key: "district", label: "District" },
      { key: "area", label: "Area", numeric: true },
      { key: "irrigationSource", label: "Irrigation" },
      { key: "status", label: "Status" },
    ],
    fields: [
      { name: "farmerName", label: "Farmer name", type: "text", required: true },
      { name: "district", label: "District", type: "select", required: true, options: districts },
      { name: "tehsil", label: "Tehsil", type: "text", required: true },
      { name: "village", label: "Village", type: "text" },
      { name: "khasraNumber", label: "Khasra number", type: "text", required: true },
      { name: "area", label: "Area", type: "number", required: true, helper: "Area in acres." },
      { name: "landType", label: "Land type", type: "select", required: true, options: ["irrigated", "rainfed", "barren", "orchard"] },
      { name: "soilType", label: "Soil type", type: "select", required: true, options: ["clay", "sandy", "loamy", "silt", "mixed"] },
      { name: "irrigationSource", label: "Irrigation source", type: "select", required: true, options: ["canal", "tubewell", "rain", "mixed", "none"] },
      { name: "currentCrop", label: "Current crop", type: "text" },
      { name: "status", label: "Status", type: "select", required: true, options: statuses },
    ],
    detailSections: [
      { title: "GIS map placeholder", description: "Parcel boundaries and satellite overlays will be connected in a later phase." },
      { title: "Crop information", description: "Current crop, season, sowing, and harvest dates are summarized here." },
    ],
    emptyTitle: "No land records found",
    emptyDescription: "Create a land record and link it to a registered farmer.",
  },
  crops: {
    key: "crops",
    collection: "harvests",
    title: "Crop monitoring",
    pluralTitle: "Harvest records",
    description: "Track expected production, actual production, yield gap, and harvest status.",
    primaryField: "farmerName",
    searchFields: ["farmerName", "district", "cropType", "season", "status"],
    tableColumns: [
      { key: "farmerName", label: "Farmer" },
      { key: "district", label: "District" },
      { key: "cropType", label: "Crop" },
      { key: "expectedProduction", label: "Expected", numeric: true },
      { key: "actualProduction", label: "Actual", numeric: true },
      { key: "status", label: "Status" },
    ],
    fields: [
      { name: "farmerName", label: "Farmer name", type: "text", required: true },
      { name: "district", label: "District", type: "select", required: true, options: districts },
      { name: "cropType", label: "Crop type", type: "select", required: true, options: ["wheat", "rice", "cotton", "sugarcane", "maize", "other"] },
      { name: "season", label: "Season", type: "select", required: true, options: ["rabi", "kharif"] },
      { name: "year", label: "Year", type: "number", required: true },
      { name: "cultivatedArea", label: "Cultivated area", type: "number", required: true },
      { name: "expectedProduction", label: "Expected production", type: "number", required: true },
      { name: "actualProduction", label: "Actual production", type: "number" },
      { name: "qualityGrade", label: "Quality grade", type: "select", options: ["A", "B", "C", "D"] },
      { name: "status", label: "Status", type: "select", required: true, options: ["sowing", "growing", "harvesting", "harvested", "sold"] },
    ],
    detailSections: [
      { title: "Yield comparison", description: "Expected and actual production deltas are used for district analytics." },
      { title: "Seasonal reports", description: "Rabi and Kharif summaries can be exported from this module." },
    ],
    emptyTitle: "No crop records",
    emptyDescription: "Add expected production records to begin yield comparison.",
  },
  procurement: {
    key: "procurement",
    collection: "procurementCenters",
    title: "Procurement centers",
    pluralTitle: "Procurement centers",
    description: "Manage collection centers, wheat receipts, farmer assignment, capacity, and payment status.",
    primaryField: "name",
    searchFields: ["name", "code", "district", "tehsil", "operationalStatus"],
    tableColumns: [
      { key: "name", label: "Center" },
      { key: "code", label: "Code" },
      { key: "district", label: "District" },
      { key: "currentStock", label: "Stock", numeric: true },
      { key: "operationalStatus", label: "Operations" },
      { key: "status", label: "Status" },
    ],
    fields: [
      { name: "name", label: "Center name", type: "text", required: true },
      { name: "code", label: "Center code", type: "text", required: true },
      { name: "district", label: "District", type: "select", required: true, options: districts },
      { name: "tehsil", label: "Tehsil", type: "text", required: true },
      { name: "totalCapacity", label: "Total capacity", type: "number", required: true, helper: "Capacity in maunds." },
      { name: "currentStock", label: "Current stock", type: "number", required: true },
      { name: "operationalStatus", label: "Operational status", type: "select", required: true, options: ["open", "closed", "maintenance"] },
      { name: "totalFarmersServed", label: "Farmers served", type: "number" },
      { name: "totalWheatProcured", label: "Wheat procured", type: "number" },
      { name: "status", label: "Status", type: "select", required: true, options: statuses },
    ],
    detailSections: [
      { title: "Assign farmer", description: "Farmers can be assigned to this center during collection workflows." },
      { title: "Receipts", description: "Receipt and weighing records will be listed here." },
      { title: "Collection history", description: "Historical procurement activity and payment status appear here." },
    ],
    emptyTitle: "No procurement centers",
    emptyDescription: "Add collection centers before recording wheat receipts.",
  },
  storage: {
    key: "storage",
    collection: "storages",
    title: "Storage network",
    pluralTitle: "Storage facilities",
    description: "Track government/private storage, capacity, utilization, movement, and inspection status.",
    primaryField: "name",
    searchFields: ["name", "code", "district", "type", "condition"],
    tableColumns: [
      { key: "name", label: "Facility" },
      { key: "type", label: "Type" },
      { key: "district", label: "District" },
      { key: "currentStock", label: "Stock", numeric: true },
      { key: "utilizationPercentage", label: "Utilization", numeric: true },
      { key: "condition", label: "Condition" },
    ],
    fields: [
      { name: "name", label: "Facility name", type: "text", required: true },
      { name: "code", label: "Facility code", type: "text", required: true },
      { name: "type", label: "Storage type", type: "select", required: true, options: ["government", "private"] },
      { name: "facilityType", label: "Facility type", type: "select", required: true, options: ["godown", "silo", "warehouse", "cold_storage"] },
      { name: "district", label: "District", type: "select", required: true, options: districts },
      { name: "totalCapacity", label: "Total capacity", type: "number", required: true },
      { name: "currentStock", label: "Current stock", type: "number", required: true },
      { name: "utilizationPercentage", label: "Utilization percentage", type: "number", required: true },
      { name: "condition", label: "Condition", type: "select", required: true, options: ["excellent", "good", "fair", "poor", "critical"] },
      { name: "status", label: "Status", type: "select", required: true, options: statuses },
    ],
    detailSections: [
      { title: "Stock movement", description: "Gate pass, inward, outward, and transfer movements can be reviewed here." },
      { title: "Inspection timeline", description: "Condition checks and next inspection dates support audit readiness." },
    ],
    emptyTitle: "No storage facilities",
    emptyDescription: "Add government and private storage locations to track capacity.",
  },
  alerts: {
    key: "alerts",
    collection: "alerts",
    title: "Alert center",
    pluralTitle: "Alerts",
    description: "Investigate hoarding, low production, weather, storage mismatch, and movement alerts.",
    primaryField: "title",
    searchFields: ["title", "category", "severity", "status", "district", "relatedEntityName"],
    tableColumns: [
      { key: "title", label: "Alert" },
      { key: "category", label: "Category" },
      { key: "severity", label: "Severity" },
      { key: "district", label: "District" },
      { key: "status", label: "Status" },
    ],
    fields: [
      { name: "title", label: "Alert title", type: "text", required: true },
      { name: "category", label: "Category", type: "select", required: true, options: ["hoarding", "low_production", "storage_mismatch", "illegal_movement", "weather", "quality", "system"] },
      { name: "severity", label: "Severity", type: "select", required: true, options: ["critical", "high", "medium", "low", "info"] },
      { name: "status", label: "Status", type: "select", required: true, options: ["new", "acknowledged", "investigating", "resolved", "dismissed"] },
      { name: "district", label: "District", type: "select", options: districts },
      { name: "relatedEntityName", label: "Related entity", type: "text" },
      { name: "description", label: "Description", type: "textarea", required: true },
    ],
    detailSections: [
      { title: "Notification center", description: "District officers and storage auditors receive contextual alerts." },
      { title: "Resolution timeline", description: "Acknowledgement, investigation, and closure events are documented here." },
    ],
    emptyTitle: "No alerts",
    emptyDescription: "Create an alert to test the investigation and notification workflow.",
  },
  reports: {
    key: "reports",
    collection: "reports",
    title: "Reports",
    pluralTitle: "Reports",
    description: "Generate farmer, district, production, storage, and procurement reports.",
    primaryField: "title",
    searchFields: ["title", "type", "district", "period", "status"],
    tableColumns: [
      { key: "title", label: "Report" },
      { key: "type", label: "Type" },
      { key: "district", label: "District" },
      { key: "period", label: "Period" },
      { key: "status", label: "Status" },
    ],
    fields: [
      { name: "title", label: "Report title", type: "text", required: true },
      { name: "type", label: "Report type", type: "select", required: true, options: ["farmer", "district", "production", "storage", "procurement"] },
      { name: "district", label: "District", type: "select", required: true, options: ["Punjab", ...districts] },
      { name: "period", label: "Period", type: "text", required: true },
      { name: "generatedBy", label: "Generated by", type: "text", required: true },
      { name: "status", label: "Status", type: "select", required: true, options: ["draft", "ready", "scheduled", "archived"] },
    ],
    detailSections: [
      { title: "Export PDF", description: "PDF generation is represented as a UI placeholder for the MVP." },
      { title: "Scheduled delivery", description: "Reports can later be emailed to district and provincial offices." },
    ],
    emptyTitle: "No reports",
    emptyDescription: "Create a report template for farmer, district, or storage exports.",
  },
  admin: {
    key: "admin",
    collection: "users",
    title: "User management",
    pluralTitle: "Users",
    description: "Manage government users, roles, permissions, and audit-ready access state.",
    primaryField: "name",
    searchFields: ["name", "email", "role", "district", "status"],
    tableColumns: [
      { key: "name", label: "User" },
      { key: "email", label: "Email" },
      { key: "role", label: "Role" },
      { key: "district", label: "District" },
      { key: "status", label: "Status" },
    ],
    fields: [
      { name: "name", label: "Full name", type: "text", required: true },
      { name: "email", label: "Email", type: "text", required: true },
      { name: "role", label: "Role", type: "select", required: true, options: ["Provincial Operations Lead", "District Agriculture Officer", "Storage Auditor", "Procurement Officer", "Viewer"] },
      { name: "district", label: "District", type: "select", required: true, options: ["Punjab", ...districts] },
      { name: "status", label: "Status", type: "select", required: true, options: statuses },
      { name: "lastLogin", label: "Last login", type: "date" },
    ],
    detailSections: [
      { title: "Roles", description: "Permission groups limit access by department and district." },
      { title: "Audit logs", description: "Create, edit, export, and delete events are recorded for accountability." },
    ],
    emptyTitle: "No users",
    emptyDescription: "Add the first government user and assign a role.",
  },
  profile: {
    key: "profile",
    collection: "users",
    title: "User profile",
    pluralTitle: "Profiles",
    description: "Review officer profile, preferences, notifications, access scope, and account security.",
    primaryField: "name",
    searchFields: ["name", "email", "role", "district", "status"],
    tableColumns: [
      { key: "name", label: "Officer" },
      { key: "email", label: "Email" },
      { key: "role", label: "Role" },
      { key: "district", label: "Scope" },
      { key: "lastLogin", label: "Last login" },
      { key: "status", label: "Status" },
    ],
    fields: [
      { name: "name", label: "Full name", type: "text", required: true },
      { name: "email", label: "Email", type: "text", required: true },
      { name: "role", label: "Role", type: "text", required: true },
      { name: "district", label: "Access scope", type: "select", required: true, options: ["Punjab", ...districts] },
      { name: "lastLogin", label: "Last login", type: "date" },
      { name: "status", label: "Status", type: "select", required: true, options: statuses },
    ],
    detailSections: [
      { title: "Preferences", description: "Saved views, notification preference, language, and units are managed here." },
      { title: "Change password", description: "The secure password update flow is represented in the authentication screens." },
      { title: "Logout", description: "Logout is a UI placeholder in this localStorage-only MVP." },
    ],
    emptyTitle: "No profile records",
    emptyDescription: "Seed data creates a profile for the provincial operations user.",
  },
  settings: {
    key: "settings",
    collection: "settings",
    title: "Settings",
    pluralTitle: "Settings",
    description: "Configure language, units, notifications, privacy, security, and platform defaults.",
    primaryField: "name",
    searchFields: ["name", "value", "category", "status"],
    tableColumns: [
      { key: "name", label: "Setting" },
      { key: "value", label: "Value" },
      { key: "category", label: "Category" },
      { key: "status", label: "Status" },
    ],
    fields: [
      { name: "name", label: "Setting name", type: "text", required: true },
      { name: "value", label: "Value", type: "text", required: true },
      { name: "category", label: "Category", type: "select", required: true, options: ["language", "units", "notifications", "privacy", "security", "about", "preferences"] },
      { name: "status", label: "Status", type: "select", required: true, options: statuses },
    ],
    detailSections: [
      { title: "Language", description: "Language preferences are prepared for future Urdu and English support." },
      { title: "Security", description: "Privacy controls, account security, and audit defaults are grouped here." },
      { title: "About", description: "Version and platform information for the final presentation." },
    ],
    emptyTitle: "No settings",
    emptyDescription: "Add defaults for language, units, notifications, or security.",
  },
  analytics: {
    key: "analytics",
    collection: "harvests",
    title: "Analytics",
    pluralTitle: "Analytics records",
    description: "Review heat maps, district comparisons, yield trends, and procurement analytics with mock data.",
    primaryField: "farmerName",
    searchFields: ["farmerName", "district", "cropType", "season", "status"],
    tableColumns: [
      { key: "district", label: "District" },
      { key: "cropType", label: "Crop" },
      { key: "cultivatedArea", label: "Area", numeric: true },
      { key: "expectedProduction", label: "Expected", numeric: true },
      { key: "actualProduction", label: "Actual", numeric: true },
      { key: "status", label: "Status" },
    ],
    fields: [
      { name: "farmerName", label: "Farmer name", type: "text", required: true },
      { name: "district", label: "District", type: "select", required: true, options: districts },
      { name: "cropType", label: "Crop", type: "select", required: true, options: ["wheat", "rice", "cotton", "sugarcane", "maize", "other"] },
      { name: "season", label: "Season", type: "select", required: true, options: ["rabi", "kharif"] },
      { name: "cultivatedArea", label: "Cultivated area", type: "number", required: true },
      { name: "expectedProduction", label: "Expected production", type: "number", required: true },
      { name: "actualProduction", label: "Actual production", type: "number" },
      { name: "status", label: "Status", type: "select", required: true, options: ["sowing", "growing", "harvesting", "harvested", "sold"] },
    ],
    detailSections: [
      { title: "Heat maps", description: "District intensity grids show production and alert pressure placeholders." },
      { title: "District comparison", description: "Compare acreage, expected production, actual production, and storage utilization." },
      { title: "Yield trends", description: "Expected and actual harvest data prepare trend analysis for later backend analytics." },
    ],
    emptyTitle: "No analytics records",
    emptyDescription: "Add harvest records to populate analytics views.",
  },
  ai: {
    key: "ai",
    collection: "alerts",
    title: "AI intelligence",
    pluralTitle: "AI-ready signals",
    description: "UI placeholders for disease detection, yield prediction, assistant, smart alerts, weather intelligence, and hoarding detection.",
    primaryField: "title",
    searchFields: ["title", "category", "severity", "status", "district"],
    tableColumns: [
      { key: "title", label: "Signal" },
      { key: "category", label: "Category" },
      { key: "severity", label: "Severity" },
      { key: "district", label: "District" },
      { key: "status", label: "Status" },
    ],
    fields: [
      { name: "title", label: "Signal title", type: "text", required: true },
      { name: "category", label: "Category", type: "select", required: true, options: ["hoarding", "low_production", "storage_mismatch", "illegal_movement", "weather", "quality", "system"] },
      { name: "severity", label: "Severity", type: "select", required: true, options: ["critical", "high", "medium", "low", "info"] },
      { name: "status", label: "Status", type: "select", required: true, options: ["new", "acknowledged", "investigating", "resolved", "dismissed"] },
      { name: "district", label: "District", type: "select", options: districts },
      { name: "relatedEntityName", label: "Related entity", type: "text" },
      { name: "description", label: "Description", type: "textarea", required: true },
    ],
    detailSections: [
      { title: "Model input", description: "Images, crop records, weather, and storage signals are represented as future AI inputs." },
      { title: "Confidence review", description: "Officer review and confidence scoring are UI-only in the MVP." },
      { title: "Decision support", description: "Recommendations and smart alerts remain placeholders until real AI services exist." },
    ],
    emptyTitle: "No AI signals",
    emptyDescription: "Create alerts to preview AI-ready signal workflows.",
  },
  "farmer-portal": {
    key: "farmer-portal",
    collection: "farmers",
    title: "Farmer portal",
    pluralTitle: "Farmer portal records",
    description: "Self-service UI for profile, land, crop registration, sowing, yield, harvest, storage, procurement, documents, notices, AI recommendations, and weather.",
    primaryField: "name",
    searchFields: ["name", "cnic", "district", "tehsil", "primaryCrop"],
    tableColumns: [
      { key: "name", label: "Farmer" },
      { key: "cnic", label: "CNIC" },
      { key: "district", label: "District" },
      { key: "primaryCrop", label: "Crop" },
      { key: "verificationStatus", label: "Verification" },
      { key: "status", label: "Status" },
    ],
    fields: [
      { name: "name", label: "Farmer name", type: "text", required: true, helper: "Use the name printed on CNIC." },
      { name: "fatherName", label: "Father name", type: "text", required: true },
      { name: "cnic", label: "CNIC", type: "text", required: true, helper: "13 digits without dashes." },
      { name: "phone", label: "Phone", type: "text", required: true },
      { name: "district", label: "District", type: "select", required: true, options: districts },
      { name: "tehsil", label: "Tehsil", type: "text", required: true },
      { name: "village", label: "Village", type: "text" },
      { name: "totalLandArea", label: "Total land area", type: "number", required: true, helper: "Area in acres." },
      { name: "primaryCrop", label: "Primary crop", type: "select", required: true, options: ["wheat", "rice", "cotton", "maize", "sugarcane"] },
      { name: "verificationStatus", label: "Verification", type: "select", required: true, options: ["pending", "verified", "rejected"] },
      { name: "status", label: "Status", type: "select", required: true, options: statuses },
    ],
    detailSections: [
      { title: "My profile", description: "Personal and contact details are visible to the farmer." },
      { title: "My land", description: "Linked land and crop records are summarized for self-service review." },
      { title: "Documents", description: "Document upload slots are represented for the mock UI phase." },
    ],
    emptyTitle: "No farmer portal records",
    emptyDescription: "Seeded farmers populate the portal preview.",
  },
  "officer-portal": {
    key: "officer-portal",
    collection: "farmers",
    title: "Field officer portal",
    pluralTitle: "Verification queue",
    description: "Officer UI for farmer verification, land verification, inspection reports, harvest verification, procurement assignment, district monitoring, and GPS placeholders.",
    primaryField: "name",
    searchFields: ["name", "cnic", "district", "tehsil", "verificationStatus"],
    tableColumns: [
      { key: "name", label: "Farmer" },
      { key: "district", label: "District" },
      { key: "tehsil", label: "Tehsil" },
      { key: "totalLandArea", label: "Land", numeric: true },
      { key: "verificationStatus", label: "Verification" },
      { key: "status", label: "Status" },
    ],
    fields: [
      { name: "name", label: "Farmer name", type: "text", required: true, helper: "Use the name printed on CNIC." },
      { name: "fatherName", label: "Father name", type: "text", required: true },
      { name: "cnic", label: "CNIC", type: "text", required: true, helper: "13 digits without dashes." },
      { name: "phone", label: "Phone", type: "text", required: true },
      { name: "district", label: "District", type: "select", required: true, options: districts },
      { name: "tehsil", label: "Tehsil", type: "text", required: true },
      { name: "totalLandArea", label: "Total land area", type: "number", required: true, helper: "Area in acres." },
      { name: "verificationStatus", label: "Verification", type: "select", required: true, options: ["pending", "verified", "rejected"] },
      { name: "status", label: "Status", type: "select", required: true, options: statuses },
    ],
    detailSections: [
      { title: "Verify farmers", description: "Review CNIC, documents, and profile before approval." },
      { title: "Verify land", description: "Check khasra, acreage, irrigation, and crop state." },
      { title: "GPS placeholder", description: "Inspection location capture is staged for future GIS integration." },
    ],
    emptyTitle: "No verification queue records",
    emptyDescription: "Seeded farmers populate the field officer queue.",
  },
  help: {
    key: "help",
    collection: "helpArticles",
    title: "Help and documentation",
    pluralTitle: "Help articles",
    description: "In-app documentation for modules, HCI behavior, data handling, and future backend replacement.",
    primaryField: "title",
    searchFields: ["title", "category", "status"],
    tableColumns: [
      { key: "title", label: "Article" },
      { key: "category", label: "Category" },
      { key: "audience", label: "Audience" },
      { key: "status", label: "Status" },
    ],
    fields: [
      { name: "title", label: "Article title", type: "text", required: true },
      { name: "category", label: "Category", type: "select", required: true, options: ["modules", "hci", "data", "support"] },
      { name: "audience", label: "Audience", type: "select", required: true, options: ["officers", "farmers", "administrators", "evaluators"] },
      { name: "status", label: "Status", type: "select", required: true, options: ["draft", "ready", "archived"] },
    ],
    detailSections: [
      { title: "Module guide", description: "Explains how to search, filter, create, edit, export, and review records." },
      { title: "HCI notes", description: "Documents validation, feedback, breadcrumbs, undo, and progressive disclosure." },
      { title: "Support", description: "Adds a clear help surface for the UI evaluation phase." },
    ],
    emptyTitle: "No help articles",
    emptyDescription: "Create help articles for officers, farmers, administrators, and evaluators.",
  },
};

export const fallbackConfig = moduleConfigs.farmers;

export function getModuleConfig(root: string): ModuleConfig {
  return moduleConfigs[root] ?? fallbackConfig;
}
