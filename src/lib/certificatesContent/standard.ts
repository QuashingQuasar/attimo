// Picks the certificate page's Index-block copy for a language.
import { stdCopy, type StdPage } from "./standard.en";
import { stdCopyDe } from "./standard.de";
import { stdCopyFr } from "./standard.fr";
import { stdCopyNl } from "./standard.nl";
import { stdCopySv } from "./standard.sv";
import { stdCopyDa } from "./standard.da";
import { stdCopyPl } from "./standard.pl";
import { stdCopyCs } from "./standard.cs";
import { stdCopyIt } from "./standard.it";

const STD: Record<string, StdPage> = { en: stdCopy, de: stdCopyDe, fr: stdCopyFr, nl: stdCopyNl, sv: stdCopySv, da: stdCopyDa, pl: stdCopyPl, cs: stdCopyCs, it: stdCopyIt };
export const stdCopyFor = (lang: string): StdPage => STD[lang] ?? stdCopy;
export type { StdPage };
