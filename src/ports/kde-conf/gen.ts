// What a switcher script needs to put a theme on KDE Plasma: `kde`, a file of key=value lines naming every
// part (colour scheme, desktop theme, icons, cursor, wallpaper, splash, window frame, fonts), and
// kdedefaults/, the files ~/.config/kdedefaults holds once a global theme is applied (the layer under every
// key a theme leaves unset).
import { text, type Gen } from "../../core/port.ts";
import { splashId } from "../kde-splash/gen.ts";
import { fill } from "./fill.ts";

const FONT = (family: string, size: number, weight: number) => `${family},${size},-1,5,${weight},0,0,0,0,0,0,0,0,0,0,1`;
const mono = (size: number) => FONT("IBM Plex Mono", size, 400);
const sans = (weight: number) => FONT("IBM Plex Sans", 10, weight);

export const gen: Gen = {
  id: "kde-conf",
  // Every value below is the switcher's own wiring; {id}, {key}, {scheme}, {title} are the theme's names.
  //   wallpaper, wallpaperSize: the picture and the size it was drawn at; wallpaperMore: other sizes in the
  //   wallpaper package, space-separated ("": none); widgetStyle: the Qt style; fcitx: the fcitx5 theme's
  //   folder; layout: a panel layout the switcher knows ("": panels stay as they are); appIcons: "<app>=<icon>"
  //   pairs for launchers that name their icon by path; launcherLabel: text beside the launcher's icon ("": none)
  params: {
    wallpaper: "$HOME/.local/share/wallpapers/{id}.png", wallpaperSize: "1920x1080", wallpaperMore: "",
    widgetStyle: "Windows", fcitx: "{id}", layout: "", appIcons: "", launcherLabel: "",
  },
  files({ p, params }) {
    const pid = splashId(p), machine = p.key === "machine";
    // Short labels are IBM Plex Mono 9 in both. machine's body, menus and window titles are IBM Plex Sans 10
    // (titles semibold), like the classic desktops' sans; samaritan keeps KDE's default body and Mono 9 titles.
    const fonts = machine ? { ui: sans(400), small: mono(9), title: sans(600), fixed: mono(10) }
      : { ui: "", small: mono(9), title: mono(9), fixed: mono(10) };
    const cursor = machine ? "Breeze_Light" : "breeze_cursors";
    const more = params.wallpaperMore
      ? `\n# Other sizes in the wallpaper package; Plasma gives each screen the nearest.\nwallpaper_more="${params.wallpaperMore}"` : "";
    const label = params.launcherLabel
      ? `\n# The text beside the launcher's icon.\nlauncher_label="${params.launcherLabel}"` : "";
    return [
      text("kde", `# POI ${p.title} on KDE Plasma: what a switcher script applies.
colorscheme=${p.scheme}
# The global theme (only the setting; nothing of a package is applied): the splash package below, which
# names the wallpaper for screens Plasma adds later. Lock and logout screens stay KDE's.
lookandfeel=${pid}
# The Qt widget style: square raised buttons, scroll bars with arrows, sunken fields.
widgetstyle=${params.widgetStyle}
desktoptheme=${p.id}
icons=${p.id}
cursor=${cursor}
wallpaper="${fill(params.wallpaper, p)}"
wallpaper_size=${params.wallpaperSize}${more}
splash=${pid}
fcitx=${fill(params.fcitx, p)}
# Panels: the name of a layout the switcher knows; empty leaves them as they are.
layout=${params.layout}
panel_floating=false
# Window frame: KWin's decoration plugin and theme; the title bar buttons left and right of the title.
decoration_library=org.kde.kwin.aurorae
decoration_theme=__aurorae__svg__${p.id}
buttons_left=""
buttons_right="IAX"
# Launchers that name their icon by path, so no icon theme reaches them: "<app>=<icon>" pairs, each written
# into the Icon= line of ~/.local/share/applications/<app>.desktop.
app_icons="${params.appIcons}"${label}
# Fonts in Qt's form; empty means KDE's default (Noto Sans / Hack).
font_ui="${fonts.ui}"
font_small="${fonts.small}"
font_title="${fonts.title}"
font_fixed="${fonts.fixed}"
`),
      text("kdedefaults/package", pid + "\n"),
      text("kdedefaults/kdeglobals", `[General]\nColorScheme=${p.scheme}\n\n[Icons]\nTheme=${p.id}\n\n[KDE]\nwidgetStyle=Windows\n`),
      text("kdedefaults/kcminputrc", `[Mouse]\ncursorTheme=${cursor}\n`),
      text("kdedefaults/ksplashrc", `[KSplash]\nEngine=KSplashQML\nTheme=${pid}\n`),
      text("kdedefaults/kwinrc", `[org.kde.kdecoration2]\nNoPlugin=false\nlibrary=org.kde.kwin.aurorae\ntheme=__aurorae__svg__${p.id}\n`),
      text("kdedefaults/plasmarc", `[Theme]\nname=${p.id}\n`),
    ];
  },
};
