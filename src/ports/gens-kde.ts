// Generators of the kde section.
import type { Gen } from "../core/port.ts";
import { gen as kdeColors } from "./kde-colors/gen.ts";
import { gen as kdePlasmaTheme } from "./kde-plasma-theme/gen.ts";
import { gen as kdeSplash } from "./kde-splash/gen.ts";
import { gen as kdeConf } from "./kde-conf/gen.ts";
import { gen as kdeBoot } from "./kde-boot/gen.ts";
import { gen as rimeSquirrel } from "./rime-squirrel/gen.ts";
import { gen as fcitx5 } from "./fcitx5/gen.ts";
import { gen as macos } from "./macos/gen.ts";

export const LIST: Gen[] = [kdeColors, kdePlasmaTheme, kdeSplash, kdeConf, kdeBoot, rimeSquirrel, fcitx5, macos];
