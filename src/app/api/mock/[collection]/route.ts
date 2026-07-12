import { seedCollections } from "@/data/seed";

export const dynamic = "force-dynamic";

type MockCollectionContext = {
  params: Promise<{
    collection: string;
  }>;
};

export async function GET(_request: Request, context: MockCollectionContext) {
  const { collection } = await context.params;
  const records = seedCollections[collection];

  if (!records) {
    return Response.json(
      {
        error: "Collection not found",
        collection,
        availableCollections: Object.keys(seedCollections),
      },
      { status: 404 }
    );
  }

  return Response.json({
    collection,
    source: "seed-data",
    count: records.length,
    data: records,
  });
}
