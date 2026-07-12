"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  defaultRole,
  getModuleAccess,
  getRoleDefinition,
  isAccessRole,
  roleDefinitions,
  type AccessRole,
} from "@/lib/access-control";

type AccessContextValue = {
  role: AccessRole;
  setRole: (role: AccessRole) => void;
  roleDefinition: ReturnType<typeof getRoleDefinition>;
  getAccess: (moduleKey: string) => ReturnType<typeof getModuleAccess>;
};

const STORAGE_KEY = "kisaana_active_role";
const AccessContext = createContext<AccessContextValue | undefined>(undefined);

export function AccessProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<AccessRole>(() => {
    if (typeof window === "undefined") return defaultRole;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored && isAccessRole(stored) ? stored : defaultRole;
  });

  const setRole = useCallback((nextRole: AccessRole) => {
    setRoleState(nextRole);
    window.localStorage.setItem(STORAGE_KEY, nextRole);
  }, []);

  const value = useMemo<AccessContextValue>(() => {
    const roleDefinition = getRoleDefinition(role);

    return {
      role,
      setRole,
      roleDefinition,
      getAccess: (moduleKey) => getModuleAccess(role, moduleKey),
    };
  }, [role, setRole]);

  return <AccessContext.Provider value={value}>{children}</AccessContext.Provider>;
}

export function useAccess() {
  const context = useContext(AccessContext);
  if (!context) {
    throw new Error("useAccess must be used within an AccessProvider");
  }
  return context;
}

export { roleDefinitions };
