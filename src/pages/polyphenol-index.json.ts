import type { APIRoute } from "astro";
import { INDEX_PATH, INDEX_EDITION, INDEX_VERIFIED } from "@/lib/polyphenolIndex";
import { getStandardIndex, toStandardExport, conversionExport } from "@/lib/polyphenolStandard";
import { SITE } from "@/lib/certificates";

export const GET: APIRoute = async () => {
  const { ranked, unranked } = await getStandardIndex();
  const body = {
    name: "The Olive Oil Polyphenol Index",
    edition: INDEX_EDITION,
    verified: INDEX_VERIFIED,
    url: `${SITE}${INDEX_PATH}`,
    standard: "IOC Method 2 (COI/T.20/Doc. No 29/Rev. 2, 2022, method of analysis No 2)",
    ranking: "oleocanthal + oleacein (mg/kg) on IOC Method 2; figures measured by another method are converted with the factors below",
    conversion_to_ioc_method_2: conversionExport(),
    license: "https://creativecommons.org/licenses/by/4.0/",
    ranked: ranked.map(toStandardExport),
    stated_total_only: unranked.map(toStandardExport),
  };
  return new Response(JSON.stringify(body, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
};
