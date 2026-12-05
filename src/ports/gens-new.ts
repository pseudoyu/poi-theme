// Generators of the new section.
import type { Gen } from "../core/port.ts";
import { gen as windowsTerminal } from "./windows-terminal/gen.ts";
import { gen as vscode } from "./vscode/gen.ts";
import { gen as rimeWeasel } from "./rime-weasel/gen.ts";
import { gen as neovim } from "./neovim/gen.ts";
import { gen as slack } from "./slack/gen.ts";

export const LIST: Gen[] = [windowsTerminal, vscode, rimeWeasel, neovim, slack];
