// Every change to a published range, newest first. The dataset's version is
// the date of the newest entry.
import type { VarietySlug } from "../data";

export interface RangeChange {
  date: string;
  variety?: VarietySlug;
  text: string;
}

export const CHANGES: RangeChange[] = [
  { date: "2026-12-31", variety: "taggiasca", text: "Taggiasca joins as the 27th variety. Its range, 230–381 mg/kg, runs from the lowest to the highest counted figure." },
  { date: "2026-12-21", text: "A new search took the table from 411 to 1,191 figures. Every variety with 8 or more counted figures from 3 or more studies now shows its typical range, the middle 80% of its figures; the others show lowest to highest. Coratina 245–1,726 became 300–1,170, Picual 295–800 became 200–890 and Koroneiki 157–609 became 90–500." },
  { date: "2026-12-21", variety: "galega", text: "Galega 275–960 became 352–960. The 275 oil came from fruit at ripeness index 3.5, and 2 more eligible oils from the same study (352 and 539) were added." },
  { date: "2026-12-21", variety: "chemlali", text: "Chemlali 730–890 became 307–890, adding 2 lab-milled oils from fruit turning colour (ripeness index 2.3 and 2.9)." },
  { date: "2026-12-21", variety: "bjelica", text: "Istarska Bjelica 207–642 became 207–1,535, adding green-fruit oils from Istrian groves in a rainy and a dry year." },
  { date: "2026-12-21", variety: "coratina", text: "Coratina 332–809 became 245–1,726: the range now takes every eligible study, wherever the trees grow." },
  { date: "2026-12-21", text: "First publication: every range drawn from Folin–Ciocalteu figures on extra virgin oils, with figures from late fruit left out." },
];

export const DATA_VERSION = CHANGES[0].date;
