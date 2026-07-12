import { navigationGroups } from "@/constants/navigation";
import { seedCollections } from "@/data/seed";
import { roleDefinitions } from "@/lib/access-control";

export const dynamic = "force-static";

export async function GET() {
  return Response.json({
    name: "Kisaana",
    phase: "ui-mock-mvp",
    storage: "browser-localStorage",
    apiLayer: "next-route-handler-mock",
    collections: Object.keys(seedCollections),
    navigationGroups: navigationGroups.map((group) => group.title),
    roles: roleDefinitions.map((role) => ({
      id: role.id,
      label: role.label,
      scope: role.scope,
    })),
    productionDependenciesPending: [
      "backend-service",
      "database",
      "government-api-credentials",
      "ai-models",
      "server-side-auth",
    ],
  });
}
