// Every study figure behind the atlas's polyphenol ranges, one array.
import type { PolyphenolFigure } from "./types";
import italy from "./polyphenols.italy.json";
import east from "./polyphenols.east.json";
import west from "./polyphenols.west.json";
import south from "./polyphenols.south.json";

export const POLYPHENOL_FIGURES = [...italy, ...east, ...west, ...south] as PolyphenolFigure[];
export type { PolyphenolFigure } from "./types";
