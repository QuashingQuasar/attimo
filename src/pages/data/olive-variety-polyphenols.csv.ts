import type { APIRoute } from "astro";
import { figuresCsv } from "@/lib/varieties/evidence/public";

export const GET: APIRoute = () =>
  new Response(figuresCsv(), { headers: { "Content-Type": "text/csv; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
