---
name: poi-wallpaper
description: Draw a POI wallpaper (Machine or Samaritan) for a screen's exact size and tell the person how to set it. Use when someone asks for a POI wallpaper or desktop picture, for one or several screens.
---

# A POI wallpaper

The wallpaper is a vector drawing made for one size, with the computer's name on it. Nothing is scaled.

## 1. Find the size and the name

Use the screen's pixel size, not its scaled size.

- macOS: `system_profiler SPDisplaysDataType | grep Resolution`
- Linux (KDE, Wayland): `kscreen-doctor -o`, or `xrandr | grep '*'` under X11
- Windows: `Get-CimInstance Win32_VideoController | Select CurrentHorizontalResolution, CurrentVerticalResolution`

Ask what name to put on it when the person has not said; the computer's own name is the default to offer.
Draw one picture per screen when the sizes differ.

## 2. Draw it

```sh
npx github:pseudoyu/poi-theme wallpaper --theme machine --width 3840 --height 2160 --host "My Mac" -o wallpaper.svg
```

Or fetch it: `https://poi.pseudoyu.com/wallpaper.svg?theme=machine&width=3840&height=2160&host=My%20Mac`.
`--theme samaritan` gives the other theme. The table on the Machine wallpaper lists only this computer;
`--fleet <file.json>` takes the person's own rows, as `{ "fleet": [["name", "role"], ...] }`.

## 3. Set it

- KDE Plasma: `plasma-apply-wallpaperimage /full/path/wallpaper.svg` (it takes the SVG as it is).
- macOS does not take an SVG as a desktop picture. Convert it at the same size with
  `rsvg-convert -w 3840 -h 2160 wallpaper.svg -o wallpaper.png`, or use the PNG button on
  `https://poi.pseudoyu.com/#wallpaper`. Then System Settings → Wallpaper → Add Photo.
- Windows: convert to PNG the same way, then Settings → Personalisation → Background.

The words are set in Jost and IBM Plex Mono. Where those fonts are not installed, the picture falls back to
the system's fonts; say so, and offer the fonts port (`https://poi.pseudoyu.com/en/ports/fonts.md`).

Changing the desktop picture is the person's setting: show the picture or its path first, and set it only
when they say so.
