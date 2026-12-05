// Generators of the wall section.
import type { Gen } from "../core/port.ts";
import { gen as wallpaper } from "./wallpaper/gen.ts";
import { gen as aurorae } from "./kde-aurorae/gen.ts";

export const LIST: Gen[] = [wallpaper, aurorae];
