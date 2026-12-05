// The line glyphs of the icon theme, as the inside of a 24x24 SVG drawn with a 1.5 stroke.
//
// Most paths are from Lucide (https://lucide.dev):
//
//   ISC License
//
//   Copyright (c) 2026 Lucide Icons and Contributors
//
//   Permission to use, copy, modify, and/or distribute this software for any
//   purpose with or without fee is hereby granted, provided that the above
//   copyright notice and this permission notice appear in all copies.
//
//   THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
//   WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
//   MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
//   ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
//   WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
//   ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
//   OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
//
// Of the Lucide icons used here, these are derived from Feather (MIT License, Copyright (c) 2013-present
// Cole Bemis; the full text is in Lucide's LICENSE file): terminal, hash, headphones, smartphone, lock,
// log-out, moon, power, search, code, clipboard, monitor, trash, help-circle, clock.
//
// Drawn here, not Lucide's: the frame of four corners (box), the small lock on a network row, the marks
// inside the folders, the battery's bars and bolt.
import { pyRound } from "../../core/py.ts";

type Table = Record<string, string>;

/** The glyphs an app can be given, by name. */
export const GLYPHS: Table = {
  "terminal": '<path d="M12 19h8"/><path d="m4 17 6-6-6-6"/>',
  "globe": '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  "bot": '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
  "hash": '<line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/>',
  "send": '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
  "messages-square": '<path d="M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/><path d="M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1"/>',
  "mail": '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/>',
  "audio-lines": '<path d="M2 10v3"/><path d="M6 6v11"/><path d="M10 3v18"/><path d="M14 8v7"/><path d="M18 5v13"/><path d="M22 10v3"/>',
  "headphones": '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
  "folder": '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
  "hard-drive": '<path d="M10 16h.01"/><path d="M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><path d="M21.946 12.013H2.054"/><path d="M6 16h.01"/>',
  "smartphone": '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
  "key-round": '<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',
  "shield": '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  "sliders-horizontal": '<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>',
  // the launcher: a frame of four corners
  "box": '<path d="M5 9V5h4"/><path d="M15 5h4v4"/><path d="M19 15v4h-4"/><path d="M9 19H5v-4"/>',
};

// Network icons of the tray and of the network list. A name KDE asks for that is not here falls back to
// the next shorter one: network-wireless-connected-75-limited to ...-75, any other network-wireless-* to
// network-wireless, the rest to network.
const WIFI: Record<number, string> = {
  4: '<path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.859a10 10 0 0 1 14 0"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/>',
  3: '<path d="M12 20h.01"/><path d="M5 12.859a10 10 0 0 1 14 0"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/>',
  2: '<path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/>',
  1: '<path d="M12 20h.01"/>',
  0: '<path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/>',
};
const LOCK = '<rect x="15.5" y="18" width="6.5" height="4.5" rx="1"/><path d="M17 18v-1.2a1.75 1.75 0 0 1 3.5 0V18"/>';
const PORT = '<path d="m15 20 3-3h2a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h2l3 3z"/><path d="M6 8v1"/><path d="M10 8v1"/><path d="M14 8v1"/><path d="M18 8v1"/>';
const BT = '<path d="m7 7 10 10-5 5V2l5 5L7 17"/>';
export const NET_ICONS: Table = {
  "network": '<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',
  "network-unavailable": WIFI[0], "network-offline": WIFI[0], "network-disconnect": WIFI[0],
  "network-wireless": WIFI[0], "network-wireless-connected": WIFI[4],
  "network-wired": PORT, "network-wired-unavailable": PORT + '<path d="m2 2 20 20"/>',
  "network-flightmode-on": '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
  "network-bluetooth": BT,
  "network-bluetooth-activated": BT + '<line x1="18" x2="21" y1="12" y2="12"/><line x1="3" x2="6" y1="12" y2="12"/>',
  "network-bluetooth-inactive": '<path d="m17 17-5 5V12l-5 5"/><path d="m2 2 20 20"/><path d="M14.5 9.5 17 7l-5-5v4.5"/>',
};
// the tray's own icon (signal in quarters) and the rows of the network list (in fifths, with a lock)
for (const [name, level] of [["connected-00", 1], ["connected-25", 2], ["connected-50", 3], ["connected-75", 4],
  ["connected-100", 4], ["0", 1], ["20", 2], ["40", 2], ["60", 3], ["80", 4], ["100", 4]] as [string, number][]) {
  NET_ICONS["network-wireless-" + name] = WIFI[level];
  if (!name.startsWith("connected")) NET_ICONS["network-wireless-" + name + "-locked"] = WIFI[level] + LOCK;
}

// The rest of the tray: notifications, volume, microphone, input method. The short names (notification,
// audio-volume, microphone-sensitivity) catch every longer one KDE asks for that is not here.
const BELL = '<path d="M10.268 21a2 2 0 0 0 3.464 0"/>';
const SPEAKER = '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/>';
const MIC = '<path d="M12 19v3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><rect x="9" y="2" width="6" height="13" rx="3"/>';
export const TRAY_ICONS: Table = {
  "notification": BELL + '<path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
  "notification-active": BELL + '<path d="M13.916 2.314A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.74 7.327A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673 9 9 0 0 1-.585-.665"/><circle cx="18" cy="8" r="3"/>',
  "notification-disabled": BELL + '<path d="M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742"/><path d="m2 2 20 20"/><path d="M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05"/>',
  "audio-volume": SPEAKER + '<path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',
  "audio-volume-medium": SPEAKER + '<path d="M16 9a5 5 0 0 1 0 6"/>',
  "audio-volume-low": SPEAKER,
  "audio-volume-muted": SPEAKER + '<line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>',
  "microphone-sensitivity": MIC,
  "microphone-sensitivity-muted": '<path d="M12 19v3"/><path d="M15 9.34V5a3 3 0 0 0-5.68-1.33"/><path d="M16.95 16.95A7 7 0 0 1 5 12v-2"/><path d="M18.89 13.23A7 7 0 0 0 19 12v-2"/><path d="m2 2 20 20"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12"/>',
  "audio-input-microphone": MIC,
  "fcitx-rime": '<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>',
  "input-keyboard": '<path d="M10 8h.01"/><path d="M12 12h.01"/><path d="M14 8h.01"/><path d="M16 12h.01"/><path d="M18 8h.01"/><path d="M6 8h.01"/><path d="M7 16h10"/><path d="M8 12h.01"/><rect width="20" height="16" x="2" y="4" rx="2"/>',
};
TRAY_ICONS["notifications"] = TRAY_ICONS["notification"];
TRAY_ICONS["notifications-disabled"] = TRAY_ICONS["notification-disabled"];

// Files and folders in the file manager, the file dialogs and the places list. Each folder-* name gets the
// folder with a mark; any folder name not here falls back to `folder` in this theme (KDE tries the shorter
// names first).
const FOLDER = GLYPHS["folder"];
const FILE = '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>';
const FOLDER_MARKS: Table = {
  "": "", "-documents": '<path d="M8 12h8"/><path d="M8 15.5h5"/>',
  "-download": '<path d="M12 10v6"/><path d="m9 13 3 3 3-3"/>',
  "-music": '<circle cx="10" cy="16" r="1.5"/><path d="M11.5 16v-5.5l3.5-1"/>',
  "-pictures": '<circle cx="9" cy="11.5" r="1"/><path d="m6 17 4-3.5 3 2.5 2-1.5 3 2.5"/>',
  "-videos": '<path d="m10 10.5 5 3-5 3z"/>',
  "-development": '<path d="m10 11-2 2.5 2 2.5"/><path d="m14 11 2 2.5-2 2.5"/>',
  "-network": '<circle cx="12" cy="13" r="3.5"/><path d="M8.5 13h7"/><path d="M12 9.5a5 5 0 0 1 0 7"/>',
  "-recent": '<circle cx="12" cy="13.5" r="3.5"/><path d="M12 11.8v1.7l1.2.8"/>',
};
export const PLACE_ICONS: Table = Object.fromEntries(Object.entries(FOLDER_MARKS).map(([k, v]) => ["folder" + k, FOLDER + v]));
Object.assign(PLACE_ICONS, {
  "folder-open": '<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/>',
  "folder-open-recent": PLACE_ICONS["folder-recent"], "inode-directory": FOLDER,
  "user-home": '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  "user-desktop": '<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/>',
  "user-trash": '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  "network-workgroup": NET_ICONS["network"], "drive-harddisk": GLYPHS["hard-drive"],
  "document-open-recent": '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  "text-x-generic": FILE + '<path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/>',
  "unknown": FILE, "application-octet-stream": FILE,
});
PLACE_ICONS["user-trash-full"] = PLACE_ICONS["user-trash"] + '<path d="M10 11v6"/><path d="M14 11v6"/>';
// older names some apps still ask for
for (const k of ["folder-download", "folder-music", "folder-pictures", "folder-videos", "folder-documents"])
  PLACE_ICONS["user-" + k.split("-")[1]] = PLACE_ICONS[k];

// The launcher's power row, its categories and search, and the system entries of the tray's list (clipboard,
// printers, displays, ...). Several names per glyph: KDE asks for different ones in different places.
const G: Table = {
  "moon": '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  "rotate": '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  "power": '<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>',
  "log-out": '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
  "lock": '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  "user": '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  "search": '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  "code": '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
  "book": '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  "image": '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
  "help": '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
  "film": '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M3 7.5h4"/><path d="M3 12h18"/><path d="M3 16.5h4"/><path d="M17 3v18"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/>',
  "briefcase": '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
  "cpu": '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>',
  "wrench": '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  "clipboard": '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>',
  "sun": '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  "monitor": '<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/>',
  "printer": '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
  "usb": '<circle cx="10" cy="7" r="1"/><circle cx="4" cy="20" r="1"/><path d="M4.7 19.3 19 5"/><path d="m21 3-3 1 2 2Z"/><path d="M9.26 7.68 5 12l2 5"/><path d="m10 14 5 2 3.5-3.5"/><path d="m18 12 1-1 1 1-1 1Z"/>',
  "play": '<circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4z"/>',
  "settings": GLYPHS["sliders-horizontal"],
};
export const SYSTEM_ICONS: Table = {};
for (const [glyph, names] of Object.entries<string>({
  "moon": "system-suspend system-suspend-hybrid system-hibernate",
  "rotate": "system-reboot system-restart",
  "power": "system-shutdown application-exit",
  "log-out": "system-log-out",
  "lock": "system-lock-screen plasmavault",
  "user": "system-switch-user user-identity",
  "search": "search edit-find system-search",
  "code": "applications-development",
  "book": "applications-education",
  "image": "applications-graphics",
  "help": "help-browser system-help help-about",
  "film": "applications-multimedia",
  "briefcase": "applications-office",
  "cpu": "applications-system",
  "wrench": "applications-utilities applications-accessories",
  "clipboard": "klipper edit-paste",
  "sun": "brightness-high video-display-brightness redshift-status-on",
  "monitor": "preferences-desktop-display-randr video-display preferences-desktop-display",
  "printer": "printer printer-symbolic",
  "usb": "device-notifier drive-removable-media",
  "play": "media-playback-start multimedia-player",
  "settings": "configure",
})) for (const n of names.split(" ")) SYSTEM_ICONS[n] = G[glyph];
SYSTEM_ICONS["applications-internet"] = GLYPHS["globe"];
for (const n of ["media-playback-playing", "media-playback-paused", "media-playback-stopped"]) SYSTEM_ICONS[n] = G["play"];
SYSTEM_ICONS["weather-none-available"] = SYSTEM_ICONS["weather"] =
  '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>';
// Battery: the case with up to four bars for the charge; charging adds a bolt in place of the bars.
const CASE = '<rect width="16" height="10" x="2" y="7" rx="2" ry="2"/><path d="M22 11v2"/>';
const BOLT = '<path d="m11 8.5-2.5 3.5h3l-2.5 3.5"/>';
const level = (lv: number) => "battery-" + String(lv).padStart(3, "0");
for (let lv = 0; lv <= 100; lv += 10) {
  SYSTEM_ICONS[level(lv)] = CASE + [6, 9, 12, 15].slice(0, pyRound(lv / 25)).map((x) => `<path d="M${x} 10v4"/>`).join("");
  SYSTEM_ICONS[level(lv) + "-charging"] = CASE + BOLT;
}
for (const [n, lv] of [["battery", 100], ["battery-full", 100], ["battery-good", 70], ["battery-low", 30],
  ["battery-caution", 10], ["battery-empty", 0], ["battery-missing", 0]] as [string, number][]) {
  SYSTEM_ICONS[n] = SYSTEM_ICONS[level(lv)];
  SYSTEM_ICONS[n + "-charging"] = CASE + BOLT;
}
