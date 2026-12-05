// Generators of the icons-classic section.
import type { Gen } from "../core/port.ts";
import { gen as iconsClassic } from "./icons-classic/gen.ts";

export const LIST: Gen[] = [iconsClassic];
