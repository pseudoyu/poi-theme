// The login splash as a Plasma look-and-feel package, and the metadata of the wallpaper package it names.
// The look-and-feel package is also what a global theme setting points at: Plasma gives a screen it adds
// later the wallpaper named in the package's defaults. Lock and logout screens are not in it.
import { text, type Gen } from "../../core/port.ts";
import { jsonDumps } from "../../core/py.ts";
import type { Pal } from "../../core/tokens.ts";
import { fill } from "../kde-conf/fill.ts";

/** The package id of the splash: the theme's id with dots, then ".splash". */
export const splashId = (p: Pal): string => p.id.replaceAll("-", ".") + ".splash";

const boxQml = (p: Pal, ticks: boolean) => `import QtQuick

// Login splash: a box of corner brackets in the middle of a black screen. The corners are in the text colour
// while Plasma starts and turn to the accent when it is ready. KSplash sets stage (1 to 6) and closes the
// splash itself.
Rectangle {
    id: root
    color: "${p.bg}"
    property int stage
    readonly property color frame: stage >= 5 ? "${p.accent}" : "${p.ink}"
    readonly property int side: Math.round(height * 0.2)
    readonly property int arm: Math.round(side * 0.16)
    readonly property int thick: Math.max(2, Math.round(side * 0.014))

    Item {
        id: box
        anchors.centerIn: parent
        width: root.side
        height: root.side
        // four corners, two bars each
        Rectangle { x: 0; y: 0; width: root.arm; height: root.thick; color: root.frame }
        Rectangle { x: 0; y: 0; width: root.thick; height: root.arm; color: root.frame }
        Rectangle { x: box.width - root.arm; y: 0; width: root.arm; height: root.thick; color: root.frame }
        Rectangle { x: box.width - root.thick; y: 0; width: root.thick; height: root.arm; color: root.frame }
        Rectangle { x: 0; y: box.height - root.thick; width: root.arm; height: root.thick; color: root.frame }
        Rectangle { x: 0; y: box.height - root.arm; width: root.thick; height: root.arm; color: root.frame }
        Rectangle { x: box.width - root.arm; y: box.height - root.thick; width: root.arm; height: root.thick; color: root.frame }
        Rectangle { x: box.width - root.thick; y: box.height - root.arm; width: root.thick; height: root.arm; color: root.frame }
${ticks ? `        // a tick at the middle of each side
        Rectangle { x: (box.width - root.thick) / 2; y: 0; width: root.thick; height: root.arm / 3; color: root.frame }
        Rectangle { x: (box.width - root.thick) / 2; y: box.height - root.arm / 3; width: root.thick; height: root.arm / 3; color: root.frame }
        Rectangle { x: 0; y: (box.height - root.thick) / 2; width: root.arm / 3; height: root.thick; color: root.frame }
        Rectangle { x: box.width - root.arm / 3; y: (box.height - root.thick) / 2; width: root.arm / 3; height: root.thick; color: root.frame }
` : ""}    }

    // one square per start-up stage
    Row {
        anchors.top: box.bottom
        anchors.topMargin: Math.round(root.side * 0.22)
        anchors.horizontalCenter: parent.horizontalCenter
        spacing: Math.round(root.side * 0.04)
        Repeater {
            model: 6
            Rectangle {
                width: Math.round(root.side * 0.035)
                height: width
                color: index < root.stage ? root.frame : "${p.faint}"
            }
        }
    }
}
`;

const triangleQml = (p: Pal) => `import QtQuick

// Login splash: a triangle in the accent, pointing down, on near-black. It fills from the top as Plasma
// starts. KSplash sets stage (1 to 6) and closes the splash itself.
Rectangle {
    id: root
    color: "${p.bg}"
    property int stage
    readonly property int side: Math.round(height * 0.16)
    onStageChanged: mark.requestPaint()

    Canvas {
        id: mark
        anchors.centerIn: parent
        width: root.side
        height: Math.round(root.side * 0.87)
        onPaint: {
            var c = getContext("2d")
            c.clearRect(0, 0, width, height)
            c.beginPath()
            c.moveTo(0, 0); c.lineTo(width, 0); c.lineTo(width / 2, height); c.closePath()
            c.save()
            c.clip()
            c.fillStyle = "${p.faint}"
            c.fillRect(0, 0, width, height)
            c.fillStyle = "${p.accent}"
            c.fillRect(0, 0, width, height * Math.min(root.stage, 6) / 6)
            c.restore()
        }
    }
}
`;

export const gen: Gen = {
  id: "kde-splash",
  // mark: "box" (corner brackets) or "triangle"; ticks: the box also gets a tick at the middle of each side;
  // what: the splash in a few words, for the package's description (null: by mark and theme);
  // wallpaper: the wallpaper package a screen added later gets
  params: { mark: "box", ticks: false, what: null, wallpaper: "$HOME/.local/share/wallpapers/{id}" },
  files({ p, params }) {
    const box = params.mark !== "triangle";
    const what = params.what ?? (!box ? "a red triangle that fills as Plasma starts"
      : p.key === "machine" ? "a box of corner brackets, white while starting, yellow when ready"
      : "a box of corner brackets, off-white while starting, red when ready");
    return [
      text("splash/metadata.json", jsonDumps({
        KPackageStructure: "Plasma/LookAndFeel",
        KPlugin: { Authors: [{ Name: "pseudoyu" }],
          Description: `Login splash (${what}) and the wallpaper for new screens`,
          Id: splashId(p), License: "GPL-3.0+", Name: p.title } }, { indent: 4 }) + "\n"),
      text("splash/contents/defaults", `[Wallpaper]\nImage[$e]=${fill(params.wallpaper, p)}\n`),
      text("wallpaper/metadata.json", jsonDumps({
        KPackageStructure: "Wallpaper/Images",
        KPlugin: { Authors: [{ Name: "pseudoyu" }], Id: p.id, License: "GPL-3.0+", Name: p.title } }, { indent: 4 }) + "\n"),
      text("splash/contents/splash/Splash.qml", box ? boxQml(p, params.ticks === true) : triangleQml(p)),
    ];
  },
};
