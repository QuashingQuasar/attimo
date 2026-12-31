import type { VarietyContent } from "../types";
import { en } from "./en";
import { de } from "./de";
import { fr } from "./fr";
import { sv } from "./sv";
import { da } from "./da";
import { nl } from "./nl";
import { pl } from "./pl";
import { cs } from "./cs";
import { it } from "./it";

export const VARIETY_CONTENT: Partial<Record<VarietyContent["lang"], VarietyContent>> & { en: VarietyContent } = { en, de, fr, sv, da, nl, pl, cs, it };
