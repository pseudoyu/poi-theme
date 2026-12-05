// Generators for the web.
import type { Gen } from "../core/port.ts";
import { gen as css } from "./css/gen.ts";
import { gen as tailwind } from "./tailwind/gen.ts";

export const LIST: Gen[] = [css, tailwind];
