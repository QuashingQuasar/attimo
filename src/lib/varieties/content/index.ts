import type { VarietyContent } from "../types";
import { en } from "./en";

export const VARIETY_CONTENT: Partial<Record<VarietyContent["lang"], VarietyContent>> & { en: VarietyContent } = { en };
