// Generators of the terminal section.
import type { Gen } from "../core/port.ts";
import { gen as herdr } from "./herdr/gen.ts";
import { gen as claudeCode } from "./claude-code/gen.ts";
import { gen as fzf } from "./fzf/gen.ts";
import { gen as atuin } from "./atuin/gen.ts";
import { gen as btop } from "./btop/gen.ts";
import { gen as fastfetch } from "./fastfetch/gen.ts";
import { gen as starship } from "./starship/gen.ts";
import { gen as zed } from "./zed/gen.ts";
import { gen as alma } from "./alma/gen.ts";
import { gen as chrome } from "./chrome/gen.ts";
import { gen as telegram } from "./telegram/gen.ts";

export const LIST: Gen[] = [herdr, claudeCode, fzf, atuin, btop, fastfetch, starship, zed, alma, chrome, telegram];
