import type { APIRoute } from "astro";
import { figuresJson } from "@/lib/varieties/evidence/public";
import { DATA_VERSION } from "@/lib/varieties/evidence/changes";
import { SITE } from "@/lib/certificates";

export const GET: APIRoute = () =>
  new Response(JSON.stringify(figuresJson(SITE, DATA_VERSION), null, 2), { headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
