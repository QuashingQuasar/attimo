import type { APIRoute } from "astro";
import { studiesCsv } from "@/lib/varieties/evidence/public";

export const GET: APIRoute = () =>
  new Response(studiesCsv(), { headers: { "Content-Type": "text/csv; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
