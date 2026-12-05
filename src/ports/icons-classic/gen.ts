// The colour icon theme: drawings for the panel's apps, the tray, the folders and places, System Settings'
// pages and the file manager's main toolbar; every other name comes from the base themes it inherits.
import { text, type Gen } from "../../core/port.ts";
import type { Pal } from "../../core/tokens.ts";
import * as d from "./draw.ts";
import { Icon, MARKS, thin, type Draw } from "./draw.ts";

/** The drawings an app icon can take, by what they show. The `apps` parameter maps icon names to these. */
export const APP_DRAWINGS: Record<string, Draw> = {
  terminal: d.terminal, cabinet: d.cabinet, settings: d.settings, launcher: d.launcher, drive: d.drive,
  key: d.key, shield: d.shield, globe: d.globe, envelope: d.envelope, headphones: d.headphones, disc: d.disc,
  phone: d.phone, robot: d.robot, chat: d.chat, "paper-plane": d.paperPlane, bubbles: d.bubbles,
};

/** Every icon by the name KDE asks for: [folder in the theme, drawing]. A name not here comes from the base
 *  themes; the network names stay all here so that no shorter name of a base theme stands in. */
function table(apps: Record<string, string>): Map<string, [string, Draw]> {
  const out = new Map<string, [string, Draw]>();
  const ci = (folder: string, names: string, fn: Draw) => { for (const n of names.split(" ")) out.set(n, [folder, fn]); };

  for (const [name, drawing] of Object.entries(apps)) {
    const fn = APP_DRAWINGS[drawing];
    if (!fn) throw new Error(`icons-classic: no drawing "${drawing}" for ${name} (there are ${Object.keys(APP_DRAWINGS).join(", ")})`);
    ci("apps", name, fn);
  }
  const pages: [string, Draw][] = [
    ["preferences-desktop-color", d.palette], ["preferences-desktop-plasma-theme", d.plasma],
    ["preferences-desktop-icons", d.tiles], ["preferences-desktop-cursors preferences-cursors", d.cursor],
    ["preferences-desktop-theme-global", d.globaltheme], ["preferences-desktop-theme-applications", d.appstyle],
    ["preferences-desktop-theme-windowdecorations", d.windeco], ["preferences-system-splash", d.splashscreen],
    ["preferences-desktop-display", (i) => d.screenbox(i)], ["preferences-desktop-display-randr", d.screens2],
    ["preferences-desktop-virtual preferences-desktop-activities", d.desktops],
    ["preferences-desktop-gestures-screenedges", d.corners],
    ["preferences-desktop-keyboard input-keyboard-virtual", d.keyboard],
    ["preferences-desktop-keyboard-shortcut", (i) => d.keycap(i, "Ctrl", 12)],
    ["preferences-desktop-mouse", d.mouse],
    ["preferences-desktop-touchpad preferences-desktop-gestures-touch preferences-desktop-touchscreen " +
      "preferences-desktop-tablet", d.touchpad],
    ["preferences-desktop-effects preferences-desktop-animations", d.star],
    ["preferences-desktop-sound", (i) => d.vol(i, 2)], ["preferences-desktop-notification-bell", (i) => d.bell(i)],
    ["preferences-desktop-search preferences-desktop-baloo", d.search],
    ["preferences-desktop-default-applications", d.grid],
    ["preferences-desktop-filetype-association", (i) => d.paper(i, d.fileLines(i))],
    ["preferences-desktop-feedback", d.bubble], ["preferences-desktop-gaming", d.gamepad],
    ["preferences-desktop-thunderbolt", d.bolt],
    ["preferences-desktop-user preferences-system-users preferences-system-login", d.user],
    ["preferences-desktop-user-password", d.key], ["preferences-system-bluetooth", (i) => d.bt(i)],
    ["preferences-system-disks drive-removable-media-usb-pendrive", d.drive],
    ["preferences-system-network preferences-system-network-connection preferences-system-network-remote " +
      "preferences-system-network-sharing network-card", d.net],
    ["preferences-system-power-management", (i) => d.battery(i, 80)],
    ["preferences-system-time", d.clock], ["preferences-system-tabbox", d.tabbox],
    ["network-wireless-hotspot network-wireless-symbolic", (i) => d.wifi(i, 4)],
    ["network-wired-symbolic", (i) => d.wired(i)],
  ];
  for (const [names, fn] of pages) ci("apps", names, fn);

  for (const [k, m] of Object.entries(MARKS)) ci("places", "folder" + k, (i) => d.folder(i, m));
  for (const k of ["download", "music", "pictures", "videos", "documents"]) ci("places", "user-" + k, (i) => d.folder(i, MARKS["-" + k]));
  ci("places", "folder-open", (i) => d.folder(i, "", true));
  ci("places", "folder-open-recent", (i) => d.folder(i, MARKS["-recent"], true));
  ci("places", "inode-directory", (i) => d.folder(i));
  ci("places", "user-home go-home", d.home);
  ci("places", "user-desktop", (i) => d.screenbox(i));
  ci("places", "user-trash", (i) => d.trash(i));
  ci("places", "user-trash-full", (i) => d.trash(i, true));
  ci("places", "drive-harddisk", d.drive);
  ci("places", "network-workgroup", d.net);
  ci("places", "text-x-generic", (i) => d.paper(i, d.fileLines(i)));
  ci("places", "unknown application-octet-stream", (i) => d.paper(i));
  ci("places", "image-x-generic", d.image);

  ci("actions", "go-previous", (i) => d.arrow(i, "M5.5 24l15-14v8.5h21v11h-21v8.5z", "M21.5 19.5h19"));
  ci("actions", "go-next", (i) => d.arrow(i, "M42.5 24l-15-14v8.5h-21v11h21v8.5z", "M7.5 19.5h19"));
  ci("actions", "go-up", (i) => d.arrow(i, "M24 5.5l14 15h-8.5v21h-11v-21H10z", ""));
  ci("actions", "view-list-icons", d.grid);
  ci("actions", "view-list-details view-list-tree", d.list);
  ci("actions", "search edit-find system-search", d.search);
  ci("actions", "document-open-recent view-history appointment-recurring", d.clock);

  // the tray
  ci("status", "network", d.net);
  ci("status", "network-unavailable network-offline network-disconnect network-wireless network-wireless-disconnected",
    (i) => d.wifi(i, 0, false, true));
  ci("status", "network-wireless-connected", (i) => d.wifi(i, 4));
  const levels: [string, number][] = [["connected-00", 1], ["connected-25", 2], ["connected-50", 3], ["connected-75", 4],
    ["connected-100", 4], ["0", 1], ["20", 2], ["40", 2], ["60", 3], ["80", 4], ["100", 4]];
  for (const [name, lv] of levels) {
    ci("status", "network-wireless-" + name, (i) => d.wifi(i, lv));
    if (!name.startsWith("connected")) ci("status", `network-wireless-${name}-locked`, (i) => d.wifi(i, lv, true));
  }
  ci("status", "network-wired", (i) => d.wired(i));
  ci("status", "network-wired-unavailable", (i) => d.wired(i, true));
  ci("status", "network-flightmode-on", d.plane);
  ci("status", "network-bluetooth network-bluetooth-activated bluetooth-active", (i) => d.bt(i));
  ci("status", "network-bluetooth-inactive bluetooth-disabled", (i) => d.bt(i, true));
  ci("status", "notification notifications", (i) => d.bell(i));
  ci("status", "notification-active", (i) => d.bell(i, true));
  ci("status", "notification-disabled notifications-disabled", (i) => d.bell(i, false, true));
  ci("status", "audio-volume audio-volume-high", (i) => d.vol(i, 2));
  ci("status", "audio-volume-medium", (i) => d.vol(i, 1));
  ci("status", "audio-volume-low", (i) => d.vol(i, 0));
  ci("status", "audio-volume-muted", (i) => d.vol(i, 0, true));
  ci("status", "microphone-sensitivity audio-input-microphone", (i) => d.mic(i));
  ci("status", "microphone-sensitivity-muted audio-input-microphone-muted", (i) => d.mic(i, true));
  ci("status", "fcitx-rime", (i) => d.keycap(i, "中", 23));
  ci("status", "input-keyboard", (i) => d.keycap(i, "EN", 16));
  for (let lv = 0; lv <= 100; lv += 10) {
    const name = "battery-" + String(lv).padStart(3, "0");
    ci("status", name, (i) => d.battery(i, lv));
    ci("status", name + "-charging", (i) => d.battery(i, lv, true));
  }
  const named: [string, number][] = [["battery", 100], ["battery-full", 100], ["battery-good", 70], ["battery-low", 30],
    ["battery-caution", 10], ["battery-empty", 0]];
  for (const [n, lv] of named) {
    ci("status", n, (i) => d.battery(i, lv));
    ci("status", n + "-charging", (i) => d.battery(i, lv, true));
  }
  ci("status", "battery-missing battery-missing-charging", (i) => d.battery(i, 0, false, true));
  return out;
}

const DIRS: [string, number, string][] = [["apps", 48, "Applications"], ["status", 22, "Status"], ["places", 48, "Places"], ["actions", 22, "Actions"]];

function indexTheme(p: Pal, base: string, comment: string): string {
  return `[Icon Theme]
Name=${p.title}
Comment=${comment.replaceAll("{base}", base)}
Inherits=${base},breeze-dark,hicolor
Directories=${DIRS.map(([n]) => `${n}/scalable`).join(",")}
` + DIRS.map(([n, s, ctx]) => `
[${n}/scalable]
Size=${s}
MinSize=16
MaxSize=512
Type=Scalable
Context=${ctx}
`).join("");
}

export const gen: Gen = {
  id: "icons-classic",
  themes: ["machine"],
  params: {
    // the icon themes the rest comes from, first one first, as index.theme's Inherits takes them
    base: "Tango,Flat-Remix-Yellow-Dark",
    // index.theme's Comment; {base} is the value above
    comment: "Colour icons in the classic way for the panel, the tray, folders and the file manager; the rest is {base}.",
    // the app icons written: the name the desktop asks for, to one of APP_DRAWINGS
    apps: { "com.mitchellh.ghostty": "terminal", "org.kde.dolphin": "cabinet", "preferences-system": "settings" },
  },
  files({ p, params }) {
    const out = [text(`${p.id}/index.theme`, indexTheme(p, params.base, params.comment))];
    for (const [name, [folder, fn]] of table(params.apps)) {
      const i = new Icon(p);
      const body = thin(fn(i));
      out.push(text(`${p.id}/${folder}/scalable/${name}.svg`,
        '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">\n' +
        `<defs>${i.defs.join("")}</defs>\n${body}\n</svg>\n`));
    }
    return out;
  },
};
