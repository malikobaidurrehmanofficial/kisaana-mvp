import { roleDefinitions } from "@/lib/access-control";

export const dynamic = "force-static";

export async function GET() {
  return Response.json({
    source: "local-mock-access-control",
    roles: roleDefinitions,
    note: "This is a frontend MVP permission matrix. Production enforcement still needs server-side authentication and authorization.",
  });
}
