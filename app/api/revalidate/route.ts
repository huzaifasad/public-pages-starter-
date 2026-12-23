import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";

// Refreshes ISR content after an edit. The tag is the page path, such as "/prices".
// curl -X POST <site>/api/revalidate -H "Authorization: Bearer <REVALIDATE_SECRET>" -H "Content-Type: application/json" -d '{"tag":"/prices"}'
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  const given = Buffer.from(request.headers.get("authorization") ?? "");
  const expected = Buffer.from(`Bearer ${secret}`);
  if (!secret || given.length !== expected.length || !timingSafeEqual(given, expected))
    return Response.json({ error: "Unauthorized" }, { status: 401 });

  const body: unknown = await request.json().catch(() => null);
  const tag = body && typeof body === "object" && "tag" in body ? body.tag : null;
  if (typeof tag !== "string" || !tag)
    return Response.json({ error: "Send a tag" }, { status: 400 });

  // The next visit gets the old page at once while the new one is built.
  revalidateTag(tag, "max");
  return Response.json({ revalidated: tag });
}
