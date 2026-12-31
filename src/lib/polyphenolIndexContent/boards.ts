// The Index board in every language: English (the mother) and its eight
// translations, one BoardLocale each.
import { boardEn, type BoardLocale } from "./boardLocale";
import { boardDe } from "./board.de";
import { boardFr } from "./board.fr";
import { boardSv } from "./board.sv";
import { boardDa } from "./board.da";
import { boardNl } from "./board.nl";
import { boardPl } from "./board.pl";
import { boardCs } from "./board.cs";
import { boardIt } from "./board.it";

export const BOARD_LOCALES: Record<string, BoardLocale> = { en: boardEn, de: boardDe, fr: boardFr, sv: boardSv, da: boardDa, nl: boardNl, pl: boardPl, cs: boardCs, it: boardIt };

export const boardLocale = (lang: string): BoardLocale => BOARD_LOCALES[lang] ?? boardEn;
