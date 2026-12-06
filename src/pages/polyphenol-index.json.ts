import type { APIRoute } from "astro";
import { INDEX_PATH, INDEX_VERIFIED } from "@/lib/polyphenolIndex";
import { getStandardIndex, toStandardExport, conversionExport, scoreFormulaExport } from "@/lib/polyphenolStandard";
import { SITE } from "@/lib/certificates";

export const GET: APIRoute = async () => {
  const { harvests } = await getStandardIndex();
  const body = {
    name: "The Olive Oil Polyphenol Index",
    verified: INDEX_VERIFIED,
    url: `${SITE}${INDEX_PATH}`,
    standard: "IOC Method 2 (COI/T.20/Doc. No 29/Rev. 2, 2022, method of analysis No 2)",
    ranking: "per harvest, on the Index score (formula below); equal scores by total polyphenols on IOC Method 2. Figures measured by another method are estimated on IOC Method 2 with the factors below",
    score_formula: scoreFormulaExport(),
    conversion_to_ioc_method_2: conversionExport(),
    license: "https://creativecommons.org/licenses/by/4.0/",
    harvests: harvests.map((h) => ({ harvest: h.key ?? "not stated", ranked: h.ranked.map(toStandardExport), no_score_no_public_report: h.unscored.map(toStandardExport), not_on_the_scale: h.unranked.map(toStandardExport) })),
  };
  return new Response(JSON.stringify(body, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
};
