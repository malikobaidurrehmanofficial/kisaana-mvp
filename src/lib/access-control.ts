export type AccessAction = "read" | "write" | "delete" | "export";

export type AccessRole =
  | "provincial_ops"
  | "district_officer"
  | "procurement_officer"
  | "storage_auditor"
  | "farmer"
  | "viewer";

export type ModuleAccess = Record<AccessAction, boolean>;

export type RoleDefinition = {
  id: AccessRole;
  label: string;
  scope: string;
  description: string;
  modules: Record<string, ModuleAccess>;
};

const fullAccess: ModuleAccess = {
  read: true,
  write: true,
  delete: true,
  export: true,
};

const readOnly: ModuleAccess = {
  read: true,
  write: false,
  delete: false,
  export: true,
};

const noAccess: ModuleAccess = {
  read: false,
  write: false,
  delete: false,
  export: false,
};

const writeNoDelete: ModuleAccess = {
  read: true,
  write: true,
  delete: false,
  export: true,
};

const moduleKeys = [
  "dashboard",
  "farmers",
  "lands",
  "crops",
  "procurement",
  "storage",
  "alerts",
  "reports",
  "analytics",
  "ai",
  "admin",
  "settings",
  "profile",
  "farmer-portal",
  "officer-portal",
  "help",
];

function accessMap(overrides: Partial<Record<string, ModuleAccess>>) {
  return moduleKeys.reduce<Record<string, ModuleAccess>>((acc, key) => {
    acc[key] = overrides[key] ?? noAccess;
    return acc;
  }, {});
}

export const roleDefinitions: RoleDefinition[] = [
  {
    id: "provincial_ops",
    label: "Provincial Ops",
    scope: "Punjab",
    description: "Full local MVP access for provincial operations review.",
    modules: accessMap(Object.fromEntries(moduleKeys.map((key) => [key, fullAccess]))),
  },
  {
    id: "district_officer",
    label: "District Officer",
    scope: "District",
    description: "Verification and district monitoring access without destructive administration rights.",
    modules: accessMap({
      dashboard: readOnly,
      farmers: writeNoDelete,
      lands: writeNoDelete,
      crops: writeNoDelete,
      procurement: readOnly,
      storage: readOnly,
      alerts: writeNoDelete,
      reports: readOnly,
      analytics: readOnly,
      "officer-portal": writeNoDelete,
      profile: writeNoDelete,
      help: readOnly,
    }),
  },
  {
    id: "procurement_officer",
    label: "Procurement Officer",
    scope: "Center",
    description: "Procurement center operations with read-only farmer and storage context.",
    modules: accessMap({
      dashboard: readOnly,
      farmers: readOnly,
      crops: readOnly,
      procurement: writeNoDelete,
      storage: readOnly,
      alerts: writeNoDelete,
      reports: readOnly,
      analytics: readOnly,
      profile: writeNoDelete,
      help: readOnly,
    }),
  },
  {
    id: "storage_auditor",
    label: "Storage Auditor",
    scope: "Storage",
    description: "Storage inspection, movement review, and alert investigation access.",
    modules: accessMap({
      dashboard: readOnly,
      procurement: readOnly,
      storage: writeNoDelete,
      alerts: writeNoDelete,
      reports: readOnly,
      analytics: readOnly,
      profile: writeNoDelete,
      help: readOnly,
    }),
  },
  {
    id: "farmer",
    label: "Farmer",
    scope: "Self-service",
    description: "Farmer-facing local portal access.",
    modules: accessMap({
      "farmer-portal": writeNoDelete,
      profile: writeNoDelete,
      help: readOnly,
    }),
  },
  {
    id: "viewer",
    label: "Viewer",
    scope: "Read-only",
    description: "Read-only evaluation access with exports enabled.",
    modules: accessMap({
      dashboard: readOnly,
      farmers: readOnly,
      lands: readOnly,
      crops: readOnly,
      procurement: readOnly,
      storage: readOnly,
      alerts: readOnly,
      reports: readOnly,
      analytics: readOnly,
      ai: readOnly,
      admin: readOnly,
      settings: readOnly,
      profile: readOnly,
      "farmer-portal": readOnly,
      "officer-portal": readOnly,
      help: readOnly,
    }),
  },
];

export const defaultRole: AccessRole = "provincial_ops";

export function getRoleDefinition(role: AccessRole) {
  return roleDefinitions.find((definition) => definition.id === role) ?? roleDefinitions[0];
}

export function getModuleAccess(role: AccessRole, moduleKey: string) {
  return getRoleDefinition(role).modules[moduleKey] ?? noAccess;
}

export function isAccessRole(value: string): value is AccessRole {
  return roleDefinitions.some((definition) => definition.id === value);
}
