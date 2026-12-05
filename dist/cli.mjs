#!/usr/bin/env node

// src/cli.ts
import * as fs2 from "node:fs";
import * as os from "node:os";
import * as path2 from "node:path";
import { createInterface as createInterface2 } from "node:readline/promises";

// src/design.ts
var VERSION = "0.1.0";
var SITE = "https://poi.pseudoyu.com";
var PKG = "github:pseudoyu/poi-theme";
var NPX = `npx ${PKG}`;
var DESIGN = `# POI design

POI is one set of colour and shape tokens, written out for terminals, editors, the Rime candidate window,
KDE and macOS, wallpapers and the web. Two themes share it.

- **Machine**: black screens, beige windows, a navy terminal. Yellow marks the one thing in focus.
- **Samaritan**: near-black with a green-grey cast, off-white text, flat one-pixel lines. Red is the one accent.

## Three rules

1. **The accent is the one thing in focus.** A selected row, the window in front, the candidate about to be
   typed. Never decoration, never two things at once. Whatever has the pointer or the keyboard also gets
   four corner marks.
2. **Red is only for a threat** (Machine): something failed, something will be destroyed. Never for emphasis,
   and always with the word beside it. In Samaritan the accent is already red, so a failure is never colour
   alone: the word is always there, in the brighter red.
3. **Square corners, one-pixel edges.** In Machine a thing you can press is raised and a thing you type in is
   sunken, each drawn with a light and a dark one-pixel line. In Samaritan nothing is raised or sunken: a
   control is a one-pixel outline. No radius, no blur, no shadow unless something floats.

## Surfaces and roles

A tool draws on one surface and asks for a role, never for a hex.

Roles, the same eight on every surface: \`bg\`, \`bg-2\`, \`line\`, \`tx-3\`, \`tx-2\`, \`tx\`, \`accent\`, \`on-accent\`.
Signals, per surface: \`danger\`, \`ok\`, \`warn\`, \`link\`.

Machine has five surfaces: \`screen\` (desk, panels, status line), \`window\` (app windows, the web in light),
\`terminal\` (Ghostty, herdr, code), \`data\` (tables and monitors, olive), \`log\` (logs, dark text on green).
Samaritan has one: \`screen\`.

## On the web

\`tokens.css\` holds custom properties for three looks, chosen on \`<html>\`:

- \`data-appearance="light"\`: Machine as a beige raised window on a black desk
- \`data-appearance="dark"\`: Machine as a black screen with line frames
- \`data-theme="samaritan"\`: Samaritan

\`poi.css\` adds components: \`.win\` and \`.wbar\` (a window and its title strip), \`.bar\` (the status line),
\`.raised\` and \`.sunken\` (the two materials), \`.btn\`, \`.seg\`, \`.field\`, \`.cmd\` (a command to copy),
\`.tbl\` and \`.tr\` (a sunken list with a raised header), \`.group\` (an etched box), \`.term\`, \`.code\`,
\`.ime\` (the candidate window), \`.tag\`, \`.kbd\`, \`.status\`, and \`.cmk\` (four corner marks on the one
thing in focus).

Use the variables, never a copied hex. Text on its background reaches 4.5:1; the accent as a thin mark or
large text may sit lower, and is never the only carrier of meaning.

## Type and shape

IBM Plex Sans for the interface, IBM Plex Mono for labels, code and figures (tabular numbers), with the
system's Chinese and Japanese fonts behind them. Radius 0. Edges 1px. Corner marks 10px long, 2px wide.
Motion is short (120ms) and only where state changes.

## Names

"POI" stands for Palette of Interest. The project is an unofficial homage to how a certain machine saw the
world; every drawing is original, and it uses no footage, logos or names from any show.
`;

// tokens/machine.json
var machine_default = {
  $schema: "https://www.designtokens.org/schemas/2025.10/format.json",
  $description: "POI Machine. Black screens, beige windows and a navy terminal. Yellow marks the one thing in focus; red is only for a threat.",
  $extensions: {
    "com.pseudoyu.poi": {
      key: "machine",
      about: "Black screens, beige windows and a navy terminal. Yellow marks the one thing in focus; red is only for a threat.",
      strings: {
        "herdr.panel": "reset"
      },
      id: "poi-machine",
      title: "Machine",
      scheme: "PoiMachine"
    }
  },
  color: {
    $type: "color",
    bg: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.0196,
          0.0196,
          0.0196
        ],
        hex: "#050505"
      }
    },
    bg1: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.0431,
          0.0431,
          0.0431
        ],
        hex: "#0b0b0b"
      }
    },
    panel: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.0627,
          0.0627,
          0.0627
        ],
        hex: "#101010"
      }
    },
    surface: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.0784,
          0.0784,
          0.0784
        ],
        hex: "#141414"
      }
    },
    surface2: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.1098,
          0.1098,
          0.1059
        ],
        hex: "#1c1c1b"
      }
    },
    surface3: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.149,
          0.149,
          0.1451
        ],
        hex: "#262625"
      }
    },
    faint: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.2353,
          0.2353,
          0.2275
        ],
        hex: "#3c3c3a"
      }
    },
    faint2: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.3333,
          0.3333,
          0.3216
        ],
        hex: "#555552"
      }
    },
    dimmer: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.4314,
          0.4314,
          0.4196
        ],
        hex: "#6e6e6b"
      }
    },
    comment: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.4784,
          0.4784,
          0.4667
        ],
        hex: "#7a7a77"
      }
    },
    mute: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.5451,
          0.5451,
          0.5333
        ],
        hex: "#8b8b88"
      }
    },
    ink2: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.7882,
          0.7882,
          0.7765
        ],
        hex: "#c9c9c6"
      }
    },
    fg: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.8863,
          0.8863,
          0.8745
        ],
        hex: "#e2e2df"
      }
    },
    ink: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.9569,
          0.9569,
          0.949
        ],
        hex: "#f4f4f2"
      }
    },
    term_fg: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.9255,
          0.8941,
          0.8118
        ],
        hex: "#ece4cf"
      }
    },
    accent: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.949,
          0.8784,
          0.1647
        ],
        hex: "#f2e02a"
      }
    },
    on_accent: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.0392,
          0.0392,
          0.0392
        ],
        hex: "#0a0a0a"
      }
    },
    accent_hi: {
      $value: {
        colorSpace: "srgb",
        components: [
          1,
          0.949,
          0.4784
        ],
        hex: "#fff27a"
      }
    },
    accent_dim: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.302,
          0.2784,
          0.0706
        ],
        hex: "#4d4712"
      }
    },
    accent_row: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.1412,
          0.1373,
          0.0588
        ],
        hex: "#24230f"
      }
    },
    accent_div: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.2275,
          0.2118,
          0.0627
        ],
        hex: "#3a3610"
      }
    },
    bash_bg: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.102,
          0.098,
          0.0392
        ],
        hex: "#1a190a"
      }
    },
    frame: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.7882,
          0.7882,
          0.7765
        ],
        hex: "#c9c9c6"
      }
    },
    frame_hi: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.9569,
          0.9569,
          0.949
        ],
        hex: "#f4f4f2"
      }
    },
    keyword: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.949,
          0.8784,
          0.1647
        ],
        hex: "#f2e02a"
      }
    },
    hover: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.9569,
          0.9569,
          0.949
        ],
        hex: "#f4f4f2"
      }
    },
    red: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.8392,
          0.2275,
          0.1882
        ],
        hex: "#d63a30"
      }
    },
    red_b: {
      $value: {
        colorSpace: "srgb",
        components: [
          1,
          0.2706,
          0.2275
        ],
        hex: "#ff453a"
      }
    },
    green: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.3098,
          0.6902,
          0.4784
        ],
        hex: "#4fb07a"
      }
    },
    green_b: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.3686,
          0.7882,
          0.5451
        ],
        hex: "#5ec98b"
      }
    },
    yellow: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.7882,
          0.7294,
          0.1333
        ],
        hex: "#c9ba22"
      }
    },
    yellow_b: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.949,
          0.8784,
          0.1647
        ],
        hex: "#f2e02a"
      }
    },
    warn: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.8902,
          0.7529,
          0.2902
        ],
        hex: "#e3c04a"
      }
    },
    warn_hi: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.9608,
          0.8627,
          0.5412
        ],
        hex: "#f5dc8a"
      }
    },
    blue: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.302,
          0.5529,
          0.9686
        ],
        hex: "#4d8df7"
      }
    },
    blue_b: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.4902,
          0.6824,
          1
        ],
        hex: "#7daeff"
      }
    },
    magenta: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.6549,
          0.5451,
          0.8314
        ],
        hex: "#a78bd4"
      }
    },
    magenta_b: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.7647,
          0.6627,
          0.9255
        ],
        hex: "#c3a9ec"
      }
    },
    mag_hi: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.8667,
          0.7882,
          0.9686
        ],
        hex: "#ddc9f7"
      }
    },
    cyan: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.4235,
          0.7137,
          0.7412
        ],
        hex: "#6cb6bd"
      }
    },
    cyan_b: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.5608,
          0.8275,
          0.851
        ],
        hex: "#8fd3d9"
      }
    },
    special: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.8471,
          0.8157,
          0.6275
        ],
        hex: "#d8d0a0"
      }
    },
    sel_link: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.0392,
          0.1647,
          0.4
        ],
        hex: "#0a2a66"
      }
    },
    sel_neg: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.4784,
          0.051,
          0.0275
        ],
        hex: "#7a0d07"
      }
    },
    sel_neu: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.2392,
          0.2275,
          0
        ],
        hex: "#3d3a00"
      }
    },
    sel_pos: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.0431,
          0.302,
          0.1647
        ],
        hex: "#0b4d2a"
      }
    },
    sel_vis: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.2275,
          0.1412,
          0.4392
        ],
        hex: "#3a2470"
      }
    },
    sel_inactive: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.2392,
          0.2275,
          0
        ],
        hex: "#3d3a00"
      }
    },
    term_bg: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.0471,
          0.102,
          0.2392
        ],
        hex: "#0c1a3d"
      }
    },
    term_dim: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.5529,
          0.5765,
          0.6588
        ],
        hex: "#8d93a8"
      }
    },
    herdr: {
      row: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.102,
            0.1608,
            0.3333
          ],
          hex: "#1a2955"
        }
      },
      chip: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0784,
            0.1373,
            0.298
          ],
          hex: "#14234c"
        }
      },
      hover: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.1333,
            0.2,
            0.3725
          ],
          hex: "#22335f"
        }
      },
      line: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.1647,
            0.2275,
            0.4
          ],
          hex: "#2a3a66"
        }
      },
      dim: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.5529,
            0.5765,
            0.6588
          ],
          hex: "#8d93a8"
        }
      },
      mute: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.6627,
            0.6824,
            0.7529
          ],
          hex: "#a9aec0"
        }
      }
    },
    classic: {
      face: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.8314,
            0.8,
            0.7216
          ],
          hex: "#d4ccb8"
        }
      },
      face2: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.7882,
            0.7569,
            0.6745
          ],
          hex: "#c9c1ac"
        }
      },
      hi: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.9647,
            0.9451,
            0.8941
          ],
          hex: "#f6f1e4"
        }
      },
      lo: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.549,
            0.5176,
            0.4431
          ],
          hex: "#8c8471"
        }
      },
      k: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.2314,
            0.2118,
            0.1765
          ],
          hex: "#3b362d"
        }
      },
      tx: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.1137,
            0.1059,
            0.0902
          ],
          hex: "#1d1b17"
        }
      },
      tx2: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.3529,
            0.3294,
            0.2784
          ],
          hex: "#5a5447"
        }
      },
      field: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.9686,
            0.9529,
            0.9098
          ],
          hex: "#f7f3e8"
        }
      },
      field2: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.9373,
            0.9137,
            0.8549
          ],
          hex: "#efe9da"
        }
      },
      title: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0549,
            0.0549,
            0.051
          ],
          hex: "#0e0e0d"
        }
      },
      title_tx: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.949,
            0.8784,
            0.1647
          ],
          hex: "#f2e02a"
        }
      },
      title_off: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.4314,
            0.4039,
            0.3529
          ],
          hex: "#6e675a"
        }
      },
      title_off_tx: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.9255,
            0.902,
            0.8392
          ],
          hex: "#ece6d6"
        }
      },
      link: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.1216,
            0.2275,
            0.5412
          ],
          hex: "#1f3a8a"
        }
      },
      visited: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.3529,
            0.1843,
            0.5176
          ],
          hex: "#5a2f84"
        }
      },
      neg: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.6392,
            0.149,
            0.1098
          ],
          hex: "#a3261c"
        }
      },
      neu: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.4314,
            0.3098,
            0
          ],
          hex: "#6e4f00"
        }
      },
      pos: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.1647,
            0.3922,
            0.2118
          ],
          hex: "#2a6436"
        }
      },
      hover: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.3529,
            0.3294,
            0.2784
          ],
          hex: "#5a5447"
        }
      },
      tx1: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.2471,
            0.2275,
            0.1922
          ],
          hex: "#3f3a31"
        }
      }
    },
    alma: {
      muted: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.8941,
            0.8667,
            0.7961
          ],
          hex: "#e4ddcb"
        }
      },
      cyan: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0784,
            0.3529,
            0.4157
          ],
          hex: "#145a6a"
        }
      },
      pos: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.1529,
            0.3686,
            0.2
          ],
          hex: "#275e33"
        }
      }
    },
    claude_ansi: {
      band: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.4902,
            0.4706,
            0.4196
          ],
          hex: "#7d786b"
        }
      },
      band2: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.5216,
            0.498,
            0.4392
          ],
          hex: "#857f70"
        }
      }
    },
    data: {
      bg: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.1882,
            0.1882,
            0.1137
          ],
          hex: "#30301d"
        }
      },
      fg: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.8627,
            0.7961,
            0.5569
          ],
          hex: "#dccb8e"
        }
      },
      hi: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.9647,
            0.9216,
            0.7608
          ],
          hex: "#f6ebc2"
        }
      },
      dim: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.651,
            0.6196,
            0.4471
          ],
          hex: "#a69e72"
        }
      },
      sel: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.2941,
            0.2902,
            0.1765
          ],
          hex: "#4b4a2d"
        }
      },
      meter: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.2471,
            0.2431,
            0.1529
          ],
          hex: "#3f3e27"
        }
      },
      line: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.3608,
            0.3529,
            0.2314
          ],
          hex: "#5c5a3b"
        }
      },
      black: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.2941,
            0.2902,
            0.1765
          ],
          hex: "#4b4a2d"
        }
      },
      red: {
        $value: {
          colorSpace: "srgb",
          components: [
            1,
            0.6039,
            0.502
          ],
          hex: "#ff9a80"
        }
      },
      green: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.7373,
            0.8314,
            0.5412
          ],
          hex: "#bcd48a"
        }
      },
      yellow: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.9412,
            0.7608,
            0.2902
          ],
          hex: "#f0c24a"
        }
      },
      blue: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.7216,
            0.7922,
            0.8784
          ],
          hex: "#b8cae0"
        }
      },
      magenta: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.8784,
            0.7137,
            0.8275
          ],
          hex: "#e0b6d3"
        }
      },
      cyan: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.6588,
            0.8314,
            0.7686
          ],
          hex: "#a8d4c4"
        }
      }
    },
    log: {
      bg: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.2745,
            0.7608,
            0.4784
          ],
          hex: "#46c27a"
        }
      },
      fg: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0235,
            0.1255,
            0.0588
          ],
          hex: "#06200f"
        }
      },
      hi: {
        $value: {
          colorSpace: "srgb",
          components: [
            0,
            0,
            0
          ],
          hex: "#000000"
        }
      },
      dim: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0588,
            0.2667,
            0.1412
          ],
          hex: "#0f4424"
        }
      },
      sel: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.1725,
            0.6039,
            0.3529
          ],
          hex: "#2c9a5a"
        }
      },
      black: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.1725,
            0.6039,
            0.3529
          ],
          hex: "#2c9a5a"
        }
      },
      red: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.3686,
            0.0314,
            0.0314
          ],
          hex: "#5e0808"
        }
      },
      green: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0235,
            0.1882,
            0.102
          ],
          hex: "#06301a"
        }
      },
      yellow: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.2,
            0.1569,
            0
          ],
          hex: "#332800"
        }
      },
      blue: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0314,
            0.1412,
            0.3333
          ],
          hex: "#082455"
        }
      },
      magenta: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.2588,
            0.0471,
            0.2824
          ],
          hex: "#420c48"
        }
      },
      cyan: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0196,
            0.1961,
            0.1843
          ],
          hex: "#05322f"
        }
      }
    },
    wall: {
      face: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.1451,
            0.1412,
            0.1255
          ],
          hex: "#252420"
        }
      },
      etch_dk: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0706,
            0.0706,
            0.0627
          ],
          hex: "#121210"
        }
      },
      etch_lt: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.2902,
            0.2824,
            0.2588
          ],
          hex: "#4a4842"
        }
      },
      label: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.7294,
            0.7098,
            0.6549
          ],
          hex: "#bab5a7"
        }
      },
      text: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.902,
            0.8824,
            0.8314
          ],
          hex: "#e6e1d4"
        }
      },
      field: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.098,
            0.0941,
            0.0863
          ],
          hex: "#191816"
        }
      },
      head: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.302,
            0.2902,
            0.2627
          ],
          hex: "#4d4a43"
        }
      },
      band: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.2275,
            0.2196,
            0.2
          ],
          hex: "#3a3833"
        }
      },
      band2: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.1882,
            0.1843,
            0.1647
          ],
          hex: "#302f2a"
        }
      },
      sel: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0706,
            0.0667,
            0.0627
          ],
          hex: "#121110"
        }
      }
    }
  },
  surface: {
    screen: {
      bg: {
        $value: "{color.bg}",
        $type: "color"
      },
      "bg-2": {
        $value: "{color.panel}",
        $type: "color"
      },
      line: {
        $value: "{color.faint}",
        $type: "color"
      },
      "tx-3": {
        $value: "{color.mute}",
        $type: "color"
      },
      "tx-2": {
        $value: "{color.ink2}",
        $type: "color"
      },
      tx: {
        $value: "{color.fg}",
        $type: "color"
      },
      accent: {
        $value: "{color.accent}",
        $type: "color"
      },
      "on-accent": {
        $value: "{color.on_accent}",
        $type: "color"
      },
      danger: {
        $value: "{color.red_b}",
        $type: "color"
      },
      ok: {
        $value: "{color.green_b}",
        $type: "color"
      },
      warn: {
        $value: "{color.warn}",
        $type: "color"
      },
      link: {
        $value: "{color.blue_b}",
        $type: "color"
      }
    },
    window: {
      bg: {
        $value: "{color.classic.face}",
        $type: "color"
      },
      "bg-2": {
        $value: "{color.classic.field}",
        $type: "color"
      },
      line: {
        $value: "{color.classic.lo}",
        $type: "color"
      },
      "tx-3": {
        $value: "{color.classic.tx2}",
        $type: "color"
      },
      "tx-2": {
        $value: "{color.classic.tx1}",
        $type: "color"
      },
      tx: {
        $value: "{color.classic.tx}",
        $type: "color"
      },
      accent: {
        $value: "{color.accent}",
        $type: "color"
      },
      "on-accent": {
        $value: "{color.on_accent}",
        $type: "color"
      },
      danger: {
        $value: "{color.classic.neg}",
        $type: "color"
      },
      ok: {
        $value: "{color.classic.pos}",
        $type: "color"
      },
      warn: {
        $value: "{color.classic.neu}",
        $type: "color"
      },
      link: {
        $value: "{color.classic.link}",
        $type: "color"
      }
    },
    terminal: {
      bg: {
        $value: "{color.term_bg}",
        $type: "color"
      },
      "bg-2": {
        $value: "{color.herdr.row}",
        $type: "color"
      },
      line: {
        $value: "{color.herdr.line}",
        $type: "color"
      },
      "tx-3": {
        $value: "{color.term_dim}",
        $type: "color"
      },
      "tx-2": {
        $value: "{color.herdr.mute}",
        $type: "color"
      },
      tx: {
        $value: "{color.term_fg}",
        $type: "color"
      },
      accent: {
        $value: "{color.accent}",
        $type: "color"
      },
      "on-accent": {
        $value: "{color.on_accent}",
        $type: "color"
      },
      danger: {
        $value: "{color.red_b}",
        $type: "color"
      },
      ok: {
        $value: "{color.green_b}",
        $type: "color"
      },
      warn: {
        $value: "{color.yellow_b}",
        $type: "color"
      },
      link: {
        $value: "{color.blue_b}",
        $type: "color"
      }
    },
    data: {
      bg: {
        $value: "{color.data.bg}",
        $type: "color"
      },
      "bg-2": {
        $value: "{color.data.sel}",
        $type: "color"
      },
      line: {
        $value: "{color.data.line}",
        $type: "color"
      },
      "tx-3": {
        $value: "{color.data.dim}",
        $type: "color"
      },
      "tx-2": {
        $value: "{color.data.fg}",
        $type: "color"
      },
      tx: {
        $value: "{color.data.hi}",
        $type: "color"
      },
      accent: {
        $value: "{color.data.yellow}",
        $type: "color"
      },
      "on-accent": {
        $value: "{color.data.bg}",
        $type: "color"
      },
      danger: {
        $value: "{color.data.red}",
        $type: "color"
      },
      ok: {
        $value: "{color.data.green}",
        $type: "color"
      },
      warn: {
        $value: "{color.data.yellow}",
        $type: "color"
      },
      link: {
        $value: "{color.data.blue}",
        $type: "color"
      }
    },
    log: {
      bg: {
        $value: "{color.log.bg}",
        $type: "color"
      },
      "bg-2": {
        $value: "{color.log.sel}",
        $type: "color"
      },
      line: {
        $value: "{color.log.sel}",
        $type: "color"
      },
      "tx-3": {
        $value: "{color.log.dim}",
        $type: "color"
      },
      "tx-2": {
        $value: "{color.log.fg}",
        $type: "color"
      },
      tx: {
        $value: "{color.log.hi}",
        $type: "color"
      },
      accent: {
        $value: "{color.log.fg}",
        $type: "color"
      },
      "on-accent": {
        $value: "{color.log.bg}",
        $type: "color"
      },
      danger: {
        $value: "{color.log.red}",
        $type: "color"
      },
      ok: {
        $value: "{color.log.green}",
        $type: "color"
      },
      warn: {
        $value: "{color.log.yellow}",
        $type: "color"
      },
      link: {
        $value: "{color.log.blue}",
        $type: "color"
      }
    }
  },
  ansi: {
    "0": {
      $value: "{color.surface}",
      $type: "color"
    },
    "1": {
      $value: "{color.red}",
      $type: "color"
    },
    "2": {
      $value: "{color.green}",
      $type: "color"
    },
    "3": {
      $value: "{color.yellow}",
      $type: "color"
    },
    "4": {
      $value: "{color.blue}",
      $type: "color"
    },
    "5": {
      $value: "{color.magenta}",
      $type: "color"
    },
    "6": {
      $value: "{color.cyan}",
      $type: "color"
    },
    "7": {
      $value: "{color.ink2}",
      $type: "color"
    },
    "8": {
      $value: "{color.term_dim}",
      $type: "color"
    },
    "9": {
      $value: "{color.red_b}",
      $type: "color"
    },
    "10": {
      $value: "{color.green_b}",
      $type: "color"
    },
    "11": {
      $value: "{color.yellow_b}",
      $type: "color"
    },
    "12": {
      $value: "{color.blue_b}",
      $type: "color"
    },
    "13": {
      $value: "{color.magenta_b}",
      $type: "color"
    },
    "14": {
      $value: "{color.cyan_b}",
      $type: "color"
    },
    "15": {
      $value: "{color.ink}",
      $type: "color"
    }
  },
  font: {
    body: {
      $type: "fontFamily",
      $value: [
        "IBM Plex Sans",
        "PingFang SC",
        "Hiragino Sans",
        "Noto Sans CJK SC",
        "Microsoft YaHei",
        "system-ui",
        "sans-serif"
      ]
    },
    mono: {
      $type: "fontFamily",
      $value: [
        "IBM Plex Mono",
        "SF Mono",
        "ui-monospace",
        "Menlo",
        "Consolas",
        "monospace"
      ]
    },
    display: {
      $type: "fontFamily",
      $value: [
        "Jost",
        "Futura",
        "IBM Plex Sans",
        "sans-serif"
      ]
    }
  },
  shape: {
    radius: {
      $type: "dimension",
      $value: {
        value: 0,
        unit: "px"
      }
    },
    edge: {
      $type: "dimension",
      $value: {
        value: 1,
        unit: "px"
      }
    },
    "mark-length": {
      $type: "dimension",
      $value: {
        value: 10,
        unit: "px"
      }
    },
    "mark-width": {
      $type: "dimension",
      $value: {
        value: 2,
        unit: "px"
      }
    }
  },
  motion: {
    fast: {
      $type: "duration",
      $value: {
        value: 120,
        unit: "ms"
      }
    },
    ease: {
      $type: "cubicBezier",
      $value: [
        0.2,
        0,
        0,
        1
      ]
    }
  },
  web: {
    light: {
      desk: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0196,
            0.0196,
            0.0196
          ],
          hex: "#050505"
        },
        $type: "color"
      },
      "color-bg": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.8314,
            0.8,
            0.7216
          ],
          hex: "#d4ccb8"
        },
        $type: "color"
      },
      "color-face": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.8314,
            0.8,
            0.7216
          ],
          hex: "#d4ccb8"
        },
        $type: "color"
      },
      "color-surface": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.9686,
            0.9529,
            0.9098
          ],
          hex: "#f7f3e8"
        },
        $type: "color"
      },
      "color-surface-2": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.9373,
            0.9137,
            0.8549
          ],
          hex: "#efe9da"
        },
        $type: "color"
      },
      "color-fill": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.7882,
            0.7569,
            0.6745
          ],
          hex: "#c9c1ac"
        },
        $type: "color"
      },
      "color-fill-strong": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.7412,
            0.7059,
            0.6157
          ],
          hex: "#bdb49d"
        },
        $type: "color"
      },
      "color-text": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.1137,
            0.1059,
            0.0902
          ],
          hex: "#1d1b17"
        },
        $type: "color"
      },
      "color-text-secondary": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.2471,
            0.2275,
            0.1922
          ],
          hex: "#3f3a31"
        },
        $type: "color"
      },
      "color-text-muted": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.3529,
            0.3294,
            0.2784
          ],
          hex: "#5a5447"
        },
        $type: "color"
      },
      "edge-hi": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.9647,
            0.9451,
            0.8941
          ],
          hex: "#f6f1e4"
        },
        $type: "color"
      },
      "edge-lo": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.549,
            0.5176,
            0.4431
          ],
          hex: "#8c8471"
        },
        $type: "color"
      },
      "edge-k": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.2314,
            0.2118,
            0.1765
          ],
          hex: "#3b362d"
        },
        $type: "color"
      },
      "edge-hot": {
        $value: {
          colorSpace: "srgb",
          components: [
            1,
            1,
            1
          ],
          hex: "#ffffff"
        },
        $type: "color"
      },
      "color-sel": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.949,
            0.8784,
            0.1647
          ],
          hex: "#f2e02a"
        },
        $type: "color"
      },
      "color-on-sel": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0392,
            0.0392,
            0.0392
          ],
          hex: "#0a0a0a"
        },
        $type: "color"
      },
      "color-mark": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.9451,
            0.902,
            0.549
          ],
          hex: "#f1e68c"
        },
        $type: "color"
      },
      "color-title": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0549,
            0.0549,
            0.051
          ],
          hex: "#0e0e0d"
        },
        $type: "color"
      },
      "color-title-text": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.949,
            0.8784,
            0.1647
          ],
          hex: "#f2e02a"
        },
        $type: "color"
      },
      "color-title-dim": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.7098,
            0.7098,
            0.6941
          ],
          hex: "#b5b5b1"
        },
        $type: "color"
      },
      "color-primary-a": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.2275,
            0.2235,
            0.2
          ],
          hex: "#3a3933"
        },
        $type: "color"
      },
      "color-primary-b": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0549,
            0.0549,
            0.051
          ],
          hex: "#0e0e0d"
        },
        $type: "color"
      },
      "color-primary-text": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.949,
            0.8784,
            0.1647
          ],
          hex: "#f2e02a"
        },
        $type: "color"
      },
      "color-primary-edge": {
        $value: {
          colorSpace: "srgb",
          components: [
            0,
            0,
            0
          ],
          hex: "#000000"
        },
        $type: "color"
      },
      "primary-raise": {
        $value: "inset 1px 1px rgba(255, 255, 255, .28), inset -1px -1px rgba(0, 0, 0, .5)",
        $extensions: {
          "com.pseudoyu.poi": {
            kind: "css"
          }
        }
      },
      press: {
        $value: "inset 1px 1px var(--edge-lo), inset 2px 2px var(--well-shade), inset -1px -1px var(--edge-hi)",
        $extensions: {
          "com.pseudoyu.poi": {
            kind: "css"
          }
        }
      },
      "color-badge-text": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.8863,
            0.8863,
            0.8745
          ],
          hex: "#e2e2df"
        },
        $type: "color"
      },
      "color-caret": {
        $value: "var(--color-term-accent)",
        $extensions: {
          "com.pseudoyu.poi": {
            kind: "css"
          }
        }
      },
      "color-link": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.1216,
            0.2275,
            0.5412
          ],
          hex: "#1f3a8a"
        },
        $type: "color"
      },
      "color-danger": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.6392,
            0.149,
            0.1098
          ],
          hex: "#a3261c"
        },
        $type: "color"
      },
      "color-ok": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.1647,
            0.3922,
            0.2118
          ],
          hex: "#2a6436"
        },
        $type: "color"
      },
      "color-warn": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.4314,
            0.3098,
            0
          ],
          hex: "#6e4f00"
        },
        $type: "color"
      },
      "color-term": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0471,
            0.102,
            0.2392
          ],
          hex: "#0c1a3d"
        },
        $type: "color"
      },
      "color-term-text": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.9255,
            0.8941,
            0.8118
          ],
          hex: "#ece4cf"
        },
        $type: "color"
      },
      "color-term-dim": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.5529,
            0.5765,
            0.6588
          ],
          hex: "#8d93a8"
        },
        $type: "color"
      },
      "color-term-edge": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.1647,
            0.2471,
            0.451
          ],
          hex: "#2a3f73"
        },
        $type: "color"
      },
      "color-term-accent": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.949,
            0.8784,
            0.1647
          ],
          hex: "#f2e02a"
        },
        $type: "color"
      },
      "color-term-ok": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.3686,
            0.7882,
            0.5451
          ],
          hex: "#5ec98b"
        },
        $type: "color"
      },
      "face-a": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.8745,
            0.8471,
            0.7765
          ],
          hex: "#dfd8c6"
        },
        $type: "color"
      },
      "face-b": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.7961,
            0.7608,
            0.6706
          ],
          hex: "#cbc2ab"
        },
        $type: "color"
      },
      "face-hover-a": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.9255,
            0.902,
            0.8471
          ],
          hex: "#ece6d8"
        },
        $type: "color"
      },
      "face-hover-b": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.851,
            0.8196,
            0.7412
          ],
          hex: "#d9d1bd"
        },
        $type: "color"
      },
      "face-press": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.7647,
            0.7294,
            0.6392
          ],
          hex: "#c3baa3"
        },
        $type: "color"
      },
      "well-shade": {
        $value: "rgba(59, 54, 45, .08)",
        $extensions: {
          "com.pseudoyu.poi": {
            kind: "css"
          }
        }
      },
      raise: {
        $value: "inset 1px 1px var(--edge-hi), inset -1px -1px var(--edge-lo)",
        $extensions: {
          "com.pseudoyu.poi": {
            kind: "css"
          }
        }
      },
      well: {
        $value: "inset 1px 1px var(--edge-k), inset 2px 2px var(--well-shade)",
        $extensions: {
          "com.pseudoyu.poi": {
            kind: "css"
          }
        }
      },
      "well-edge": {
        $value: "var(--edge-lo) var(--edge-hi) var(--edge-hi) var(--edge-lo)",
        $extensions: {
          "com.pseudoyu.poi": {
            kind: "css"
          }
        }
      },
      "groove-a": {
        $value: "var(--edge-lo)",
        $extensions: {
          "com.pseudoyu.poi": {
            kind: "css"
          }
        }
      },
      "groove-b": {
        $value: "var(--edge-hi)",
        $extensions: {
          "com.pseudoyu.poi": {
            kind: "css"
          }
        }
      },
      mark: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.949,
            0.8784,
            0.1647
          ],
          hex: "#f2e02a"
        },
        $type: "color"
      },
      "mark-key": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0549,
            0.0549,
            0.051
          ],
          hex: "#0e0e0d"
        },
        $type: "color"
      },
      "bar-bg": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0196,
            0.0196,
            0.0196
          ],
          hex: "#050505"
        },
        $type: "color"
      },
      "bar-text": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.8863,
            0.8863,
            0.8745
          ],
          hex: "#e2e2df"
        },
        $type: "color"
      },
      "bar-dim": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.5451,
            0.5451,
            0.5333
          ],
          hex: "#8b8b88"
        },
        $type: "color"
      },
      "bar-line": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.2353,
            0.2353,
            0.2275
          ],
          hex: "#3c3c3a"
        },
        $type: "color"
      },
      "bar-brand": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.949,
            0.8784,
            0.1647
          ],
          hex: "#f2e02a"
        },
        $type: "color"
      },
      "bar-well": {
        $value: "#000 var(--bar-line) var(--bar-line) #000",
        $extensions: {
          "com.pseudoyu.poi": {
            kind: "css"
          }
        }
      },
      "ime-bg": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0627,
            0.0627,
            0.0627
          ],
          hex: "#101010"
        },
        $type: "color"
      },
      "ime-edge": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.2353,
            0.2353,
            0.2275
          ],
          hex: "#3c3c3a"
        },
        $type: "color"
      },
      "ime-text": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.9569,
            0.9569,
            0.949
          ],
          hex: "#f4f4f2"
        },
        $type: "color"
      },
      "ime-dim": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.5451,
            0.5451,
            0.5333
          ],
          hex: "#8b8b88"
        },
        $type: "color"
      },
      "ime-sel": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.949,
            0.8784,
            0.1647
          ],
          hex: "#f2e02a"
        },
        $type: "color"
      },
      "ime-on-sel": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0392,
            0.0392,
            0.0392
          ],
          hex: "#0a0a0a"
        },
        $type: "color"
      },
      "ime-pre": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.949,
            0.8784,
            0.1647
          ],
          hex: "#f2e02a"
        },
        $type: "color"
      },
      "font-body": {
        $value: '"IBM Plex Sans", "PingFang SC", "Hiragino Sans", "Noto Sans CJK SC", "Microsoft YaHei", system-ui, sans-serif',
        $extensions: {
          "com.pseudoyu.poi": {
            kind: "css"
          }
        }
      },
      "font-mono": {
        $value: '"IBM Plex Mono", "SF Mono", ui-monospace, Menlo, Consolas, monospace',
        $extensions: {
          "com.pseudoyu.poi": {
            kind: "css"
          }
        }
      },
      "type-label": {
        $value: "500 11px/16px var(--font-mono)",
        $extensions: {
          "com.pseudoyu.poi": {
            kind: "css"
          }
        }
      },
      "type-data": {
        $value: "400 13px/20px var(--font-body)",
        $extensions: {
          "com.pseudoyu.poi": {
            kind: "css"
          }
        }
      },
      "type-body": {
        $value: "400 15px/24px var(--font-body)",
        $extensions: {
          "com.pseudoyu.poi": {
            kind: "css"
          }
        }
      },
      "type-title": {
        $value: "600 20px/28px var(--font-body)",
        $extensions: {
          "com.pseudoyu.poi": {
            kind: "css"
          }
        }
      },
      "type-display": {
        $value: "600 40px/44px var(--font-body)",
        $extensions: {
          "com.pseudoyu.poi": {
            kind: "css"
          }
        }
      }
    },
    dark: {
      desk: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0196,
            0.0196,
            0.0196
          ],
          hex: "#050505"
        },
        $type: "color"
      },
      "color-bg": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0431,
            0.0431,
            0.0431
          ],
          hex: "#0b0b0b"
        },
        $type: "color"
      },
      "color-face": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.1098,
            0.1098,
            0.1059
          ],
          hex: "#1c1c1b"
        },
        $type: "color"
      },
      "color-surface": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0667,
            0.0667,
            0.0627
          ],
          hex: "#111110"
        },
        $type: "color"
      },
      "color-surface-2": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0941,
            0.0941,
            0.0902
          ],
          hex: "#181817"
        },
        $type: "color"
      },
      "color-fill": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0784,
            0.0784,
            0.0784
          ],
          hex: "#141414"
        },
        $type: "color"
      },
      "color-fill-strong": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.149,
            0.149,
            0.1451
          ],
          hex: "#262625"
        },
        $type: "color"
      },
      "color-text": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.8863,
            0.8863,
            0.8745
          ],
          hex: "#e2e2df"
        },
        $type: "color"
      },
      "color-text-secondary": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.7882,
            0.7882,
            0.7765
          ],
          hex: "#c9c9c6"
        },
        $type: "color"
      },
      "color-text-muted": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.5451,
            0.5451,
            0.5333
          ],
          hex: "#8b8b88"
        },
        $type: "color"
      },
      "edge-hi": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.2353,
            0.2353,
            0.2275
          ],
          hex: "#3c3c3a"
        },
        $type: "color"
      },
      "edge-lo": {
        $value: {
          colorSpace: "srgb",
          components: [
            0,
            0,
            0
          ],
          hex: "#000000"
        },
        $type: "color"
      },
      "edge-k": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.4314,
            0.4314,
            0.4196
          ],
          hex: "#6e6e6b"
        },
        $type: "color"
      },
      "edge-hot": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.3333,
            0.3333,
            0.3216
          ],
          hex: "#555552"
        },
        $type: "color"
      },
      "color-sel": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.949,
            0.8784,
            0.1647
          ],
          hex: "#f2e02a"
        },
        $type: "color"
      },
      "color-on-sel": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0392,
            0.0392,
            0.0392
          ],
          hex: "#0a0a0a"
        },
        $type: "color"
      },
      "color-mark": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.302,
            0.2784,
            0.0706
          ],
          hex: "#4d4712"
        },
        $type: "color"
      },
      "color-title": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0196,
            0.0196,
            0.0196
          ],
          hex: "#050505"
        },
        $type: "color"
      },
      "color-title-text": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.949,
            0.8784,
            0.1647
          ],
          hex: "#f2e02a"
        },
        $type: "color"
      },
      "color-title-dim": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.5451,
            0.5451,
            0.5333
          ],
          hex: "#8b8b88"
        },
        $type: "color"
      },
      "color-primary-a": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0196,
            0.0196,
            0.0196
          ],
          hex: "#050505"
        },
        $type: "color"
      },
      "color-primary-b": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0196,
            0.0196,
            0.0196
          ],
          hex: "#050505"
        },
        $type: "color"
      },
      "color-primary-text": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.949,
            0.8784,
            0.1647
          ],
          hex: "#f2e02a"
        },
        $type: "color"
      },
      "color-primary-edge": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.4314,
            0.4314,
            0.4196
          ],
          hex: "#6e6e6b"
        },
        $type: "color"
      },
      "primary-raise": {
        $value: "inset 1px 1px #3c3c3a, inset -1px -1px #000",
        $extensions: {
          "com.pseudoyu.poi": {
            kind: "css"
          }
        }
      },
      "color-link": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.4902,
            0.6824,
            1
          ],
          hex: "#7daeff"
        },
        $type: "color"
      },
      "color-danger": {
        $value: {
          colorSpace: "srgb",
          components: [
            1,
            0.2706,
            0.2275
          ],
          hex: "#ff453a"
        },
        $type: "color"
      },
      "color-ok": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.3686,
            0.7882,
            0.5451
          ],
          hex: "#5ec98b"
        },
        $type: "color"
      },
      "color-warn": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.8902,
            0.7529,
            0.2902
          ],
          hex: "#e3c04a"
        },
        $type: "color"
      },
      "face-a": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.149,
            0.149,
            0.1451
          ],
          hex: "#262625"
        },
        $type: "color"
      },
      "face-b": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0902,
            0.0902,
            0.0863
          ],
          hex: "#171716"
        },
        $type: "color"
      },
      "face-hover-a": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.1961,
            0.1961,
            0.1882
          ],
          hex: "#323230"
        },
        $type: "color"
      },
      "face-hover-b": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.1216,
            0.1216,
            0.1176
          ],
          hex: "#1f1f1e"
        },
        $type: "color"
      },
      "face-press": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0431,
            0.0431,
            0.0431
          ],
          hex: "#0b0b0b"
        },
        $type: "color"
      },
      "well-shade": {
        $value: "rgba(0, 0, 0, .35)",
        $extensions: {
          "com.pseudoyu.poi": {
            kind: "css"
          }
        }
      },
      mark: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.949,
            0.8784,
            0.1647
          ],
          hex: "#f2e02a"
        },
        $type: "color"
      },
      "mark-key": {
        $value: {
          colorSpace: "srgb",
          components: [
            0,
            0,
            0
          ],
          hex: "#000000"
        },
        $type: "color"
      }
    }
  }
};

// tokens/samaritan.json
var samaritan_default = {
  $schema: "https://www.designtokens.org/schemas/2025.10/format.json",
  $description: "POI Samaritan. Near-black with a green-grey cast, off-white text, flat one-pixel lines. Red is the one accent.",
  $extensions: {
    "com.pseudoyu.poi": {
      key: "samaritan",
      about: "Near-black with a green-grey cast, off-white text, flat one-pixel lines. Red is the one accent.",
      strings: {},
      id: "poi-samaritan",
      title: "Samaritan",
      scheme: "PoiSamaritan"
    }
  },
  color: {
    $type: "color",
    bg: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.051,
          0.0588,
          0.0549
        ],
        hex: "#0d0f0e"
      }
    },
    bg1: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.0706,
          0.0824,
          0.0784
        ],
        hex: "#121514"
      }
    },
    panel: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.0902,
          0.102,
          0.098
        ],
        hex: "#171a19"
      }
    },
    surface: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.1059,
          0.1216,
          0.1137
        ],
        hex: "#1b1f1d"
      }
    },
    surface2: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.1294,
          0.149,
          0.1412
        ],
        hex: "#212624"
      }
    },
    surface3: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.1647,
          0.1843,
          0.1725
        ],
        hex: "#2a2f2c"
      }
    },
    faint: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.2392,
          0.2588,
          0.2431
        ],
        hex: "#3d423e"
      }
    },
    faint2: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.3333,
          0.3569,
          0.3373
        ],
        hex: "#555b56"
      }
    },
    dimmer: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.4235,
          0.451,
          0.4275
        ],
        hex: "#6c736d"
      }
    },
    comment: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.4824,
          0.5098,
          0.4863
        ],
        hex: "#7b827c"
      }
    },
    mute: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.5216,
          0.5451,
          0.5216
        ],
        hex: "#858b85"
      }
    },
    ink2: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.749,
          0.7686,
          0.7451
        ],
        hex: "#bfc4be"
      }
    },
    fg: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.8745,
          0.8863,
          0.8627
        ],
        hex: "#dfe2dc"
      }
    },
    ink: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.9255,
          0.9333,
          0.9176
        ],
        hex: "#eceeea"
      }
    },
    term_fg: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.8745,
          0.8863,
          0.8627
        ],
        hex: "#dfe2dc"
      }
    },
    accent: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.8902,
          0.1255,
          0.1686
        ],
        hex: "#e3202b"
      }
    },
    on_accent: {
      $value: {
        colorSpace: "srgb",
        components: [
          1,
          1,
          1
        ],
        hex: "#ffffff"
      }
    },
    accent_hi: {
      $value: {
        colorSpace: "srgb",
        components: [
          1,
          0.4196,
          0.4353
        ],
        hex: "#ff6b6f"
      }
    },
    accent_dim: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.4196,
          0.0706,
          0.0941
        ],
        hex: "#6b1218"
      }
    },
    accent_row: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.2275,
          0.051,
          0.0627
        ],
        hex: "#3a0d10"
      }
    },
    accent_div: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.2902,
          0.0588,
          0.0745
        ],
        hex: "#4a0f13"
      }
    },
    bash_bg: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.1647,
          0.0392,
          0.0471
        ],
        hex: "#2a0a0c"
      }
    },
    frame: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.8902,
          0.1255,
          0.1686
        ],
        hex: "#e3202b"
      }
    },
    frame_hi: {
      $value: {
        colorSpace: "srgb",
        components: [
          1,
          0.2941,
          0.3098
        ],
        hex: "#ff4b4f"
      }
    },
    keyword: {
      $value: {
        colorSpace: "srgb",
        components: [
          1,
          0.2941,
          0.3098
        ],
        hex: "#ff4b4f"
      }
    },
    hover: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.9255,
          0.9333,
          0.9176
        ],
        hex: "#eceeea"
      }
    },
    red: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.8902,
          0.1255,
          0.1686
        ],
        hex: "#e3202b"
      }
    },
    red_b: {
      $value: {
        colorSpace: "srgb",
        components: [
          1,
          0.2941,
          0.3098
        ],
        hex: "#ff4b4f"
      }
    },
    green: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.5255,
          0.6588,
          0.5373
        ],
        hex: "#86a889"
      }
    },
    green_b: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.6627,
          0.7804,
          0.6706
        ],
        hex: "#a9c7ab"
      }
    },
    yellow: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.7686,
          0.6588,
          0.3098
        ],
        hex: "#c4a84f"
      }
    },
    yellow_b: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.851,
          0.7412,
          0.3843
        ],
        hex: "#d9bd62"
      }
    },
    warn: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.851,
          0.7412,
          0.3843
        ],
        hex: "#d9bd62"
      }
    },
    warn_hi: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.9255,
          0.8353,
          0.5412
        ],
        hex: "#ecd58a"
      }
    },
    blue: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.4706,
          0.5882,
          0.6784
        ],
        hex: "#7896ad"
      }
    },
    blue_b: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.6118,
          0.7216,
          0.8
        ],
        hex: "#9cb8cc"
      }
    },
    magenta: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.6627,
          0.5294,
          0.5843
        ],
        hex: "#a98795"
      }
    },
    magenta_b: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.7882,
          0.6549,
          0.7098
        ],
        hex: "#c9a7b5"
      }
    },
    mag_hi: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.8784,
          0.7765,
          0.8196
        ],
        hex: "#e0c6d1"
      }
    },
    cyan: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.498,
          0.6392,
          0.6157
        ],
        hex: "#7fa39d"
      }
    },
    cyan_b: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.6392,
          0.7765,
          0.749
        ],
        hex: "#a3c6bf"
      }
    },
    special: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.7255,
          0.6824,
          0.549
        ],
        hex: "#b9ae8c"
      }
    },
    sel_link: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.8588,
          0.9059,
          0.9412
        ],
        hex: "#dbe7f0"
      }
    },
    sel_neg: {
      $value: {
        colorSpace: "srgb",
        components: [
          1,
          0.851,
          0.8549
        ],
        hex: "#ffd9da"
      }
    },
    sel_neu: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.9608,
          0.902,
          0.6902
        ],
        hex: "#f5e6b0"
      }
    },
    sel_pos: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.8627,
          0.9373,
          0.8667
        ],
        hex: "#dcefdd"
      }
    },
    sel_vis: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.9412,
          0.8588,
          0.8902
        ],
        hex: "#f0dbe3"
      }
    },
    sel_inactive: {
      $value: {
        colorSpace: "srgb",
        components: [
          0.9529,
          0.7882,
          0.7961
        ],
        hex: "#f3c9cb"
      }
    }
  },
  surface: {
    screen: {
      bg: {
        $value: "{color.bg}",
        $type: "color"
      },
      "bg-2": {
        $value: "{color.panel}",
        $type: "color"
      },
      line: {
        $value: "{color.faint}",
        $type: "color"
      },
      "tx-3": {
        $value: "{color.comment}",
        $type: "color"
      },
      "tx-2": {
        $value: "{color.ink2}",
        $type: "color"
      },
      tx: {
        $value: "{color.fg}",
        $type: "color"
      },
      accent: {
        $value: "{color.accent}",
        $type: "color"
      },
      "on-accent": {
        $value: "{color.on_accent}",
        $type: "color"
      },
      danger: {
        $value: "{color.red_b}",
        $type: "color"
      },
      ok: {
        $value: "{color.green_b}",
        $type: "color"
      },
      warn: {
        $value: "{color.warn}",
        $type: "color"
      },
      link: {
        $value: "{color.blue_b}",
        $type: "color"
      }
    }
  },
  ansi: {
    "0": {
      $value: "{color.surface}",
      $type: "color"
    },
    "1": {
      $value: "{color.red}",
      $type: "color"
    },
    "2": {
      $value: "{color.green}",
      $type: "color"
    },
    "3": {
      $value: "{color.yellow}",
      $type: "color"
    },
    "4": {
      $value: "{color.blue}",
      $type: "color"
    },
    "5": {
      $value: "{color.magenta}",
      $type: "color"
    },
    "6": {
      $value: "{color.cyan}",
      $type: "color"
    },
    "7": {
      $value: "{color.ink2}",
      $type: "color"
    },
    "8": {
      $value: "{color.dimmer}",
      $type: "color"
    },
    "9": {
      $value: "{color.red_b}",
      $type: "color"
    },
    "10": {
      $value: "{color.green_b}",
      $type: "color"
    },
    "11": {
      $value: "{color.yellow_b}",
      $type: "color"
    },
    "12": {
      $value: "{color.blue_b}",
      $type: "color"
    },
    "13": {
      $value: "{color.magenta_b}",
      $type: "color"
    },
    "14": {
      $value: "{color.cyan_b}",
      $type: "color"
    },
    "15": {
      $value: "{color.ink}",
      $type: "color"
    }
  },
  font: {
    body: {
      $type: "fontFamily",
      $value: [
        "IBM Plex Sans",
        "PingFang SC",
        "Hiragino Sans",
        "Noto Sans CJK SC",
        "Microsoft YaHei",
        "system-ui",
        "sans-serif"
      ]
    },
    mono: {
      $type: "fontFamily",
      $value: [
        "IBM Plex Mono",
        "SF Mono",
        "ui-monospace",
        "Menlo",
        "Consolas",
        "monospace"
      ]
    },
    display: {
      $type: "fontFamily",
      $value: [
        "Jost",
        "Futura",
        "IBM Plex Sans",
        "sans-serif"
      ]
    }
  },
  shape: {
    radius: {
      $type: "dimension",
      $value: {
        value: 0,
        unit: "px"
      }
    },
    edge: {
      $type: "dimension",
      $value: {
        value: 1,
        unit: "px"
      }
    },
    "mark-length": {
      $type: "dimension",
      $value: {
        value: 10,
        unit: "px"
      }
    },
    "mark-width": {
      $type: "dimension",
      $value: {
        value: 2,
        unit: "px"
      }
    }
  },
  motion: {
    fast: {
      $type: "duration",
      $value: {
        value: 120,
        unit: "ms"
      }
    },
    ease: {
      $type: "cubicBezier",
      $value: [
        0.2,
        0,
        0,
        1
      ]
    }
  },
  web: {
    dark: {
      desk: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.051,
            0.0588,
            0.0549
          ],
          hex: "#0d0f0e"
        },
        $type: "color"
      },
      "color-bg": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.051,
            0.0588,
            0.0549
          ],
          hex: "#0d0f0e"
        },
        $type: "color"
      },
      "color-face": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0902,
            0.102,
            0.098
          ],
          hex: "#171a19"
        },
        $type: "color"
      },
      "color-surface": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.051,
            0.0588,
            0.0549
          ],
          hex: "#0d0f0e"
        },
        $type: "color"
      },
      "color-surface-2": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0902,
            0.102,
            0.098
          ],
          hex: "#171a19"
        },
        $type: "color"
      },
      "color-fill": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.1294,
            0.149,
            0.1412
          ],
          hex: "#212624"
        },
        $type: "color"
      },
      "color-fill-strong": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.1647,
            0.1843,
            0.1725
          ],
          hex: "#2a2f2c"
        },
        $type: "color"
      },
      "color-text": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.8745,
            0.8863,
            0.8627
          ],
          hex: "#dfe2dc"
        },
        $type: "color"
      },
      "color-text-secondary": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.749,
            0.7686,
            0.7451
          ],
          hex: "#bfc4be"
        },
        $type: "color"
      },
      "color-text-muted": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.5216,
            0.5451,
            0.5216
          ],
          hex: "#858b85"
        },
        $type: "color"
      },
      "edge-hi": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.2392,
            0.2588,
            0.2431
          ],
          hex: "#3d423e"
        },
        $type: "color"
      },
      "edge-lo": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.2392,
            0.2588,
            0.2431
          ],
          hex: "#3d423e"
        },
        $type: "color"
      },
      "edge-k": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.3333,
            0.3569,
            0.3373
          ],
          hex: "#555b56"
        },
        $type: "color"
      },
      "edge-hot": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.4235,
            0.451,
            0.4275
          ],
          hex: "#6c736d"
        },
        $type: "color"
      },
      "color-sel": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.8902,
            0.1255,
            0.1686
          ],
          hex: "#e3202b"
        },
        $type: "color"
      },
      "color-on-sel": {
        $value: {
          colorSpace: "srgb",
          components: [
            1,
            1,
            1
          ],
          hex: "#ffffff"
        },
        $type: "color"
      },
      "color-mark": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.4196,
            0.0706,
            0.0941
          ],
          hex: "#6b1218"
        },
        $type: "color"
      },
      "color-title": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.9255,
            0.9333,
            0.9176
          ],
          hex: "#eceeea"
        },
        $type: "color"
      },
      "color-title-text": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.051,
            0.0588,
            0.0549
          ],
          hex: "#0d0f0e"
        },
        $type: "color"
      },
      "color-title-dim": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.3333,
            0.3569,
            0.3373
          ],
          hex: "#555b56"
        },
        $type: "color"
      },
      "color-primary-a": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.051,
            0.0588,
            0.0549
          ],
          hex: "#0d0f0e"
        },
        $type: "color"
      },
      "color-primary-b": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.051,
            0.0588,
            0.0549
          ],
          hex: "#0d0f0e"
        },
        $type: "color"
      },
      "color-primary-text": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.9255,
            0.9333,
            0.9176
          ],
          hex: "#eceeea"
        },
        $type: "color"
      },
      "color-primary-edge": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.8902,
            0.1255,
            0.1686
          ],
          hex: "#e3202b"
        },
        $type: "color"
      },
      "primary-raise": {
        $value: "none",
        $extensions: {
          "com.pseudoyu.poi": {
            kind: "css"
          }
        }
      },
      press: {
        $value: "none",
        $extensions: {
          "com.pseudoyu.poi": {
            kind: "css"
          }
        }
      },
      "color-badge-text": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.051,
            0.0588,
            0.0549
          ],
          hex: "#0d0f0e"
        },
        $type: "color"
      },
      "color-caret": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.8902,
            0.1255,
            0.1686
          ],
          hex: "#e3202b"
        },
        $type: "color"
      },
      "color-link": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.6118,
            0.7216,
            0.8
          ],
          hex: "#9cb8cc"
        },
        $type: "color"
      },
      "color-danger": {
        $value: {
          colorSpace: "srgb",
          components: [
            1,
            0.2941,
            0.3098
          ],
          hex: "#ff4b4f"
        },
        $type: "color"
      },
      "color-ok": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.6627,
            0.7804,
            0.6706
          ],
          hex: "#a9c7ab"
        },
        $type: "color"
      },
      "color-warn": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.851,
            0.7412,
            0.3843
          ],
          hex: "#d9bd62"
        },
        $type: "color"
      },
      "color-term": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.051,
            0.0588,
            0.0549
          ],
          hex: "#0d0f0e"
        },
        $type: "color"
      },
      "color-term-text": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.8745,
            0.8863,
            0.8627
          ],
          hex: "#dfe2dc"
        },
        $type: "color"
      },
      "color-term-dim": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.4824,
            0.5098,
            0.4863
          ],
          hex: "#7b827c"
        },
        $type: "color"
      },
      "color-term-edge": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.2392,
            0.2588,
            0.2431
          ],
          hex: "#3d423e"
        },
        $type: "color"
      },
      "color-term-accent": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.9255,
            0.9333,
            0.9176
          ],
          hex: "#eceeea"
        },
        $type: "color"
      },
      "color-term-ok": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.6627,
            0.7804,
            0.6706
          ],
          hex: "#a9c7ab"
        },
        $type: "color"
      },
      "face-a": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0902,
            0.102,
            0.098
          ],
          hex: "#171a19"
        },
        $type: "color"
      },
      "face-b": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0902,
            0.102,
            0.098
          ],
          hex: "#171a19"
        },
        $type: "color"
      },
      "face-hover-a": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.1294,
            0.149,
            0.1412
          ],
          hex: "#212624"
        },
        $type: "color"
      },
      "face-hover-b": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.1294,
            0.149,
            0.1412
          ],
          hex: "#212624"
        },
        $type: "color"
      },
      "face-press": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.051,
            0.0588,
            0.0549
          ],
          hex: "#0d0f0e"
        },
        $type: "color"
      },
      "well-shade": {
        $value: "transparent",
        $extensions: {
          "com.pseudoyu.poi": {
            kind: "css"
          }
        }
      },
      raise: {
        $value: "inset 0 0 0 0 transparent",
        $extensions: {
          "com.pseudoyu.poi": {
            kind: "css"
          }
        }
      },
      well: {
        $value: "inset 0 0 0 0 transparent",
        $extensions: {
          "com.pseudoyu.poi": {
            kind: "css"
          }
        }
      },
      "well-edge": {
        $value: "var(--edge-lo)",
        $extensions: {
          "com.pseudoyu.poi": {
            kind: "css"
          }
        }
      },
      "groove-a": {
        $value: "var(--edge-lo)",
        $extensions: {
          "com.pseudoyu.poi": {
            kind: "css"
          }
        }
      },
      "groove-b": {
        $value: "transparent",
        $extensions: {
          "com.pseudoyu.poi": {
            kind: "css"
          }
        }
      },
      mark: {
        $value: {
          colorSpace: "srgb",
          components: [
            0.9255,
            0.9333,
            0.9176
          ],
          hex: "#eceeea"
        },
        $type: "color"
      },
      "mark-key": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.051,
            0.0588,
            0.0549
          ],
          hex: "#0d0f0e"
        },
        $type: "color"
      },
      "bar-bg": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.051,
            0.0588,
            0.0549
          ],
          hex: "#0d0f0e"
        },
        $type: "color"
      },
      "bar-text": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.8745,
            0.8863,
            0.8627
          ],
          hex: "#dfe2dc"
        },
        $type: "color"
      },
      "bar-dim": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.5216,
            0.5451,
            0.5216
          ],
          hex: "#858b85"
        },
        $type: "color"
      },
      "bar-line": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.2392,
            0.2588,
            0.2431
          ],
          hex: "#3d423e"
        },
        $type: "color"
      },
      "bar-brand": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.9255,
            0.9333,
            0.9176
          ],
          hex: "#eceeea"
        },
        $type: "color"
      },
      "bar-well": {
        $value: "var(--bar-line)",
        $extensions: {
          "com.pseudoyu.poi": {
            kind: "css"
          }
        }
      },
      "ime-bg": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.0902,
            0.102,
            0.098
          ],
          hex: "#171a19"
        },
        $type: "color"
      },
      "ime-edge": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.2392,
            0.2588,
            0.2431
          ],
          hex: "#3d423e"
        },
        $type: "color"
      },
      "ime-text": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.9255,
            0.9333,
            0.9176
          ],
          hex: "#eceeea"
        },
        $type: "color"
      },
      "ime-dim": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.5216,
            0.5451,
            0.5216
          ],
          hex: "#858b85"
        },
        $type: "color"
      },
      "ime-sel": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.8902,
            0.1255,
            0.1686
          ],
          hex: "#e3202b"
        },
        $type: "color"
      },
      "ime-on-sel": {
        $value: {
          colorSpace: "srgb",
          components: [
            1,
            1,
            1
          ],
          hex: "#ffffff"
        },
        $type: "color"
      },
      "ime-pre": {
        $value: {
          colorSpace: "srgb",
          components: [
            0.9255,
            0.9333,
            0.9176
          ],
          hex: "#eceeea"
        },
        $type: "color"
      }
    }
  }
};

// src/core/tokens.ts
var THEMES = ["machine", "samaritan"];
var DOCS = { machine: machine_default, samaritan: samaritan_default };
var EXT = "com.pseudoyu.poi";
function tokens(theme9) {
  return DOCS[theme9];
}
function meta(theme9) {
  const m = DOCS[theme9].$extensions[EXT];
  return { key: theme9, id: m.id, title: m.title, scheme: m.scheme, about: m.about };
}
function hexOf(value) {
  if (typeof value === "string") return value;
  const a = value.alpha;
  return a === void 0 ? value.hex : value.hex + Math.round(a * 255).toString(16).padStart(2, "0");
}
function resolve(theme9, path3) {
  let node = DOCS[theme9];
  for (const part of path3.split(".")) {
    node = node?.[part];
    if (node === void 0) throw new Error(`no token ${path3} in ${theme9}`);
  }
  const v = node.$value;
  if (typeof v === "string" && /^\{[^}]+\}$/.test(v)) return resolve(theme9, v.slice(1, -1));
  return v;
}
function palette(theme9, naming = {}) {
  const doc2 = DOCS[theme9], out2 = { ...meta(theme9), ...naming };
  for (const [k, v] of Object.entries(doc2.color)) {
    if (k.startsWith("$")) continue;
    if (v.$value !== void 0) {
      out2[k] = hexOf(v.$value);
      continue;
    }
    const group = {};
    for (const [kk, vv] of Object.entries(v)) if (!kk.startsWith("$")) group[kk] = hexOf(vv.$value);
    out2[k] = group;
  }
  for (const [path3, value] of Object.entries(doc2.$extensions[EXT].strings ?? {})) {
    const [g2, k] = path3.split(".");
    out2[g2] = { ...out2[g2] ?? {}, [k]: value };
    out2[g2] = Object.fromEntries([[k, value], ...Object.entries(out2[g2]).filter(([x]) => x !== k)]);
  }
  return out2;
}
var ROLES = ["bg", "bg-2", "line", "tx-3", "tx-2", "tx", "accent", "on-accent"];
function surfaces(theme9) {
  const out2 = {};
  for (const [s, roles] of Object.entries(DOCS[theme9].surface)) {
    out2[s] = {};
    for (const r2 of Object.keys(roles)) if (!r2.startsWith("$")) out2[s][r2] = hexOf(resolve(theme9, `surface.${s}.${r2}`));
  }
  return out2;
}
function ansi(theme9) {
  return Array.from({ length: 16 }, (_, i) => hexOf(resolve(theme9, `ansi.${i}`)));
}
function allColors(theme9) {
  const out2 = {};
  const walk = (node, path3) => {
    for (const [k, v] of Object.entries(node)) {
      if (k.startsWith("$") || typeof v !== "object" || v === null) continue;
      if (v.$value !== void 0) {
        const val2 = typeof v.$value === "string" && v.$value.startsWith("{") ? null : v.$value;
        if (val2 && typeof val2 === "object" && val2.hex) out2[[...path3, k].join(".")] = hexOf(val2).slice(0, 7);
      } else walk(v, [...path3, k]);
    }
  };
  walk(DOCS[theme9].color, ["color"]);
  for (const [look, group] of Object.entries(DOCS[theme9].web ?? {})) walk(group, ["web", look]);
  return out2;
}
function webVars(theme9, look) {
  const out2 = {};
  for (const [k, v] of Object.entries(DOCS[theme9].web?.[look] ?? {})) out2[k] = typeof v.$value === "string" ? v.$value : hexOf(v.$value);
  return out2;
}

// src/core/port.ts
var text = (path3, data, mode) => ({ path: path3, data, mode });

// src/ports/ghostty/gen.ts
function ansi16(p) {
  return [
    p.surface,
    p.red,
    p.green,
    p.yellow,
    p.blue,
    p.magenta,
    p.cyan,
    p.ink2,
    p.term_dim ?? p.dimmer,
    p.red_b,
    p.green_b,
    p.yellow_b,
    p.blue_b,
    p.magenta_b,
    p.cyan_b,
    p.ink
  ];
}
function windowAnsi(d) {
  const c2 = ["black", "red", "green", "yellow", "blue", "magenta", "cyan"].map((k) => d[k]);
  return [...c2, d.fg, d.dim, ...c2.slice(1), d.hi];
}
var palLines = (colors2) => colors2.map((c2, i) => `palette = ${i}=${c2}`).join("\n");
function theme({ p, params }) {
  const tail = params.tail ?? [];
  return `# POI ${p.title}: ${p.about}
# Generated by poi-theme from tokens/${p.key}.json. Colours only: font, opacity and padding stay yours.
cursor-style = block
cursor-color = ${p.accent}
cursor-text = ${p.key === "machine" ? p.on_accent : p.bg}
background = ${p.term_bg ?? p.bg}
foreground = ${p.term_fg}
selection-background = ${p.accent_dim}
selection-foreground = #ffffff
split-divider-color = ${p.accent_div}
${palLines(ansi16(p))}
${tail.map((l) => l.replaceAll("{key}", p.key) + "\n").join("")}`;
}
function windowTheme(p, kind) {
  const d = p[kind];
  const what = { data: "a data table, khaki on dark olive", log: "a log, dark text on bright green" }[kind];
  return `# POI ${p.title}: the ${kind} window, ${what}. Read it after the theme's own file, so what is set here wins:
#   ghostty --config-file=<this file> -e <command>
background = ${d.bg}
background-opacity = 1
foreground = ${d.fg}
cursor-color = ${d.fg}
cursor-text = ${d.bg}
selection-background = ${d.sel}
selection-foreground = ${d.hi}
${palLines(windowAnsi(d))}
# No glow here: it would bleed over the light background.
custom-shader =
# The window stays after the command ends, so a short command's output can still be read.
wait-after-command = true
`;
}
var GLOW = `// An optional Ghostty custom shader for the POI themes: a soft glow around bright text, the way text
// bleeds on an old phosphor screen. Turn it on with: custom-shader = <path to this file>
// 24 samples spread over a disc of about 6 pixels; only bright pixels add to the glow.
void mainImage(out vec4 fragColor, in vec2 fragCoord) {
    vec2 uv = fragCoord / iResolution.xy;
    vec4 base = texture(iChannel0, uv);
    vec3 glow = vec3(0.0);
    float total = 0.0;
    for (int i = 0; i < 24; i++) {
        float r = sqrt((float(i) + 0.5) / 24.0) * 6.0;
        float a = float(i) * 2.39996;
        vec3 c = texture(iChannel0, uv + vec2(cos(a), sin(a)) * r / iResolution.xy).rgb;
        float w = 1.0 - r / 7.0;
        glow += c * smoothstep(0.35, 0.9, dot(c, vec3(0.299, 0.587, 0.114))) * w;
        total += w;
    }
    fragColor = vec4(base.rgb + glow / total * 0.42, base.a);
}
`;
var gen = {
  id: "ghostty",
  // tail: extra config lines after the palette ({key} is the theme's key); fontFamilies: writes a font file
  params: { tail: [], fontFamilies: null },
  files(ctx) {
    const { p, params } = ctx;
    const out2 = [text(p.id, theme(ctx))];
    for (const kind of ["data", "log"]) if (p[kind]) out2.push(text(`${p.id}-${kind}`, windowTheme(p, kind)));
    out2.push(text("glow.glsl", GLOW));
    if (params.fontFamilies) out2.push(text("font", ['""', ...params.fontFamilies].map((f) => `font-family = ${f}
`).join("")));
    return out2;
  }
};

// src/ports/herdr/gen.ts
function theme2({ p }) {
  const h = p.herdr ?? {
    panel: p.panel,
    row: p.accent_row,
    chip: p.surface2,
    hover: p.accent_row,
    line: p.surface3,
    dim: p.dimmer,
    mute: p.mute
  };
  const under = h.panel === "reset" ? "the terminal's own background" : `a step above the terminal's ${p.bg}`;
  return `[theme]
# POI ${p.title} for herdr, the same palette as the terminal theme: ${p.about}
# "terminal" stays the base, so any token not listed below follows the terminal ANSI palette.
name = "terminal"

auto_switch = false
[theme.custom]
# Surfaces
panel_bg = "${h.panel}"       # tab bar, popups, modals    (${under})
sidebar_bg = "${h.panel}"     # sidebar
active_row_bg = "${h.row}"  # focused space / agent row
selection_bg = "${p.accent_dim}"   # navigate-mode cursor row   (Ghostty selection)
surface0 = "${h.chip}"       # unfocused tab chips
surface1 = "${h.hover}"       # hover / drag rows
surface_dim = "${h.line}"    # separators, scrollbar track
# Text
text = "${p.ink}"           # main text                  (ANSI bright white)
subtext0 = "${p.ink2}"       # dim labels                 (ANSI white)
overlay0 = "${h.dim}"       # muted text, unfocused pane borders (ANSI bright black)
overlay1 = "${h.mute}"       # secondary labels, scrollbar thumb
# Accents and agent states
accent = "${p.accent}"         # focused pane border, focused tab, key hints (cursor colour)
mauve = "${p.magenta_b}"          # branch names, resize mode  (ANSI bright magenta)
green = "${p.green_b}"          # idle                       (ANSI bright green)
yellow = "${p.yellow_b}"         # working                    (ANSI bright yellow)
red = "${p.red_b}"            # blocked                    (ANSI bright red)
blue = "${p.blue_b}"           # finished notification      (ANSI bright blue)
teal = "${p.cyan_b}"           # done / unseen              (ANSI bright cyan)
peach = "${p.warn}"          # interrupted / warning
`;
}
var gen2 = {
  id: "herdr",
  files(ctx) {
    return [text("herdr.toml", theme2(ctx))];
  }
};

// src/core/py.ts
function pyRound(x) {
  const f = Math.floor(x), d = x - f;
  if (d < 0.5) return f;
  if (d > 0.5) return f + 1;
  return f % 2 === 0 ? f : f + 1;
}
function pyFixed(x, n) {
  if (!Number.isFinite(x)) return String(x);
  const neg = x < 0 || Object.is(x, -0);
  const buf = new DataView(new ArrayBuffer(8));
  buf.setFloat64(0, Math.abs(x));
  const hi = buf.getUint32(0), lo = buf.getUint32(4);
  const exp = hi >>> 20 & 2047;
  let mant = BigInt(hi & 1048575) << 32n | BigInt(lo);
  let e;
  if (exp === 0) e = -1074;
  else {
    mant |= 1n << 52n;
    e = exp - 1075;
  }
  let num = mant * 10n ** BigInt(n), den = 1n;
  if (e >= 0) num <<= BigInt(e);
  else den <<= BigInt(-e);
  let q = num / den;
  const r2 = num % den;
  if (r2 * 2n > den || r2 * 2n === den && (q & 1n) === 1n) q += 1n;
  let s = q.toString();
  if (n > 0) {
    s = s.padStart(n + 1, "0");
    s = s.slice(0, -n) + "." + s.slice(-n);
  }
  return (neg ? "-" : "") + s;
}
function pyFloat(x) {
  if (Number.isInteger(x) && Math.abs(x) < 1e16) return x.toFixed(1);
  const s = String(x);
  return s.includes("e") ? s.replace(/e([+-])(\d)$/, "e$10$2") : s;
}
function jsonDumps(value, opt = {}) {
  const ascii = opt.ensureAscii !== false, indent = opt.indent;
  const str = (s) => {
    let out2 = JSON.stringify(s);
    if (ascii) out2 = out2.replace(/[\u007f-￿]/g, (c2) => "\\u" + c2.charCodeAt(0).toString(16).padStart(4, "0"));
    return out2;
  };
  const walk = (v, depth) => {
    if (v === null || v === void 0) return "null";
    if (v instanceof PyFloat) return pyFloat(v.value);
    if (typeof v === "string") return str(v);
    if (typeof v === "number") return Number.isInteger(v) ? String(v) : pyFloat(v);
    if (typeof v === "boolean") return v ? "true" : "false";
    const pad = indent === void 0 ? "" : "\n" + " ".repeat(indent * (depth + 1));
    const end = indent === void 0 ? "" : "\n" + " ".repeat(indent * depth);
    const sep = indent === void 0 ? ", " : ",";
    if (Array.isArray(v)) return v.length ? "[" + v.map((x) => pad + walk(x, depth + 1)).join(sep) + end + "]" : "[]";
    const keys = Object.keys(v);
    if (!keys.length) return "{}";
    return "{" + keys.map((k) => pad + str(k) + ": " + walk(v[k], depth + 1)).join(sep) + end + "}";
  };
  return walk(value, 0);
}
var PyFloat = class {
  value;
  constructor(value) {
    this.value = value;
  }
};
var pyFloatValue = (x) => new PyFloat(x);
function rgbToHls(r2, g2, b) {
  const maxc = Math.max(r2, g2, b), minc = Math.min(r2, g2, b);
  const sumc = maxc + minc, rangec = maxc - minc, l = sumc / 2;
  if (minc === maxc) return [0, l, 0];
  const s = l <= 0.5 ? rangec / sumc : rangec / (2 - maxc - minc);
  const rc2 = (maxc - r2) / rangec, gc = (maxc - g2) / rangec, bc = (maxc - b) / rangec;
  let h = r2 === maxc ? bc - gc : g2 === maxc ? 2 + rc2 - bc : 4 + gc - rc2;
  h = (h / 6 % 1 + 1) % 1;
  return [h, l, s];
}

// src/ports/claude-code/gen.ts
function theme3(p) {
  const a = p.claude_ansi;
  if (a) {
    const y = "ansi:yellowBright", w = "ansi:whiteBright", k = "ansi:blackBright";
    return jsonDumps({
      name: p.title,
      base: "dark-ansi",
      overrides: {
        text: w,
        inverseText: "ansi:black",
        inactive: k,
        inactiveShimmer: "ansi:white",
        subtle: k,
        promptBorder: "ansi:white",
        promptBorderShimmer: w,
        userMessageBackground: a.band,
        userMessageBackgroundHover: a.band2,
        composerSidebarBackground: a.band,
        selectionBg: a.band2,
        bashMessageBackgroundColor: a.band,
        bashBorder: y,
        permission: y,
        permissionShimmer: y,
        suggestion: "ansi:greenBright",
        remember: "ansi:blueBright",
        autoAccept: "ansi:magentaBright",
        autoAcceptShimmer: "ansi:magentaBright",
        skill: "ansi:cyanBright",
        merged: "ansi:magentaBright",
        effortUltra: "ansi:redBright",
        planMode: "ansi:cyanBright",
        background: "ansi:cyan",
        ide: "ansi:blueBright",
        claudeBlue_FOR_SYSTEM_SPINNER: y,
        claudeBlueShimmer_FOR_SYSTEM_SPINNER: y,
        success: "ansi:green",
        error: "ansi:redBright",
        warning: "ansi:yellow",
        warningShimmer: y,
        rate_limit_fill: y,
        rate_limit_empty: k,
        claude: y,
        claudeShimmer: w,
        clawd_body: y
        // spinner words and logo, red in the ANSI base
      }
    }, { indent: 2 }) + "\n";
  }
  return jsonDumps({
    name: p.title,
    base: "dark",
    overrides: {
      text: p.ink,
      inverseText: p.bg,
      inactive: p.mute,
      inactiveShimmer: p.ink2,
      subtle: p.faint2,
      promptBorder: p.frame,
      promptBorderShimmer: p.frame_hi,
      userMessageBackground: p.surface2,
      userMessageBackgroundHover: p.surface3,
      composerSidebarBackground: p.panel,
      selectionBg: p.accent_dim,
      bashMessageBackgroundColor: p.bash_bg,
      bashBorder: p.accent,
      permission: p.accent,
      permissionShimmer: p.accent_hi,
      suggestion: p.green_b,
      remember: p.blue_b,
      autoAccept: p.magenta_b,
      autoAcceptShimmer: p.mag_hi,
      skill: p.cyan_b,
      merged: p.magenta_b,
      effortUltra: p.red_b,
      planMode: p.cyan_b,
      background: p.cyan,
      ide: p.blue_b,
      claudeBlue_FOR_SYSTEM_SPINNER: p.accent,
      claudeBlueShimmer_FOR_SYSTEM_SPINNER: p.accent_hi,
      success: p.green,
      error: p.red_b,
      warning: p.warn,
      warningShimmer: p.warn_hi,
      rate_limit_fill: p.accent,
      rate_limit_empty: p.surface3
    }
  }, { indent: 2 }) + "\n";
}
var gen3 = {
  id: "claude-code",
  files({ p }) {
    return [text(`${p.id}.json`, theme3(p)), text("theme-name", `custom:${p.id}
`)];
  }
};

// src/ports/fzf/gen.ts
var gen4 = {
  id: "fzf",
  files({ p }) {
    return [text("colors", `--color=bg:-1,gutter:-1,bg+:${p.surface2},fg:${p.fg},fg+:${p.ink},hl:${p.accent},hl+:${p.accent},info:${p.dimmer},prompt:${p.accent},pointer:${p.accent},marker:${p.green_b},spinner:${p.accent},header:${p.dimmer},border:${p.faint}
`)];
  }
};

// src/ports/atuin/gen.ts
function theme4({ p }, name) {
  const rows = [
    ["AlertInfo", p.green_b],
    ["AlertWarn", p.warn],
    ["AlertError", p.red_b],
    ["Annotation", p.term_dim ?? p.comment],
    ["Guidance", p.ink2],
    ["Important", p.accent],
    ["Title", p.ink],
    ["Muted", p.term_dim ?? p.dimmer],
    ["SyntaxCommand", p.ink],
    ["SyntaxFlag", p.cyan_b],
    ["SyntaxString", p.warn],
    ["SyntaxVariable", p.magenta_b],
    ["SyntaxOperator", p.mute],
    ["SyntaxComment", p.term_dim ?? p.comment]
  ];
  const head = `# POI ${p.title} for atuin. Put it in ~/.config/atuin/themes as ${name}.toml and name it in
# atuin's config: [theme] name = "${name}"
[theme]
name = "${name}"

[colors]
`;
  return head + rows.map(([k, v]) => `${k} = "${v}"
`).join("");
}
var gen5 = {
  id: "atuin",
  // name: the theme's name inside the file, which atuin wants equal to the file's name; the theme's id when null
  params: { name: null },
  files(ctx) {
    const name = ctx.params.name ?? ctx.p.id;
    return [text(`${name}.toml`, theme4(ctx, name))];
  }
};

// src/ports/btop/gen.ts
var lines = (rows) => rows.map(([k, v]) => `theme[${k}]="${v}"
`).join("");
function theme5(p) {
  if (p.data) {
    const d = p.data;
    const rows2 = [
      ["main_bg", d.bg],
      ["main_fg", d.fg],
      ["title", d.hi],
      ["hi_fg", d.yellow],
      ["selected_bg", d.sel],
      ["selected_fg", d.hi],
      ["inactive_fg", d.dim],
      ["graph_text", d.fg],
      ["meter_bg", d.meter],
      ["proc_misc", d.cyan],
      ["cpu_box", d.dim],
      ["mem_box", d.dim],
      ["net_box", d.dim],
      ["proc_box", d.dim],
      ["div_line", d.line]
    ];
    const heat = [d.fg, d.yellow, d.red], flat = (c2) => [c2, c2, c2];
    const meters = [
      ["temp", heat],
      ["cpu", heat],
      ["free", flat(d.green)],
      ["cached", flat(d.blue)],
      ["available", flat(d.yellow)],
      ["used", heat],
      ["download", flat(d.blue)],
      ["upload", flat(d.magenta)],
      ["process", heat]
    ];
    for (const [k, [a, b, c2]] of meters) rows2.push([k + "_start", a], [k + "_mid", b], [k + "_end", c2]);
    return `# POI ${p.title} for btop: the data window's palette.
` + lines(rows2);
  }
  const lo = p.ink2, mid = p.key === "samaritan" ? p.warn : p.accent, hi = p.red_b;
  const rows = [
    ["main_bg", p.term_bg ?? p.bg],
    ["main_fg", p.fg],
    ["title", p.ink],
    ["hi_fg", p.accent],
    ["selected_bg", p.accent_dim],
    ["selected_fg", "#ffffff"],
    ["inactive_fg", p.dimmer],
    ["graph_text", p.ink2],
    ["meter_bg", p.surface3],
    ["proc_misc", p.cyan_b],
    ["cpu_box", p.mute],
    ["mem_box", p.mute],
    ["net_box", p.mute],
    ["proc_box", p.mute],
    ["div_line", p.faint],
    ["temp_start", lo],
    ["temp_mid", mid],
    ["temp_end", hi],
    ["cpu_start", lo],
    ["cpu_mid", mid],
    ["cpu_end", hi],
    ["free_start", p.green],
    ["free_mid", p.green_b],
    ["free_end", p.green_b],
    ["cached_start", p.blue],
    ["cached_mid", p.blue_b],
    ["cached_end", p.blue_b],
    ["available_start", p.yellow],
    ["available_mid", p.warn],
    ["available_end", p.warn],
    ["used_start", lo],
    ["used_mid", mid],
    ["used_end", hi],
    ["download_start", p.blue],
    ["download_mid", p.blue_b],
    ["download_end", p.blue_b],
    ["upload_start", p.magenta],
    ["upload_mid", p.magenta_b],
    ["upload_end", p.magenta_b],
    ["process_start", lo],
    ["process_mid", mid],
    ["process_end", hi]
  ];
  return `# POI ${p.title} for btop: the same palette as the terminal theme.
` + lines(rows);
}
var gen6 = {
  id: "btop",
  files({ p }) {
    return [text(`${p.id}.theme`, theme5(p))];
  }
};

// src/ports/fastfetch/gen.ts
var MODULES = [
  "Title",
  "Separator",
  "OS",
  "Host",
  "Kernel",
  "Uptime",
  "Packages",
  "Shell",
  "Display",
  "DE",
  "WM",
  "WMTheme",
  "Theme",
  "Icons",
  "Font",
  "Cursor",
  "Terminal",
  "TerminalFont",
  "CPU",
  "GPU",
  "Memory",
  "Swap",
  "Disk",
  "LocalIp",
  "Battery",
  "PowerAdapter",
  "Locale",
  "Break",
  "Colors"
];
var LOGO = [
  "$1\u250F\u2501\u2501         \u2501\u2501\u2513",
  "$1\u2503             \u2503",
  "",
  "       $2\u25CF",
  "",
  "$1\u2503             \u2503",
  "$1\u2517\u2501\u2501         \u2501\u2501\u251B"
];
function config({ p, params }, logo, lines2) {
  const first = p.key === "machine" ? "yellow" : "red";
  const what = lines2.join("\n") === LOGO.join("\n") ? "four corners around a point as the logo" : "a logo of its own";
  const source = String(params.logoPath).replaceAll("{key}", p.key).replaceAll("{id}", p.id).replaceAll("{file}", logo);
  const body = {
    $schema: "https://github.com/fastfetch-cli/fastfetch/raw/dev/doc/json_schema.json",
    logo: { type: "file", source, color: { "1": first, "2": "white" }, padding: { top: 1, right: 3 } },
    display: { color: { keys: first, title: "white" } },
    modules: MODULES
  };
  return `// POI ${p.title} for fastfetch: ${what}, keys in ${first}.
` + jsonDumps(body, { indent: 2 }) + "\n";
}
var gen7 = {
  id: "fastfetch",
  // logoPath: where the logo file will be on the computer, as the config names it
  //   ({file} is the logo's file name here, {id} the theme's id, {key} its key)
  // logo: the lines of the drawing, $1 and $2 opening its two colour slots; one list for every theme, or
  //   { <theme key>: lines } for a drawing per theme
  params: { logoPath: "~/.config/fastfetch/{file}", logo: LOGO },
  files(ctx) {
    const { p, params } = ctx, logo = `${p.id}-logo.txt`;
    const lines2 = Array.isArray(params.logo) ? params.logo : params.logo[p.key];
    return [text(`${p.id}.jsonc`, config(ctx, logo, lines2)), text(logo, lines2.map((l) => l + "\n").join(""))];
  }
};

// src/ports/starship/gen.ts
var LOOK = {
  machine: {
    note: "White frame and names, yellow for the \u327F and the prompt mark (yellow marks what is selected), red only\n# for a failed command.",
    at: "bright-yellow",
    ok: "bright-yellow",
    jobs: "yellow"
  },
  samaritan: {
    note: "White frame and names, red for the \u327F; the prompt mark is white and turns red after a failed command.",
    at: "bright-red",
    ok: "bright-white",
    jobs: "bright-black"
  }
};
function config2(p) {
  const { note, at, ok, jobs } = LOOK[p.key];
  return `# POI ${p.title} for Starship: a two-line prompt in the style of Kali Linux's zsh prompt:
#   \u250C\u2500\u2500(user\u327Fhost)-[~/path]
#   >#
# ${note}
# Use it as ~/.config/starship.toml, or point STARSHIP_CONFIG at this file.

add_newline = true
command_timeout = 10000

format = """
[\u250C\u2500\u2500](white)$python[\\\\(](white)$username[\u327F](bold ${at})$hostname[\\\\)-\\\\[](white)$directory[\\\\]](white)
$character"""

right_format = "$git_branch$status$jobs"

[python]
detect_extensions = []
detect_files = []
detect_folders = []
format = '[\\(\${virtualenv}\\)\u2500](white)'

[username]
show_always = true
style_user = "bold bright-white"
style_root = "bold bright-red"
format = "[$user]($style)"

[hostname]
ssh_only = false
format = "[$hostname](bold bright-white)"

[directory]
style = "bold"
format = "[$path]($style)[$read_only]($read_only_style)"
truncation_length = 5
truncate_to_repo = false
truncation_symbol = "\u2026/"

[character]
success_symbol = "[>#](bold ${ok})"
error_symbol = "[>#](bold bright-red)"
format = "$symbol "

[status]
disabled = false
format = " $status [\u2A2F](bold bright-red)"

[jobs]
number_threshold = 1
symbol_threshold = 1
format = " $number [\u2699](bold ${jobs})"

[git_branch]
format = "[$branch](bright-black)"
`;
}
var gen8 = {
  id: "starship",
  files({ p }) {
    return [text("starship.toml", config2(p))];
  }
};

// src/ports/zed/base.json
var base_default = {
  $schema: "https://zed.dev/schema/themes/v0.2.0.json",
  name: "Base",
  author: "pseudoyu",
  themes: [
    {
      name: "Base",
      appearance: "dark",
      style: {
        background: "#121316",
        "surface.background": "#121316",
        "elevated_surface.background": "#26282d",
        "panel.background": "#121316",
        "panel.focused_border": "#e0242b",
        "pane.focused_border": "#e0242b",
        "title_bar.background": "#121316",
        "title_bar.inactive_background": "#121316",
        "status_bar.background": "#121316",
        "toolbar.background": "#0b0c0e",
        "tab_bar.background": "#121316",
        "tab.inactive_background": "#121316",
        "tab.active_background": "#0b0c0e",
        border: "#26282d",
        "border.variant": "#1e2024",
        "border.focused": "#e0242b",
        "border.selected": "#7a0e18",
        "border.transparent": "#00000000",
        "border.disabled": "#26282d",
        "element.background": "#26282d",
        "element.hover": "#26282d",
        "element.active": "#7a0e18",
        "element.selected": "#7a0e18",
        "element.disabled": "#0b0c0e",
        "ghost_element.background": "#00000000",
        "ghost_element.hover": "#26282d",
        "ghost_element.active": "#7a0e18",
        "ghost_element.selected": "#7a0e18",
        "ghost_element.disabled": "#00000000",
        "drop_target.background": "#e0242b33",
        text: "#f2f2f2",
        "text.muted": "#bcbcbc",
        "text.placeholder": "#6c7079",
        "text.disabled": "#4a4d54",
        "text.accent": "#e0242b",
        icon: "#f2f2f2",
        "icon.muted": "#bcbcbc",
        "icon.placeholder": "#6c7079",
        "icon.disabled": "#4a4d54",
        "icon.accent": "#e0242b",
        "link_text.hover": "#88c3c5",
        "search.match_background": "#7a0e1866",
        "scrollbar.thumb.background": "#4a4d5480",
        "scrollbar.thumb.hover_background": "#6c7079",
        "scrollbar.thumb.border": "#00000000",
        "scrollbar.track.background": "#00000000",
        "scrollbar.track.border": "#00000000",
        "editor.background": "#0b0c0e",
        "editor.foreground": "#d4d4d4",
        "editor.gutter.background": "#0b0c0e",
        "editor.subheader.background": "#121316",
        "editor.active_line.background": "#1e2024",
        "editor.highlighted_line.background": "#26282d",
        "editor.line_number": "#4a4d54",
        "editor.active_line_number": "#e0242b",
        "editor.invisible": "#4a4d54",
        "editor.wrap_guide": "#26282d",
        "editor.active_wrap_guide": "#4a4d54",
        "editor.document_highlight.read_background": "#7a0e1826",
        "editor.document_highlight.write_background": "#7a0e1840",
        "terminal.background": "#0b0c0e",
        "terminal.foreground": "#d4d4d4",
        "terminal.bright_foreground": "#f2f2f2",
        "terminal.dim_foreground": "#8a8d94",
        "terminal.ansi.black": "#16171a",
        "terminal.ansi.red": "#c8102e",
        "terminal.ansi.green": "#6f9e72",
        "terminal.ansi.yellow": "#c9a43a",
        "terminal.ansi.blue": "#5276a8",
        "terminal.ansi.magenta": "#8c5f8f",
        "terminal.ansi.cyan": "#5e9ea0",
        "terminal.ansi.white": "#bcbcbc",
        "terminal.ansi.bright_black": "#4a4d54",
        "terminal.ansi.bright_red": "#ff2e3b",
        "terminal.ansi.bright_green": "#93c497",
        "terminal.ansi.bright_yellow": "#e6c35c",
        "terminal.ansi.bright_blue": "#7a9dd0",
        "terminal.ansi.bright_magenta": "#b385b5",
        "terminal.ansi.bright_cyan": "#88c3c5",
        "terminal.ansi.bright_white": "#f2f2f2",
        error: "#c8102e",
        "error.background": "#c8102e26",
        "error.border": "#c8102e",
        warning: "#d9822b",
        "warning.background": "#d9822b26",
        "warning.border": "#d9822b",
        success: "#6f9e72",
        "success.background": "#6f9e7226",
        "success.border": "#6f9e72",
        info: "#e0242b",
        "info.background": "#e0242b26",
        "info.border": "#e0242b",
        hint: "#88c3c5",
        "hint.background": "#88c3c51a",
        "hint.border": "#88c3c5",
        created: "#6f9e72",
        "created.background": "#6f9e7226",
        modified: "#d9822b",
        "modified.background": "#d9822b26",
        deleted: "#c8102e",
        "deleted.background": "#c8102e26",
        conflict: "#b385b5",
        "conflict.background": "#b385b526",
        renamed: "#7a0e18",
        ignored: "#6c7079",
        hidden: "#6c7079",
        unreachable: "#6c7079",
        predictive: "#6c7079",
        "terminal.ansi.dim_black": "#16171a",
        "terminal.ansi.dim_red": "#c8102e",
        "terminal.ansi.dim_green": "#6f9e72",
        "terminal.ansi.dim_yellow": "#c9a43a",
        "terminal.ansi.dim_blue": "#5276a8",
        "terminal.ansi.dim_magenta": "#8c5f8f",
        "terminal.ansi.dim_cyan": "#5e9ea0",
        "terminal.ansi.dim_white": "#bcbcbc",
        syntax: {
          keyword: {
            color: "#ff2e3b",
            font_style: null,
            font_weight: null
          },
          preproc: {
            color: "#b385b5",
            font_style: null,
            font_weight: null
          },
          tag: {
            color: "#ff2e3b",
            font_style: null,
            font_weight: null
          },
          function: {
            color: "#7a9dd0",
            font_style: null,
            font_weight: null
          },
          constructor: {
            color: "#88c3c5",
            font_style: null,
            font_weight: null
          },
          type: {
            color: "#88c3c5",
            font_style: null,
            font_weight: null
          },
          constant: {
            color: "#e6c35c",
            font_style: null,
            font_weight: null
          },
          enum: {
            color: "#88c3c5",
            font_style: null,
            font_weight: null
          },
          variant: {
            color: "#e6c35c",
            font_style: null,
            font_weight: null
          },
          attribute: {
            color: "#e6c35c",
            font_style: null,
            font_weight: null
          },
          label: {
            color: "#d9822b",
            font_style: null,
            font_weight: null
          },
          string: {
            color: "#93c497",
            font_style: null,
            font_weight: null
          },
          "string.special": {
            color: "#d9822b",
            font_style: null,
            font_weight: null
          },
          "string.special.symbol": {
            color: "#d9822b",
            font_style: null,
            font_weight: null
          },
          "string.escape": {
            color: "#d9822b",
            font_style: null,
            font_weight: null
          },
          "string.regex": {
            color: "#d9822b",
            font_style: null,
            font_weight: null
          },
          "text.literal": {
            color: "#93c497",
            font_style: null,
            font_weight: null
          },
          number: {
            color: "#e6c35c",
            font_style: null,
            font_weight: null
          },
          boolean: {
            color: "#e6c35c",
            font_style: null,
            font_weight: null
          },
          comment: {
            color: "#6c7079",
            font_style: null,
            font_weight: null
          },
          "comment.doc": {
            color: "#8a8d94",
            font_style: null,
            font_weight: null
          },
          variable: {
            color: "#d4d4d4",
            font_style: null,
            font_weight: null
          },
          "variable.special": {
            color: "#b385b5",
            font_style: null,
            font_weight: null
          },
          property: {
            color: "#d4d4d4",
            font_style: null,
            font_weight: null
          },
          operator: {
            color: "#bcbcbc",
            font_style: null,
            font_weight: null
          },
          primary: {
            color: "#d4d4d4",
            font_style: null,
            font_weight: null
          },
          embedded: {
            color: "#d4d4d4",
            font_style: null,
            font_weight: null
          },
          punctuation: {
            color: "#8a8d94",
            font_style: null,
            font_weight: null
          },
          "punctuation.bracket": {
            color: "#8a8d94",
            font_style: null,
            font_weight: null
          },
          "punctuation.delimiter": {
            color: "#8a8d94",
            font_style: null,
            font_weight: null
          },
          "punctuation.special": {
            color: "#d9822b",
            font_style: null,
            font_weight: null
          },
          "punctuation.list_marker": {
            color: "#e0242b",
            font_style: null,
            font_weight: null
          },
          title: {
            color: "#e0242b",
            font_style: null,
            font_weight: 700
          },
          emphasis: {
            color: "#f2f2f2",
            font_style: null,
            font_weight: null
          },
          "emphasis.strong": {
            color: "#f2f2f2",
            font_style: null,
            font_weight: 700
          },
          link_text: {
            color: "#7a9dd0",
            font_style: null,
            font_weight: null
          },
          link_uri: {
            color: "#7a9dd0",
            font_style: null,
            font_weight: null
          },
          hint: {
            color: "#6c7079",
            font_style: null,
            font_weight: null
          },
          predictive: {
            color: "#6c7079",
            font_style: null,
            font_weight: null
          }
        },
        players: [
          {
            cursor: "#e0242b",
            background: "#e0242b",
            selection: "#7a0e18b3"
          },
          {
            cursor: "#88c3c5",
            background: "#88c3c5",
            selection: "#5e9ea055"
          },
          {
            cursor: "#e6c35c",
            background: "#e6c35c",
            selection: "#c9a43a55"
          },
          {
            cursor: "#b385b5",
            background: "#b385b5",
            selection: "#8c5f8f55"
          }
        ]
      }
    }
  ]
};

// src/ports/zed/swap.ts
var BASE = {
  "#0b0c0e": "bg",
  "#0e0f12": "bg1",
  "#121316": "panel",
  "#16171a": "surface",
  "#1e2024": "surface2",
  "#26282d": "surface3",
  "#3a3c42": "faint",
  "#4a4d54": "faint2",
  "#6c7079": "comment",
  "#8a8d94": "mute",
  "#bcbcbc": "ink2",
  "#d4d4d4": "fg",
  "#e8e8e8": "ink",
  "#f2f2f2": "ink",
  "#7a0e18": "accent_dim",
  "#e0242b": "accent",
  "#c8102e": "red",
  "#ff2e3b": "red_b",
  "#ff5c64": "accent_hi",
  "#ff6b73": "accent_hi",
  "#6f9e72": "green",
  "#93c497": "green_b",
  "#c9a43a": "yellow",
  "#e6c35c": "warn",
  "#5276a8": "blue",
  "#7a9dd0": "blue_b",
  "#8c5f8f": "magenta",
  "#b385b5": "magenta_b",
  "#5e9ea0": "cyan",
  "#88c3c5": "cyan_b",
  "#d9822b": "special"
};
function swap(source, p) {
  return source.replace(/#[0-9a-fA-F]{6}(?:[0-9a-fA-F]{2})?\b/g, (m) => {
    const h = m.toLowerCase(), key2 = BASE[h.slice(0, 7)];
    return key2 ? p[key2] + h.slice(7) : m;
  });
}

// src/ports/zed/gen.ts
function theme6(p) {
  const d = JSON.parse(swap(JSON.stringify(base_default), p));
  d.name = p.title;
  const t2 = d.themes[0];
  t2.name = p.title;
  for (const k of ["keyword", "tag"]) t2.style.syntax[k].color = p.keyword;
  return jsonDumps(d, { indent: 2 }) + "\n";
}
var gen9 = {
  id: "zed",
  files({ p }) {
    return [text(`${p.id}.json`, theme6(p)), text("theme-name", p.title + "\n")];
  }
};

// src/ports/alma/base.json
var base_default2 = {
  name: "base",
  displayName: "Base",
  type: "dark",
  basedOn: "chadracula",
  base30: {
    white: "#d4d4d4",
    darker_black: "#0b0c0e",
    black: "#0e0f12",
    black2: "#121316",
    one_bg: "#16171a",
    one_bg2: "#1e2024",
    one_bg3: "#26282d",
    grey: "#3a3c42",
    grey_fg: "#4a4d54",
    grey_fg2: "#6c7079",
    light_grey: "#8a8d94",
    red: "#e0242b",
    baby_pink: "#ff2e3b",
    pink: "#ff5c64",
    line: "#1e2024",
    green: "#6f9e72",
    vibrant_green: "#93c497",
    blue: "#5276a8",
    nord_blue: "#7a9dd0",
    yellow: "#c9a43a",
    sun: "#e6c35c",
    purple: "#b385b5",
    dark_purple: "#8c5f8f",
    teal: "#5e9ea0",
    orange: "#d9822b",
    cyan: "#88c3c5",
    statusline_bg: "#121316",
    lightbg: "#1e2024",
    pmenu_bg: "#e0242b",
    folder_bg: "#7a9dd0"
  },
  base16: {
    base00: "#0e0f12",
    base01: "#16171a",
    base02: "#7a0e18",
    base03: "#4a4d54",
    base04: "#6c7079",
    base05: "#d4d4d4",
    base06: "#e8e8e8",
    base07: "#f2f2f2",
    base08: "#ff2e3b",
    base09: "#e6c35c",
    base0A: "#88c3c5",
    base0B: "#93c497",
    base0C: "#88c3c5",
    base0D: "#7a9dd0",
    base0E: "#ff2e3b",
    base0F: "#d9822b"
  }
};

// src/ports/alma/gen.ts
var compact = (o) => "{" + Object.entries(o).map(([k, v]) => jsonDumps(k) + ":" + jsonDumps(v)).join(",") + "}";
function dark(p) {
  const d = JSON.parse(swap(JSON.stringify(base_default2), p));
  d.name = p.id;
  d.displayName = p.title;
  d.base16.base0E = p.keyword;
  d.base30.pmenu_bg = p.accent;
  return [
    `{"name":${jsonDumps(d.name)},"displayName":${jsonDumps(d.displayName)},"type":"dark","basedOn":${jsonDumps(d.basedOn)},`,
    `"base30":${compact(d.base30)},`,
    `"base16":${compact(d.base16)}}`
  ].join("\n") + "\n";
}
function lightColors(p) {
  const k = p.classic, c2 = { ...k, ...p.alma ?? {} };
  return {
    // card is also the floating sidebar (the thread list): the window's own face
    background: c2.face,
    foreground: c2.tx,
    card: c2.face,
    cardForeground: c2.tx,
    popover: c2.field,
    popoverForeground: c2.tx,
    primary: c2.title,
    primaryForeground: c2.title_tx,
    secondary: c2.muted,
    secondaryForeground: c2.tx,
    muted: c2.muted,
    mutedForeground: c2.tx2,
    accent: p.accent,
    accentForeground: p.on_accent,
    error: c2.neg,
    destructive: c2.neg,
    destructiveForeground: "#ffffff",
    border: c2.lo,
    input: c2.lo,
    ring: c2.title,
    sidebar: c2.face2,
    sidebarForeground: c2.tx,
    sidebarPrimary: c2.title,
    sidebarPrimaryForeground: c2.title_tx,
    sidebarAccent: p.accent,
    sidebarAccentForeground: p.on_accent,
    sidebarBorder: c2.lo,
    sidebarRing: c2.title,
    chart1: k.link,
    chart2: k.pos,
    chart3: k.neg,
    chart4: k.neu,
    chart5: k.visited,
    chatUserBg: p.term_bg,
    chatUserForeground: p.term_fg,
    syntaxBg: c2.field,
    syntaxFg: c2.tx,
    syntaxComment: c2.tx2,
    syntaxVariable: c2.neg,
    syntaxConstant: c2.neu,
    syntaxString: c2.pos,
    syntaxRegex: c2.cyan,
    syntaxFunction: c2.link,
    syntaxKeyword: c2.visited,
    syntaxClass: c2.neu,
    syntaxTag: c2.neg,
    syntaxAttribute: c2.link,
    syntaxSelection: p.accent
  };
}
function plugin({ p, params }) {
  const manifest2 = {
    id: "poi-light",
    name: "POI Light",
    version: "1.3.0",
    description: String(params.pluginDescription).replaceAll("{title}", p.title),
    author: "pseudoyu",
    main: "main.js",
    engines: { alma: ">=0.4.0" },
    type: "theme",
    contributes: { themes: [{ id: "poi-light", label: "POI Light", type: "light", colors: lightColors(p) }] }
  };
  return [
    text("plugins/poi-light/manifest.json", jsonDumps(manifest2, { indent: 2 }) + "\n"),
    text("plugins/poi-light/main.js", "// Colours only: the theme is in manifest.json.\nexport async function activate() {\n  return { dispose() {} };\n}\n")
  ];
}
var gen10 = {
  id: "alma",
  // pluginDescription: the light plugin's description in its manifest ({title} is the theme's title)
  params: { pluginDescription: "{title}'s beige classic windows." },
  files(ctx) {
    const { p } = ctx;
    return [text(`${p.id}.json`, dark(p)), ...p.classic ? plugin(ctx) : []];
  }
};

// src/core/color.ts
function lum(hex) {
  const ch = (v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  const [r2, g2, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return 0.2126 * ch(r2) + 0.7152 * ch(g2) + 0.0722 * ch(b);
}
function contrast(a, b) {
  const [la, lb] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (la + 0.05) / (lb + 0.05);
}
function rgb(hex) {
  return [1, 3, 5].map((i) => String(parseInt(hex.slice(i, i + 2), 16))).join(",");
}
function rgbTriple(hex) {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
}
function bgr(hex) {
  return "0x" + (hex.slice(5, 7) + hex.slice(3, 5) + hex.slice(1, 3)).toUpperCase();
}
function distance(a, b) {
  const x = rgbTriple(a), y = rgbTriple(b);
  return (x[0] - y[0]) ** 2 + (x[1] - y[1]) ** 2 + (x[2] - y[2]) ** 2;
}
function normalizeHex(input) {
  let h = input.trim().toLowerCase();
  if (!/^#([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/.test(h)) return null;
  if (h.length === 4 || h.length === 5) h = "#" + [...h.slice(1)].map((c2) => c2 + c2).join("");
  return h.slice(0, 7);
}

// src/ports/chrome/gen.ts
function manifest(p) {
  return jsonDumps({
    manifest_version: 3,
    version: "1.0",
    name: p.title,
    description: `Chrome colours for the ${p.title} terminal and desktop theme.`,
    theme: { colors: {
      frame: rgbTriple(p.bg),
      frame_inactive: rgbTriple(p.panel),
      frame_incognito: rgbTriple(p.bg),
      toolbar: rgbTriple(p.panel),
      toolbar_text: rgbTriple(p.ink),
      toolbar_button_icon: rgbTriple(p.ink2),
      tab_text: rgbTriple(p.ink),
      tab_background_text: rgbTriple(p.mute),
      tab_background_text_inactive: rgbTriple(p.dimmer),
      bookmark_text: rgbTriple(p.ink2),
      omnibox_background: rgbTriple(p.bg),
      omnibox_text: rgbTriple(p.ink),
      ntp_background: rgbTriple(p.bg),
      ntp_text: rgbTriple(p.ink),
      ntp_link: rgbTriple(p.accent),
      button_background: rgbTriple(p.surface2)
    }, tints: { buttons: [-1, -1, -1] } }
  }, { indent: 2 }) + "\n";
}
var gen11 = {
  id: "chrome",
  files({ p }) {
    return [text("manifest.json", manifest(p))];
  }
};

// src/ports/telegram/night-palette.ts
var NIGHT = `
windowBg: #17212b;
windowFg: #f5f5f5;
windowBgOver: #232e3c;
windowBgRipple: #24303d;
windowFgOver: #e9ecf0;
windowSubTextFg: #708499;
windowSubTextFgOver: #7c90a4;
windowBoldFg: #e9e8e8;
windowBoldFgOver: #e9e9e9;
windowBgActive: #5288c1;
windowFgActive: #ffffff;
windowActiveTextFg: #6ab3f3;
windowShadowFg: #000000;
windowShadowFgFallback: #17212b;
shadowFg: #04080e56;
slideFadeOutBg: #0000003c;
slideFadeOutShadowFg: windowShadowFg;
imageBg: #000000;
imageBgTransparent: #ffffff;
activeButtonBg: #2f6ea5;
activeButtonBgOver: #3476ab;
activeButtonBgRipple: #3b7cb1;
activeButtonFg: #ffffff;
activeButtonFgOver: #ffffff;
activeButtonSecondaryFg: #9abfe7;
activeButtonSecondaryFgOver: activeButtonSecondaryFg;
activeLineFg: #6396cb;
activeLineFgError: #ef5959;
lightButtonBg: #17212b;
lightButtonBgOver: #1d2a39;
lightButtonBgRipple: #223143;
lightButtonFg: #6ab2f2;
lightButtonFgOver: lightButtonFg;
attentionButtonFg: #ec3942;
attentionButtonFgOver: #ec3942;
attentionButtonBgOver: #592a2a64;
attentionButtonBgRipple: #68323264;
outlineButtonBg: windowBg;
outlineButtonBgOver: #202b37;
outlineButtonOutlineFg: #3983c3;
outlineButtonBgRipple: #27323f;
menuBg: #17212b;
menuBgOver: #ffffff;
menuBgRipple: #1f2934;
menuIconFg: #6c7883;
menuIconFgOver: #dcdcdc;
menuSubmenuArrowFg: #637c95;
menuFgDisabled: #3d4e5c;
menuSeparatorFg: #232f39;
scrollBarBg: #ffffff53;
scrollBarBgOver: #ffffff7a;
scrollBg: #ffffff1a;
scrollBgOver: #ffffff2c;
smallCloseIconFg: #55616c;
smallCloseIconFgOver: #a3a3a3;
radialFg: windowFgActive;
radialBg: #00000056;
placeholderFg: #6d7883;
placeholderFgActive: #4f5b67;
inputBorderFg: #313c49;
filterInputBorderFg: #242f3d;
filterInputInactiveBg: #242f3d;
checkboxFg: #4f6276;
sliderBgInactive: #364554;
sliderBgActive: #4a81bc;
tooltipBg: #16222d;
tooltipFg: #d4e0ea;
tooltipBorderFg: #16222d;
titleShadow: #00000000;
titleBg: #1f2936;
titleBgActive: #242f3d;
titleButtonBg: titleBg;
titleButtonFg: #576673;
titleButtonBgOver: #25303e;
titleButtonFgOver: #e0e0e0;
titleButtonBgActive: #242f3d;
titleButtonFgActive: titleButtonFg;
titleButtonBgActiveOver: #2c3847;
titleButtonFgActiveOver: titleButtonFgOver;
titleButtonCloseBg: titleButtonBg;
titleButtonCloseFg: titleButtonFg;
titleButtonCloseBgOver: #e92539;
titleButtonCloseFgOver: windowFgActive;
titleButtonCloseBgActive: #242f3d;
titleButtonCloseFgActive: titleButtonCloseFg;
titleButtonCloseBgActiveOver: #e92539;
titleButtonCloseFgActiveOver: titleButtonCloseFgOver;
titleFg: #6a7680;
titleFgActive: #91a3b3;
trayCounterBg: #f23c34;
trayCounterBgMute: #888888;
trayCounterFg: #ffffff;
trayCounterBgMacInvert: #ffffff;
trayCounterFgMacInvert: #ffffff01;
layerBg: #0000007f;
cancelIconFg: #737e87;
cancelIconFgOver: #dcdcdc;
boxBg: #17212b;
boxTextFg: windowFg;
boxTextFgGood: #5598db;
boxTextFgError: #dc3d3d;
boxTitleFg: #ebebeb;
boxSearchBg: #17212b;
boxTitleAdditionalFg: #6d7f8f;
boxTitleCloseFg: cancelIconFg;
boxTitleCloseFgOver: cancelIconFgOver;
membersAboutLimitFg: #677a8b;
contactsBg: #17212b;
contactsBgOver: #1f2c39;
contactsNameFg: boxTextFg;
contactsStatusFg: #677a8b;
contactsStatusFgOver: #677a8b;
contactsStatusFgOnline: #559be0;
photoCropFadeBg: layerBg;
photoCropPointFg: #ffffff7f;
callArrowFg: #49a2f0;
callArrowMissedFg: #ed5050;
introBg: windowBg;
introTitleFg: #eeeeee;
introDescriptionFg: #72879b;
introErrorFg: #e94040;
introCoverTopBg: #124a82;
introCoverBottomBg: #23659f;
introCoverIconsFg: #3b7cbd;
introCoverPlaneTrace: #3870a8;
introCoverPlaneInner: #ced9e2;
introCoverPlaneOuter: #97a9b5;
introCoverPlaneTop: #ffffff;
dialogsMenuIconFg: menuIconFg;
dialogsMenuIconFgOver: menuIconFgOver;
dialogsBg: windowBg;
dialogsNameFg: #f5f5f5;
dialogsChatIconFg: dialogsNameFg;
dialogsDateFg: #8696a8;
dialogsTextFg: #7f91a4;
dialogsTextFgService: #73b9f5;
dialogsDraftFg: #ff525d;
dialogsVerifiedIconBg: #6ab3f3;
dialogsVerifiedIconFg: #17212b;
dialogsSendingIconFg: #647d96;
dialogsSentIconFg: #72bcfd;
dialogsUnreadBg: #4082bc;
dialogsUnreadBgMuted: #3e546a;
dialogsUnreadFg: #ffffff;
dialogsBgOver: #202b36;
dialogsOnlineBadgeFg: #63b6ff;
dialogsNameFgOver: windowBoldFgOver;
dialogsChatIconFgOver: dialogsNameFgOver;
dialogsDateFgOver: #8495a9;
dialogsTextFgOver: #91a3b5;
dialogsTextFgServiceOver: #73b9f5;
dialogsDraftFgOver: dialogsDraftFg;
dialogsVerifiedIconBgOver: #6ab3f3;
dialogsVerifiedIconFgOver: dialogsVerifiedIconFg;
dialogsSendingIconFgOver: dialogsSendingIconFg;
dialogsSentIconFgOver: #72bcfd;
dialogsUnreadBgOver: #4082bc;
dialogsUnreadBgMutedOver: #4d5762;
dialogsUnreadFgOver: dialogsUnreadFg;
dialogsBgActive: #2b5278;
dialogsNameFgActive: windowFgActive;
dialogsChatIconFgActive: dialogsNameFgActive;
dialogsDateFgActive: windowFgActive;
dialogsTextFgActive: windowFgActive;
dialogsTextFgServiceActive: dialogsTextFgActive;
dialogsDraftFgActive: #a9caf0;
dialogsVerifiedIconBgActive: dialogsTextFgActive;
dialogsVerifiedIconFgActive: dialogsBgActive;
dialogsSendingIconFgActive: #ffffff99;
dialogsSentIconFgActive: dialogsTextFgActive;
dialogsUnreadBgActive: dialogsTextFgActive;
dialogsUnreadBgMutedActive: #7aa3ca;
dialogsUnreadFgActive: #2a5378;
dialogsOnlineBadgeFgActive: #ffffff;
dialogsRippleBg: #25313d;
dialogsRippleBgActive: #315a80;
dialogsForwardBg: dialogsBgActive;
dialogsForwardFg: dialogsNameFgActive;
searchedBarBg: #202b38;
searchedBarFg: #8c98a4;
topBarBg: #17212b;
emojiPanBg: windowBg;
emojiPanCategories: #17212b;
emojiPanHeaderFg: #7c8d9e;
emojiPanHeaderBg: #fffffff2;
stickerPanDeleteBg: #000000cc;
stickerPanDeleteFg: windowFgActive;
stickerPreviewBg: #000000b0;
historyTextInFg: windowFg;
historyTextInFgSelected: #ffffff;
historyTextOutFg: #e4ecf2;
historyTextOutFgSelected: #ffffff;
historyLinkInFg: #70baf5;
historyLinkInFgSelected: #aadcff;
historyLinkOutFg: #83caff;
historyLinkOutFgSelected: #aadcff;
historyFileNameInFg: historyTextInFg;
historyFileNameInFgSelected: #ffffff;
historyFileNameOutFg: historyTextOutFg;
historyFileNameOutFgSelected: #ffffff;
historyOutIconFg: #6bbfff;
historyOutIconFgSelected: #ffffff;
historyIconFgInverted: #ffffffe5;
historySendingOutIconFg: #70a4d2;
historySendingInIconFg: #76838b;
historySendingInvertedIconFg: #ffffffc8;
historyCallArrowInFg: #5093d6;
historyCallArrowInFgSelected: #ffffff;
historyCallArrowMissedInFg: callArrowMissedFg;
historyCallArrowMissedInFgSelected: #ffffff;
historyCallArrowOutFg: #ffffff;
historyCallArrowOutFgSelected: #ffffff;
historyUnreadBarBg: #182433;
historyUnreadBarBorder: #03080d00;
historyUnreadBarFg: #ffffff;
historyForwardChooseBg: #0000004c;
historyForwardChooseFg: windowFgActive;
historyPeer1NameFg: #fb6169;
historyPeer1NameFgSelected: #ffffff;
historyPeer1UserpicBg: #ff845e;
historyPeer2NameFg: #85de85;
historyPeer2NameFgSelected: #ffffff;
historyPeer2UserpicBg: #9ad164;
historyPeer3NameFg: #f3bc5c;
historyPeer3NameFgSelected: #ffffff;
historyPeer3UserpicBg: #e5ca77;
historyPeer4NameFg: #65bdf3;
historyPeer4NameFgSelected: #ffffff;
historyPeer4UserpicBg: #5caffa;
historyPeer5NameFg: #b48bf2;
historyPeer5NameFgSelected: #ffffff;
historyPeer5UserpicBg: #b694f9;
historyPeer6NameFg: #ff5694;
historyPeer6NameFgSelected: #ffffff;
historyPeer6UserpicBg: #ff8aac;
historyPeer7NameFg: #62d4e3;
historyPeer7NameFgSelected: #ffffff;
historyPeer7UserpicBg: #5bcbe3;
historyPeer8NameFg: #faa357;
historyPeer8NameFgSelected: #ffffff;
historyPeer8UserpicBg: #febb5b;
historyPeerUserpicFg: windowFgActive;
historyPeer1UserpicBg2: #d45246;
historyPeer2UserpicBg2: #46ba43;
historyPeer3UserpicBg2: #e5ca77;
historyPeer4UserpicBg2: #408acf;
historyPeer5UserpicBg2: #6c61df;
historyPeer6UserpicBg2: #d95574;
historyPeer7UserpicBg2: #359ad4;
historyPeer8UserpicBg2: #f68136;
historyPeerSavedMessagesBg2: historyPeer4UserpicBg2;
historyScrollBarBg: #7f84897a;
historyScrollBarBgOver: #64686cbc;
historyScrollBg: #565a5e4c;
historyScrollBgOver: #5a5d616b;
msgInBg: #182533;
msgInBgSelected: #2e70a5;
msgOutBg: #2b5278;
msgOutBgSelected: #2e70a5;
msgSelectOverlay: #3585d44c;
msgStickerOverlay: #3585d47f;
msgInServiceFg: #71bafa;
msgInServiceFgSelected: #ffffff;
msgOutServiceFg: #90caff;
msgOutServiceFgSelected: #ffffff;
msgInShadow: #748ea200;
msgInShadowSelected: #538ebb00;
msgOutShadow: #00000000;
msgOutShadowSelected: #366ea600;
msgInDateFg: #6d7f8f;
msgInDateFgSelected: #ffffff;
msgOutDateFg: #7da8d3;
msgOutDateFgSelected: #ffffff;
msgServiceFg: windowFgActive;
msgServiceBg: #213040d5;
msgServiceBgSelected: #2e7ab4;
msgInReplyBarColor: #429bdb;
msgInReplyBarSelColor: #ffffff;
msgOutReplyBarColor: #65b9f4;
msgOutReplyBarSelColor: #ffffff;
msgImgReplyBarColor: msgServiceFg;
msgInMonoFg: #5a8cb7;
msgOutMonoFg: #aed1f3;
msgInMonoFgSelected: #a3cdf7;
msgOutMonoFgSelected: #a3cdf7;
msgDateImgFg: #fffffff2;
msgDateImgBg: #00000054;
msgDateImgBgOver: #00000074;
msgDateImgBgSelected: #204f7887;
msgFileThumbLinkInFg: lightButtonFg;
msgFileThumbLinkInFgSelected: #ffffff;
msgFileThumbLinkOutFg: #6c9ecf;
msgFileThumbLinkOutFgSelected: #ffffff;
msgFileInBg: #3f96d0;
msgFileInBgOver: #489ed7;
msgFileInBgSelected: #6ab4f4;
msgFileOutBg: #4c9ce2;
msgFileOutBgOver: #54a4e9;
msgFileOutBgSelected: #58abf3;
msgFile1Bg: #3e7eba;
msgFile1BgDark: #24679e;
msgFile1BgOver: #1d5e93;
msgFile1BgSelected: #ffffff;
msgFile2Bg: #3ea34a;
msgFile2BgDark: #298835;
msgFile2BgOver: #1b7725;
msgFile2BgSelected: #1b7725;
msgFile3Bg: #d6454c;
msgFile3BgDark: #bf333a;
msgFile3BgOver: #b2282f;
msgFile3BgSelected: #b2282f;
msgFile4Bg: #d99546;
msgFile4BgDark: #c17d39;
msgFile4BgOver: #ac6b29;
msgFile4BgSelected: #ac6b29;
historyFileInIconFg: #ffffff;
historyFileInIconFgSelected: #ffffff;
historyFileInRadialFg: #ffffff;
historyFileInRadialFgSelected: historyFileInIconFgSelected;
historyFileOutIconFg: #ffffff;
historyFileOutIconFgSelected: #ffffff;
historyFileOutRadialFg: #ffffff;
historyFileOutRadialFgSelected: #ffffff;
historyFileThumbIconFg: #efefef;
historyFileThumbIconFgSelected: #ffffff;
historyFileThumbRadialFg: historyFileThumbIconFg;
historyFileThumbRadialFgSelected: #ffffff;
historyVideoMessageProgressFg: historyFileThumbIconFg;
msgWaveformInActive: #549cd7;
msgWaveformInActiveSelected: #ffffff;
msgWaveformInInactive: #3a4d61;
msgWaveformInInactiveSelected: #6fa5d4;
msgWaveformOutActive: #62b2fd;
msgWaveformOutActiveSelected: #ffffff;
msgWaveformOutInactive: #4b7fb3;
msgWaveformOutInactiveSelected: #6fa5d4;
msgBotKbOverBgAdd: #80b1db0f;
msgBotKbIconFg: msgServiceFg;
msgBotKbRippleBg: #92c0e50b;
mediaInFg: msgInDateFg;
mediaInFgSelected: msgInDateFgSelected;
mediaOutFg: msgOutDateFg;
mediaOutFgSelected: msgOutDateFgSelected;
youtubePlayIconBg: #e83131c8;
youtubePlayIconFg: windowFgActive;
videoPlayIconBg: #0000007f;
videoPlayIconFg: #ffffff;
toastBg: #000000b2;
toastFg: windowFgActive;
reportSpamBg: #363c42;
reportSpamFg: windowFg;
historyToDownBg: #1d2b3a;
historyToDownBgOver: #243446;
historyToDownBgRipple: #2b3c4f;
historyToDownFg: #adb4ba;
historyToDownFgOver: menuIconFgOver;
historyToDownShadow: #00000040;
historyComposeAreaBg: #17212b;
historyComposeAreaFg: historyTextInFg;
historyComposeAreaFgService: msgInDateFg;
historyComposeIconFg: menuIconFg;
historyComposeIconFgOver: menuIconFgOver;
historySendIconFg: windowBgActive;
historySendIconFgOver: windowBgActive;
historyPinnedBg: #1b2734;
historyReplyBg: historyComposeAreaBg;
historyReplyIconFg: windowBgActive;
historyReplyCancelFg: cancelIconFg;
historyReplyCancelFgOver: cancelIconFgOver;
historyComposeButtonBg: historyComposeAreaBg;
historyComposeButtonBgOver: #1c2835;
historyComposeButtonBgRipple: #222f3e;
overviewCheckBg: #00000040;
overviewCheckFg: #ffffff;
overviewCheckFgActive: #ffffff;
overviewPhotoSelectOverlay: #3fa2e333;
profileStatusFgOver: #677a8b;
profileVerifiedCheckBg: windowBgActive;
profileVerifiedCheckFg: #ffffff;
profileAdminStartFg: #62a9e6;
notificationsBoxMonitorFg: windowFg;
notificationsBoxScreenBg: dialogsBgActive;
notificationSampleUserpicFg: windowBgActive;
notificationSampleCloseFg: #d7d7d7;
notificationSampleTextFg: #d7d7d7;
notificationSampleNameFg: #939393;
changePhoneSimcardFrom: notificationSampleTextFg;
changePhoneSimcardTo: notificationSampleNameFg;
mainMenuBg: windowBg;
mainMenuCoverBg: #276899;
mainMenuCoverFg: windowFgActive;
mainMenuCloudFg: activeButtonFg;
mainMenuCloudBg: #185680;
mediaPlayerBg: windowBg;
mediaPlayerActiveFg: windowBgActive;
mediaPlayerInactiveFg: sliderBgInactive;
mediaPlayerDisabledFg: #9dd1ef;
mediaviewFileBg: windowBg;
mediaviewFileNameFg: windowFg;
mediaviewFileSizeFg: windowSubTextFg;
mediaviewFileRedCornerFg: #d55959;
mediaviewFileYellowCornerFg: #e8a659;
mediaviewFileGreenCornerFg: #49a957;
mediaviewFileBlueCornerFg: #599dcf;
mediaviewFileExtFg: activeButtonFg;
mediaviewMenuBg: #383838;
mediaviewMenuBgOver: #505050;
mediaviewMenuBgRipple: #676767;
mediaviewMenuFg: windowFgActive;
mediaviewBg: #222222eb;
mediaviewVideoBg: imageBg;
mediaviewControlBg: #0000003c;
mediaviewControlFg: windowFgActive;
mediaviewCaptionBg: #11111180;
mediaviewCaptionFg: mediaviewControlFg;
mediaviewTextLinkFg: #70baf5;
mediaviewSaveMsgBg: toastBg;
mediaviewSaveMsgFg: toastFg;
mediaviewPlaybackActive: #c7c7c7;
mediaviewPlaybackInactive: #252525;
mediaviewPlaybackActiveOver: #ffffff;
mediaviewPlaybackInactiveOver: #474747;
mediaviewPlaybackProgressFg: #ffffffc7;
mediaviewPlaybackIconFg: mediaviewPlaybackActive;
mediaviewPlaybackIconFgOver: mediaviewPlaybackActiveOver;
mediaviewTransparentBg: #ffffff;
mediaviewTransparentFg: #cccccc;
notificationBg: windowBg;
callBg: #14191ff5;
callNameFg: #ffffff;
callFingerprintBg: #00000066;
callStatusFg: #aaabac;
callIconFg: #ffffff;
callAnswerBg: #488fc9;
callAnswerRipple: #4286c2;
callAnswerBgOuter: #3f95eb26;
callHangupBg: #cc4646;
callHangupRipple: #ca4141;
callCancelBg: #ffffff;
callCancelFg: #536271;
callCancelRipple: #435363;
callMuteRipple: #ffffff12;
callBarBg: #366693;
callBarMuteRipple: #4b7dab;
callBarBgMuted: #35495d;
callBarUnmuteRipple: #435b73;
callBarFg: dialogsNameFgActive;
importantTooltipBg: toastBg;
importantTooltipFg: toastFg;
importantTooltipFgLink: #65b6fc;
filterInputActiveBg: #242f3d;
botKbBg: #242f3d;
botKbDownBg: #2d3a49;
emojiIconFg: #6c7883;
emojiIconFgActive: #51a0e5;
overviewCheckBorder: #e4eaef;
sideBarBg: #0e1621;
sideBarBgActive: #25303e;
sideBarBgRipple: #1e2733;
sideBarTextFg: #768c9e;
sideBarTextFgActive: #64b9fa;
sideBarIconFg: #768c9e;
sideBarIconFgActive: #5eb5f7;
sideBarBadgeBg: #5eb5f7;
sideBarBadgeBgMuted: #768c9e;
statisticsChartInactive: #313d4cc8;
statisticsChartActive: #526679d8;
`;

// src/ports/telegram/pack.ts
var CRC = new Uint32Array(256).map((_, n) => {
  let c2 = n;
  for (let k = 0; k < 8; k++) c2 = c2 & 1 ? 3988292384 ^ c2 >>> 1 : c2 >>> 1;
  return c2 >>> 0;
});
function crc32(data) {
  let c2 = 4294967295;
  for (const b of data) c2 = CRC[(c2 ^ b) & 255] ^ c2 >>> 8;
  return (c2 ^ 4294967295) >>> 0;
}
function adler32(data) {
  let a = 1, b = 0;
  for (const v of data) {
    a = (a + v) % 65521;
    b = (b + a) % 65521;
  }
  return (b << 16 | a) >>> 0;
}
function concat(parts) {
  const out2 = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) {
    out2.set(p, at);
    at += p.length;
  }
  return out2;
}
var le16 = (v) => [v & 255, v >>> 8 & 255];
var le32 = (v) => [v & 255, v >>> 8 & 255, v >>> 16 & 255, v >>> 24 & 255];
var be32 = (v) => [v >>> 24 & 255, v >>> 16 & 255, v >>> 8 & 255, v & 255];
function zlibStored(data) {
  const parts = [new Uint8Array([120, 1])];
  let at = 0;
  do {
    const n = Math.min(65535, data.length - at), last = at + n >= data.length;
    parts.push(new Uint8Array([last ? 1 : 0, ...le16(n), ...le16(~n & 65535)]), data.subarray(at, at + n));
    at += n;
  } while (at < data.length);
  parts.push(new Uint8Array(be32(adler32(data))));
  return concat(parts);
}
function png(w, h, colour) {
  const chunk = (tag, data) => {
    const body = concat([new TextEncoder().encode(tag), data]);
    return concat([new Uint8Array(be32(data.length)), body, new Uint8Array(be32(crc32(body)))]);
  };
  const px = [1, 3, 5].map((i) => parseInt(colour.slice(i, i + 2), 16));
  const row2 = new Uint8Array(1 + 3 * w);
  for (let x = 0; x < w; x++) row2.set(px, 1 + 3 * x);
  const raw = new Uint8Array(row2.length * h);
  for (let y = 0; y < h; y++) raw.set(row2, y * row2.length);
  return concat([
    new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", new Uint8Array([...be32(w), ...be32(h), 8, 2, 0, 0, 0])),
    chunk("IDAT", zlibStored(raw)),
    chunk("IEND", new Uint8Array(0))
  ]);
}
function zip(members) {
  const DATE = 1 << 5 | 1, TIME = 0, MODE = 420 << 16 >>> 0;
  const locals = [], central = [];
  let offset = 0;
  for (const m of members) {
    const name = new TextEncoder().encode(m.name), crc = crc32(m.data), size = m.data.length;
    const fields = [...le16(20), ...le16(0), ...le16(0), ...le16(TIME), ...le16(DATE), ...le32(crc), ...le32(size), ...le32(size), ...le16(name.length), ...le16(0)];
    const local = concat([new Uint8Array([80, 75, 3, 4, ...fields]), name, m.data]);
    central.push(concat([new Uint8Array([
      80,
      75,
      1,
      2,
      ...le16(3 << 8 | 20),
      ...fields,
      ...le16(0),
      ...le16(0),
      ...le16(0),
      ...le32(MODE),
      ...le32(offset)
    ]), name]));
    locals.push(local);
    offset += local.length;
  }
  const dir = concat(central), n = members.length;
  const end = new Uint8Array([
    80,
    75,
    5,
    6,
    ...le16(0),
    ...le16(0),
    ...le16(n),
    ...le16(n),
    ...le32(dir.length),
    ...le32(offset),
    ...le16(0)
  ]);
  return concat([...locals, dir, end]);
}

// src/ports/telegram/gen.ts
var KEEP = ["historyPeer", "msgFile1", "msgFile2", "msgFile3", "msgFile4", "mediaviewFile", "youtubePlayIconBg"];
var BLACK = "#000000";
var channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
function mix(a, b, t2) {
  const x = channels(a), y = channels(b);
  return "#" + x.map((v, i) => pyRound(v * (1 - t2) + y[i] * t2).toString(16).padStart(2, "0")).join("");
}
function ramp(stops, x) {
  for (let i = 0; i + 1 < stops.length; i++) {
    const [x0, c0] = stops[i], [x1, c1] = stops[i + 1];
    if (x <= x1) return mix(c0, c1, Math.max(0, (x - x0) / (x1 - x0)));
  }
  return stops[stops.length - 1][1];
}
function telegramPalette(p) {
  const rows = {};
  for (const line of NIGHT.split("\n")) {
    const m = /^(\w+): ([^;]+);/.exec(line);
    if (m) rows[m[1]] = m[2];
  }
  const flat = (k) => rows[k].startsWith("#") ? rows[k] : flat(rows[k]);
  const a = p.accent, on = p.on_accent, ink = p.ink, bg = p.bg;
  const textA = contrast(a, bg) >= 7 ? a : p.accent_hi;
  const neutral = [
    [0, BLACK],
    [0.09, bg],
    [0.13, p.panel],
    [0.15, p.surface],
    [0.17, p.surface2],
    [0.2, mix(p.surface2, p.surface3, 0.5)],
    [0.23, p.surface3],
    [0.29, mix(p.surface3, p.faint, 0.5)],
    [0.33, p.faint],
    [0.37, p.faint2],
    [0.41, p.dimmer],
    [0.47, p.comment],
    [0.52, p.mute],
    [0.66, mix(p.mute, p.ink2, 0.5)],
    [0.8, p.ink2],
    [0.9, p.fg],
    [1, ink]
  ];
  const blue = [
    [0, BLACK],
    [0.1, BLACK],
    [0.29, p.accent_dim],
    [0.46, mix(p.accent_dim, a, 0.3)],
    [0.49, a],
    [0.6, textA],
    [0.72, textA],
    [0.83, mix(textA, ink, 0.5)],
    [0.92, ink],
    [1, ink]
  ];
  const place = (k) => {
    const v = flat(k).toLowerCase();
    const c2 = v.slice(0, 7), alpha = v.slice(7);
    if (KEEP.some((name) => k.startsWith(name))) return v;
    const [r2, g2, b] = channels(c2).map((x) => x / 255);
    const [h0, l, s] = rgbToHls(r2, g2, b), h = h0 * 360;
    if (s < 0.12 || 190 <= h && h <= 230 && s <= 0.45 && l < 0.75) return ramp(neutral, l) + alpha;
    if (190 <= h && h <= 230) return ramp(blue, l) + alpha;
    if ((h <= 12 || h >= 345) && s >= 0.3) return (l < 0.5 ? p.red : p.red_b) + alpha;
    if (90 <= h && h <= 150) return (l < 0.5 ? p.green : p.green_b) + alpha;
    return v;
  };
  const out2 = {};
  for (const k of Object.keys(rows)) out2[k] = place(k);
  const darkOn = lum(on) < 0.5;
  const over = darkOn ? mix(a, ink, 0.15) : mix(a, BLACK, 0.12);
  const press = darkOn ? mix(a, on, 0.15) : mix(a, BLACK, 0.22);
  const softOn = mix(on, a, darkOn ? 0.3 : 0.12);
  const muted = darkOn ? p.mute : p.faint2;
  Object.assign(out2, {
    // the accent as a fill, with the text that goes on it
    windowBgActive: a,
    windowFgActive: on,
    windowActiveTextFg: textA,
    activeButtonBg: a,
    activeButtonBgOver: over,
    activeButtonBgRipple: press,
    activeButtonFg: on,
    activeButtonFgOver: on,
    activeButtonSecondaryFg: softOn,
    activeButtonSecondaryFgOver: softOn,
    // the open chat's row in the list: the selection colour, as in the desktop's lists
    dialogsBgActive: a,
    dialogsRippleBgActive: press,
    dialogsForwardBg: a,
    dialogsForwardFg: on,
    dialogsNameFgActive: on,
    dialogsChatIconFgActive: on,
    dialogsDateFgActive: on,
    dialogsTextFgActive: on,
    dialogsTextFgServiceActive: on,
    dialogsDraftFgActive: on,
    dialogsVerifiedIconBgActive: on,
    dialogsVerifiedIconFgActive: a,
    dialogsSendingIconFgActive: on + "99",
    dialogsSentIconFgActive: on,
    dialogsOnlineBadgeFgActive: on,
    dialogsUnreadBgActive: on,
    dialogsUnreadBgMutedActive: softOn,
    dialogsUnreadFgActive: a,
    // badges and counters
    dialogsUnreadBg: a,
    dialogsUnreadBgOver: a,
    dialogsUnreadFg: on,
    dialogsUnreadFgOver: on,
    dialogsUnreadBgMuted: muted,
    dialogsUnreadBgMutedOver: muted,
    sideBarBadgeBg: a,
    sideBarBadgeBgMuted: muted,
    sideBarBadgeFg: on,
    trayCounterBg: a,
    trayCounterFg: on,
    profileVerifiedCheckBg: a,
    profileVerifiedCheckFg: on,
    // others' messages a step above the lists, own messages a tint, a selected message the dark accent;
    // all keep light text
    msgInBg: p.surface2,
    msgOutBg: mix(p.accent_row, p.accent_dim, 0.35),
    msgInBgSelected: p.accent_dim,
    msgOutBgSelected: p.accent_dim,
    msgServiceBgSelected: p.accent_dim,
    notificationsBoxScreenBg: p.accent_dim,
    // file circles
    msgFileInBg: a,
    msgFileInBgOver: over,
    msgFileInBgSelected: over,
    msgFileOutBg: a,
    msgFileOutBgOver: over,
    msgFileOutBgSelected: over,
    historyFileInIconFg: on,
    historyFileInIconFgSelected: on,
    historyFileInRadialFg: on,
    historyFileInRadialFgSelected: on,
    historyFileOutIconFg: on,
    historyFileOutIconFgSelected: on,
    historyFileOutRadialFg: on,
    historyFileOutRadialFgSelected: on,
    // calls: the bar is the accent, answering is green
    callBarBg: a,
    callBarFg: on,
    callBarMuteRipple: press,
    callAnswerBg: p.green,
    callAnswerRipple: p.green_b,
    callAnswerBgOuter: p.green + "26",
    // quiet surfaces where the night theme has a blue block or (menu hover) plain white
    mainMenuCoverBg: p.surface2,
    mainMenuCoverFg: ink,
    mainMenuCloudBg: p.surface3,
    menuBgOver: p.surface2,
    titleButtonCloseBgOver: p.red,
    titleButtonCloseBgActiveOver: p.red
  });
  return out2;
}
function colorsFile({ p, params }) {
  const head = params.header;
  return head.map((l) => "// " + l.replaceAll("{title}", p.title).replaceAll("{about}", p.about) + "\n").join("") + Object.entries(telegramPalette(p)).map(([k, v]) => `${k}: ${v};
`).join("");
}
var gen12 = {
  id: "telegram",
  // header: the comment lines the palette opens with ({title} and {about} are the theme's)
  params: { header: ["POI {title} for Telegram Desktop: {about}", "Recoloured from Telegram Desktop's night palette."] },
  files(ctx) {
    const { p } = ctx;
    const data = zip([
      { name: "colors.tdesktop-theme", data: new TextEncoder().encode(colorsFile(ctx)) },
      { name: "background.png", data: png(1, 1, p.bg) }
    ]);
    return [{ path: `${p.id}.tdesktop-theme`, data }];
  }
};

// src/ports/gens-terminal.ts
var LIST = [gen2, gen3, gen4, gen5, gen6, gen7, gen8, gen9, gen10, gen11, gen12];

// src/ports/kde-colors/gen.ts
function mix2(a, b, t2) {
  const ch = (i) => pyRound(parseInt(a.slice(i, i + 2), 16) * (1 - t2) + parseInt(b.slice(i, i + 2), 16) * t2);
  return "#" + [1, 3, 5].map((i) => ch(i).toString(16).padStart(2, "0")).join("");
}
function selection(p, alt, focus, hover) {
  return [
    ["BackgroundAlternate", alt],
    ["BackgroundNormal", p.accent],
    ["DecorationFocus", focus],
    ["DecorationHover", hover],
    ["ForegroundActive", p.on_accent],
    ["ForegroundInactive", p.sel_inactive],
    ["ForegroundLink", p.sel_link],
    ["ForegroundNegative", p.sel_neg],
    ["ForegroundNeutral", p.sel_neu],
    ["ForegroundNormal", p.on_accent],
    ["ForegroundPositive", p.sel_pos],
    ["ForegroundVisited", p.sel_vis]
  ];
}
function darkGroups(p) {
  const grp = (bg, alt, fg) => [
    ["BackgroundAlternate", alt],
    ["BackgroundNormal", bg],
    ["DecorationFocus", p.accent],
    ["DecorationHover", p.hover],
    ["ForegroundActive", p.accent],
    ["ForegroundInactive", p.mute],
    ["ForegroundLink", p.blue_b],
    ["ForegroundNegative", p.red_b],
    ["ForegroundNeutral", p.warn],
    ["ForegroundNormal", fg],
    ["ForegroundPositive", p.green_b],
    ["ForegroundVisited", p.magenta_b]
  ];
  return [
    ["Colors:Button", grp(p.surface2, p.surface3, p.ink)],
    ["Colors:Complementary", grp(p.bg, p.panel, p.ink)],
    ["Colors:Header", grp(p.bg, p.panel, p.ink)],
    ["Colors:Header][Inactive", grp(p.panel, p.surface, p.ink2)],
    ["Colors:Selection", selection(p, p.accent_dim, p.accent, p.hover)],
    ["Colors:Tooltip", grp(p.surface, p.panel, p.ink)],
    ["Colors:View", grp(p.bg, p.bg1, p.ink)],
    ["Colors:Window", grp(p.panel, p.surface, p.ink)]
  ];
}
function scheme(p, effects, groups2, contrast2, wm) {
  const out2 = [...effects];
  for (const [name, rows] of groups2) out2.push(`[${name}]`, ...rows.map(([k, v]) => `${k}=${rgb(v)}`), "");
  out2.push(
    "[General]",
    `ColorScheme=${p.scheme}`,
    `Name=${p.title}`,
    "shadeSortColumn=true",
    "",
    "[KDE]",
    `contrast=${contrast2}`,
    "",
    "[WM]",
    ...wm.map(([k, v]) => `${k}=${rgb(v)}`),
    ""
  );
  return out2.join("\n");
}
function colorScheme(p) {
  return scheme(
    p,
    [
      "[ColorEffects:Disabled]",
      "Color=56,56,56",
      "ColorAmount=0",
      "ColorEffect=0",
      "ContrastAmount=0.65",
      "ContrastEffect=1",
      "IntensityAmount=0.1",
      "IntensityEffect=2",
      "",
      "[ColorEffects:Inactive]",
      "ChangeSelectionColor=true",
      "Color=112,111,110",
      "ColorAmount=0.025",
      "ColorEffect=2",
      "ContrastAmount=0.1",
      "ContrastEffect=2",
      "Enable=false",
      "IntensityAmount=0",
      "IntensityEffect=0",
      ""
    ],
    darkGroups(p),
    2,
    [
      ["activeBackground", p.bg],
      ["activeBlend", p.ink],
      ["activeForeground", p.ink],
      ["inactiveBackground", p.panel],
      ["inactiveBlend", p.mute],
      ["inactiveForeground", p.mute]
    ]
  );
}
function classicScheme(p) {
  const c2 = p.classic;
  const grp = (bg, alt, fg) => [
    ["BackgroundAlternate", alt],
    ["BackgroundNormal", bg],
    ["DecorationFocus", c2.title],
    ["DecorationHover", c2.hover],
    ["ForegroundActive", c2.link],
    ["ForegroundInactive", c2.tx2],
    ["ForegroundLink", c2.link],
    ["ForegroundNegative", c2.neg],
    ["ForegroundNeutral", c2.neu],
    ["ForegroundNormal", fg],
    ["ForegroundPositive", c2.pos],
    ["ForegroundVisited", c2.visited]
  ];
  const dark3 = Object.fromEntries(darkGroups(p));
  return scheme(p, [
    "[ColorEffects:Disabled]",
    "Color=56,56,56",
    "ColorAmount=0",
    "ColorEffect=0",
    "ContrastAmount=0.55",
    "ContrastEffect=1",
    "IntensityAmount=0",
    "IntensityEffect=0",
    "",
    "[ColorEffects:Inactive]",
    "ChangeSelectionColor=false",
    "Enable=false",
    ""
  ], [
    ["Colors:Button", grp(c2.face, c2.face2, c2.tx)],
    ["Colors:Complementary", dark3["Colors:Complementary"]],
    ["Colors:Header", grp(c2.face, c2.face2, c2.tx)],
    ["Colors:Header][Inactive", grp(c2.face, c2.face2, c2.tx2)],
    ["Colors:Selection", selection(p, mix2(p.accent, c2.face, 0.5), c2.title, c2.hover)],
    ["Colors:Tooltip", grp(c2.field, c2.face, c2.tx)],
    ["Colors:View", grp(c2.field, c2.field2, c2.tx)],
    ["Colors:Window", grp(c2.face, c2.face2, c2.tx)]
  ], 4, [
    ["activeBackground", c2.title],
    ["activeBlend", c2.title_tx],
    ["activeForeground", c2.title_tx],
    ["inactiveBackground", c2.title_off],
    ["inactiveBlend", c2.title_off_tx],
    ["inactiveForeground", c2.title_off_tx]
  ]);
}
var gen13 = {
  id: "kde-colors",
  files: ({ p }) => [text(`${p.scheme}.colors`, p.classic ? classicScheme(p) : colorScheme(p))]
};

// src/ports/kde-plasma-theme/svg.ts
var val = (n) => typeof n === "number" ? n : n.value;
var isFloat = (n) => typeof n !== "number";
var show = (x, float) => float ? pyFloat(x) : String(x);
function bevel(p) {
  return { hi: p.faint2, hi2: mix2(p.surface2, p.faint, 0.5), lo: "#000000", face: p.surface2 };
}
function ring(x, y, w, h, tl, br) {
  return [[x, y, w, 1, tl], [x, y, 1, h, tl], [x, y + h - 1, w, 1, br], [x + w - 1, y, 1, h, br]];
}
function span(origin, at, len2, tile, size) {
  const lo = origin + val(at), hi = origin + val(at) + val(len2);
  const [a, af] = tile > lo ? [tile, false] : [lo, isFloat(at)];
  const [b, bf] = tile + size < hi ? [tile + size, false] : [hi, isFloat(at) || isFloat(len2)];
  return b > a ? [show(a, af), show(b - a, af || bf)] : null;
}
function nine(prefix, shapes, ox = 0, oy = 0, T2 = 6, C = 32) {
  const out2 = [];
  for (const [rn, ty, th] of [["top", oy, T2], ["", oy + T2, C], ["bottom", oy + T2 + C, T2]]) {
    for (const [cn, tx, tw] of [["left", ox, T2], ["", ox + T2, C], ["right", ox + T2 + C, T2]]) {
      let body = `<rect x="${tx}" y="${ty}" width="${tw}" height="${th}" fill="#000000" fill-opacity="0"/>`;
      for (const [x, y, w, h, attr] of shapes) {
        const sx = span(ox, x, w, tx, tw), sy = span(oy, y, h, ty, th);
        if (sx && sy) body += `<rect x="${sx[0]}" y="${sy[0]}" width="${sx[1]}" height="${sy[1]}" ${attr}/>`;
      }
      out2.push(`<g id="${prefix ? prefix + "-" : ""}${rn + cn || "center"}">${body}</g>`);
    }
  }
  return out2;
}
function hints(prefix, x, y, top, bottom, left, right) {
  const pre = prefix ? prefix + "-" : "";
  return [
    `<rect id="${pre}hint-top-margin" x="${x}" y="${y}" width="2" height="${top}" fill="#ff00ff"/>`,
    `<rect id="${pre}hint-bottom-margin" x="${x + 4}" y="${y}" width="2" height="${bottom}" fill="#ff00ff"/>`,
    `<rect id="${pre}hint-left-margin" x="${x + 8}" y="${y}" width="${left}" height="2" fill="#ff00ff"/>`,
    `<rect id="${pre}hint-right-margin" x="${x + 8}" y="${y + 4}" width="${right}" height="2" fill="#ff00ff"/>`
  ];
}
function svgDoc(p, w, h, parts) {
  const style = `.ColorScheme-Text{color:${p.ink};}.ColorScheme-Background{color:${p.panel};}.ColorScheme-Highlight{color:${p.accent};}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<defs><style id="current-color-scheme" type="text/css">${style}</style></defs>
` + parts.join("\n") + "\n</svg>\n";
}

// src/ports/kde-plasma-theme/gen.ts
var INK = 'class="ColorScheme-Text" fill="currentColor"';
var HL = 'class="ColorScheme-Highlight" fill="currentColor"';
var BG = 'class="ColorScheme-Background" fill="currentColor"';
var fill = (hex) => `fill="${hex}"`;
function frameSvg(p, kind) {
  const T2 = 6, C = 32, S2 = 2 * T2 + C, bv = bevel(p), K = fill(bv.lo);
  let shapes;
  if (kind === "popup") {
    shapes = [[0, 0, S2, S2, BG], ...ring(0, 0, S2, S2, K, K), ...ring(1, 1, S2 - 2, S2 - 2, fill(bv.hi), K)];
    for (const [x, y] of [[0, 0], [S2 - T2, 0], [0, S2 - 2], [S2 - T2, S2 - 2]]) shapes.push([x, y, T2, 2, INK]);
    for (const [x, y] of [[0, 0], [S2 - 2, 0], [0, S2 - T2], [S2 - 2, S2 - T2]]) shapes.push([x, y, 2, T2, INK]);
  } else {
    shapes = [[0, 0, S2, S2, fill(bv.face)], ...ring(0, 0, S2, S2, K, K), ...ring(1, 1, S2 - 2, S2 - 2, fill(bv.hi2), fill(bv.hi2))];
  }
  const parts = nine("", shapes, 0, 0, T2, C);
  const mx = 60;
  for (const [tid, x, y, w, h] of [
    ["topleft", 0, 0, T2, T2],
    ["top", T2, 0, C, T2],
    ["topright", T2 + C, 0, T2, T2],
    ["left", 0, T2, T2, C],
    ["center", T2, T2, C, C],
    ["right", T2 + C, T2, T2, C],
    ["bottomleft", 0, T2 + C, T2, T2],
    ["bottom", T2, T2 + C, C, T2],
    ["bottomright", T2 + C, T2 + C, T2, T2]
  ])
    parts.push(`<rect id="mask-${tid}" x="${mx + x}" y="${y}" width="${w}" height="${h}" fill="#000000"/>`);
  for (const [side, x, y] of [["top", 20, 50], ["bottom", 26, 50], ["left", 32, 50], ["right", 38, 50]]) {
    parts.push(`<rect id="hint-${side}-margin" x="${x}" y="${y}" width="4" height="4" fill="#ff00ff"/>`);
    const [w, h] = side === "top" || side === "bottom" ? [4, 8] : [8, 4];
    parts.push(`<rect id="thick-hint-${side}-margin" x="${x + 40}" y="${y}" width="${w}" height="${h}" fill="#800080"/>`);
  }
  parts.push(`<rect id="thick-center" x="110" y="50" width="${C}" height="${C}" ${kind === "popup" ? BG : fill(bv.face)}/>`);
  parts.push('<rect id="hint-tile-center" x="0" y="50" width="5" height="5" fill="#ff6600"/>');
  return svgDoc(p, 157, 90, parts);
}
function headingSvg(p) {
  const S2 = 44, bv = bevel(p), face = fill(bv.face), K = fill(bv.lo), hi22 = fill(bv.hi2);
  const parts = nine("header", [[0, 0, S2, S2, face], [0, 0, S2, 1, hi22], [0, S2 - 1, S2, 1, K]]);
  parts.push(...nine("footer", [[0, 0, S2, S2, face], [0, 0, S2, 1, K], [0, 1, S2, 1, hi22]], S2 + 10));
  parts.push(...hints("", 0, S2 + 10, 4, 4, 6, 6));
  return svgDoc(p, 2 * S2 + 10, S2 + 20, parts);
}
function buttonSvg(p) {
  const S2 = 44, bv = bevel(p), K = fill(bv.lo);
  const up = [[0, 0, S2, S2, fill(bv.face)], ...ring(0, 0, S2, S2, fill(bv.hi), K)];
  const down = [[0, 0, S2, S2, fill(p.bg1)], ...ring(0, 0, S2, S2, K, fill(bv.hi2))];
  const over = ring(0, 0, S2, S2, fill(p.mute), fill(p.mute)), focus = ring(0, 0, S2, S2, HL, HL);
  const states = [
    ["normal", up],
    ["pressed", down],
    ["hover", over],
    ["focus", focus],
    ["shadow", []],
    ["toolbutton-hover", up],
    ["toolbutton-pressed", down],
    ["toolbutton-focus", focus],
    ["mask-normal", [[0, 0, S2, S2, K]]]
  ];
  const parts = [];
  states.forEach(([name, shapes], i) => {
    parts.push(...nine(name, shapes, 0, i * (S2 + 6)));
    if (!name.startsWith("mask")) parts.push(...hints(name, S2 + 10, i * (S2 + 6), 6, 6, 6, 6));
  });
  return svgDoc(p, S2 + 30, states.length * (S2 + 6), parts);
}
function lineeditSvg(p) {
  const S2 = 44, bv = bevel(p);
  const states = [
    ["base", [[0, 0, S2, S2, fill(p.bg)], ...ring(0, 0, S2, S2, fill(bv.lo), fill(bv.hi2))]],
    ["hover", ring(0, 0, S2, S2, fill(p.mute), fill(p.mute))],
    ["focus", ring(0, 0, S2, S2, HL, HL)],
    ["focusframe", ring(0, 0, S2, S2, HL, HL)]
  ];
  const parts = ['<rect id="hint-focus-over-base" x="0" y="-10" width="4" height="4" fill="#00ff00"/>'];
  states.forEach(([name, shapes], i) => parts.push(...nine(name, shapes, 0, i * (S2 + 6)), ...hints(name, S2 + 10, i * (S2 + 6), 6, 6, 6, 6)));
  return svgDoc(p, S2 + 30, states.length * (S2 + 6), parts);
}
function viewitemSvg(p) {
  const S2 = 44;
  const picked = (strength) => {
    const shapes = [[0, 0, S2, S2, `${HL} fill-opacity="${strength}"`], ...ring(0, 0, S2, S2, HL, HL)];
    for (const [x, y] of [[0, 0], [S2 - 6, 0], [0, S2 - 2], [S2 - 6, S2 - 2]]) shapes.push([x, y, 6, 2, HL]);
    for (const [x, y] of [[0, 0], [S2 - 2, 0], [0, S2 - 6], [S2 - 2, S2 - 6]]) shapes.push([x, y, 2, 6, HL]);
    return shapes;
  };
  const states = [
    ["normal", []],
    ["hover", [[0, 0, S2, S2, INK + ' fill-opacity="0.06"'], ...ring(0, 0, S2, S2, fill(p.mute), fill(p.mute))]],
    ["selected", picked(0.14)],
    ["selected+hover", picked(0.22)]
  ];
  const parts = [];
  states.forEach(([name, shapes], i) => parts.push(...nine(name, shapes, 0, i * (S2 + 6)), ...hints(name, S2 + 10, i * (S2 + 6), 4, 4, 6, 6)));
  return svgDoc(p, S2 + 30, states.length * (S2 + 6), parts);
}
function tasksSvg(p) {
  const T2 = 14, C = 20, IN = 4, ARM2 = 7, BI = 2, S2 = 2 * T2 + C, bv = bevel(p);
  const TH = pyFloatValue(1.5), far = pyFloatValue(S2 - IN - 1.5);
  const K = fill(bv.lo), parts = [];
  const frame = (prefix, oy, look) => {
    const shapes = [];
    if (look.raised) shapes.push(
      [2, 2, S2 - 4, S2 - 4, fill(bv.face)],
      ...ring(2, 2, S2 - 4, S2 - 4, K, K),
      ...ring(3, 3, S2 - 6, S2 - 6, fill(bv.hi), fill(p.bg1))
    );
    if (look.well) shapes.push(
      [2, 2, S2 - 4, S2 - 4, fill(p.bg)],
      ...ring(2, 2, S2 - 4, S2 - 4, fill(bv.lo), fill(bv.hi2)),
      ...ring(3, 3, S2 - 6, S2 - 6, fill(p.bg1), fill(p.bg))
    );
    if (look.fill) shapes.push([0, 0, S2, S2, look.fill]);
    if (look.block) shapes.push([BI, BI, S2 - 2 * BI, S2 - 2 * BI, look.block]);
    if (look.brackets) for (const left of [true, false]) for (const top of [true, false]) {
      const [hx, vx] = left ? [IN, IN] : [S2 - IN - ARM2, far];
      const [hy, vy] = top ? [IN, IN] : [far, S2 - IN - ARM2];
      shapes.push([hx, hy, ARM2, TH, look.brackets], [vx, vy, TH, ARM2, look.brackets]);
    }
    if (look.lamp) shapes.push([2, 2, 4, 4, look.lamp]);
    parts.push(...nine(prefix, shapes, 0, oy, T2, C));
    ["top", "bottom", "left", "right"].forEach((side, i) => parts.push(`<rect id="${prefix}-hint-${side}-margin" x="${60 + i * 6}" y="${oy}" width="4" height="4" fill="#ff00ff"/>`));
  };
  const H = S2 + 6;
  const run2 = INK + ' opacity="0.8"', dim = INK + ' opacity="0.35"', over = INK + ' opacity="0.9"';
  let states;
  if (p.classic) {
    const att = HL + ' opacity="0.2"';
    states = [
      ["normal", { raised: true }],
      ["focus", { well: true, brackets: HL }],
      ["hover", { raised: true, brackets: over }],
      ["attention", { raised: true, fill: att }],
      ["minimized", { raised: true }],
      ["progress", { raised: true, fill: HL + ' opacity="0.25"' }],
      ["launcher-hover", { raised: true }],
      ["normal-hover", { raised: true, brackets: over }],
      ["focus-hover", { well: true, brackets: HL, fill: INK + ' opacity="0.06"' }],
      ["minimized-hover", { raised: true, brackets: over }],
      ["attention-hover", { raised: true, fill: att, brackets: HL }]
    ];
  } else {
    const white = fill(p.on_accent);
    const focus = p.key === "samaritan" ? { block: HL, lamp: white } : { well: true, lamp: HL, brackets: HL };
    const focusHover = p.key === "samaritan" ? { block: HL, lamp: white, brackets: INK } : { well: true, lamp: HL, brackets: HL, fill: INK + ' opacity="0.06"' };
    states = [
      ["normal", { lamp: run2 }],
      ["focus", focus],
      ["hover", { brackets: over }],
      ["attention", { fill: HL + ' opacity="0.16"', lamp: HL }],
      ["minimized", { lamp: dim }],
      ["progress", { fill: HL + ' opacity="0.25"' }],
      ["launcher-hover", { brackets: over }],
      ["normal-hover", { lamp: run2, brackets: over }],
      ["focus-hover", focusHover],
      ["minimized-hover", { lamp: dim, brackets: over }],
      ["attention-hover", { fill: HL + ' opacity="0.16"', lamp: HL, brackets: HL }]
    ];
  }
  states.forEach(([name, look], n) => frame(name, n * H, look));
  return svgDoc(p, 90, states.length * H, parts);
}
var gen14 = {
  id: "kde-plasma-theme",
  files({ p }) {
    const out2 = [text("metadata.json", jsonDumps({
      KPlugin: {
        Authors: [{ Name: "pseudoyu" }],
        Category: "",
        Description: `${p.title}: square frames drawn as raised panels, corner brackets on popups; everything else is Breeze`,
        EnabledByDefault: true,
        Id: p.id,
        License: "GPL-3.0+",
        Name: p.title,
        Version: "1.0.0"
      },
      "X-Plasma-API": "5.0"
    }, { indent: 4 }) + "\n")];
    out2.push(text("plasmarc", "[Settings]\nFallbackTheme=default\n[ContrastEffect]\nenabled=false\n[AdaptativeTransparency]\nenabled=false\n[BlurBehindEffect]\nenabled=false\n"));
    if (p.classic) out2.push(text("colors", colorScheme(p)));
    const popup = frameSvg(p, "popup"), panel = frameSvg(p, "panel");
    for (const sub of ["", "translucent/", "solid/", "opaque/"])
      out2.push(
        text(sub + "dialogs/background.svg", popup),
        text(sub + "widgets/tooltip.svg", popup),
        text(sub + "widgets/panel-background.svg", panel)
      );
    out2.push(
      text("widgets/tasks.svg", tasksSvg(p)),
      text("widgets/plasmoidheading.svg", headingSvg(p)),
      text("widgets/button.svg", buttonSvg(p)),
      text("widgets/lineedit.svg", lineeditSvg(p)),
      text("widgets/viewitem.svg", viewitemSvg(p))
    );
    return out2;
  }
};

// src/ports/kde-conf/fill.ts
function fill2(template, p) {
  return template.replace(/\{(id|key|scheme|title)\}/g, (_, k) => p[k]);
}

// src/ports/kde-splash/gen.ts
var splashId = (p) => p.id.replaceAll("-", ".") + ".splash";
var boxQml = (p, ticks) => `import QtQuick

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
var triangleQml = (p) => `import QtQuick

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
var gen15 = {
  id: "kde-splash",
  // mark: "box" (corner brackets) or "triangle"; ticks: the box also gets a tick at the middle of each side;
  // what: the splash in a few words, for the package's description (null: by mark and theme);
  // wallpaper: the wallpaper package a screen added later gets
  params: { mark: "box", ticks: false, what: null, wallpaper: "$HOME/.local/share/wallpapers/{id}" },
  files({ p, params }) {
    const box = params.mark !== "triangle";
    const what = params.what ?? (!box ? "a red triangle that fills as Plasma starts" : p.key === "machine" ? "a box of corner brackets, white while starting, yellow when ready" : "a box of corner brackets, off-white while starting, red when ready");
    return [
      text("splash/metadata.json", jsonDumps({
        KPackageStructure: "Plasma/LookAndFeel",
        KPlugin: {
          Authors: [{ Name: "pseudoyu" }],
          Description: `Login splash (${what}) and the wallpaper for new screens`,
          Id: splashId(p),
          License: "GPL-3.0+",
          Name: p.title
        }
      }, { indent: 4 }) + "\n"),
      text("splash/contents/defaults", `[Wallpaper]
Image[$e]=${fill2(params.wallpaper, p)}
`),
      text("wallpaper/metadata.json", jsonDumps({
        KPackageStructure: "Wallpaper/Images",
        KPlugin: { Authors: [{ Name: "pseudoyu" }], Id: p.id, License: "GPL-3.0+", Name: p.title }
      }, { indent: 4 }) + "\n"),
      text("splash/contents/splash/Splash.qml", box ? boxQml(p, params.ticks === true) : triangleQml(p))
    ];
  }
};

// src/ports/kde-conf/gen.ts
var FONT = (family, size, weight) => `${family},${size},-1,5,${weight},0,0,0,0,0,0,0,0,0,0,1`;
var mono = (size) => FONT("IBM Plex Mono", size, 400);
var sans = (weight) => FONT("IBM Plex Sans", 10, weight);
var gen16 = {
  id: "kde-conf",
  // Every value below is the switcher's own wiring; {id}, {key}, {scheme}, {title} are the theme's names.
  //   wallpaper, wallpaperSize: the picture and the size it was drawn at; wallpaperMore: other sizes in the
  //   wallpaper package, space-separated ("": none); widgetStyle: the Qt style; fcitx: the fcitx5 theme's
  //   folder; layout: a panel layout the switcher knows ("": panels stay as they are); appIcons: "<app>=<icon>"
  //   pairs for launchers that name their icon by path; launcherLabel: text beside the launcher's icon ("": none)
  params: {
    wallpaper: "$HOME/.local/share/wallpapers/{id}.png",
    wallpaperSize: "1920x1080",
    wallpaperMore: "",
    widgetStyle: "Windows",
    fcitx: "{id}",
    layout: "",
    appIcons: "",
    launcherLabel: ""
  },
  files({ p, params }) {
    const pid = splashId(p), machine = p.key === "machine";
    const fonts = machine ? { ui: sans(400), small: mono(9), title: sans(600), fixed: mono(10) } : { ui: "", small: mono(9), title: mono(9), fixed: mono(10) };
    const cursor2 = machine ? "Breeze_Light" : "breeze_cursors";
    const more = params.wallpaperMore ? `
# Other sizes in the wallpaper package; Plasma gives each screen the nearest.
wallpaper_more="${params.wallpaperMore}"` : "";
    const label = params.launcherLabel ? `
# The text beside the launcher's icon.
launcher_label="${params.launcherLabel}"` : "";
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
cursor=${cursor2}
wallpaper="${fill2(params.wallpaper, p)}"
wallpaper_size=${params.wallpaperSize}${more}
splash=${pid}
fcitx=${fill2(params.fcitx, p)}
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
      text("kdedefaults/kdeglobals", `[General]
ColorScheme=${p.scheme}

[Icons]
Theme=${p.id}

[KDE]
widgetStyle=Windows
`),
      text("kdedefaults/kcminputrc", `[Mouse]
cursorTheme=${cursor2}
`),
      text("kdedefaults/ksplashrc", `[KSplash]
Engine=KSplashQML
Theme=${pid}
`),
      text("kdedefaults/kwinrc", `[org.kde.kdecoration2]
NoPlugin=false
library=org.kde.kwin.aurorae
theme=__aurorae__svg__${p.id}
`),
      text("kdedefaults/plasmarc", `[Theme]
name=${p.id}
`)
    ];
  }
};

// src/ports/kde-boot/gen.ts
var S = 640;
var c = S / 2;
var F = pyFloat;
var BAND_INK = "#0a0a0a";
function boxMark(p, n, band, ticks) {
  const o = [];
  const side = 384;
  const arm = pyRound(side * 0.16), t2 = 5;
  const col = n >= 6 || band ? p.accent : p.ink;
  const x0 = c - side / 2, y0 = c - side / 2;
  for (const sx of [0, 1]) for (const sy of [0, 1]) {
    const px = x0 + sx * side, py = y0 + sy * side;
    o.push(`<rect x="${F(px - sx * arm)}" y="${F(py - sy * t2)}" width="${arm}" height="${t2}" fill="${col}"/>`);
    o.push(`<rect x="${F(px - sx * t2)}" y="${F(py - sy * arm)}" width="${t2}" height="${arm}" fill="${col}"/>`);
  }
  const k = pyRound(arm / 3);
  if (ticks) for (const [x, y, w, h] of [[c - t2 / 2, y0, t2, k], [c - t2 / 2, y0 + side - k, t2, k], [x0, c - t2 / 2, k, t2], [x0 + side - k, c - t2 / 2, k, t2]])
    o.push(`<rect x="${F(x)}" y="${F(y)}" width="${w}" height="${h}" fill="${col}"/>`);
  const below = y0 + side + pyRound(side * 0.22);
  if (!band) {
    const cell = pyRound(side * 0.035), gap = pyRound(side * 0.04);
    const x = c - (6 * cell + 5 * gap) / 2;
    for (let i = 0; i < 6; i++)
      o.push(`<rect x="${F(x + i * (cell + gap))}" y="${F(below)}" width="${cell}" height="${cell}" fill="${i < n ? col : p.faint}"/>`);
  }
  return [o, below];
}
function triangleMark(p, n, band) {
  const side = pyRound(1920 * 0.16);
  const h = pyRound(side * 0.87);
  const x0 = c - side / 2, y0 = c - h / 2;
  const tri = `${F(x0)},${F(y0)} ${F(x0 + side)},${F(y0)} ${F(c)},${F(y0 + h)}`;
  const frac = band ? 1 : n / 6;
  return [
    [
      `<clipPath id="t"><polygon points="${tri}"/></clipPath>`,
      `<polygon points="${tri}" fill="${p.faint}"/>`,
      `<rect x="${F(x0)}" y="${F(y0)}" width="${side}" height="${pyFixed(h * frac, 1)}" fill="${p.accent}" clip-path="url(#t)"/>`
    ],
    y0 + h + 60
  ];
}
function bootFrame(p, n, band = null, opt = {}) {
  const o = [`<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}" viewBox="0 0 ${S} ${S}">`];
  const [mark, below] = opt.mark === "triangle" ? triangleMark(p, n, band) : boxMark(p, n, band, opt.ticks === true);
  o.push(...mark);
  if (band) {
    const fs3 = 17, bh = 34;
    const bw = pyRound((band.length * 0.6 + 0.13 * band.length) * fs3 + 28);
    o.push(`<rect x="${F(c - bw / 2)}" y="${F(below)}" width="${bw}" height="${bh}" fill="${p.ink}"/>`);
    o.push(`<text x="${F(c)}" y="${pyFixed(below + bh * 0.68, 1)}" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="${fs3}" letter-spacing="${pyFixed(fs3 * 0.13, 1)}" fill="${p.key === "machine" ? p.bg : BAND_INK}">${band}</text>`);
  }
  o.push("</svg>");
  return o.join("\n") + "\n";
}
function plymouthScript(p) {
  const f3 = (hex) => rgbTriple(hex).map((v) => pyFixed(v / 255, 3)).join(", ");
  const bg = f3(p.bg), ink = f3(p.ink);
  return `// ${p.title}: boot and shutdown screen for Plymouth.
// The same mark as the login splash, drawn from pictures made for a 1920-high screen and scaled to this one:
// frame-0 to frame-6 while starting (filled by the boot progress), down.png and restart.png when stopping.
W = Window.GetWidth();
H = Window.GetHeight();
k = H / 1920;
Window.SetBackgroundTopColor(${bg});
Window.SetBackgroundBottomColor(${bg});

fun load(name) {
  i = Image(name);
  return i.Scale(Math.Int(i.GetWidth() * k), Math.Int(i.GetHeight() * k));
}

frames[0] = load("frame-0.png");
frames[1] = load("frame-1.png");
frames[2] = load("frame-2.png");
frames[3] = load("frame-3.png");
frames[4] = load("frame-4.png");
frames[5] = load("frame-5.png");
frames[6] = load("frame-6.png");

mark = Sprite();
fun show(image) {
  mark.SetImage(image);
  mark.SetPosition(Math.Int((W - image.GetWidth()) / 2), Math.Int((H - image.GetHeight()) / 2), 1);
}

mode = Plymouth.GetMode();
global.lit = 0;
if (mode == "shutdown")
  show(load("down.png"));
else if (mode == "reboot")
  show(load("restart.png"));
else if (mode == "boot")
  show(frames[0]);
else
  show(frames[6]);

fun progress(duration, done) {
  if (mode != "boot")
    return;
  n = Math.Int(done * 6);
  if (n > 6)
    n = 6;
  if (n > global.lit) {
    global.lit = n;
    show(frames[n]);
  }
}
Plymouth.SetBootProgressFunction(progress);

// Messages and the password prompt (a disk passphrase, if one is ever set): plain text under the mark.
fun line(text, row) {
  image = Image.Text(text, ${ink});
  sprite = Sprite(image);
  sprite.SetPosition(Math.Int((W - image.GetWidth()) / 2), Math.Int(H / 2 + (340 + row * 40) * k), 2);
  return sprite;
}
fun message(text) {
  global.said = line(text, 0);
}
Plymouth.SetMessageFunction(message);

fun password(prompt, bullets) {
  global.said = line(prompt, 0);
  stars = "";
  for (i = 0; i < bullets && i < 32; i++)
    stars = stars + "*";
  global.typed = line(stars, 1);
}
Plymouth.SetDisplayPasswordFunction(password);

fun normal() {
  if (global.said)
    global.said.SetOpacity(0);
  if (global.typed)
    global.typed.SetOpacity(0);
}
Plymouth.SetDisplayNormalFunction(normal);
`;
}
var gen17 = {
  id: "kde-boot",
  // mark: "box" (corner brackets) or "triangle"; ticks: the box also gets a tick at the middle of each side
  params: { mark: "box", ticks: false },
  files({ p, params }) {
    const out2 = [], opt = { mark: params.mark, ticks: params.ticks };
    for (let n = 0; n < 7; n++) out2.push(text(`frame-${n}.svg`, bootFrame(p, n, null, opt)));
    out2.push(text("down.svg", bootFrame(p, 0, "SYSTEM SHUTDOWN", opt)), text("restart.svg", bootFrame(p, 0, "SYSTEM RESTART", opt)));
    const frame0 = bootFrame(p, 0, null, opt);
    const f02 = frame0.slice(frame0.indexOf("\n") + 1, frame0.lastIndexOf("</svg>"));
    out2.push(text(
      "kernel-splash.svg",
      `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="640" viewBox="0 0 1200 640">
<rect width="1200" height="640" fill="${p.bg}"/>
<g transform="translate(280 0)">
${f02}</g>
</svg>
`
    ));
    out2.push(text(`${p.id}.script`, plymouthScript(p)));
    out2.push(text(`${p.id}.plymouth`, `[Plymouth Theme]
Name=${p.title}
Description=${p.title}: the login splash's mark while starting, with a band of text when stopping
ModuleName=script

[script]
ImageDir=/usr/share/plymouth/themes/${p.id}
ScriptFile=/usr/share/plymouth/themes/${p.id}/${p.id}.script
`));
    return out2;
  }
};

// src/ports/rime-squirrel/gen.ts
var SCHEME_COLORS = [
  ["back_color", "panel"],
  ["border_color", "faint"],
  ["text_color", "ink2"],
  ["hilited_text_color", "accent"],
  ["hilited_back_color", "panel"],
  ["candidate_text_color", "ink"],
  ["comment_text_color", "mute"],
  ["label_color", "mute"],
  ["hilited_candidate_back_color", "accent"],
  ["hilited_candidate_text_color", "on_accent"],
  ["hilited_candidate_label_color", "on_accent"],
  ["hilited_comment_text_color", "on_accent"]
];
var SQUIRREL_STYLE = [
  "candidate_list_layout: linear",
  'candidate_format: "%c %@ "',
  "inline_preedit: true",
  "# square, with a thin line round the window",
  "corner_radius: 0",
  "hilited_corner_radius: 0",
  "border_height: 2",
  "border_width: 2",
  "shadow_size: 0",
  'font_face: "PingFangSC-Regular,HanaMinB"',
  "font_point: 16",
  'label_font_face: "IBMPlexMono-Regular"',
  "label_font_point: 12",
  'comment_font_face: "IBMPlexMono-Regular"',
  "comment_font_point: 13"
];
var schemeKey = (p) => p.id.replaceAll("-", "_");
function schemeYaml(p, opt = {}) {
  const lines2 = [
    `name: ${p.title}`,
    "author: pseudoyu",
    ...opt.style ?? [],
    ...SCHEME_COLORS.map(([k, c2]) => `${k}: ${bgr(p[c2])}   # ${p[c2]}`)
  ];
  return `  preset_color_schemes/${opt.key ?? schemeKey(p)}:
` + lines2.map((l) => `    ${l}
`).join("");
}
var gen18 = {
  id: "rime-squirrel",
  // schemeKey: the name the scheme is stored under ({id}, {key} are the theme's); null: the id with underscores
  params: { schemeKey: null },
  files({ p, params }) {
    const key2 = params.schemeKey ? fill2(params.schemeKey, p) : schemeKey(p);
    return [text("squirrel.custom.yaml", `# Squirrel custom settings: POI ${p.title}, the same colours as the terminal themes.
# Squirrel writes colours as 0xBBGGRR.
patch:
  style/color_scheme: ${key2}
  style/color_scheme_dark: ${key2}

${schemeYaml(p, { key: key2, style: SQUIRREL_STYLE })}`)];
  }
};

// src/ports/fcitx5/gen.ts
function conf(p) {
  return `# POI ${p.title}: the candidate window, the same colours as the terminal themes.
[Metadata]
Name=${p.title}
Version=1
Author=pseudoyu
Description=${p.title} candidate window
ScaleWithDPI=True

[InputPanel]
NormalColor=${p.ink}
HighlightCandidateColor=${p.on_accent}
HighlightColor=${p.on_accent}
HighlightBackgroundColor=${p.accent}
PageButtonAlignment=Last Candidate

[InputPanel/TextMargin]
Left=6
Right=6
Top=5
Bottom=5

[InputPanel/ContentMargin]
Left=3
Right=3
Top=3
Bottom=3

[InputPanel/Background]
Color=${p.panel}
BorderColor=${p.faint}
BorderWidth=1

[InputPanel/Background/Margin]
Left=2
Right=2
Top=2
Bottom=2

[InputPanel/Highlight]
Color=${p.accent}

[InputPanel/Highlight/Margin]
Left=6
Right=6
Top=5
Bottom=5

[InputPanel/PrevPage]
Image=prev.svg

[InputPanel/PrevPage/ClickMargin]
Left=5
Right=5
Top=4
Bottom=4

[InputPanel/NextPage]
Image=next.svg

[InputPanel/NextPage/ClickMargin]
Left=5
Right=5
Top=4
Bottom=4

[Menu/Background]
Color=${p.panel}
BorderColor=${p.faint}
BorderWidth=1

[Menu/Background/Margin]
Left=2
Right=2
Top=2
Bottom=2

[Menu/ContentMargin]
Left=2
Right=2
Top=2
Bottom=2

[Menu/CheckBox]
Image=radio.svg

[Menu/SubMenu]
Image=arrow.svg

[Menu/Highlight]
Color=${p.accent}

[Menu/Highlight/Margin]
Left=5
Right=5
Top=5
Bottom=5

[Menu/Separator]
Color=${p.faint}

[Menu/TextMargin]
Left=5
Right=5
Top=5
Bottom=5
`;
}
var chevron = (d, stroke) => `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="20" viewBox="0 0 16 20"><path d="${d}" fill="none" stroke="${stroke}" stroke-width="1.6"/></svg>
`;
var gen19 = {
  id: "fcitx5",
  files: ({ p }) => [
    text("theme.conf", conf(p)),
    text("prev.svg", chevron("M10.5 5 5.5 10l5 5", p.ink2)),
    text("next.svg", chevron("M5.5 5l5 5-5 5", p.ink2)),
    text("arrow.svg", chevron("M5.5 5l5 5-5 5", p.ink2)),
    text("radio.svg", `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><rect x="8" y="8" width="8" height="8" fill="${p.accent}"/></svg>
`)
  ]
};

// src/ports/macos/gen.ts
var gen20 = {
  id: "macos",
  // wallpaper: where the theme's picture is; {id}, {key} are the theme's names
  params: { wallpaper: "$HOME/.local/share/wallpapers/{id}.png" },
  files({ p, params }) {
    const machine = p.key === "machine";
    return [text("macos", `# POI ${p.title} on macOS: what a switcher script applies.
# accent: 0 red, 1 orange, 2 yellow, 3 green, 4 blue, 5 purple, 6 pink, -1 graphite
accent=${machine ? 2 : 0}
highlight="${machine ? "1.000000 0.937255 0.690196 Yellow" : "1.000000 0.733333 0.721569 Red"}"
wallpaper="${fill2(params.wallpaper, p)}"
# Dark appearance for the whole Mac: menu bar, Dock, system windows and the apps that follow it.
dark=true
# A square 2px line in the accent around the window in front (JankyBorders). Empty: none.
border=${p.accent.replace(/^#+/, "")}
`)];
  }
};

// src/ports/gens-kde.ts
var LIST2 = [gen13, gen14, gen15, gen16, gen17, gen18, gen19, gen20];

// src/ports/wallpaper/lands.ts
var LANDS = [
  { x: 0.3, y: 0.34, r: 0.3, phases: [2.034701269983068, 0.9478133132026084, 4.089941916940695, 0.45513061209615324], angle: 2.511740301468244, step: 18.29120025221327 },
  { x: 0.66, y: 0.3, r: 0.26, phases: [0.3644179919766519, 3.188312743113666, 0.2355921702057036, 2.7246761881093495], angle: -30.110120349776675, step: 15.816417120094785 },
  { x: 0.58, y: 0.72, r: 0.3, phases: [2.6673327318360354, 5.195265120949573, 0.7778706632954712, 1.4026517824087774], angle: 8.920325568391249, step: 23.52938048211305 },
  { x: 0.16, y: 0.8, r: 0.2, phases: [3.6260447674834833, 2.492416929970806, 6.133991735520491, 0.2926876144265255], angle: 25.092792133407563, step: 17.606483576985084 },
  { x: 0.9, y: 0.62, r: 0.16, phases: [0.906381420237418, 0.7401104595938038, 1.9382484647292315, 5.127873148424952], angle: -22.349153405324376, step: 20.234401472962197 }
];

// src/ports/wallpaper/gen.ts
var f0 = (x) => pyFixed(x, 0);
var f1 = (x) => pyFixed(x, 1);
var f2 = (x) => pyFixed(x, 2);
var len = (s) => [...s].length;
var esc = (s) => String(s).replace(/[&<>]/g, (c2) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c2]);
function machineWall({ p, params }, W, H) {
  const host = params.host, row2 = params.row ?? host;
  const screen = params.screen ?? `${W} \xD7 ${H}`;
  const fleet = params.fleet ?? [[row2, "This computer"]];
  const themes = [[p.title, true], ...params.otherThemes.map((t2) => [t2, false])];
  const u = H / 1920, w = p.wall;
  const sw = Math.max(1, 1.5 * u);
  const o = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`,
    `<defs><pattern id="scan" width="${f2(4 * u)}" height="${f2(4 * u)}" patternUnits="userSpaceOnUse"><rect width="${f2(4 * u)}" height="${f2(u)}" fill="${p.ink}" opacity="0.035"/></pattern></defs>`,
    `<rect width="${W}" height="${H}" fill="${w.face}"/>`
  ];
  const fs3 = 24 * u;
  const sans2 = `font-family="IBM Plex Sans" font-size="${f1(fs3)}"`;
  const mono2 = `font-family="IBM Plex Mono" font-size="${f1(fs3)}"`;
  const label = (x, y2, t2, fill4, font = sans2, extra = "") => o.push(`<text x="${f1(x)}" y="${f1(y2)}" ${font} fill="${fill4}"${extra}>${esc(t2)}</text>`);
  function etched(x, y2, bw2, bh2, name) {
    for (const [d, c2] of [[sw, w.etch_lt], [0, w.etch_dk]])
      o.push(`<rect x="${f1(x + d)}" y="${f1(y2 + d)}" width="${f1(bw2)}" height="${f1(bh2)}" fill="none" stroke="${c2}" stroke-width="${f2(sw)}"/>`);
    const lw = len(name) * fs3 * 0.56 + 16 * u;
    o.push(`<rect x="${f1(x + 18 * u)}" y="${f1(y2 - fs3 * 0.6)}" width="${f1(lw)}" height="${f1(fs3 * 1.2)}" fill="${w.face}"/>`);
    label(x + 26 * u, y2 + fs3 * 0.35, name, w.label);
  }
  function sunken(x, y2, bw2, bh2, fill4) {
    o.push(`<rect x="${f1(x)}" y="${f1(y2)}" width="${f1(bw2)}" height="${f1(bh2)}" fill="${fill4}"/>`);
    o.push(`<path d="M${f1(x)} ${f1(y2 + bh2)}V${f1(y2)}H${f1(x + bw2)}" fill="none" stroke="${w.etch_dk}" stroke-width="${f2(sw)}"/>`);
    o.push(`<path d="M${f1(x + bw2)} ${f1(y2)}V${f1(y2 + bh2)}H${f1(x)}" fill="none" stroke="${w.etch_lt}" stroke-width="${f2(sw)}"/>`);
  }
  function radio(cx, cy, name, on) {
    const r2 = 11 * u;
    o.push(`<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r2)}" fill="${w.field}" stroke="${w.etch_dk}" stroke-width="${f2(sw)}"/>`);
    const a = r2 + sw / 2;
    o.push(`<path d="M${f1(cx + a * 0.707)} ${f1(cy - a * 0.707)}A${f1(a)} ${f1(a)} 0 0 1 ${f1(cx - a * 0.707)} ${f1(cy + a * 0.707)}" fill="none" stroke="${w.label}" stroke-opacity="0.7" stroke-width="${f2(sw)}"/>`);
    if (on) o.push(`<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(5 * u)}" fill="${p.accent}"/>`);
    label(cx + 24 * u, cy + fs3 * 0.35, name, on ? w.text : w.label);
  }
  const x0 = 120 * u, gw = 940 * u;
  let y = 190 * u;
  etched(x0, y, gw, 190 * u, "Theme");
  themes.forEach(([t2, on], i) => radio(x0 + (48 + 360 * Math.floor(i / 2)) * u, y + (72 + 64 * (i % 2)) * u, t2, on));
  y = 480 * u;
  etched(x0, y, gw, 190 * u, "This computer");
  [["Host", row2], ["Screen", screen]].forEach(([k, v], i) => {
    const fy = y + (44 + 66 * i) * u;
    label(x0 + 36 * u, fy + 31 * u, k, w.label);
    sunken(x0 + 180 * u, fy, 560 * u, 44 * u, w.field);
    label(x0 + 196 * u, fy + 31 * u, v, w.text, mono2);
  });
  y = 770 * u;
  const rh = 56 * u;
  const th = rh * (fleet.length + 1);
  etched(x0, y, gw, th + 72 * u, "Machines");
  const tx = x0 + 30 * u, tw = gw - 60 * u, ty = y + 40 * u;
  const cols = [0, 76 * u, 540 * u];
  o.push(`<rect x="${f1(tx)}" y="${f1(ty)}" width="${f1(tw)}" height="${f1(rh)}" fill="${w.head}"/>`);
  ["Seq", "Host", "Role"].forEach((t2, i) => label(tx + cols[i] + 14 * u, ty + 37 * u, t2, w.text, sans2, ' font-weight="600"'));
  fleet.forEach(([name, role], i) => {
    const ry = ty + rh * (i + 1), on = name === row2;
    const fill4 = on ? w.sel : i % 2 === 0 ? w.band : w.band2;
    o.push(`<rect x="${f1(tx)}" y="${f1(ry)}" width="${f1(tw)}" height="${f1(rh)}" fill="${fill4}"/>`);
    const tc = on ? p.ink : w.text;
    label(tx + cols[0] + 14 * u, ry + 37 * u, String(i + 1), on ? p.accent : w.label, mono2);
    label(tx + cols[1] + 14 * u, ry + 37 * u, name, tc, mono2);
    label(tx + cols[2] + 14 * u, ry + 37 * u, role, tc, sans2);
  });
  sunken(tx, ty, tw, th, "none");
  function box(cx, cy, s, col, tag) {
    const x = cx - s / 2, y2 = cy - s / 2, a = s * 0.13, t2 = Math.max(2, 3 * u);
    o.push(`<rect x="${f1(x)}" y="${f1(y2)}" width="${f1(s)}" height="${f1(s)}" fill="none" stroke="${col}" stroke-opacity="0.6" stroke-width="${f2(1.4 * u)}" stroke-dasharray="${f1(7 * u)} ${f1(7 * u)}"/>`);
    for (const [sx2, sy2] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
      const px = x + sx2 * s, py = y2 + sy2 * s;
      o.push(`<rect x="${f1(px - sx2 * a)}" y="${f1(py - sy2 * t2)}" width="${f1(a)}" height="${f1(t2)}" fill="${col}"/>`);
      o.push(`<rect x="${f1(px - sx2 * t2)}" y="${f1(py - sy2 * a)}" width="${f1(t2)}" height="${f1(a)}" fill="${col}"/>`);
    }
    const k = 10 * u;
    for (const [mx, my, mw, mh] of [
      [cx - t2 / 4, y2, t2 / 2, k],
      [cx - t2 / 4, y2 + s - k, t2 / 2, k],
      [x, cy - t2 / 4, k, t2 / 2],
      [x + s - k, cy - t2 / 4, k, t2 / 2]
    ])
      o.push(`<rect x="${f1(mx)}" y="${f1(my)}" width="${f1(mw)}" height="${f1(mh)}" fill="${col}"/>`);
    if (tag) {
      const lw = (len(tag) * 0.78 + 1.4) * fs3, lh = fs3 * 1.7;
      const lx = x + s + 12 * u, ly = y2;
      o.push(`<rect x="${f1(lx)}" y="${f1(ly)}" width="${f1(lw)}" height="${f1(lh)}" fill="${col}"/>`);
      o.push(`<text x="${f1(lx + lw / 2)}" y="${f1(ly + lh * 0.69)}" text-anchor="middle" font-family="Jost" font-weight="600" font-size="${f1(fs3)}" letter-spacing="${f1(fs3 * 0.16)}" fill="${p.on_accent}">${esc(tag)}</text>`);
    }
  }
  box(W * 0.66, H * 0.4, 500 * u, p.ink);
  box(W * 0.46, H * 0.6, 340 * u, p.accent, params.tag);
  box(W * 0.84, H * 0.68, 180 * u, p.ink);
  const sx = 120 * u, sy = H - 270 * u, hs = 52 * u;
  o.push(`<text x="${f1(sx)}" y="${f1(sy)}" font-family="Jost" font-weight="600" font-size="${f1(hs)}" letter-spacing="${f1(hs * 0.14)}" fill="${p.ink}">${esc(host)}</text>`);
  const bw = 400 * u, bh = 34 * u, bfs = 17 * u;
  o.push(`<rect x="${f1(sx)}" y="${f1(sy + 22 * u)}" width="${f1(bw)}" height="${f1(bh)}" fill="${p.ink}"/>`);
  o.push(`<text x="${f1(sx + 14 * u)}" y="${f1(sy + 22 * u + bh * 0.68)}" font-family="IBM Plex Mono" font-weight="600" font-size="${f1(bfs)}" letter-spacing="${f1(bfs * 0.13)}" fill="${p.on_accent}">SYSTEM ONLINE</text>`);
  o.push(`<rect width="${W}" height="${H}" fill="url(#scan)"/>`);
  o.push("</svg>");
  return o.join("\n") + "\n";
}
function samaritanWall({ p, params }, W, H) {
  const hosts = params.hosts ?? [[params.host, 0.44, 0.46]];
  const u = H / 1920, TAU = 2 * Math.PI;
  const o = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`,
    "<defs>",
    `<pattern id="scan" width="${f2(4 * u)}" height="${f2(4 * u)}" patternUnits="userSpaceOnUse"><rect width="${f2(4 * u)}" height="${f2(u)}" fill="#000000" opacity="0.22"/></pattern>`,
    '<radialGradient id="vig" cx="50%" cy="50%" r="72%"><stop offset="55%" stop-color="#000000" stop-opacity="0"/><stop offset="100%" stop-color="#000000" stop-opacity="0.7"/></radialGradient>'
  ];
  const lands = LANDS.map((land, i) => {
    const cx = land.x * W, cy = land.y * H, r2 = land.r * H, ph = land.phases;
    const pts = [];
    for (let k = 0; k < 72; k++) {
      const a = TAU * k / 72;
      const rr = r2 * (1 + 0.16 * Math.sin(2 * a + ph[0]) + 0.11 * Math.sin(3 * a + ph[1]) + 0.07 * Math.sin(5 * a + ph[2]) + 0.04 * Math.sin(9 * a + ph[3]));
      pts.push(`${f0(cx + rr * Math.cos(a) * 1.25)},${f0(cy + rr * Math.sin(a))}`);
    }
    o.push(`<clipPath id="land${i}"><polygon points="${pts.join(" ")}"/></clipPath>`);
    return { i, cx, cy, r: r2, pts: pts.join(" "), ang: land.angle, step: land.step * u };
  });
  o.push("</defs>");
  o.push(`<rect width="${W}" height="${H}" fill="${p.bg}"/>`);
  for (const { i, cx, cy, r: r2, pts, ang, step } of lands) {
    o.push(`<polygon points="${pts}" fill="${p.surface3}" stroke="${p.ink}" stroke-opacity="0.16" stroke-width="${f2(1.2 * u)}"/>`);
    const g2 = [`<g clip-path="url(#land${i})"><g transform="rotate(${f1(ang)} ${f0(cx)} ${f0(cy)})" stroke="${p.ink}">`];
    const n = Math.trunc(2.2 * r2 / step), span2 = 1.9 * r2;
    for (let k = -n; k <= n; k++) {
      const [op, sw] = k % 6 === 0 ? ["0.26", 1.5 * u] : ["0.085", u];
      const d = k * step;
      g2.push(`<path d="M${f0(cx - span2)} ${f1(cy + d)}H${f0(cx + span2)}M${f1(cx + d * 1.3)} ${f0(cy - span2)}V${f0(cy + span2)}" stroke-opacity="${op}" stroke-width="${f2(sw)}" fill="none"/>`);
    }
    g2.push("</g></g>");
    o.push(g2.join(""));
  }
  const gs = 240 * u;
  const grid2 = [], cross = [];
  for (let x = gs / 2; x < W; x += gs) {
    grid2.push(`M${f0(x)} 0V${H}`);
    for (let y = gs / 2; y < H; y += gs)
      cross.push(`M${f1(x - 9 * u)} ${f1(y)}h${f1(18 * u)}M${f1(x)} ${f1(y - 9 * u)}v${f1(18 * u)}`);
  }
  for (let y = gs / 2; y < H; y += gs) grid2.push(`M0 ${f0(y)}H${W}`);
  o.push(`<path d="${grid2.join("")}" stroke="${p.ink}" stroke-opacity="0.07" stroke-width="${f2(u)}" fill="none"/>`);
  o.push(`<path d="${cross.join("")}" stroke="${p.ink}" stroke-opacity="0.42" stroke-width="${f2(1.4 * u)}" fill="none"/>`);
  const fs3 = 25 * u;
  for (const [name, fx, fy] of hosts) {
    const lw = (len(name) * 0.6 + 1.3) * fs3 * 1.12, lh = fs3 * 1.55;
    const lx = fx * W, ly = fy * H;
    o.push(`<rect x="${f1(lx)}" y="${f1(ly)}" width="${f1(lw)}" height="${f1(lh)}" fill="${p.accent}"/>`);
    o.push(`<text x="${f1(lx + lw / 2)}" y="${f1(ly + lh * 0.71)}" text-anchor="middle" font-family="IBM Plex Mono" font-weight="600" font-size="${f1(fs3)}" letter-spacing="${f1(fs3 * 0.12)}" fill="${p.on_accent}">${esc(name)}</text>`);
    o.push(`<rect x="${f1(lx)}" y="${f1(ly + lh + 9 * u)}" width="${f1(lw * 1.5)}" height="${f2(1.6 * u)}" fill="${p.ink}" opacity="0.55"/>`);
  }
  o.push(`<rect width="${W}" height="${H}" fill="url(#scan)"/>`);
  o.push(`<rect width="${W}" height="${H}" fill="url(#vig)"/>`);
  o.push("</svg>");
  return o.join("\n") + "\n";
}
var gen21 = {
  id: "wallpaper",
  // width, height: the picture's size in pixels. host: the big name. row: this computer's name in the machine
  // table (host when null). screen: the size text (width × height when null). fleet: the machine table's rows,
  // [name, role] each (one row for this computer when null). hosts: Samaritan's nodes, [name, x, y] with x and y
  // as fractions of the picture (one node named host when null). tag: the word on the accent box of the Machine wallpaper.
  // otherThemes: the themes its list names after its own.
  params: { width: 3840, height: 2160, host: "This computer", row: null, screen: null, fleet: null, hosts: null, tag: "LOCAL", otherThemes: ["Samaritan"] },
  files(ctx) {
    const W = Math.round(Number(ctx.params.width)), H = Math.round(Number(ctx.params.height));
    return [text(`${ctx.p.id}.svg`, ctx.theme === "machine" ? machineWall(ctx, W, H) : samaritanWall(ctx, W, H))];
  }
};

// src/ports/kde-aurorae/gen.ts
var PAD = 6;
var CW = 20;
var BH = 20;
var M = 32;
var ARM = 14;
var B = 4;
var BLACK2 = "#000000";
var WHITE = "#ffffff";
var r = (x, y, w, h, c2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c2}"/>`;
var ring2 = (x, y, w, h, tl, br) => [[x, y, w, 1, tl], [x, y, 1, h, tl], [x, y + h - 1, w, 1, br], [x + w - 1, y, 1, h, br]];
function mix3(a, b, t2) {
  return "#" + [1, 3, 5].map((i) => pyRound(parseInt(a.slice(i, i + 2), 16) * (1 - t2) + parseInt(b.slice(i, i + 2), 16) * t2).toString(16).padStart(2, "0")).join("");
}
var hi2 = (p) => mix3(p.surface2, p.faint, 0.5);
function decoration(TH, K, face, well, frames) {
  const T2 = TH + 6;
  const W = 2 * CW + M, H = PAD + T2 + M + BH;
  function frame({ prefix, hi, lo, mark, strip }, ox) {
    const x1 = ox + CW, x2 = ox + CW + M, y1 = PAD + T2, y2 = PAD + T2 + M;
    const fl = ox + PAD, ft = PAD, w = W - 2 * PAD, h = H - 2 * PAD;
    const shapes = [
      ...ring2(fl, ft, w, h, K, K),
      ...ring2(fl + 1, ft + 1, w - 2, h - 2, hi, lo),
      [fl + 2, ft + 2, w - 4, T2 - 3, face],
      [fl + 2, ft + T2 - 1, 1, h - T2 - 1, face],
      [fl + w - 3, ft + T2 - 1, 1, h - T2 - 1, face],
      [fl + 2, ft + h - 3, w - 4, 1, face],
      [fl + 3, ft + 3, w - 6, TH, strip],
      ...ring2(fl + 3, ft + T2 - 1, w - 6, h - T2 - 2, well[0], well[1])
    ];
    const o = [];
    function tile(tid, tx, ty, tw, th, extra = "") {
      let body = "";
      for (const [x, y, sw, sh, c2] of shapes) {
        const xa = Math.max(x, tx), ya = Math.max(y, ty), xb = Math.min(x + sw, tx + tw), yb = Math.min(y + sh, ty + th);
        if (xb > xa && yb > ya) body += r(xa, ya, xb - xa, yb - ya, c2);
      }
      o.push(`<g id="${prefix}-${tid}"><rect x="${tx}" y="${ty}" width="${tw}" height="${th}" fill="#000000" fill-opacity="0"/>${body}${extra}</g>`);
    }
    function L(left, top) {
      if (!mark) return "";
      const [hx, vx] = left ? [ox + 1, ox + 1] : [ox + W - 1 - ARM, ox + W - 3];
      const [hy, vy] = top ? [1, 1] : [H - 3, H - 1 - ARM];
      return r(hx, hy, ARM, 2, mark) + r(vx, vy, 2, ARM, mark);
    }
    tile("topleft", ox, 0, CW, y1, L(true, true));
    tile("top", x1, 0, M, y1);
    tile("topright", x2, 0, CW, y1, L(false, true));
    tile("left", ox, y1, CW, M);
    tile("center", x1, y1, M, M);
    tile("right", x2, y1, CW, M);
    tile("bottomleft", ox, y2, CW, BH, L(true, false));
    tile("bottom", x1, y2, M, BH);
    tile("bottomright", x2, y2, CW, BH, L(false, false));
    return o;
  }
  const parts = [...frame(frames[0], 0), ...frame(frames[1], W + 10)];
  frames.forEach(({ strip }, i) => {
    const x = i * (M + 10), y = H + 10;
    parts.push(`<g id="decoration-maximized${i ? "-inactive" : ""}-center">${r(x, y, M, TH, strip)}${r(x, y + TH - 1, M, 1, K)}</g>`);
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${2 * W + 10}" height="${H + 10 + TH}" viewBox="0 0 ${2 * W + 10} ${H + 10 + TH}">
` + parts.join("\n") + "\n</svg>\n";
}
function buttons(dir, BW, BHt, glyphs, states) {
  return Object.entries(glyphs).map(([name, glyph]) => {
    const o = states.map(([state, c2, b], i) => {
      const dx = b.dx ?? 0;
      let body = r(0, 0, BW, BHt, b.face) + r(0, 0, BW, 1, b.tl) + r(0, 0, 1, BHt, b.tl) + r(0, BHt - 1, BW, 1, b.br) + r(BW - 1, 0, 1, BHt, b.br);
      if (b.br2) body += r(1, BHt - 2, BW - 2, 1, b.br2) + r(BW - 2, 1, 1, BHt - 2, b.br2);
      if (b.tl2) body += r(1, 1, BW - 2, 1, b.tl2) + r(1, 1, 1, BHt - 2, b.tl2);
      return `<g id="${state}-center" transform="translate(${i * 24} 0)">${body}<g transform="translate(${dx} ${dx})">${glyph(c2)}</g></g>`;
    });
    return text(`${dir}/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="${states.length * 24}" height="${BHt}" viewBox="0 0 ${states.length * 24} ${BHt}">
` + o.join("\n") + "\n</svg>\n");
  });
}
var metadata = (p) => `[Desktop Entry]
Name=${p.title}
X-KDE-PluginInfo-Author=pseudoyu
X-KDE-PluginInfo-EnabledByDefault=true
X-KDE-PluginInfo-License=GPL-3.0+
X-KDE-PluginInfo-Name=${p.id}
X-KDE-PluginInfo-Version=1.0.0
`;
var rc = (p, v) => `# POI ${p.title}: the window frame${v.what}. Generated by poi-theme; the sizes go with decoration.svg.
[General]
ActiveTextColor=${rgb(v.active)}
InactiveTextColor=${rgb(v.inactive)}
Animation=0
LeftButtons=
RightButtons=IAX
Shadow=false
TitleAlignment=Left
TitleVerticalAlignment=Center
UseTextShadow=false

[Layout]
BorderBottom=${B}
BorderLeft=${B}
BorderRight=${B}
ButtonHeight=${v.BHt}
ButtonWidth=${v.BW}
ButtonMarginTop=1
ButtonSpacing=${v.spacing}
ExplicitButtonSpacer=${v.spacer}
PaddingBottom=${PAD}
PaddingLeft=${PAD}
PaddingRight=${PAD}
PaddingTop=${PAD}
TitleBorderLeft=0
TitleBorderRight=8
TitleEdgeTop=5
TitleEdgeBottom=5
TitleEdgeLeft=11
TitleEdgeRight=6
TitleEdgeTopMaximized=2
TitleEdgeBottomMaximized=2
TitleEdgeLeftMaximized=8
TitleEdgeRightMaximized=5
TitleHeight=${v.TH - 4}
`;
function dark2(p) {
  const TH = 22, BW = 19, BHt = 16, K = BLACK2, face = p.surface2;
  const light = p.key === "samaritan" ? p.ink : "";
  const glyphs = {
    minimize: (c2) => `<rect x="5" y="10" width="9" height="2" fill="${c2}"/>`,
    maximize: (c2) => `<rect x="5.5" y="4.5" width="8" height="7" fill="none" stroke="${c2}" stroke-width="1"/><rect x="5" y="4" width="9" height="2" fill="${c2}"/>`,
    restore: (c2) => `<rect x="5.5" y="6.5" width="6" height="5" fill="none" stroke="${c2}" stroke-width="1"/><rect x="5" y="6" width="7" height="2" fill="${c2}"/><path d="M8 4.5h6v5.5h-2" fill="none" stroke="${c2}" stroke-width="1"/>`,
    close: (c2) => `<path d="M6 4.5l7 7M13 4.5l-7 7" fill="none" stroke="${c2}" stroke-width="1.5"/>`
  };
  const up = { face, tl: p.faint2, br: K };
  const down = { face: p.bg1, tl: K, br: hi2(p), dx: 1 };
  let on;
  if (light) {
    const onUp = { face: mix3(light, K, 0.14), tl: WHITE, br: p.faint2 };
    on = [
      ["active", p.bg, onUp],
      ["hover", p.accent, onUp],
      ["pressed", p.on_accent, { face: p.accent, tl: p.accent_dim, br: p.accent_hi, dx: 1 }],
      ["deactivated", p.mute, onUp]
    ];
  } else {
    on = [["active", p.ink, up], ["hover", p.accent, up], ["pressed", p.accent, down], ["deactivated", p.faint2, up]];
  }
  const states = [
    ...on,
    ["inactive", p.mute, { ...up, tl: p.faint }],
    ["hover-inactive", p.accent, up],
    ["pressed-inactive", p.accent, down]
  ];
  return [
    text(`${p.id}/decoration.svg`, decoration(TH, K, face, [K, hi2(p)], [
      { prefix: "decoration", hi: p.mute, lo: K, mark: p.accent, strip: light || p.surface3 },
      { prefix: "decoration-inactive", hi: p.faint2, lo: K, mark: "", strip: p.panel }
    ])),
    ...buttons(p.id, BW, BHt, glyphs, states),
    text(`${p.id}/metadata.desktop`, metadata(p)),
    text(`${p.id}/${p.id}rc`, rc(p, { what: "", active: light ? p.bg : p.ink, inactive: p.mute, TH, BW, BHt, spacing: 3, spacer: 8 }))
  ];
}
function classic(p) {
  const c2 = p.classic, TH = 24, BW = 20, BHt = 18, K = c2.k, face = c2.face;
  const glyphs = {
    minimize: (g2) => `<rect x="5" y="11" width="9" height="2" fill="${g2}"/>`,
    maximize: (g2) => `<rect x="5.5" y="4.5" width="9" height="8" fill="none" stroke="${g2}" stroke-width="1"/><rect x="5" y="4" width="10" height="2" fill="${g2}"/>`,
    restore: (g2) => `<rect x="5.5" y="7.5" width="6" height="5" fill="none" stroke="${g2}" stroke-width="1"/><rect x="5" y="7" width="7" height="2" fill="${g2}"/><path d="M8 5.5h6v5h-2" fill="none" stroke="${g2}" stroke-width="1"/><rect x="8" y="4" width="7" height="2" fill="${g2}"/>`,
    close: (g2) => `<path d="M6 5l7.5 7.5M13.5 5L6 12.5" fill="none" stroke="${g2}" stroke-width="1.8"/>`
  };
  const up = { face, tl: c2.hi, br: K, br2: c2.lo };
  const over = { face: c2.hi, tl: WHITE, br: K, br2: c2.lo };
  const down = { face: c2.face2, tl: K, br: c2.hi, tl2: c2.lo, dx: 1 };
  const states = [
    ["active", c2.tx, up],
    ["hover", c2.tx, over],
    ["pressed", c2.tx, down],
    ["deactivated", c2.lo, up],
    ["inactive", c2.tx2, up],
    ["hover-inactive", c2.tx, over],
    ["pressed-inactive", c2.tx, down]
  ];
  return [
    text(`${p.id}/decoration.svg`, decoration(TH, K, face, [c2.lo, c2.hi], [
      { prefix: "decoration", hi: c2.hi, lo: c2.lo, mark: p.accent, strip: c2.title },
      { prefix: "decoration-inactive", hi: c2.hi, lo: c2.lo, mark: "", strip: c2.title_off }
    ])),
    ...buttons(p.id, BW, BHt, glyphs, states),
    text(`${p.id}/metadata.desktop`, metadata(p)),
    text(`${p.id}/${p.id}rc`, rc(p, { what: " (beige, classic)", active: c2.title_tx, inactive: c2.title_off_tx, TH, BW, BHt, spacing: 2, spacer: 6 }))
  ];
}
var gen22 = {
  id: "kde-aurorae",
  // one folder named after the theme, to put in ~/.local/share/aurorae/themes
  files: ({ p }) => p.classic ? classic(p) : dark2(p)
};

// src/ports/gens-wall.ts
var LIST3 = [gen21, gen22];

// src/ports/icons-line/glyphs.ts
var GLYPHS = {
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
  "box": '<path d="M5 9V5h4"/><path d="M15 5h4v4"/><path d="M19 15v4h-4"/><path d="M9 19H5v-4"/>'
};
var WIFI = {
  4: '<path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.859a10 10 0 0 1 14 0"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/>',
  3: '<path d="M12 20h.01"/><path d="M5 12.859a10 10 0 0 1 14 0"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/>',
  2: '<path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/>',
  1: '<path d="M12 20h.01"/>',
  0: '<path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/>'
};
var LOCK = '<rect x="15.5" y="18" width="6.5" height="4.5" rx="1"/><path d="M17 18v-1.2a1.75 1.75 0 0 1 3.5 0V18"/>';
var PORT = '<path d="m15 20 3-3h2a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h2l3 3z"/><path d="M6 8v1"/><path d="M10 8v1"/><path d="M14 8v1"/><path d="M18 8v1"/>';
var BT = '<path d="m7 7 10 10-5 5V2l5 5L7 17"/>';
var NET_ICONS = {
  "network": '<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',
  "network-unavailable": WIFI[0],
  "network-offline": WIFI[0],
  "network-disconnect": WIFI[0],
  "network-wireless": WIFI[0],
  "network-wireless-connected": WIFI[4],
  "network-wired": PORT,
  "network-wired-unavailable": PORT + '<path d="m2 2 20 20"/>',
  "network-flightmode-on": '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
  "network-bluetooth": BT,
  "network-bluetooth-activated": BT + '<line x1="18" x2="21" y1="12" y2="12"/><line x1="3" x2="6" y1="12" y2="12"/>',
  "network-bluetooth-inactive": '<path d="m17 17-5 5V12l-5 5"/><path d="m2 2 20 20"/><path d="M14.5 9.5 17 7l-5-5v4.5"/>'
};
for (const [name, level2] of [
  ["connected-00", 1],
  ["connected-25", 2],
  ["connected-50", 3],
  ["connected-75", 4],
  ["connected-100", 4],
  ["0", 1],
  ["20", 2],
  ["40", 2],
  ["60", 3],
  ["80", 4],
  ["100", 4]
]) {
  NET_ICONS["network-wireless-" + name] = WIFI[level2];
  if (!name.startsWith("connected")) NET_ICONS["network-wireless-" + name + "-locked"] = WIFI[level2] + LOCK;
}
var BELL = '<path d="M10.268 21a2 2 0 0 0 3.464 0"/>';
var SPEAKER = '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/>';
var MIC = '<path d="M12 19v3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><rect x="9" y="2" width="6" height="13" rx="3"/>';
var TRAY_ICONS = {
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
  "input-keyboard": '<path d="M10 8h.01"/><path d="M12 12h.01"/><path d="M14 8h.01"/><path d="M16 12h.01"/><path d="M18 8h.01"/><path d="M6 8h.01"/><path d="M7 16h10"/><path d="M8 12h.01"/><rect width="20" height="16" x="2" y="4" rx="2"/>'
};
TRAY_ICONS["notifications"] = TRAY_ICONS["notification"];
TRAY_ICONS["notifications-disabled"] = TRAY_ICONS["notification-disabled"];
var FOLDER = GLYPHS["folder"];
var FILE = '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>';
var FOLDER_MARKS = {
  "": "",
  "-documents": '<path d="M8 12h8"/><path d="M8 15.5h5"/>',
  "-download": '<path d="M12 10v6"/><path d="m9 13 3 3 3-3"/>',
  "-music": '<circle cx="10" cy="16" r="1.5"/><path d="M11.5 16v-5.5l3.5-1"/>',
  "-pictures": '<circle cx="9" cy="11.5" r="1"/><path d="m6 17 4-3.5 3 2.5 2-1.5 3 2.5"/>',
  "-videos": '<path d="m10 10.5 5 3-5 3z"/>',
  "-development": '<path d="m10 11-2 2.5 2 2.5"/><path d="m14 11 2 2.5-2 2.5"/>',
  "-network": '<circle cx="12" cy="13" r="3.5"/><path d="M8.5 13h7"/><path d="M12 9.5a5 5 0 0 1 0 7"/>',
  "-recent": '<circle cx="12" cy="13.5" r="3.5"/><path d="M12 11.8v1.7l1.2.8"/>'
};
var PLACE_ICONS = Object.fromEntries(Object.entries(FOLDER_MARKS).map(([k, v]) => ["folder" + k, FOLDER + v]));
Object.assign(PLACE_ICONS, {
  "folder-open": '<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/>',
  "folder-open-recent": PLACE_ICONS["folder-recent"],
  "inode-directory": FOLDER,
  "user-home": '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  "user-desktop": '<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/>',
  "user-trash": '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  "network-workgroup": NET_ICONS["network"],
  "drive-harddisk": GLYPHS["hard-drive"],
  "document-open-recent": '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  "text-x-generic": FILE + '<path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/>',
  "unknown": FILE,
  "application-octet-stream": FILE
});
PLACE_ICONS["user-trash-full"] = PLACE_ICONS["user-trash"] + '<path d="M10 11v6"/><path d="M14 11v6"/>';
for (const k of ["folder-download", "folder-music", "folder-pictures", "folder-videos", "folder-documents"])
  PLACE_ICONS["user-" + k.split("-")[1]] = PLACE_ICONS[k];
var G = {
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
  "settings": GLYPHS["sliders-horizontal"]
};
var SYSTEM_ICONS = {};
for (const [glyph, names2] of Object.entries({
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
  "settings": "configure"
})) for (const n of names2.split(" ")) SYSTEM_ICONS[n] = G[glyph];
SYSTEM_ICONS["applications-internet"] = GLYPHS["globe"];
for (const n of ["media-playback-playing", "media-playback-paused", "media-playback-stopped"]) SYSTEM_ICONS[n] = G["play"];
SYSTEM_ICONS["weather-none-available"] = SYSTEM_ICONS["weather"] = '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>';
var CASE = '<rect width="16" height="10" x="2" y="7" rx="2" ry="2"/><path d="M22 11v2"/>';
var BOLT = '<path d="m11 8.5-2.5 3.5h3l-2.5 3.5"/>';
var level = (lv) => "battery-" + String(lv).padStart(3, "0");
for (let lv = 0; lv <= 100; lv += 10) {
  SYSTEM_ICONS[level(lv)] = CASE + [6, 9, 12, 15].slice(0, pyRound(lv / 25)).map((x) => `<path d="M${x} 10v4"/>`).join("");
  SYSTEM_ICONS[level(lv) + "-charging"] = CASE + BOLT;
}
for (const [n, lv] of [
  ["battery", 100],
  ["battery-full", 100],
  ["battery-good", 70],
  ["battery-low", 30],
  ["battery-caution", 10],
  ["battery-empty", 0],
  ["battery-missing", 0]
]) {
  SYSTEM_ICONS[n] = SYSTEM_ICONS[level(lv)];
  SYSTEM_ICONS[n + "-charging"] = CASE + BOLT;
}

// src/ports/icons-line/gen.ts
var APPS = {
  "com.mitchellh.ghostty": "terminal",
  "google-chrome": "globe",
  "slack": "hash",
  "org.telegram.desktop": "send",
  "wechat-universal": "messages-square",
  "org.mozilla.Thunderbird": "mail",
  "spotify-launcher": "audio-lines",
  "org.kde.dolphin": "folder",
  "1password": "key-round",
  "preferences-system": "sliders-horizontal"
};
var LAUNCHER = "poi-launcher";
var section = (dir, size, context) => `
[${dir}/scalable]
Size=${size}
MinSize=16
MaxSize=512
Type=Scalable
Context=${context}
`;
function index({ p, params }) {
  return `[Icon Theme]
Name=${p.title}
Comment=Line glyphs for the apps of the left rail and the tray's icons; the rest is ${params.base}. ${params.credit}
Inherits=${params.base},breeze-dark,hicolor
Directories=apps/scalable,status/scalable,places/scalable,actions/scalable
${section("apps", 48, "Applications")}${section("status", 22, "Status")}${section("places", 48, "Places")}${section("actions", 22, "Actions")}`;
}
function icon(body, pad, color) {
  const s = 24 + 2 * pad;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="${-pad} ${-pad} ${s} ${s}">
<defs><style id="current-color-scheme" type="text/css">.ColorScheme-Text{color:${color};}</style></defs>
<g class="ColorScheme-Text" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${body}</g>
</svg>
`;
}
var gen23 = {
  id: "icons-line",
  // base: the icon theme this one inherits; apps: icon name to glyph name, one file each;
  // credit: the last sentence of the theme's comment
  params: { base: "Flat-Remix-Red-Dark", apps: APPS, credit: "Generated by poi-theme." },
  themes: ["samaritan"],
  files(ctx) {
    const { p, params } = ctx;
    const out2 = [text(`${p.id}/index.theme`, index(ctx))];
    const add = (dir, name, body, pad) => out2.push(text(`${p.id}/${dir}/scalable/${name}.svg`, icon(body, pad, p.fg)));
    for (const [name, glyph] of Object.entries(params.apps)) {
      if (!GLYPHS[glyph]) throw new Error(`icons-line: no glyph ${glyph} for ${name}`);
      add("apps", name, GLYPHS[glyph], 7);
    }
    add("apps", LAUNCHER, GLYPHS["box"], 0);
    for (const [name, body] of Object.entries({ ...NET_ICONS, ...TRAY_ICONS })) add("status", name, body, 2);
    for (const [name, body] of Object.entries(PLACE_ICONS)) add("places", name, body, 3);
    for (const [name, body] of Object.entries(SYSTEM_ICONS)) add("actions", name, body, 2);
    return out2;
  }
};

// src/ports/gens-icons-line.ts
var LIST4 = [gen23];

// src/ports/icons-classic/draw.ts
function tones(p) {
  const c2 = p.classic;
  return {
    k: c2.k,
    lo: c2.lo,
    tx2: c2.tx2,
    face: c2.face,
    face2: c2.face2,
    neg: c2.neg,
    title: c2.title,
    titleTx: c2.title_tx,
    titleOff: c2.title_off,
    titleOffTx: c2.title_off_tx,
    accent: p.accent,
    red: p.red,
    greenB: p.green_b,
    bg: p.bg,
    ink: p.ink,
    surface2: p.surface2,
    mute: p.mute,
    comment: p.comment,
    screen: p.term_bg,
    screenTx: p.term_fg
  };
}
var Icon = class {
  defs = [];
  c;
  constructor(p) {
    this.c = tones(p);
  }
  lg(a, b, h = false) {
    const gid = `g${this.defs.length}`;
    this.defs.push(`<linearGradient id="${gid}" x1="0" y1="0" x2="${h ? 1 : 0}" y2="${h ? 0 : 1}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`);
    return `url(#${gid})`;
  }
  rg(a, b) {
    const gid = `g${this.defs.length}`;
    this.defs.push(`<radialGradient id="${gid}" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`);
    return `url(#${gid})`;
  }
};
var g = (x) => String(Number(x.toPrecision(6)));
function thin(body) {
  return body.replace(/<(path|rect|circle|ellipse)(?![^>]*class="s")/g, '<$1 vector-effect="non-scaling-stroke"');
}
var LIGHT = "#efeae0";
var DARK = "#1b1915";
var GREY = "#6e6a62";
function od(d, w, light = LIGHT, dark3 = DARK) {
  return `<path class="s" d="${d}" fill="none" stroke="${dark3}" stroke-width="${w === void 0 ? "5.0" : w}" stroke-linecap="round" stroke-linejoin="round"/><path class="s" d="${d}" fill="none" stroke="${light}" stroke-width="${g((w ?? 5) - 2.4)}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function em(d, fill4 = false) {
  return `<path class="s" d="${d}" fill="${fill4 ? "#5c4714" : "none"}" stroke="#5c4714" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
}
var slash = (i) => od("M10 10l28 28", 5, i.c.red);
function folder(i, mark = "", open = false) {
  const b = i.lg("#d6bb62", "#a88a32"), f = i.lg("#f3e1a0", "#d2b25a");
  const front = open ? `<path d="M8.5 20.5h38l-5 20h-36z" fill="${f}" stroke="#6e5818"/><path d="M9.8 22.5h34.5" stroke="#fff8d8" stroke-opacity=".85"/>` : `<path d="M3.5 18.5h41l-2.5 22h-36z" fill="${f}" stroke="#6e5818"/><path d="M5.2 20.5h37.6" stroke="#fff8d8" stroke-opacity=".85"/>`;
  return `<path d="M5.5 10.5h13l3 3.5h21v26h-37z" fill="${b}" stroke="#6e5818"/>` + front + mark;
}
function paper(i, inner = "") {
  const pp = i.lg("#ffffff", "#e1d9c6");
  return `<path d="M10.5 4.5h19l8 8v31h-27z" fill="${pp}" stroke="#6e6450"/><path d="M29.5 4.5v8h8" fill="#efe8d8" stroke="#6e6450"/>` + inner;
}
function screenbox(i, inner = "") {
  const b = i.lg("#e2dccd", "#a59d8a"), s = i.lg("#1f3a73", "#0a1633");
  return `<rect x="4.5" y="6.5" width="39" height="30" rx="2" fill="${b}" stroke="${i.c.k}"/><rect x="8.5" y="10.5" width="31" height="22" fill="${s}" stroke="#2a2620"/><path d="M5.5 7.5h37" stroke="#fff" stroke-opacity=".6"/><path d="M17 36.5h14l2 5h-18z" fill="#bdb5a2" stroke="${i.c.k}"/>` + inner;
}
function keycap(i, label, size) {
  const b = i.lg("#fbf8f0", "#c9bfa8");
  return `<rect x="5" y="6" width="38" height="36" rx="4" fill="${b}" stroke="${DARK}" stroke-width="1.6"/><path d="M8 9h32" stroke="#fff"/><text x="24" y="${g(24 + size * 0.38)}" text-anchor="middle" font-size="${size}" font-weight="600" fill="${DARK}" font-family="Noto Sans CJK SC, IBM Plex Sans, sans-serif">${label}</text>`;
}
var WIFI_ARCS = ["M8 21a23 23 0 0 1 32 0", "M13.5 27a15 15 0 0 1 21 0", "M19 33a7.5 7.5 0 0 1 10 0"];
function wifi(i, level2, lock = false, off = false) {
  const lit = off ? 0 : level2 - 1;
  let body = "";
  [...WIFI_ARCS].reverse().forEach((d, n) => {
    body += n < lit ? od(d) : od(d, 5, GREY);
  });
  body += `<circle cx="24" cy="39" r="3.5" fill="${off ? GREY : LIGHT}" stroke="${DARK}" stroke-width="1.6" class="s"/>`;
  if (off) body += slash(i);
  if (lock) {
    const k = i.lg("#f6dc7a", "#a8862a");
    body += `<path class="s" d="M34 35v-3a3.5 3.5 0 0 1 7 0v3" fill="none" stroke="#5c4714" stroke-width="2"/><rect x="31.5" y="34.5" width="12" height="10" rx="1.5" fill="${k}" stroke="#5c4714"/>`;
  }
  return body;
}
function vol(i, waves, muted = false) {
  const b = i.lg("#fbf8f0", "#bdb5a2");
  let body = `<path d="M6.5 18.5h8l10-9v29l-10-9h-8z" fill="${b}" stroke="${DARK}" stroke-width="1.6" stroke-linejoin="round"/>`;
  const arcs = ["M31 18a8.5 8.5 0 0 1 0 12", "M36.5 12.5a16 16 0 0 1 0 23"].slice(0, waves);
  if (arcs.length) body += od(arcs.join(""), 4.6);
  if (muted) body += od("M31 19l10 10M41 19l-10 10", 4.6, i.c.red);
  return body;
}
function mic(i, muted = false) {
  const b = i.lg("#e2dccd", i.c.lo);
  const body = `<rect x="17.5" y="5.5" width="13" height="24" rx="6.5" fill="${b}" stroke="${DARK}" stroke-width="1.6"/>` + od("M11 23a13 13 0 0 0 26 0M24 36v7", 4.6);
  return body + (muted ? slash(i) : "");
}
function bell(i, dot = false, off = false) {
  const b = off ? i.lg("#d9d6ce", "#8f8b80") : i.lg("#f8e08a", "#a8862a");
  let body = `<path d="M24 7.5c-7 0-11.5 5-11.5 12v8l-4.5 6h32l-4.5-6v-8c0-7-4.5-12-11.5-12z" fill="${b}" stroke="${DARK}" stroke-width="1.6" stroke-linejoin="round"/><circle cx="24" cy="38" r="4" fill="${off ? "#a9a59b" : "#d9b744"}" stroke="${DARK}" stroke-width="1.6"/><path d="M17 15a8 8 0 0 1 5-4" stroke="#fff" stroke-opacity=".8" fill="none"/>`;
  if (dot) body += `<circle cx="37" cy="11" r="6" fill="${i.c.red}" stroke="${DARK}" stroke-width="1.6"/>`;
  return body + (off ? slash(i) : "");
}
function bt(i, off = false) {
  const gr = off ? i.rg("#e6e3dc", "#8f8b80") : i.rg("#a6cdee", "#24609a");
  return `<circle cx="24" cy="24" r="19" fill="${gr}" stroke="${off ? "#45423c" : "#123a61"}" stroke-width="1.6"/><path class="s" d="M17 17l14 14-7 6V11l7 6-14 14" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>` + (off ? slash(i) : "");
}
function battery(i, level2, charging = false, missing = false) {
  const c2 = level2 <= 20 ? i.lg("#f3a39b", "#b8352b") : level2 <= 40 ? i.lg("#f6dc7a", "#c0901e") : i.lg("#9be0b2", "#2f8a55");
  let body = '<rect x="4" y="13" width="36" height="22" rx="2.5" fill="#2a2826" stroke="#0d0c0b" stroke-width="1.6"/><rect x="40" y="19" width="4.5" height="10" rx="1" fill="#55524a" stroke="#0d0c0b" stroke-width="1.6"/>';
  const w = Number(pyFixed(30 * level2 / 100, 1));
  if (w > 0 && !missing)
    body += `<rect x="7" y="16.5" width="${g(w)}" height="15" fill="${c2}"/><path d="M7.5 18h${g(Math.max(w - 1, 0))}" stroke="#fff" stroke-opacity=".5"/>`;
  if (charging)
    body += `<path d="M25 13.5l-9 12h7l-3 9.5 11-13h-7.5z" fill="${i.c.accent}" stroke="${DARK}" stroke-width="1.4" stroke-linejoin="round" class="s"/>`;
  return body + (missing ? slash(i) : "");
}
function arrow(i, d, hl) {
  const gr = i.lg("#b6df86", "#4f8a2a");
  return `<path d="${d}" fill="${gr}" stroke="#2a5212" stroke-linejoin="round"/>` + (hl ? `<path d="${hl}" stroke="#fff" stroke-opacity=".6"/>` : "");
}
function home(i) {
  const w = i.lg("#f4eddc", "#cdc1a3"), r2 = i.lg("#a8382c", "#6e1c14");
  return `<rect x="10.5" y="21.5" width="27" height="20" fill="${w}" stroke="${i.c.tx2}"/><path d="M5.5 24.5l18.5-17 18.5 17h-5l-13.5-12-13.5 12z" fill="${r2}" stroke="#4a120c" stroke-linejoin="round"/><rect x="15.5" y="28.5" width="8" height="13" fill="#7a5532" stroke="#3b2814"/><rect x="28.5" y="27.5" width="6" height="6" fill="#bcd7ee" stroke="${i.c.tx2}"/>`;
}
function trash(i, full = false) {
  const b = i.lg("#d9d6ce", "#8f8b80"), l = i.lg("#eeebe4", "#a9a59b");
  let body = `<path d="M11.5 15.5h25l-2.5 27h-20z" fill="${b}" stroke="#45423c"/><path class="s" d="M18 20l1 18M24 20v18M30 20l-1 18" stroke="${GREY}" stroke-width="1.8"/>`;
  if (full) {
    const p2 = i.lg("#ffffff", "#ddd5c2");
    body += `<path d="M14.5 13.5l6-7 8 3 6-4 2 8z" fill="${p2}" stroke="#6e6450" stroke-linejoin="round"/>`;
    body += `<rect x="8.5" y="12.5" width="31" height="5" rx="1.5" fill="${l}" stroke="#45423c" transform="rotate(-6 24 15)"/>`;
  } else {
    body += `<rect x="8.5" y="9.5" width="31" height="6" rx="1.5" fill="${l}" stroke="#45423c"/><rect x="19.5" y="6.5" width="9" height="3" fill="#bdb9b0" stroke="#45423c"/>`;
  }
  return body;
}
function drive(i) {
  const t2 = i.lg("#efe9dc", "#cfc8b6"), f = i.lg("#bdb5a2", "#8a8270");
  return `<path d="M8.5 16.5l6-6h19l6 6z" fill="${t2}" stroke="${i.c.k}"/><rect x="8.5" y="16.5" width="31" height="22" fill="${f}" stroke="${i.c.k}"/><path class="s" d="M13 22h16M13 26h16M13 30h16" stroke="${i.c.tx2}" stroke-width="1.6"/><circle cx="34" cy="33" r="2" fill="${i.c.greenB}" stroke="#24704a"/>`;
}
function search(i) {
  const gr = i.rg("#f2f8fd", "#86b1d8");
  return `<path class="s" d="M30 30l11 11" stroke="#3b2814" stroke-width="7" stroke-linecap="round"/><path class="s" d="M30 30l11 11" stroke="#8a6a44" stroke-width="4" stroke-linecap="round"/><circle cx="20" cy="20" r="13" fill="${gr}" stroke="#2f3d4f" stroke-width="1.6"/><circle cx="20" cy="20" r="10" fill="none" stroke="#fff" stroke-opacity=".7"/>`;
}
function clock(i) {
  const r2 = i.lg("#e2dccd", i.c.lo), f = i.rg("#ffffff", "#e1d9c6");
  const ticks = `<path class="s" d="M24 9.5v3M24 35.5v3M9.5 24h3M35.5 24h3" stroke="${i.c.tx2}" stroke-width="2"/>`;
  return `<circle cx="24" cy="24" r="19.5" fill="${r2}" stroke="${i.c.k}"/><circle cx="24" cy="24" r="15.5" fill="${f}" stroke="#6e6450"/><path d="M12 15a14 14 0 0 1 10-6.4" stroke="#fff" stroke-opacity=".8" fill="none"/>` + ticks + `<path class="s" d="M24 24V13.5M24 24l7 4" stroke="${DARK}" stroke-width="2.6" stroke-linecap="round"/><circle cx="24" cy="24" r="2" fill="${i.c.neg}" stroke="${DARK}"/>`;
}
function net(i) {
  const b = i.lg("#fbf8f0", "#bdb5a2");
  const box = (x, y) => `<rect x="${x}" y="${y}" width="13" height="10" rx="1" fill="${b}" stroke="${DARK}" stroke-width="1.6"/>`;
  return od("M24 16v8M10 31v-7h28v7", 4.6) + box(17.5, 6.5) + box(3.5, 30.5) + box(31.5, 30.5);
}
function wired(i, off = false) {
  const b = i.lg("#fbf8f0", "#bdb5a2");
  const pins = [17, 21, 25, 29].map((x) => `<rect x="${x}" y="19" width="2" height="4" fill="#d9b744"/>`).join("");
  return `<rect x="6.5" y="9.5" width="35" height="29" rx="2" fill="${b}" stroke="${DARK}" stroke-width="1.6"/><path d="M14.5 17.5h19v12h-4v3h-11v-3h-4z" fill="#2a2826" stroke="${DARK}" stroke-linejoin="round"/>` + pins + (off ? slash(i) : "");
}
function plane(_i) {
  const d = "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z";
  return `<g transform="scale(2)"><path class="s" d="${d}" fill="${LIGHT}" stroke="${DARK}" stroke-width="1" stroke-linejoin="round"/></g>`;
}
function launcher(i) {
  const pl = i.lg("#262624", i.c.bg);
  return `<rect x="3.5" y="3.5" width="41" height="41" rx="3" fill="${pl}" stroke="#000"/><path d="M4.5 4.5h39" stroke="#fff" stroke-opacity=".25"/><path class="s" d="M11 18v-7h7M30 11h7v7M37 30v7h-7M18 37h-7v-7" fill="none" stroke="${i.c.accent}" stroke-width="3"/><rect x="20" y="20" width="8" height="8" fill="none" stroke="${i.c.ink}" stroke-width="1.2" class="s" stroke-dasharray="2 2"/>`;
}
function globe(i) {
  const gr = i.rg("#bfe0fb", "#2c62a0"), l = i.lg("#9bd06a", "#4b8a28");
  return `<circle cx="24" cy="24" r="19.5" fill="${gr}" stroke="#1d3f66"/><path d="M12 13c4 1 6 3 5 6s-4 3-4 6 3 4 2 8c-3-1-7-6-8-11 0-3 2-7 5-9zM27 7c2 3 6 3 8 6s-1 6 2 9 4 2 5 2c0 6-3 12-9 15 0-4 2-6 0-9s-6-2-7-6 2-6 0-9-4-2-4-5c2-2 3-3 5-3z" fill="${l}" stroke="#2f5a16"/><ellipse cx="18" cy="14" rx="9" ry="5" fill="#fff" fill-opacity=".35"/>`;
}
function robot(i) {
  const h = i.lg("#ece6d8", "#b0a893");
  return `<path class="s" d="M24 13V7" stroke="${i.c.k}" stroke-width="2"/><circle cx="24" cy="6" r="3" fill="${i.c.accent}" stroke="#5c5300"/><rect x="8.5" y="13.5" width="31" height="25" rx="4" fill="${h}" stroke="${i.c.k}"/><path d="M10 15.5h28" stroke="#fff" stroke-opacity=".75"/><rect x="13.5" y="20.5" width="21" height="11" rx="2" fill="${i.c.screen}" stroke="#2a2620"/><rect x="17" y="24" width="4" height="4" fill="${i.c.accent}"/><rect x="27" y="24" width="4" height="4" fill="${i.c.accent}"/><rect x="4.5" y="22.5" width="4" height="9" fill="#9d9682" stroke="${i.c.k}"/><rect x="39.5" y="22.5" width="4" height="9" fill="#9d9682" stroke="${i.c.k}"/>`;
}
function phone(i) {
  const b = i.lg("#55554f", i.c.surface2), s = i.lg("#cfe3f4", "#6e9cc9");
  return `<rect x="13.5" y="3.5" width="21" height="41" rx="3.5" fill="${b}" stroke="#0b0b0a"/><rect x="16.5" y="8.5" width="15" height="28" fill="${s}" stroke="#0b0b0a"/><circle cx="24" cy="40.5" r="1.8" fill="${i.c.mute}"/><path d="M15 5h18" stroke="#fff" stroke-opacity=".3"/>`;
}
function chat(i) {
  const b = i.lg("#f7f3ea", "#cdc3ad");
  return `<path d="M9.5 6.5h29a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4h-17l-9 8v-8h-3a4 4 0 0 1-4-4v-18a4 4 0 0 1 4-4z" fill="${b}" stroke="${i.c.tx2}"/><path d="M9 8.5h30" stroke="#fff"/><path class="s" d="M16 15h17M15 23h17M22 10.5l-2.5 17M29 10.5l-2.5 17" stroke="#5b2f5e" stroke-width="2.6" stroke-linecap="round"/>`;
}
function paperPlane(i) {
  const gr = i.rg("#c6e6fa", "#2f7fb8");
  return `<circle cx="24" cy="24" r="19.5" fill="${gr}" stroke="#1d5580"/><path d="M11 23.5l23-9-4 20-7-5-3 5v-7l10-9-13 7.5z" fill="#fff" stroke="#1d5580" stroke-linejoin="round"/>`;
}
function bubbles(i) {
  const a = i.lg("#b4e08a", "#4f9a2c"), b = i.lg("#e6f5d6", "#9fcf7a");
  return `<ellipse cx="19" cy="19" rx="15.5" ry="12.5" fill="${a}" stroke="#2f6418"/><path d="M10 29l-3 6 8-3.5z" fill="#6fb046" stroke="#2f6418"/><circle cx="14" cy="17" r="2" fill="#1f4410"/><circle cx="24" cy="17" r="2" fill="#1f4410"/><ellipse cx="31" cy="30" rx="12.5" ry="10" fill="${b}" stroke="#2f6418"/><path d="M38 38l3 5-7-3z" fill="#cbe8b0" stroke="#2f6418"/><circle cx="27" cy="29" r="1.6" fill="#2f6418"/><circle cx="35" cy="29" r="1.6" fill="#2f6418"/>`;
}
function envelope(i) {
  const e = i.lg("#ffffff", "#d6cdb7");
  return `<rect x="4.5" y="11.5" width="39" height="27" rx="2" fill="${e}" stroke="${i.c.tx2}"/><path d="M5 12.5l19 15 19-15" fill="none" stroke="${i.c.tx2}"/><path d="M5 38l14-12M43 38L29 26" stroke="${i.c.lo}"/><rect x="34.5" y="14.5" width="6" height="7" fill="#1f2d55" stroke="#0f1830"/>`;
}
function headphones(i) {
  const c2 = i.lg(i.c.greenB, "#24704a");
  return `<path class="s" d="M8 30v-6a16 16 0 0 1 32 0v6" fill="none" stroke="${DARK}" stroke-width="5"/><path class="s" d="M8 30v-6a16 16 0 0 1 32 0v6" fill="none" stroke="${i.c.comment}" stroke-width="2.4"/><rect x="4.5" y="27.5" width="10" height="15" rx="3" fill="${c2}" stroke="#123d27"/><rect x="33.5" y="27.5" width="10" height="15" rx="3" fill="${c2}" stroke="#123d27"/>`;
}
function disc(i) {
  const d = i.rg("#ffffff", "#a8a49a");
  return `<circle cx="24" cy="24" r="19.5" fill="${d}" stroke="#55524a"/><path class="s" d="M10 17a15 15 0 0 1 11-8" fill="none" stroke="#9ec3e6" stroke-width="2.4"/><path class="s" d="M38 31a15 15 0 0 1-11 8" fill="none" stroke="${i.c.accent}" stroke-width="2.4"/><circle cx="24" cy="24" r="6.5" fill="#d9d5cb" stroke="#55524a"/><circle cx="24" cy="24" r="2.5" fill="#fff" stroke="#55524a"/>`;
}
function cabinet(i) {
  const b = i.lg("#e2dccd", "#a59d8a"), h = i.lg("#f3d36a", "#a8862a");
  return `<rect x="8.5" y="4.5" width="31" height="39" rx="1.5" fill="${b}" stroke="${i.c.k}"/><path d="M9.5 5.5h29" stroke="#fff" stroke-opacity=".7"/><rect x="11.5" y="8.5" width="25" height="15" fill="#cfc8b6" stroke="#6e6450"/><rect x="11.5" y="26.5" width="25" height="14" fill="#cfc8b6" stroke="#6e6450"/><rect x="19.5" y="12.5" width="9" height="4" rx="1" fill="${h}" stroke="#5c4714"/><rect x="19.5" y="30.5" width="9" height="4" rx="1" fill="${h}" stroke="#5c4714"/><rect x="16" y="18" width="16" height="3" fill="#fff" stroke="${i.c.lo}" stroke-width=".8"/>`;
}
function key(i) {
  const k = i.lg("#f6dc7a", "#a8862a");
  return `<path d="M22 26l16 16h5v-5l-3-3v-3h-3v-3h-3l-5-5" fill="${k}" stroke="#5c4714" stroke-linejoin="round"/><circle cx="16" cy="18" r="11.5" fill="${k}" stroke="#5c4714"/><circle cx="13" cy="15" r="3.5" fill="#fff" stroke="#5c4714"/><path d="M9 11a8 8 0 0 1 6-3" stroke="#fff" stroke-opacity=".8" fill="none"/>`;
}
function shield(i) {
  const s = i.lg("#9bd06a", "#3c6e22");
  return `<path d="M24 4.5l16 6v12c0 10-7 17-16 21-9-4-16-11-16-21v-12z" fill="${s}" stroke="#24470f"/><path d="M10 12l14-5.3" stroke="#fff" stroke-opacity=".6"/><path class="s" d="M16 24l6 6 11-12" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function settings(i) {
  const pl = i.lg("#ece6d8", "#b0a893"), k = i.lg("#fff", "#c8c0ab");
  const knob = (x, y) => `<rect x="${pyFloat(x - 3.5)}" y="${pyFloat(y - 5.5)}" width="7" height="11" rx="1" fill="${k}" stroke="${i.c.k}"/>`;
  return `<rect x="5.5" y="6.5" width="37" height="35" rx="3" fill="${pl}" stroke="${i.c.k}"/><path d="M7 8.5h34" stroke="#fff" stroke-opacity=".8"/><rect x="10" y="14" width="28" height="3" fill="${i.c.tx2}"/><rect x="10" y="23" width="28" height="3" fill="${i.c.tx2}"/><rect x="10" y="32" width="28" height="3" fill="${i.c.tx2}"/>` + knob(17, 15.5) + knob(30, 24.5) + knob(21, 33.5);
}
function terminal(i) {
  return screenbox(i, `<path class="s" d="M12 16l5 4-5 4" fill="none" stroke="${i.c.accent}" stroke-width="2.2" stroke-linecap="square"/><path class="s" d="M20 26h8" stroke="${i.c.screenTx}" stroke-width="2.2"/>`);
}
function grid(i) {
  const gr = i.lg("#fff", "#cfc6b2");
  return [[7.5, 7.5], [25.5, 7.5], [7.5, 25.5], [25.5, 25.5]].map(([x, y]) => `<rect x="${x}" y="${y}" width="15" height="15" fill="${gr}" stroke="${i.c.k}"/>`).join("");
}
function list(i) {
  const gr = i.lg("#fff", "#cfc6b2");
  return [7.5, 20.5, 33.5].map((y) => `<rect x="6.5" y="${y}" width="8" height="8" fill="${gr}" stroke="${i.c.k}"/>` + od(`M20 ${pyFloat(y + 4.5)}h20`, 4.6)).join("");
}
function image(i) {
  return paper(i, `<rect x="14.5" y="18.5" width="19" height="17" fill="${i.c.screen}" stroke="${i.c.tx2}"/><path class="s" d="M17 22v-2h2M29 20h2v2M31 32v2h-2M19 34h-2v-2" fill="none" stroke="${i.c.accent}" stroke-width="1.4"/>`);
}
function palette2(i) {
  const w = i.lg("#efd6a4", "#b08446");
  const blob = (x, y, c2) => `<circle cx="${x}" cy="${y}" r="4" fill="${c2}" stroke="#3b2814"/>`;
  return `<path fill-rule="evenodd" d="M24 6.5c10.5 0 19 7 19 15.5 0 5.5-3.5 8.5-8 8.5-3.5 0-5.5 2-5 5 .5 3.5-2 6-6.5 6C13 41.5 5 34 5 24S13 6.5 24 6.5zM11 31a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0z" fill="${w}" stroke="#5a3c14"/><path d="M9 17a17 17 0 0 1 11-8.5" stroke="#fff" stroke-opacity=".7" fill="none"/>` + blob(12.5, 22, i.c.red) + blob(18.5, 13.5, i.c.accent) + blob(28.5, 12, "#4f9a2c") + blob(36.5, 18, "#2f6fb8");
}
function plasma(i) {
  return screenbox(i, `<rect x="8.5" y="10.5" width="31" height="4" fill="${i.c.title}"/><path class="s" d="M10 12.5h4" stroke="${i.c.titleTx}" stroke-width="1.6"/><rect x="11.5" y="16.5" width="14" height="12" fill="#1c1b19" stroke="${i.c.lo}"/><path class="s" d="M14 20h9M14 23.5h7" stroke="${i.c.titleOffTx}" stroke-width="1.4"/>`);
}
function tiles(i) {
  const at = [[6.5, 6.5], [25.5, 6.5], [6.5, 25.5], [25.5, 25.5]];
  const tints = [
    ["#f3a39b", "#b8352b", "#6e1c14"],
    ["#f6dc7a", "#c0901e", "#5c4714"],
    ["#9be0b2", "#2f8a55", "#123d27"],
    ["#a6cdee", "#24609a", "#123a61"]
  ];
  let out2 = "";
  at.forEach(([x, y], n) => {
    const [a, b, s] = tints[n];
    out2 += `<rect x="${x}" y="${y}" width="16" height="16" rx="3" fill="${i.lg(a, b)}" stroke="${s}"/><path d="M${g(x + 2)} ${g(y + 1.5)}h12" stroke="#fff" stroke-opacity=".6"/>`;
  });
  return out2;
}
function cursor(i) {
  const w = i.lg("#ffffff", "#d9d1bd");
  return `<path d="M13.5 5.5v31l7.5-7 5.5 12.5 5.5-2.5-5.5-12.5h10.5z" fill="${w}" stroke="${DARK}" stroke-width="1.6" stroke-linejoin="round"/><path d="M15.5 11v19" stroke="#fff" stroke-opacity=".8"/>`;
}
function window(i, inner = "") {
  const f = i.lg("#e2dccd", "#c4bba5");
  return `<rect x="5.5" y="8.5" width="37" height="31" fill="${f}" stroke="${i.c.k}"/><rect x="6.5" y="9.5" width="35" height="6" fill="${i.c.title}"/><path class="s" d="M8.5 12.5h12" stroke="${i.c.titleTx}" stroke-width="1.6"/><rect x="36" y="11" width="3.5" height="3" fill="${i.c.face}"/>` + inner;
}
function windeco(i) {
  return window(i, '<path class="s" d="M3 13V6h7M38 6h7v7M45 35v7h-7M10 42H3v-7" fill="none" stroke="#c9a800" stroke-width="2.2"/>');
}
function appstyle(i) {
  return window(i, `<rect x="10.5" y="20.5" width="14" height="7" fill="#efe9dc" stroke="${i.c.tx2}"/><path d="M11.5 21.5h12" stroke="#fff"/><rect x="29.5" y="20.5" width="7" height="7" fill="#fff" stroke="${i.c.tx2}"/><path class="s" d="M31 24l1.8 1.8 3-3.6" fill="none" stroke="${DARK}" stroke-width="1.6"/><rect x="10.5" y="31.5" width="26" height="3" fill="${i.c.accent}" stroke="#5c5300"/>`);
}
function globaltheme(i) {
  return screenbox(i, `<rect x="8.5" y="10.5" width="31" height="3" fill="${i.c.title}"/><rect x="15.5" y="16.5" width="18" height="13" fill="${i.c.face}" stroke="${i.c.title}"/><rect x="16" y="17" width="17" height="3" fill="${i.c.title}"/><path class="s" d="M17 18.5h6" stroke="${i.c.titleTx}" stroke-width="1.2"/>`);
}
function splashscreen(i) {
  const cells = [0, 1, 2, 3, 4, 5].map((k) => `<rect x="${g(11.25 + k * 4.5)}" y="20" width="3" height="4" fill="${k < 4 ? i.c.accent : "#5a6a8a"}"/>`).join("");
  return screenbox(i, `<path class="s" d="M12 16v-2.5h2.5M33.5 13.5H36V16M36 26.5V29h-2.5M14.5 29H12v-2.5" fill="none" stroke="${i.c.accent}" stroke-width="1.4"/>` + cells);
}
function corners(i) {
  return screenbox(i, `<path class="s" d="M10 16v-4h4M34 12h4v4M38 27v4h-4M14 31h-4v-4" fill="none" stroke="${i.c.accent}" stroke-width="2"/>`);
}
function desktops(i) {
  return screenbox(i, `<rect x="9" y="11" width="14.5" height="10.5" fill="${i.c.accent}" fill-opacity=".45"/><path class="s" d="M24 10.5v22M8.5 21.5h31" stroke="${i.c.face2}" stroke-width="1.4"/>`);
}
function screens2(i) {
  const b = i.lg("#e2dccd", "#a59d8a"), s = i.lg("#1f3a73", "#0a1633");
  const one = (x, y) => `<rect x="${x}" y="${y}" width="24" height="19" rx="1.5" fill="${b}" stroke="${i.c.k}"/><rect x="${x + 3}" y="${y + 3}" width="18" height="13" fill="${s}" stroke="#2a2620"/>`;
  return one(3.5, 6.5) + one(20.5, 17.5) + `<path d="M27.5 36.5h10l1.5 5h-13z" fill="#bdb5a2" stroke="${i.c.k}"/>`;
}
function keyboard(i) {
  const b = i.lg("#ece6d8", "#b0a893"), k = "#fbf8f0";
  const keys = [17.5, 23.5].flatMap((y) => [9.5, 15.5, 21.5, 27.5, 33.5].map((x) => `<rect x="${x}" y="${y}" width="4" height="4" fill="${k}" stroke="${i.c.tx2}"/>`)).join("");
  return `<rect x="3.5" y="12.5" width="41" height="24" rx="2.5" fill="${b}" stroke="${i.c.k}"/><path d="M5 14.5h38" stroke="#fff" stroke-opacity=".8"/>` + keys + `<rect x="15.5" y="29.5" width="17" height="3.5" fill="${k}" stroke="${i.c.tx2}"/>`;
}
function mouse(i) {
  const b = i.lg("#fbf8f0", "#bdb5a2");
  return `<path class="s" d="M24 9.5C24 5.5 28 4 31.5 5.5" fill="none" stroke="${i.c.k}" stroke-width="1.6"/><rect x="12.5" y="9.5" width="23" height="33" rx="11.5" fill="${b}" stroke="${i.c.k}"/><path d="M12.5 22h23M24 9.5V22" stroke="${i.c.k}"/><rect x="22.5" y="13" width="3" height="6" rx="1.5" fill="${i.c.tx2}"/><path d="M15 27a9 9 0 0 1 2-3.5" stroke="#fff" stroke-opacity=".8" fill="none"/>`;
}
function touchpad(i) {
  const b = i.lg("#d9d3c4", "#9d9682");
  return `<rect x="6.5" y="8.5" width="35" height="31" rx="3" fill="${b}" stroke="${i.c.k}"/><rect x="10.5" y="12.5" width="27" height="17" rx="1.5" fill="#efe9dc" stroke="${i.c.tx2}"/><rect x="10.5" y="31.5" width="13" height="5" fill="#efe9dc" stroke="${i.c.tx2}"/><rect x="24.5" y="31.5" width="13" height="5" fill="#efe9dc" stroke="${i.c.tx2}"/>`;
}
function star(i) {
  const s = i.lg("#fbe98a", "#c9a21a");
  return `<path d="M24 4.5l5.6 12.4 13.4 1.4-10 9.1 2.9 13.2L24 33.9l-11.8 6.7 2.9-13.2-10-9.1 13.4-1.4z" fill="${s}" stroke="#6b5410" stroke-linejoin="round"/><path d="M23 10l-2.5 6" stroke="#fff" stroke-opacity=".8"/>`;
}
function bubble(i) {
  const b = i.lg("#ffffff", "#ddd5c2");
  return `<path d="M8.5 8.5h31a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3h-17l-9 8v-8h-5a3 3 0 0 1-3-3v-19a3 3 0 0 1 3-3z" fill="${b}" stroke="${i.c.tx2}"/><path class="s" d="M14 17h20M14 24h14" stroke="${i.c.lo}" stroke-width="2.2" stroke-linecap="round"/>`;
}
function gamepad(i) {
  const b = i.lg("#55554f", i.c.surface2);
  return `<path d="M14 14.5h20c5 0 8.5 4 9.5 10l1 7c.6 4-3.5 6.5-6.5 3.5l-5-5h-18l-5 5c-3 3-7.1.5-6.5-3.5l1-7c1-6 4.5-10 9.5-10z" fill="${b}" stroke="#0b0b0a"/><path class="s" d="M14 20v7M10.5 23.5h7" stroke="${i.c.titleOffTx}" stroke-width="2.4"/><circle cx="32" cy="21" r="2" fill="${i.c.accent}"/><circle cx="36" cy="25" r="2" fill="${i.c.red}"/>`;
}
function bolt(i) {
  const y = i.lg("#fbe98a", "#c9a21a");
  return `<path d="M27.5 4.5l-16 22h10l-4 17 17-23h-10.5z" fill="${y}" stroke="#5c4714" stroke-linejoin="round"/>`;
}
function user(i) {
  const h = i.rg("#fde9cf", "#c99a6a"), b = i.lg("#7fa6d6", "#2f5a8a");
  return `<path d="M7.5 43.5c0-9 7-15 16.5-15s16.5 6 16.5 15z" fill="${b}" stroke="#1d3a5c"/><circle cx="24" cy="16" r="9.5" fill="${h}" stroke="#6e4a26"/><path d="M18 12a7 7 0 0 1 5-3.5" stroke="#fff" stroke-opacity=".8" fill="none"/>`;
}
function tabbox(i) {
  const f = i.lg("#e2dccd", "#c4bba5");
  const win = (x, y, act) => `<rect x="${x}" y="${y}" width="26" height="21" fill="${f}" stroke="${i.c.k}"/><rect x="${x + 1}" y="${y + 1}" width="24" height="4.5" fill="${act ? i.c.title : i.c.titleOff}"/>`;
  return win(4.5, 7.5, false) + win(17.5, 19.5, true) + `<path class="s" d="M19.5 23h7" stroke="${i.c.titleTx}" stroke-width="1.4"/>`;
}
var fileLines = (i) => `<path class="s" d="M15 20h18M15 25h18M15 30h18M15 35h11" stroke="${i.c.lo}" stroke-width="1.6"/>`;
var RING = '<circle class="s" cx="24" cy="30.5" r="6" fill="none" stroke="#5c4714" stroke-width="2.4"/>';
var MARKS = {
  "": "",
  "-documents": em("M15 27h18M15 32.5h12"),
  "-download": em("M24 24v11M19 30.5l5 5 5-5"),
  "-music": em("M22 34v-9l8-2v8") + '<circle cx="19.5" cy="34" r="2.8" fill="#5c4714"/><circle cx="27.5" cy="31" r="2.8" fill="#5c4714"/>',
  "-pictures": em("M14 36l6-6 4 4 3-3 6 5") + '<circle cx="30" cy="26" r="2.4" fill="#5c4714"/>',
  "-videos": em("M20.5 25v11l9-5.5z", true),
  "-development": em("M19 25.5l-4.5 5 4.5 5M29 25.5l4.5 5-4.5 5"),
  "-network": RING + em("M18 30.5h12M24 24.5c-2.5 3-2.5 9 0 12M24 24.5c2.5 3 2.5 9 0 12"),
  "-recent": RING + em("M24 27v3.5l2.5 1.5")
};

// src/ports/icons-classic/gen.ts
var APP_DRAWINGS = {
  terminal,
  cabinet,
  settings,
  launcher,
  drive,
  key,
  shield,
  globe,
  envelope,
  headphones,
  disc,
  phone,
  robot,
  chat,
  "paper-plane": paperPlane,
  bubbles
};
function table(apps) {
  const out2 = /* @__PURE__ */ new Map();
  const ci = (folder2, names2, fn) => {
    for (const n of names2.split(" ")) out2.set(n, [folder2, fn]);
  };
  for (const [name, drawing] of Object.entries(apps)) {
    const fn = APP_DRAWINGS[drawing];
    if (!fn) throw new Error(`icons-classic: no drawing "${drawing}" for ${name} (there are ${Object.keys(APP_DRAWINGS).join(", ")})`);
    ci("apps", name, fn);
  }
  const pages = [
    ["preferences-desktop-color", palette2],
    ["preferences-desktop-plasma-theme", plasma],
    ["preferences-desktop-icons", tiles],
    ["preferences-desktop-cursors preferences-cursors", cursor],
    ["preferences-desktop-theme-global", globaltheme],
    ["preferences-desktop-theme-applications", appstyle],
    ["preferences-desktop-theme-windowdecorations", windeco],
    ["preferences-system-splash", splashscreen],
    ["preferences-desktop-display", (i) => screenbox(i)],
    ["preferences-desktop-display-randr", screens2],
    ["preferences-desktop-virtual preferences-desktop-activities", desktops],
    ["preferences-desktop-gestures-screenedges", corners],
    ["preferences-desktop-keyboard input-keyboard-virtual", keyboard],
    ["preferences-desktop-keyboard-shortcut", (i) => keycap(i, "Ctrl", 12)],
    ["preferences-desktop-mouse", mouse],
    ["preferences-desktop-touchpad preferences-desktop-gestures-touch preferences-desktop-touchscreen preferences-desktop-tablet", touchpad],
    ["preferences-desktop-effects preferences-desktop-animations", star],
    ["preferences-desktop-sound", (i) => vol(i, 2)],
    ["preferences-desktop-notification-bell", (i) => bell(i)],
    ["preferences-desktop-search preferences-desktop-baloo", search],
    ["preferences-desktop-default-applications", grid],
    ["preferences-desktop-filetype-association", (i) => paper(i, fileLines(i))],
    ["preferences-desktop-feedback", bubble],
    ["preferences-desktop-gaming", gamepad],
    ["preferences-desktop-thunderbolt", bolt],
    ["preferences-desktop-user preferences-system-users preferences-system-login", user],
    ["preferences-desktop-user-password", key],
    ["preferences-system-bluetooth", (i) => bt(i)],
    ["preferences-system-disks drive-removable-media-usb-pendrive", drive],
    ["preferences-system-network preferences-system-network-connection preferences-system-network-remote preferences-system-network-sharing network-card", net],
    ["preferences-system-power-management", (i) => battery(i, 80)],
    ["preferences-system-time", clock],
    ["preferences-system-tabbox", tabbox],
    ["network-wireless-hotspot network-wireless-symbolic", (i) => wifi(i, 4)],
    ["network-wired-symbolic", (i) => wired(i)]
  ];
  for (const [names2, fn] of pages) ci("apps", names2, fn);
  for (const [k, m] of Object.entries(MARKS)) ci("places", "folder" + k, (i) => folder(i, m));
  for (const k of ["download", "music", "pictures", "videos", "documents"]) ci("places", "user-" + k, (i) => folder(i, MARKS["-" + k]));
  ci("places", "folder-open", (i) => folder(i, "", true));
  ci("places", "folder-open-recent", (i) => folder(i, MARKS["-recent"], true));
  ci("places", "inode-directory", (i) => folder(i));
  ci("places", "user-home go-home", home);
  ci("places", "user-desktop", (i) => screenbox(i));
  ci("places", "user-trash", (i) => trash(i));
  ci("places", "user-trash-full", (i) => trash(i, true));
  ci("places", "drive-harddisk", drive);
  ci("places", "network-workgroup", net);
  ci("places", "text-x-generic", (i) => paper(i, fileLines(i)));
  ci("places", "unknown application-octet-stream", (i) => paper(i));
  ci("places", "image-x-generic", image);
  ci("actions", "go-previous", (i) => arrow(i, "M5.5 24l15-14v8.5h21v11h-21v8.5z", "M21.5 19.5h19"));
  ci("actions", "go-next", (i) => arrow(i, "M42.5 24l-15-14v8.5h-21v11h21v8.5z", "M7.5 19.5h19"));
  ci("actions", "go-up", (i) => arrow(i, "M24 5.5l14 15h-8.5v21h-11v-21H10z", ""));
  ci("actions", "view-list-icons", grid);
  ci("actions", "view-list-details view-list-tree", list);
  ci("actions", "search edit-find system-search", search);
  ci("actions", "document-open-recent view-history appointment-recurring", clock);
  ci("status", "network", net);
  ci(
    "status",
    "network-unavailable network-offline network-disconnect network-wireless network-wireless-disconnected",
    (i) => wifi(i, 0, false, true)
  );
  ci("status", "network-wireless-connected", (i) => wifi(i, 4));
  const levels = [
    ["connected-00", 1],
    ["connected-25", 2],
    ["connected-50", 3],
    ["connected-75", 4],
    ["connected-100", 4],
    ["0", 1],
    ["20", 2],
    ["40", 2],
    ["60", 3],
    ["80", 4],
    ["100", 4]
  ];
  for (const [name, lv] of levels) {
    ci("status", "network-wireless-" + name, (i) => wifi(i, lv));
    if (!name.startsWith("connected")) ci("status", `network-wireless-${name}-locked`, (i) => wifi(i, lv, true));
  }
  ci("status", "network-wired", (i) => wired(i));
  ci("status", "network-wired-unavailable", (i) => wired(i, true));
  ci("status", "network-flightmode-on", plane);
  ci("status", "network-bluetooth network-bluetooth-activated bluetooth-active", (i) => bt(i));
  ci("status", "network-bluetooth-inactive bluetooth-disabled", (i) => bt(i, true));
  ci("status", "notification notifications", (i) => bell(i));
  ci("status", "notification-active", (i) => bell(i, true));
  ci("status", "notification-disabled notifications-disabled", (i) => bell(i, false, true));
  ci("status", "audio-volume audio-volume-high", (i) => vol(i, 2));
  ci("status", "audio-volume-medium", (i) => vol(i, 1));
  ci("status", "audio-volume-low", (i) => vol(i, 0));
  ci("status", "audio-volume-muted", (i) => vol(i, 0, true));
  ci("status", "microphone-sensitivity audio-input-microphone", (i) => mic(i));
  ci("status", "microphone-sensitivity-muted audio-input-microphone-muted", (i) => mic(i, true));
  ci("status", "fcitx-rime", (i) => keycap(i, "\u4E2D", 23));
  ci("status", "input-keyboard", (i) => keycap(i, "EN", 16));
  for (let lv = 0; lv <= 100; lv += 10) {
    const name = "battery-" + String(lv).padStart(3, "0");
    ci("status", name, (i) => battery(i, lv));
    ci("status", name + "-charging", (i) => battery(i, lv, true));
  }
  const named = [
    ["battery", 100],
    ["battery-full", 100],
    ["battery-good", 70],
    ["battery-low", 30],
    ["battery-caution", 10],
    ["battery-empty", 0]
  ];
  for (const [n, lv] of named) {
    ci("status", n, (i) => battery(i, lv));
    ci("status", n + "-charging", (i) => battery(i, lv, true));
  }
  ci("status", "battery-missing battery-missing-charging", (i) => battery(i, 0, false, true));
  return out2;
}
var DIRS = [["apps", 48, "Applications"], ["status", 22, "Status"], ["places", 48, "Places"], ["actions", 22, "Actions"]];
function indexTheme(p, base, comment) {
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
var gen24 = {
  id: "icons-classic",
  themes: ["machine"],
  params: {
    // the icon themes the rest comes from, first one first, as index.theme's Inherits takes them
    base: "Tango,Flat-Remix-Yellow-Dark",
    // index.theme's Comment; {base} is the value above
    comment: "Colour icons in the classic way for the panel, the tray, folders and the file manager; the rest is {base}.",
    // the app icons written: the name the desktop asks for, to one of APP_DRAWINGS
    apps: { "com.mitchellh.ghostty": "terminal", "org.kde.dolphin": "cabinet", "preferences-system": "settings" }
  },
  files({ p, params }) {
    const out2 = [text(`${p.id}/index.theme`, indexTheme(p, params.base, params.comment))];
    for (const [name, [folder2, fn]] of table(params.apps)) {
      const i = new Icon(p);
      const body = thin(fn(i));
      out2.push(text(
        `${p.id}/${folder2}/scalable/${name}.svg`,
        `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
<defs>${i.defs.join("")}</defs>
${body}
</svg>
`
      ));
    }
    return out2;
  }
};

// src/ports/gens-icons-classic.ts
var LIST5 = [gen24];

// src/ports/windows-terminal/gen.ts
var SLOTS = ["black", "red", "green", "yellow", "blue", "purple", "cyan", "white"];
var bright = (s) => "bright" + s[0].toUpperCase() + s.slice(1);
function scheme2(p) {
  const c2 = ansi(p.key);
  return {
    name: `POI ${p.title}`,
    background: p.term_bg ?? p.bg,
    foreground: p.term_fg,
    cursorColor: p.accent,
    selectionBackground: p.accent_dim,
    ...Object.fromEntries(SLOTS.map((s, i) => [s, c2[i]])),
    ...Object.fromEntries(SLOTS.map((s, i) => [bright(s), c2[i + 8]]))
  };
}
var gen25 = {
  id: "windows-terminal",
  // one file carries both themes, so it is written once, for machine
  themes: ["machine"],
  files(ctx) {
    const schemes = THEMES.map((t2) => scheme2(t2 === ctx.theme ? ctx.p : palette(t2)));
    return [text("poi.json", JSON.stringify({ schemes }, null, 2) + "\n")];
  }
};

// src/ports/vscode/gen.ts
function tones2(p) {
  const h = p.herdr;
  return {
    bg: p.term_bg ?? p.bg,
    chip: h?.chip ?? p.bg1,
    row: h?.row ?? p.panel,
    hover: h?.hover ?? p.surface2,
    line: h?.line ?? p.faint,
    dim: p.term_dim ?? p.comment,
    mute: h?.mute ?? p.mute,
    tx: p.term_fg
  };
}
var ANSI = ["Black", "Red", "Green", "Yellow", "Blue", "Magenta", "Cyan", "White"];
function colors(p) {
  const { bg, chip, row: row2, hover, line, dim, mute, tx } = tones2(p), c2 = ansi(p.key);
  return {
    focusBorder: p.accent,
    foreground: tx,
    disabledForeground: dim,
    descriptionForeground: mute,
    errorForeground: p.red_b,
    "icon.foreground": mute,
    "selection.background": p.accent_dim,
    "widget.border": line,
    "widget.shadow": bg,
    "scrollbar.shadow": bg,
    "textLink.foreground": p.blue_b,
    "textLink.activeForeground": p.blue_b,
    "textPreformat.foreground": p.special,
    "textBlockQuote.background": chip,
    "textBlockQuote.border": line,
    "textCodeBlock.background": chip,
    "editor.background": bg,
    "editor.foreground": tx,
    "editorCursor.foreground": p.accent,
    "editorCursor.background": p.on_accent,
    "editor.selectionBackground": p.accent_dim,
    "editor.inactiveSelectionBackground": p.accent_dim + "99",
    "editor.selectionHighlightBackground": p.accent_dim + "66",
    "editor.wordHighlightBackground": p.accent_dim + "40",
    "editor.wordHighlightStrongBackground": p.accent_dim + "66",
    "editor.findMatchBackground": p.accent_dim,
    "editor.findMatchBorder": p.accent,
    "editor.findMatchHighlightBackground": p.accent_dim + "99",
    "editor.lineHighlightBackground": chip,
    "editorLineNumber.foreground": dim,
    "editorLineNumber.activeForeground": p.ink,
    "editorIndentGuide.background1": line,
    "editorIndentGuide.activeBackground1": dim,
    "editorWhitespace.foreground": line,
    "editorRuler.foreground": line,
    "editorBracketMatch.background": row2,
    "editorBracketMatch.border": mute,
    "editorGutter.background": bg,
    "editorGutter.addedBackground": p.green,
    "editorGutter.modifiedBackground": p.warn,
    "editorGutter.deletedBackground": p.red,
    "editorError.foreground": p.red_b,
    "editorWarning.foreground": p.warn,
    "editorInfo.foreground": p.blue_b,
    "editorHint.foreground": p.cyan_b,
    "editorWidget.background": chip,
    "editorWidget.foreground": tx,
    "editorWidget.border": line,
    "editorSuggestWidget.background": chip,
    "editorSuggestWidget.foreground": tx,
    "editorSuggestWidget.border": line,
    "editorSuggestWidget.selectedBackground": p.accent,
    "editorSuggestWidget.selectedForeground": p.on_accent,
    "editorSuggestWidget.highlightForeground": p.blue_b,
    "editorSuggestWidget.focusHighlightForeground": p.on_accent,
    "editorHoverWidget.background": chip,
    "editorHoverWidget.foreground": tx,
    "editorHoverWidget.border": line,
    "diffEditor.insertedTextBackground": p.green + "26",
    "diffEditor.removedTextBackground": p.red + "26",
    "peekView.border": line,
    "peekViewEditor.background": chip,
    "peekViewResult.background": bg,
    "peekViewTitle.background": bg,
    "editorGroup.border": line,
    "editorGroupHeader.tabsBackground": bg,
    "editorGroupHeader.tabsBorder": line,
    "tab.activeBackground": bg,
    "tab.activeForeground": tx,
    "tab.activeBorderTop": p.frame,
    "tab.inactiveBackground": bg,
    "tab.inactiveForeground": dim,
    "tab.border": line,
    "tab.hoverBackground": chip,
    "tab.hoverForeground": tx,
    "tab.unfocusedActiveForeground": mute,
    "breadcrumb.background": bg,
    "breadcrumb.foreground": dim,
    "breadcrumb.focusForeground": tx,
    "breadcrumb.activeSelectionForeground": tx,
    "sideBar.background": bg,
    "sideBar.foreground": tx,
    "sideBar.border": line,
    "sideBarTitle.foreground": mute,
    "sideBarSectionHeader.background": bg,
    "sideBarSectionHeader.foreground": mute,
    "sideBarSectionHeader.border": line,
    "activityBar.background": bg,
    "activityBar.foreground": tx,
    "activityBar.inactiveForeground": dim,
    "activityBar.border": line,
    "activityBar.activeBorder": p.frame,
    "activityBarBadge.background": line,
    "activityBarBadge.foreground": tx,
    "statusBar.background": bg,
    "statusBar.foreground": mute,
    "statusBar.border": line,
    "statusBar.noFolderBackground": bg,
    "statusBar.noFolderForeground": mute,
    "statusBar.debuggingBackground": p.warn,
    "statusBar.debuggingForeground": p.bg,
    "statusBarItem.hoverBackground": row2,
    "statusBarItem.remoteBackground": row2,
    "statusBarItem.remoteForeground": tx,
    "statusBarItem.errorBackground": bg,
    "statusBarItem.errorForeground": p.red_b,
    "statusBarItem.warningBackground": bg,
    "statusBarItem.warningForeground": p.warn,
    "titleBar.activeBackground": bg,
    "titleBar.activeForeground": tx,
    "titleBar.inactiveBackground": bg,
    "titleBar.inactiveForeground": dim,
    "titleBar.border": line,
    "panel.background": bg,
    "panel.border": line,
    "panelTitle.activeForeground": tx,
    "panelTitle.inactiveForeground": dim,
    "panelTitle.activeBorder": p.frame,
    "list.activeSelectionBackground": p.accent,
    "list.activeSelectionForeground": p.on_accent,
    "list.activeSelectionIconForeground": p.on_accent,
    "list.inactiveSelectionBackground": hover,
    "list.inactiveSelectionForeground": tx,
    "list.hoverBackground": row2,
    "list.hoverForeground": tx,
    "list.focusBackground": p.accent,
    "list.focusForeground": p.on_accent,
    "list.focusOutline": p.accent,
    "list.highlightForeground": p.blue_b,
    "list.focusHighlightForeground": p.on_accent,
    "list.errorForeground": p.red_b,
    "list.warningForeground": p.warn,
    "list.dropBackground": p.accent_dim,
    "input.background": chip,
    "input.foreground": tx,
    "input.border": line,
    "input.placeholderForeground": dim,
    "inputOption.activeBorder": p.accent,
    "inputOption.activeBackground": p.accent_dim,
    "inputOption.activeForeground": tx,
    "inputValidation.errorBackground": chip,
    "inputValidation.errorForeground": tx,
    "inputValidation.errorBorder": p.red_b,
    "inputValidation.warningBackground": chip,
    "inputValidation.warningForeground": tx,
    "inputValidation.warningBorder": p.warn,
    "inputValidation.infoBackground": chip,
    "inputValidation.infoForeground": tx,
    "inputValidation.infoBorder": p.blue_b,
    "dropdown.background": chip,
    "dropdown.foreground": tx,
    "dropdown.border": line,
    "checkbox.background": chip,
    "checkbox.foreground": tx,
    "checkbox.border": line,
    "button.background": hover,
    "button.foreground": tx,
    "button.border": line,
    "button.hoverBackground": line,
    "button.secondaryBackground": row2,
    "button.secondaryForeground": tx,
    "button.secondaryHoverBackground": hover,
    "badge.background": line,
    "badge.foreground": tx,
    "progressBar.background": p.frame,
    "scrollbarSlider.background": line + "80",
    "scrollbarSlider.hoverBackground": line + "cc",
    "scrollbarSlider.activeBackground": dim + "cc",
    "menu.background": chip,
    "menu.foreground": tx,
    "menu.border": line,
    "menu.separatorBackground": line,
    "menu.selectionBackground": p.accent,
    "menu.selectionForeground": p.on_accent,
    "menubar.selectionBackground": row2,
    "menubar.selectionForeground": tx,
    "quickInput.background": chip,
    "quickInput.foreground": tx,
    "quickInputTitle.background": bg,
    "quickInputList.focusBackground": p.accent,
    "quickInputList.focusForeground": p.on_accent,
    "pickerGroup.border": line,
    "pickerGroup.foreground": mute,
    "notifications.background": chip,
    "notifications.foreground": tx,
    "notifications.border": line,
    "notificationCenterHeader.background": bg,
    "notificationCenterHeader.foreground": mute,
    "settings.headerForeground": tx,
    "settings.modifiedItemIndicator": p.warn,
    "gitDecoration.addedResourceForeground": p.green_b,
    "gitDecoration.untrackedResourceForeground": p.green_b,
    "gitDecoration.modifiedResourceForeground": p.warn,
    "gitDecoration.deletedResourceForeground": p.red_b,
    "gitDecoration.conflictingResourceForeground": p.magenta_b,
    "gitDecoration.ignoredResourceForeground": dim,
    "terminal.background": bg,
    "terminal.foreground": tx,
    "terminal.border": line,
    "terminal.selectionBackground": p.accent_dim,
    "terminalCursor.foreground": p.accent,
    "terminalCursor.background": p.on_accent,
    ...Object.fromEntries(ANSI.map((n, i) => [`terminal.ansi${n}`, c2[i]])),
    ...Object.fromEntries(ANSI.map((n, i) => [`terminal.ansiBright${n}`, c2[i + 8]]))
  };
}
function tokenColors(p) {
  const { dim, mute, tx } = tones2(p);
  const rule = (name, foreground, scope, fontStyle) => ({ name, scope, settings: fontStyle === void 0 ? { foreground } : { foreground, fontStyle } });
  return [
    rule("Comment", dim, ["comment", "punctuation.definition.comment"]),
    rule("Doc comment", mute, ["comment.block.documentation", "comment.line.documentation"]),
    rule("Variable, property", tx, [
      "variable",
      "variable.other.property",
      "variable.other.object.property",
      "support.type.property-name",
      "meta.object-literal.key",
      "meta.embedded",
      "source.groovy.embedded"
    ]),
    rule("Special variable", p.magenta_b, ["variable.language"]),
    rule("Keyword", p.keyword, [
      "keyword",
      "storage",
      "storage.type",
      "storage.modifier",
      "keyword.operator.new",
      "keyword.operator.expression",
      "keyword.operator.logical.python"
    ]),
    rule("Operator", p.ink2, ["keyword.operator"]),
    rule("Preprocessor", p.magenta_b, [
      "meta.preprocessor",
      "keyword.control.directive",
      "punctuation.definition.directive"
    ]),
    rule("Tag", p.keyword, ["entity.name.tag"]),
    rule("Attribute", p.warn, ["entity.other.attribute-name"]),
    rule("Function", p.blue_b, ["entity.name.function", "support.function", "meta.function-call.generic"]),
    rule("Type, constructor, enum", p.cyan_b, [
      "entity.name.type",
      "entity.name.class",
      "entity.name.namespace",
      "entity.other.inherited-class",
      "support.type",
      "support.class"
    ]),
    rule("Constant, number, boolean", p.warn, [
      "constant",
      "constant.numeric",
      "constant.language",
      "support.constant",
      "variable.other.constant",
      "variable.other.enummember"
    ]),
    rule("Label", p.special, ["entity.name.label"]),
    rule("String", p.green_b, ["string", "markup.inline.raw", "markup.fenced_code.block", "markup.raw"]),
    rule("Escape, regular expression, symbol", p.special, [
      "constant.character.escape",
      "string.regexp",
      "constant.other.symbol",
      "constant.other.placeholder"
    ]),
    rule("Punctuation", mute, ["punctuation", "meta.brace", "punctuation.definition.tag"]),
    rule("Special punctuation", p.special, [
      "punctuation.definition.template-expression",
      "punctuation.section.embedded"
    ]),
    // headings and list markers: the keyword colour, which reads on both themes (Samaritan's accent red does not)
    rule("List marker", p.keyword, [
      "punctuation.definition.list.begin.markdown",
      "beginning.punctuation.definition.list"
    ]),
    rule("Heading", p.keyword, ["markup.heading", "entity.name.section"], "bold"),
    rule("Emphasis", p.ink, ["markup.italic"], "italic"),
    rule("Strong", p.ink, ["markup.bold"], "bold"),
    rule("Link", p.blue_b, ["markup.underline.link", "string.other.link"]),
    rule("Inserted", p.green_b, ["markup.inserted"]),
    rule("Changed", p.warn, ["markup.changed"]),
    rule("Deleted", p.red_b, ["markup.deleted"]),
    rule("Invalid", p.red_b, ["invalid"])
  ];
}
function theme7(p) {
  return JSON.stringify({
    $schema: "vscode://schemas/color-theme",
    name: `POI ${p.title}`,
    type: "dark",
    colors: colors(p),
    tokenColors: tokenColors(p)
  }, null, 2) + "\n";
}
var themePath = (p) => `themes/${p.id}-color-theme.json`;
var gen26 = {
  id: "vscode",
  // one folder carries both themes, so it is written once, for machine
  themes: ["machine"],
  files(ctx) {
    const pals = THEMES.map((t2) => t2 === ctx.theme ? ctx.p : palette(t2));
    const pkg = {
      name: "poi-theme",
      displayName: "POI",
      version: "0.1.0",
      publisher: "poi-theme",
      description: pals.map((p) => `POI ${p.title}: ${p.about}`).join(" "),
      license: "MIT",
      engines: { vscode: "^1.75.0" },
      categories: ["Themes"],
      contributes: { themes: pals.map((p) => ({ label: `POI ${p.title}`, uiTheme: "vs-dark", path: "./" + themePath(p) })) }
    };
    return [text("package.json", JSON.stringify(pkg, null, 2) + "\n"), ...pals.map((p) => text(themePath(p), theme7(p)))];
  }
};

// src/ports/rime-weasel/gen.ts
var KEYS = [
  "text_color",
  "candidate_text_color",
  "label_color",
  "comment_text_color",
  "back_color",
  "border_color",
  "hilited_text_color",
  "hilited_back_color",
  "hilited_candidate_text_color",
  "hilited_candidate_back_color",
  "hilited_label_color",
  "hilited_comment_text_color"
];
var SQUIRREL_NAME = { hilited_label_color: "hilited_candidate_label_color" };
var squirrel = new Map(SCHEME_COLORS);
var WEASEL_COLORS = KEYS.map((k) => [k, squirrel.get(SQUIRREL_NAME[k] ?? k)]);
var gen27 = {
  id: "rime-weasel",
  files({ p }) {
    const key2 = schemeKey(p);
    return [text("weasel.custom.yaml", `# Weasel custom settings: POI ${p.title}, the same colours as the Squirrel scheme on macOS.
# Not yet seen on a real Windows desktop: the key names are the ones in Weasel's own weasel.yaml, and the
# result has not been looked at. Weasel writes colours as 0xBBGGRR.
patch:
  style/color_scheme: ${key2}
  style/color_scheme_dark: ${key2}
  # square, with a one-pixel line round the window
  style/layout/border_width: 1
  style/layout/corner_radius: 0
  style/layout/round_corner: 0

  preset_color_schemes/${key2}:
    name: ${p.title}
    author: pseudoyu
${WEASEL_COLORS.map(([k, c2]) => `    ${k}: ${bgr(p[c2])}   # ${p[c2]}
`).join("")}`)];
  }
};

// src/ports/neovim/gen.ts
function groups(p, params) {
  const none = "NONE";
  const panel = p.panel, surface = p.surface2, surface2 = p.surface3, selection2 = p.accent_dim;
  const fg = p.fg, bright2 = p.ink, dim = p.ink2, muted = p.mute, comment = p.comment;
  const accent = p.accent, accentFg = p.on_accent, orange = p.special, yellowB = p.warn;
  const kw = p.keyword;
  return {
    // Editor
    Normal: { fg, bg: none },
    NormalNC: { fg, bg: none },
    NormalFloat: { fg, bg: panel },
    FloatBorder: { fg: surface2, bg: panel },
    FloatTitle: { fg: accent, bg: panel, bold: true },
    Cursor: { fg: panel, bg: accent },
    CursorLine: { bg: surface },
    CursorLineNr: { fg: accent, bold: true },
    LineNr: { fg: comment },
    SignColumn: { bg: none },
    FoldColumn: { fg: comment, bg: none },
    Folded: { fg: muted, bg: surface },
    ColorColumn: { bg: surface },
    VertSplit: { fg: surface2 },
    WinSeparator: { fg: surface2 },
    EndOfBuffer: { fg: panel },
    NonText: { fg: surface2 },
    Whitespace: { fg: surface2 },
    Visual: { bg: selection2 },
    Search: { fg: panel, bg: yellowB },
    IncSearch: { fg: accentFg, bg: accent },
    CurSearch: { fg: accentFg, bg: accent },
    Substitute: { fg: accentFg, bg: p.red },
    MatchParen: { fg: accent, bold: true, underline: true },
    Pmenu: { fg, bg: panel },
    PmenuSel: { fg: accentFg, bg: accent, bold: true },
    PmenuSbar: { bg: surface },
    PmenuThumb: { bg: surface2 },
    StatusLine: { fg: dim, bg: panel },
    StatusLineNC: { fg: comment, bg: panel },
    TabLine: { fg: dim, bg: surface },
    TabLineFill: { bg: none },
    TabLineSel: { fg: accentFg, bg: accent, bold: true },
    Title: { fg: accent, bold: true },
    Directory: { fg: p.blue_b },
    ErrorMsg: { fg: p.red_b },
    WarningMsg: { fg: accent, bold: true },
    MoreMsg: { fg: p.green_b },
    ModeMsg: { fg: bright2, bold: true },
    Question: { fg: p.cyan_b },
    WildMenu: { fg: accentFg, bg: accent },
    SpellBad: { sp: p.red_b, undercurl: true },
    SpellCap: { sp: yellowB, undercurl: true },
    Bold: { bold: true },
    Italic: { italic: true },
    Underlined: { underline: true },
    // Syntax: mostly grey and white, the keyword colour for the words that steer control flow
    Comment: { fg: comment },
    Constant: { fg: yellowB },
    String: { fg: p.green_b },
    Character: { fg: p.green_b },
    Number: { fg: yellowB },
    Boolean: { fg: yellowB },
    Float: { fg: yellowB },
    Identifier: { fg },
    Function: { fg: p.blue_b },
    Statement: { fg: kw },
    Keyword: { fg: kw },
    Conditional: { fg: kw },
    Repeat: { fg: kw },
    Exception: { fg: kw },
    Operator: { fg: dim },
    PreProc: { fg: p.magenta_b },
    Include: { fg: kw },
    Type: { fg: p.cyan_b },
    StorageClass: { fg: kw },
    Structure: { fg: p.cyan_b },
    Special: { fg: orange },
    SpecialChar: { fg: orange },
    Delimiter: { fg: muted },
    Tag: { fg: kw },
    Todo: { fg: accentFg, bg: accent, bold: true },
    Error: { fg: p.red_b },
    // Treesitter
    "@variable": { fg },
    "@variable.builtin": { fg: p.magenta_b },
    "@variable.parameter": { fg: dim },
    "@variable.member": { fg },
    "@property": { fg },
    "@function.builtin": { fg: p.cyan_b },
    "@constructor": { fg: p.cyan_b },
    "@keyword.return": { fg: kw, bold: true },
    "@punctuation.bracket": { fg: muted },
    "@punctuation.delimiter": { fg: muted },
    "@tag": { fg: kw },
    "@tag.attribute": { fg: yellowB },
    "@tag.delimiter": { fg: muted },
    "@markup.heading": { fg: accent, bold: true },
    "@markup.link": { fg: p.blue_b, underline: true },
    "@markup.raw": { fg: p.green_b },
    "@markup.list": { fg: accent },
    // Diagnostics
    DiagnosticError: { fg: p.red_b },
    DiagnosticWarn: { fg: yellowB },
    DiagnosticInfo: { fg: p.blue_b },
    DiagnosticHint: { fg: p.cyan_b },
    DiagnosticOk: { fg: p.green_b },
    DiagnosticUnderlineError: { sp: p.red_b, underline: true },
    DiagnosticUnderlineWarn: { sp: yellowB, underline: true },
    DiagnosticUnderlineInfo: { sp: p.blue_b, underline: true },
    DiagnosticUnderlineHint: { sp: p.cyan_b, underline: true },
    LspInlayHint: { fg: comment, bg: surface },
    LspReferenceText: { bg: surface2 },
    LspReferenceRead: { bg: surface2 },
    LspReferenceWrite: { bg: surface2 },
    // Git and diffs
    DiffAdd: { bg: params.diffAdd },
    DiffChange: { bg: surface },
    DiffDelete: { fg: p.red, bg: params.diffDelete },
    DiffText: { bg: surface2 },
    Added: { fg: p.green_b },
    Changed: { fg: yellowB },
    Removed: { fg: p.red_b },
    GitSignsAdd: { fg: p.green },
    GitSignsChange: { fg: p.yellow },
    GitSignsDelete: { fg: p.red },
    MiniDiffSignAdd: { fg: p.green },
    MiniDiffSignChange: { fg: p.yellow },
    MiniDiffSignDelete: { fg: p.red },
    // Plugins
    SnacksIndent: { fg: surface },
    SnacksIndentScope: { fg: surface2 },
    SnacksPickerMatch: { fg: accent, bold: true },
    SnacksPickerDir: { fg: muted },
    BlinkCmpMenuSelection: { fg: accentFg, bg: accent },
    BlinkCmpLabelMatch: { fg: accent, bold: true },
    BlinkCmpDoc: { fg, bg: panel },
    BlinkCmpDocBorder: { fg: surface2, bg: panel },
    InclineNormal: { fg: bright2, bg: surface },
    InclineNormalNC: { fg: muted, bg: panel },
    OilDir: { fg: p.blue_b }
  };
}
var KEYS2 = ["fg", "bg", "sp", "bold", "italic", "underline", "undercurl"];
var luaKey = (name) => /^[A-Za-z_]\w*$/.test(name) ? name : `["${name}"]`;
var luaSpec = (s) => "{ " + KEYS2.filter((k) => s[k] !== void 0).map((k) => `${k} = ${s[k] === true ? "true" : `"${s[k]}"`}`).join(", ") + " }";
function colorscheme(p, params) {
  return `-- POI ${p.title}: ${p.about}
-- Generated by poi-theme from tokens/${p.key}.json. Put it in ~/.config/nvim/colors/, then: colorscheme ${p.id}
-- Normal has no background: the terminal's own shows through.
vim.cmd("hi clear")
vim.o.background = "dark"
vim.g.colors_name = "${p.id}"

local groups = {
${Object.entries(groups(p, params)).map(([name, s]) => `  ${luaKey(name)} = ${luaSpec(s)},
`).join("")}}
for name, spec in pairs(groups) do
  vim.api.nvim_set_hl(0, name, spec)
end

-- Terminal buffers take the terminal theme's 16 colours.
local term = {
${ansi(p.key).map((c2) => `  "${c2}",
`).join("")}}
for i, v in ipairs(term) do
  vim.g["terminal_color_" .. (i - 1)] = v
end
`;
}
var gen28 = {
  id: "neovim",
  // diffAdd, diffDelete: the backgrounds of added and deleted lines in a diff, which the palette has no colour for
  params: { diffAdd: "#16301c", diffDelete: "#331014" },
  files({ p, params }) {
    return [text(`colors/${p.id}.lua`, colorscheme(p, params))];
  }
};

// src/ports/slack/gen.ts
var sidebar = (p) => [p.panel, p.accent, p.green_b, p.red];
var gen29 = {
  id: "slack",
  files({ p }) {
    return [text("sidebar-theme.txt", sidebar(p).map((c2) => c2.toUpperCase()).join(",") + "\n")];
  }
};

// src/ports/gens-new.ts
var LIST6 = [gen25, gen26, gen27, gen28, gen29];

// src/ports/css/components.ts
var COMPONENTS = `* { box-sizing: border-box; }
html, body { margin: 0; }
body { background: var(--desk); color: var(--color-text); font: var(--type-body); -webkit-font-smoothing: antialiased; font-variant-numeric: tabular-nums; -webkit-text-size-adjust: 100%; }
a { color: inherit; text-decoration: none; }
h1, h2, h3, p { margin: 0; }
button { font: inherit; color: inherit; }
::selection { background: var(--color-sel); color: var(--color-on-sel); }
.mono { font-family: var(--font-mono); }
.muted { color: var(--color-text-muted); }
.sec { color: var(--color-text-secondary); }
.grow { flex: 1; min-width: 0; }
.lbl { font: var(--type-label); letter-spacing: .08em; text-transform: uppercase; color: var(--color-text-muted); }
.a { color: var(--color-link); text-decoration: underline; text-underline-offset: 3px; }

/* status line: the desk's own strip, readouts sit in sunken wells */
.bar { min-height: 28px; display: flex; align-items: center; gap: 2px; padding: 0 8px; background: var(--bar-bg); color: var(--bar-text); box-shadow: inset 0 -1px var(--bar-line); font: 400 13px/18px var(--font-body); min-width: 0; }
.brand { display: inline-flex; align-items: center; gap: 8px; margin-right: 10px; font: 600 12px/18px var(--font-mono); letter-spacing: .16em; text-transform: uppercase; color: var(--bar-brand); flex: none; }
/* the mark: four corners around a point */
.brand i { width: 14px; height: 14px; display: inline-block; flex: none; background:
  linear-gradient(currentColor, currentColor) 0 0/5px 2px, linear-gradient(currentColor, currentColor) 0 0/2px 5px,
  linear-gradient(currentColor, currentColor) 100% 0/5px 2px, linear-gradient(currentColor, currentColor) 100% 0/2px 5px,
  linear-gradient(currentColor, currentColor) 0 100%/5px 2px, linear-gradient(currentColor, currentColor) 0 100%/2px 5px,
  linear-gradient(currentColor, currentColor) 100% 100%/5px 2px, linear-gradient(currentColor, currentColor) 100% 100%/2px 5px,
  linear-gradient(currentColor, currentColor) 50% 50%/4px 4px; background-repeat: no-repeat; }
.bar .nav { height: 22px; padding: 0 9px; display: inline-flex; align-items: center; color: var(--bar-dim); white-space: nowrap; }
.bar .nav.on, .bar .nav:hover { color: var(--bar-text); }
.bar .cell { height: 20px; padding: 0 8px; display: inline-flex; align-items: center; gap: 6px; font: 500 11px/1 var(--font-mono); letter-spacing: .06em; text-transform: uppercase; color: var(--bar-dim); border: 1px solid; border-color: var(--bar-well); white-space: nowrap; background: transparent; }
.bar .cell b { font-weight: 500; color: var(--bar-text); }
.bar .looks { display: inline-flex; margin: 0 6px; }
.bar .looks > * { height: 20px; padding: 0 8px; margin-left: -1px; display: inline-flex; align-items: center; font: 500 11px/1 var(--font-mono); letter-spacing: .06em; text-transform: uppercase; color: var(--bar-dim); border: 1px solid var(--bar-line); background: transparent; cursor: pointer; white-space: nowrap; }
.bar .looks > .on { background: var(--color-sel); color: var(--color-on-sel); border-color: var(--color-sel); font-weight: 600; }

/* the window */
.win { position: relative; max-width: 1160px; margin: 36px auto 44px; background: var(--color-bg); border: 1px solid var(--edge-k); box-shadow: var(--raise); }
.wbar { height: 24px; display: flex; align-items: center; gap: 10px; padding: 0 8px; background: var(--color-title); color: var(--color-title-text); font: 600 12px/1 var(--font-body); white-space: nowrap; }
.wbar .meta { font: 500 11px/1 var(--font-mono); letter-spacing: .06em; text-transform: uppercase; color: var(--color-title-dim); }
/* a window drawn inside the page is not the one in front: its name is dim, the accent stays on the front one */
.wbar.back > span:first-child { color: var(--color-title-dim); }
.sect { padding: 44px 48px; border-top: 1px solid var(--groove-a); box-shadow: inset 0 1px var(--groove-b); }
.sect:first-of-type { border-top: 0; box-shadow: none; }
.sect > .lbl { display: block; margin-bottom: 6px; }
.sect h2 { font: var(--type-title); text-wrap: balance; }
.sect .lead { max-width: 640px; margin-top: 8px; color: var(--color-text-secondary); text-wrap: pretty; }

/* corner marks: on the one thing in focus */
.cmk { position: relative; }
.cmk::after { content: ""; position: absolute; inset: -5px; pointer-events: none; z-index: 2; --m: var(--mark); --o: var(--mark-key);
  background:
  linear-gradient(var(--m), var(--m)) 1px 1px/10px 2px, linear-gradient(var(--m), var(--m)) 1px 1px/2px 10px,
  linear-gradient(var(--m), var(--m)) calc(100% - 1px) 1px/10px 2px, linear-gradient(var(--m), var(--m)) calc(100% - 1px) 1px/2px 10px,
  linear-gradient(var(--m), var(--m)) 1px calc(100% - 1px)/10px 2px, linear-gradient(var(--m), var(--m)) 1px calc(100% - 1px)/2px 10px,
  linear-gradient(var(--m), var(--m)) calc(100% - 1px) calc(100% - 1px)/10px 2px, linear-gradient(var(--m), var(--m)) calc(100% - 1px) calc(100% - 1px)/2px 10px,
  linear-gradient(var(--o), var(--o)) 0 0/12px 4px, linear-gradient(var(--o), var(--o)) 0 0/4px 12px,
  linear-gradient(var(--o), var(--o)) 100% 0/12px 4px, linear-gradient(var(--o), var(--o)) 100% 0/4px 12px,
  linear-gradient(var(--o), var(--o)) 0 100%/12px 4px, linear-gradient(var(--o), var(--o)) 0 100%/4px 12px,
  linear-gradient(var(--o), var(--o)) 100% 100%/12px 4px, linear-gradient(var(--o), var(--o)) 100% 100%/4px 12px;
  background-repeat: no-repeat; }

/* materials and controls */
.raised { background-color: var(--color-face); border: 1px solid var(--edge-k); box-shadow: var(--raise); }
.sunken { background-color: var(--color-surface); border: 1px solid; border-color: var(--well-edge); box-shadow: var(--well); }
.btn { height: 28px; padding: 0 12px; display: inline-flex; align-items: center; gap: 6px; font: 400 13px/18px var(--font-body); color: var(--color-text); white-space: nowrap; cursor: pointer; border: 1px solid var(--edge-k); background-color: var(--color-face); background-image: linear-gradient(var(--face-a), var(--face-b)); box-shadow: var(--raise); }
.btn:hover { background-image: linear-gradient(var(--face-hover-a), var(--face-hover-b)); }
.btn:active { background-image: none; background-color: var(--face-press); box-shadow: var(--press); }
.btn.primary { background-image: linear-gradient(var(--color-primary-a), var(--color-primary-b)); color: var(--color-primary-text); border-color: var(--color-primary-edge); box-shadow: var(--primary-raise); font-weight: 600; }
.btn.sm { height: 24px; padding: 0 8px; font-size: 12px; }
.seg { display: inline-flex; }
.seg > * { height: 26px; padding: 0 10px; margin-left: -1px; display: inline-flex; align-items: center; gap: 6px; font: 400 13px/18px var(--font-body); color: var(--color-text); white-space: nowrap; cursor: pointer; border: 1px solid var(--edge-k); background-color: var(--color-face); background-image: linear-gradient(var(--face-a), var(--face-b)); box-shadow: var(--raise); }
.seg > :first-child { margin-left: 0; }
.seg > .on { background-image: none; background-color: var(--face-press); box-shadow: var(--press); font-weight: 600; }
.seg > .on::before { content: ""; width: 6px; height: 6px; background: var(--color-sel); box-shadow: 0 0 0 1px var(--mark-key); flex: none; }
.field { height: 28px; padding: 0 8px; display: flex; align-items: center; gap: 8px; background-color: var(--color-surface); border: 1px solid; border-color: var(--well-edge); box-shadow: var(--well); font: 400 13px/18px var(--font-body); color: var(--color-text); min-width: 0; }
input.field, select.field { width: 100%; border-radius: 0; outline: 0; appearance: none; }
.kbd { font: 500 11px/16px var(--font-mono); padding: 0 4px; min-width: 18px; text-align: center; color: var(--color-text-secondary); border: 1px solid var(--edge-lo); background: var(--color-surface); display: inline-block; }
.tag { display: inline-block; font: 600 10px/16px var(--font-mono); letter-spacing: .1em; text-transform: uppercase; padding: 0 6px; background: var(--color-sel); color: var(--color-on-sel); white-space: nowrap; }
.tag.quiet { background: transparent; color: var(--color-text-muted); box-shadow: inset 0 0 0 1px var(--edge-lo); }
/* what the keyboard is on gets the four corners, as the pointer's target does */
:focus-visible { outline: 2px solid var(--mark); outline-offset: 2px; box-shadow: 0 0 0 4px var(--mark-key); }

/* a command to copy: the text in a sunken well, the button raised beside it */
.cmd { display: flex; align-items: stretch; min-width: 0; }
.cmd code { flex: 1; min-width: 0; height: 36px; padding: 0 12px; display: flex; align-items: center; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font: 400 13px/20px var(--font-mono); color: var(--color-text); background-color: var(--color-surface); border: 1px solid; border-color: var(--well-edge); box-shadow: var(--well); }
.cmd code .p { color: var(--color-text-muted); margin-right: 8px; user-select: none; }
.cmd .btn { height: 36px; margin-left: -1px; }
.cmd.sm code { height: 28px; padding: 0 8px; font-size: 12px; }
.cmd.sm .btn { height: 28px; padding: 0 8px; font-size: 12px; }

/* code and the terminal */
.code { margin: 0; padding: 10px 12px; overflow: auto; white-space: pre; font: 400 12.5px/20px var(--font-mono); color: var(--color-text); background-color: var(--color-surface); border: 1px solid; border-color: var(--well-edge); box-shadow: var(--well); }
.code .k { color: var(--color-link); } .code .c { color: var(--color-text-muted); } .code .s { color: var(--color-ok); }
.term { margin: 0; padding: 10px 12px; overflow: hidden; white-space: pre; font: 400 12.5px/20px var(--font-mono); background: var(--color-term); color: var(--color-term-text); border: 1px solid var(--edge-k); }
.term .p { color: var(--color-term-accent); } .term .d { color: var(--color-term-dim); } .term .ok { color: var(--color-term-ok); }
.caret { display: inline-block; width: 8px; height: 15px; vertical-align: -3px; background: var(--color-caret); }

/* etched group box, its name sitting on the frame line */
.group { position: relative; padding: 18px 16px 16px; border: 1px solid var(--edge-lo); box-shadow: 1px 1px 0 var(--groove-b), inset 1px 1px 0 var(--groove-b); }
.group > h3 { position: absolute; left: 10px; top: -10px; padding: 0 6px; background: var(--color-bg); font: 400 13px/20px var(--font-body); color: var(--color-text-secondary); }

/* tables: a sunken list with a raised header */
.tbl { background-color: var(--color-surface); border: 1px solid; border-color: var(--well-edge); box-shadow: var(--well); padding: 1px; font: var(--type-data); }
.tr { display: grid; gap: 12px; align-items: center; min-height: 30px; padding: 0 12px; }
.tr.head { min-height: 24px; font: 600 12px/16px var(--font-body); background: linear-gradient(var(--face-a), var(--face-b)); border-bottom: 1px solid var(--edge-k); box-shadow: var(--raise); }
.tr.band { min-height: 26px; background: var(--color-surface-2); color: var(--color-text-muted); font: var(--type-label); letter-spacing: .08em; text-transform: uppercase; }
.tr.sel, a.tr:hover, a.tr:focus-visible { background: var(--color-sel); color: var(--color-on-sel); }
.tr.sel .muted, .tr.sel .sec, a.tr:hover .muted, a.tr:hover .sec, a.tr:focus-visible .muted, a.tr:focus-visible .sec { color: inherit; }
.tr.sel .tag.quiet, a.tr:hover .tag.quiet, a.tr:focus-visible .tag.quiet { color: inherit; box-shadow: inset 0 0 0 1px currentColor; }

/* the Rime candidate window, as Squirrel, fcitx5 and Weasel draw it from the theme */
.ime { display: inline-flex; flex-direction: column; background: var(--ime-bg); border: 2px solid var(--ime-edge); color: var(--ime-text); font: 400 16px/24px "PingFang SC", "Hiragino Sans", "Noto Sans CJK SC", "Microsoft YaHei", sans-serif; white-space: nowrap; }
.ime .pre { padding: 4px 10px 0; font: 400 13px/20px var(--font-mono); color: var(--ime-pre); }
.ime .cands { display: flex; padding: 3px; }
.ime .cands span { padding: 3px 9px; display: inline-flex; align-items: baseline; gap: 6px; }
.ime .cands i { font: 400 12px/20px var(--font-mono); font-style: normal; color: var(--ime-dim); }
.ime .cands .on { background: var(--ime-sel); color: var(--ime-on-sel); }
.ime .cands .on i { color: var(--ime-on-sel); }
.ime.thin { border-width: 1px; }
.ime.vert .cands { flex-direction: column; }

.status { display: flex; gap: 2px; padding: 2px; border-top: 1px solid var(--groove-b); font: 400 12px/16px var(--font-body); color: var(--color-text-secondary); }
.status .cell { height: 22px; padding: 0 8px; display: flex; align-items: center; gap: 6px; border: 1px solid; border-color: var(--well-edge); white-space: nowrap; background: transparent; }
`;

// src/ports/css/gen.ts
var block = (selector, vars, scheme3) => `${selector} {
${Object.entries(vars).map(([k, v]) => `  --${k}: ${v};`).join("\n")}
  color-scheme: ${scheme3};
}
`;
function tokensCss() {
  return "/* POI: custom properties, generated from tokens/machine.json and tokens/samaritan.json. Do not edit. */\n" + block(':root, [data-appearance="light"]', webVars("machine", "light"), "light") + "\n" + block('[data-appearance="dark"]', webVars("machine", "dark"), "dark") + "\n" + block('[data-theme="samaritan"]', webVars("samaritan", "dark"), "dark");
}
var gen30 = {
  id: "css",
  themes: ["machine"],
  files() {
    const tokens2 = tokensCss();
    return [
      text("tokens.css", tokens2),
      text("poi.css", tokens2 + "\n/* Components */\n" + COMPONENTS)
    ];
  }
};

// src/ports/tailwind/gen.ts
var ROLE = {
  "desk": "desk",
  "color-bg": "bg",
  "color-face": "face",
  "color-surface": "surface",
  "color-surface-2": "surface-2",
  "color-fill": "fill",
  "color-fill-strong": "fill-strong",
  "color-text": "text",
  "color-text-secondary": "text-2",
  "color-text-muted": "text-3",
  "edge-hi": "edge-hi",
  "edge-lo": "edge-lo",
  "edge-k": "edge",
  "color-sel": "accent",
  "color-on-sel": "on-accent",
  "color-mark": "mark",
  "color-link": "link",
  "color-danger": "danger",
  "color-ok": "ok",
  "color-warn": "warn",
  "color-term": "term",
  "color-term-text": "term-text",
  "color-term-dim": "term-dim"
};
var gen31 = {
  id: "tailwind",
  themes: ["machine"],
  files() {
    const have = webVars("machine", "light");
    const lines2 = Object.entries(ROLE).filter(([v]) => v in have).map(([v, name]) => `  --color-poi-${name}: var(--${v});`);
    const theme9 = `@theme inline {
${lines2.join("\n")}
  --font-poi: var(--font-body);
  --font-poi-mono: var(--font-mono);
  --radius-poi: 0px;
}
`;
    return [text("poi.css", '/* POI for Tailwind CSS 4: @import "tailwindcss"; @import "poi-theme/tailwind"; */\n' + tokensCss() + "\n" + theme9)];
  }
};

// src/ports/gens-web.ts
var LIST7 = [gen30, gen31];

// src/ports/gens.ts
var LIST8 = [gen, ...LIST, ...LIST2, ...LIST3, ...LIST4, ...LIST5, ...LIST6, ...LIST7];
var GENS = Object.fromEntries(LIST8.map((g2) => [g2.id, g2]));
var BOTH_IN_ONE = /* @__PURE__ */ new Set(["windows-terminal", "vscode", "css", "tailwind"]);
function run(id, theme9, params = {}, naming = {}) {
  const g2 = GENS[id];
  if (!g2) throw new Error(`no generator ${id}`);
  if (g2.themes && !g2.themes.includes(theme9)) {
    if (!BOTH_IN_ONE.has(id)) return [];
    theme9 = g2.themes[0];
  }
  return g2.files({ theme: theme9, p: palette(theme9, naming), params: { ...g2.params ?? {}, ...params } });
}

// src/ports/manifest.ts
var LANGS = ["zh", "en", "ja"];
var ROOT_LANG = "en";
var langPath = (lang2) => lang2 === ROOT_LANG ? "" : "/" + lang2;
var say = (l, lang2) => l[LANGS.indexOf(lang2)].replace(/\b(npx|npm install) poi-theme\b/g, `$1 ${PKG}`);
var GROUPS = [
  ["terminal", ["\u7EC8\u7AEF\u548C\u547D\u4EE4\u884C", "Terminal and command line", "\u30BF\u30FC\u30DF\u30CA\u30EB\u3068\u30B3\u30DE\u30F3\u30C9\u30E9\u30A4\u30F3"]],
  ["editors", ["\u7F16\u8F91\u5668", "Editors", "\u30A8\u30C7\u30A3\u30BF"]],
  ["input", ["\u8F93\u5165\u6CD5", "Input methods", "\u5165\u529B\u30E1\u30BD\u30C3\u30C9"]],
  ["desktop", ["\u684C\u9762", "Desktop", "\u30C7\u30B9\u30AF\u30C8\u30C3\u30D7"]],
  ["apps", ["\u5E94\u7528", "Apps", "\u30A2\u30D7\u30EA"]],
  ["web", ["\u7F51\u9875", "Web", "Web"]]
];
var MAC = "macOS 27";
var ARCH = "Arch Linux, KDE Plasma 6";
var daily = (...on) => on.map((o) => [o, o === "macOS" ? MAC : ARCH, "daily"]);
var PORTS = [
  // ---- terminal ----
  {
    id: "ghostty",
    group: "terminal",
    name: "Ghostty",
    os: ["macos", "linux"],
    how: "cmd",
    gens: ["ghostty"],
    puts: [
      { put: "files", gen: "ghostty", to: "~/.config/ghostty/themes", only: "^{id}" },
      { put: "line", file: "~/.config/ghostty/config", match: "^theme\\s*=", line: "theme = {id}" }
    ],
    lead: ["\u85CF\u9752\u5E95\u7684\u7EC8\u7AEF\uFF1A\u5341\u516D\u8272\u3001\u6696\u767D\u7684\u5B57\u3001\u9EC4\u8272\u7684\u5149\u6807\u548C\u9009\u533A\u3002\u4E00\u4E2A\u4E3B\u9898\u6587\u4EF6\uFF0C\u914D\u7F6E\u91CC\u52A0\u4E00\u884C\u3002", "The navy terminal: sixteen colours, cream text, a yellow cursor and a yellow selection. One theme file and one line in your config.", "\u7D3A\u8272\u306E\u30BF\u30FC\u30DF\u30CA\u30EB\u300216 \u8272\u3001\u30AF\u30EA\u30FC\u30E0\u8272\u306E\u6587\u5B57\u3001\u9EC4\u8272\u306E\u30AB\u30FC\u30BD\u30EB\u3068\u9078\u629E\u7BC4\u56F2\u3002\u30C6\u30FC\u30DE\u30D5\u30A1\u30A4\u30EB 1 \u3064\u3068\u3001\u8A2D\u5B9A\u306B 1 \u884C\u3002"],
    then: [["\u91CD\u65B0\u8F7D\u5165 Ghostty \u7684\u914D\u7F6E\uFF1AmacOS \u6309 \u2318 \u21E7 ,\uFF0CLinux \u6309 Ctrl \u21E7 ,\u3002", "Reload Ghostty's config: \u2318 \u21E7 , on macOS, Ctrl \u21E7 , on Linux.", "Ghostty \u306E\u8A2D\u5B9A\u3092\u518D\u8AAD\u307F\u8FBC\u307F\u3057\u307E\u3059\u3002macOS \u306F \u2318 \u21E7 ,\u3001Linux \u306F Ctrl \u21E7 ,\u3002"]],
    know: [
      ["\u4F60\u81EA\u5DF1\u5728\u914D\u7F6E\u91CC\u5199\u7684\u989C\u8272\u4F18\u5148\u4E8E\u4E3B\u9898\u3002", "Colours your own config sets win over the theme's.", "\u81EA\u5206\u306E\u8A2D\u5B9A\u306B\u66F8\u3044\u305F\u8272\u306F\u3001\u30C6\u30FC\u30DE\u3088\u308A\u512A\u5148\u3055\u308C\u307E\u3059\u3002"],
      ["\u7528\u7EC8\u7AEF\u81EA\u5DF1 16 \u8272\u753B\u7684\u5DE5\u5177\u4E0D\u9700\u8981\u5355\u72EC\u7684\u7AEF\uFF1Abat\u3001delta\u3001lazygit \u90FD\u4F1A\u8DDF\u7740\u53D8\u3002", "Tools that draw with the terminal's own 16 colours need no port: bat, delta and lazygit follow.", "\u30BF\u30FC\u30DF\u30CA\u30EB\u306E 16 \u8272\u3067\u63CF\u304F\u30C4\u30FC\u30EB\u306B\u306F\u5C02\u7528\u306E\u30DD\u30FC\u30C8\u304C\u8981\u308A\u307E\u305B\u3093\u3002bat\u3001delta\u3001lazygit \u306F\u305D\u306E\u307E\u307E\u8FFD\u5F93\u3057\u307E\u3059\u3002"],
      ["Machine \u53E6\u5E26\u4E24\u4EFD\uFF1A{id}-data\uFF08\u6A44\u6984\u5E95\uFF0C\u770B\u8868\u683C\uFF09\u548C {id}-log\uFF08\u7EFF\u5E95\uFF0C\u770B\u65E5\u5FD7\uFF09\uFF0C\u7528 ghostty --theme={id}-data \u5F00\u3002", "Machine brings two more: {id}-data (olive, for tables) and {id}-log (green, for logs). Open one with ghostty --theme={id}-data.", "Machine \u306B\u306F\u3042\u3068 2 \u3064\u3042\u308A\u307E\u3059\u3002{id}-data\uFF08\u30AA\u30EA\u30FC\u30D6\u3001\u8868\u5411\u3051\uFF09\u3068 {id}-log\uFF08\u7DD1\u3001\u30ED\u30B0\u5411\u3051\uFF09\u3002ghostty --theme={id}-data \u3067\u958B\u304D\u307E\u3059\u3002"]
    ],
    seen: daily("macOS", "Linux")
  },
  {
    id: "windows-terminal",
    group: "terminal",
    name: "Windows Terminal",
    os: ["windows"],
    how: "cmd",
    gens: ["windows-terminal"],
    unverified: true,
    puts: [{ put: "files", gen: "windows-terminal", to: "~/AppData/Local/Microsoft/Windows Terminal/Fragments/poi-theme" }],
    lead: ["\u4E24\u5957\u914D\u8272\u65B9\u6848\u653E\u8FDB\u4E00\u4E2A\u7247\u6BB5\u6587\u4EF6\uFF0CWindows Terminal \u542F\u52A8\u65F6\u81EA\u5DF1\u8BFB\u3002", "Both colour schemes in one fragment file, which Windows Terminal reads when it starts.", "2 \u3064\u306E\u914D\u8272\u3092 1 \u3064\u306E\u30D5\u30E9\u30B0\u30E1\u30F3\u30C8\u30D5\u30A1\u30A4\u30EB\u306B\u5165\u308C\u307E\u3059\u3002Windows Terminal \u304C\u8D77\u52D5\u6642\u306B\u8AAD\u307F\u8FBC\u307F\u307E\u3059\u3002"],
    then: [["\u91CD\u5F00 Windows Terminal\uFF0C\u5728\u300C\u8BBE\u7F6E \u2192 \u914D\u7F6E\u6587\u4EF6 \u2192 \u5916\u89C2 \u2192 \u914D\u8272\u65B9\u6848\u300D\u91CC\u9009 POI Machine \u6216 POI Samaritan\u3002", "Restart Windows Terminal, then pick POI Machine or POI Samaritan under Settings \u2192 Profiles \u2192 Appearance \u2192 Color scheme.", "Windows Terminal \u3092\u518D\u8D77\u52D5\u3057\u3001\u300C\u8A2D\u5B9A \u2192 \u30D7\u30ED\u30D5\u30A1\u30A4\u30EB \u2192 \u5916\u89B3 \u2192 \u914D\u8272\u300D\u3067 POI Machine \u304B POI Samaritan \u3092\u9078\u3073\u307E\u3059\u3002"]],
    seen: [["Windows", "Windows 11", "checked"]]
  },
  {
    id: "herdr",
    group: "terminal",
    name: "herdr",
    os: ["macos", "linux"],
    how: "cmd",
    gens: ["herdr"],
    puts: [{ put: "block", file: "~/.config/herdr/config.toml", gen: "herdr", from: "herdr.toml", comment: "#", clash: "^\\[theme" }],
    lead: ["\u4FA7\u680F\u548C\u6807\u7B7E\u680F\u4E0D\u586B\u8272\uFF0C\u7528\u7EC8\u7AEF\u81EA\u5DF1\u7684\u5E95\uFF1B\u5F53\u524D\u6807\u7B7E\u548C\u9009\u4E2D\u884C\u662F\u5F3A\u8C03\u8272\u3002", "The sidebar and tab bar take the terminal's own background; the current tab and the selected row carry the accent.", "\u30B5\u30A4\u30C9\u30D0\u30FC\u3068\u30BF\u30D6\u30D0\u30FC\u306F\u5857\u3089\u305A\u3001\u30BF\u30FC\u30DF\u30CA\u30EB\u306E\u80CC\u666F\u3092\u305D\u306E\u307E\u307E\u4F7F\u3044\u307E\u3059\u3002\u73FE\u5728\u306E\u30BF\u30D6\u3068\u9078\u629E\u884C\u3060\u3051\u304C\u30A2\u30AF\u30BB\u30F3\u30C8\u8272\u3067\u3059\u3002"],
    then: [["\u8FD0\u884C herdr server reload-config\u3002", "Run herdr server reload-config.", "herdr server reload-config \u3092\u5B9F\u884C\u3057\u307E\u3059\u3002"]],
    know: [["config.toml \u91CC\u5DF2\u7ECF\u6709 [theme] \u7684\u8BDD\uFF0C\u5B89\u88C5\u5668\u4E0D\u52A8\u5B83\uFF0C\u4F1A\u628A\u8981\u52A0\u7684\u51E0\u884C\u6253\u5370\u51FA\u6765\u3002", "If config.toml already has a [theme] section the installer leaves it alone and prints the lines to add.", "config.toml \u306B [theme] \u304C\u65E2\u306B\u3042\u308B\u5834\u5408\u3001\u30A4\u30F3\u30B9\u30C8\u30FC\u30E9\u306F\u89E6\u3089\u305A\u3001\u8FFD\u52A0\u3059\u308B\u884C\u3092\u8868\u793A\u3057\u307E\u3059\u3002"]],
    seen: daily("macOS", "Linux")
  },
  {
    id: "claude-code",
    group: "terminal",
    name: "Claude Code",
    os: ["macos", "linux", "windows"],
    how: "cmd",
    gens: ["claude-code"],
    puts: [{ put: "files", gen: "claude-code", to: "~/.claude/themes", only: "\\.json$" }],
    lead: ["\u4E00\u4EFD\u81EA\u5B9A\u4E49\u4E3B\u9898\uFF1A\u6587\u5B57\u989C\u8272\u90FD\u5199\u6210\u7EC8\u7AEF\u7684 16 \u8272\uFF0C\u6240\u4EE5\u5728\u54EA\u4E2A\u7EC8\u7AEF\u91CC\u5C31\u662F\u54EA\u4E2A\u7EC8\u7AEF\u7684\u914D\u8272\u3002", "A custom theme whose text colours are the terminal's own 16, so it looks right in whichever terminal it runs in.", "\u6587\u5B57\u8272\u3092\u30BF\u30FC\u30DF\u30CA\u30EB\u306E 16 \u8272\u3067\u6307\u5B9A\u3057\u305F\u30AB\u30B9\u30BF\u30E0\u30C6\u30FC\u30DE\u3002\u3069\u306E\u30BF\u30FC\u30DF\u30CA\u30EB\u3067\u52D5\u304B\u3057\u3066\u3082\u3001\u305D\u306E\u914D\u8272\u306B\u5408\u3044\u307E\u3059\u3002"],
    then: [["\u5728 Claude Code \u91CC\u8F93\u5165 /theme\uFF0C\u9009 custom:{id}\u3002\u5DF2\u7ECF\u5F00\u7740\u7684\u4F1A\u8BDD\u8981\u91CD\u5F00\u624D\u6362\u3002", "Type /theme in Claude Code and pick custom:{id}. Sessions already open need a restart.", "Claude Code \u3067 /theme \u3068\u5165\u529B\u3057\u3001custom:{id} \u3092\u9078\u3073\u307E\u3059\u3002\u958B\u3044\u3066\u3044\u308B\u30BB\u30C3\u30B7\u30E7\u30F3\u306F\u518D\u8D77\u52D5\u304C\u5FC5\u8981\u3067\u3059\u3002"]],
    seen: daily("macOS", "Linux")
  },
  {
    id: "starship",
    group: "terminal",
    name: "Starship",
    os: ["macos", "linux", "windows"],
    how: "cmd",
    gens: ["starship"],
    puts: [{ put: "files", gen: "starship", to: "~/.config/poi" }],
    lead: ["\u4E24\u884C\u7684\u63D0\u793A\u7B26\uFF1A\u767D\u8272\u7684\u6846\u548C\u540D\u5B57\uFF0C\u63D0\u793A\u7B26\u662F\u5F3A\u8C03\u8272\uFF0C\u547D\u4EE4\u5931\u8D25\u624D\u7528\u7EA2\u3002", "A two-line prompt: white frame and names, the prompt mark in the accent, red only for a failed command.", "2 \u884C\u306E\u30D7\u30ED\u30F3\u30D7\u30C8\u3002\u67A0\u3068\u540D\u524D\u306F\u767D\u3001\u30D7\u30ED\u30F3\u30D7\u30C8\u8A18\u53F7\u306F\u30A2\u30AF\u30BB\u30F3\u30C8\u8272\u3001\u8D64\u306F\u5931\u6557\u3057\u305F\u30B3\u30DE\u30F3\u30C9\u3060\u3051\u3002"],
    then: [["\u5B83\u662F\u4E00\u6574\u4EFD\u63D0\u793A\u7B26\u914D\u7F6E\uFF0C\u4E0D\u53EA\u662F\u989C\u8272\uFF0C\u6240\u4EE5\u4E0D\u8986\u76D6\u4F60\u7684 starship.toml\u3002\u8981\u7528\u5B83\uFF1A\u5728 shell \u914D\u7F6E\u91CC\u52A0 export STARSHIP_CONFIG=~/.config/poi/starship.toml\u3002", "It is a whole prompt, not only colours, so it does not replace your starship.toml. To use it, add export STARSHIP_CONFIG=~/.config/poi/starship.toml to your shell's startup file.", "\u8272\u3060\u3051\u3067\u306A\u304F\u30D7\u30ED\u30F3\u30D7\u30C8\u5168\u4F53\u306E\u8A2D\u5B9A\u306A\u306E\u3067\u3001starship.toml \u306F\u4E0A\u66F8\u304D\u3057\u307E\u305B\u3093\u3002\u4F7F\u3046\u306B\u306F\u3001\u30B7\u30A7\u30EB\u306E\u8A2D\u5B9A\u306B export STARSHIP_CONFIG=~/.config/poi/starship.toml \u3092\u8FFD\u52A0\u3057\u307E\u3059\u3002"]],
    seen: daily("macOS", "Linux")
  },
  {
    id: "fastfetch",
    group: "terminal",
    name: "fastfetch",
    os: ["macos", "linux"],
    how: "cmd",
    gens: ["fastfetch"],
    puts: [{ put: "files", gen: "fastfetch", to: "~/.config/fastfetch" }],
    lead: ["\u56DB\u4E2A\u89D2\u56F4\u7740\u4E00\u4E2A\u70B9\u7684\u6807\u5FD7\uFF0C\u9879\u76EE\u540D\u7528\u5F3A\u8C03\u8272\u3002", "The mark, four corners around a point, as the logo, with keys in the accent.", "\u56DB\u9685\u3068\u4E2D\u5FC3\u306E\u70B9\u306E\u30DE\u30FC\u30AF\u3092\u30ED\u30B4\u306B\u3001\u9805\u76EE\u540D\u3092\u30A2\u30AF\u30BB\u30F3\u30C8\u8272\u306B\u3002"],
    then: [["\u8FD0\u884C fastfetch -c ~/.config/fastfetch/{id}.jsonc\u3002\u60F3\u8BA9\u5B83\u6210\u4E3A\u9ED8\u8BA4\uFF0C\u628A\u8FD9\u4E2A\u6587\u4EF6\u590D\u5236\u6210 config.jsonc\u3002", "Run fastfetch -c ~/.config/fastfetch/{id}.jsonc. To make it the default, copy that file to config.jsonc.", "fastfetch -c ~/.config/fastfetch/{id}.jsonc \u3092\u5B9F\u884C\u3057\u307E\u3059\u3002\u65E2\u5B9A\u306B\u3059\u308B\u306B\u306F\u3001\u3053\u306E\u30D5\u30A1\u30A4\u30EB\u3092 config.jsonc \u306B\u30B3\u30D4\u30FC\u3057\u307E\u3059\u3002"]],
    know: [["\u516C\u5F00\u7248\u7684\u6807\u5FD7\u662F\u91CD\u65B0\u753B\u7684\uFF0C\u548C\u4F5C\u8005\u81EA\u5DF1\u7535\u8111\u4E0A\u7528\u7684\u90A3\u4EFD\u4E0D\u540C\uFF0C\u8FD8\u6CA1\u6709\u5728\u7EC8\u7AEF\u91CC\u770B\u8FC7\u3002", "The logo in this release is a new drawing, not the one on the author's own computers, and has not been looked at in a terminal yet.", "\u516C\u958B\u7248\u306E\u30ED\u30B4\u306F\u63CF\u304D\u76F4\u3057\u305F\u3082\u306E\u3067\u3001\u4F5C\u8005\u306E\u74B0\u5883\u306E\u3082\u306E\u3068\u306F\u7570\u306A\u308A\u3001\u307E\u3060\u30BF\u30FC\u30DF\u30CA\u30EB\u3067\u78BA\u8A8D\u3057\u3066\u3044\u307E\u305B\u3093\u3002"]],
    seen: [["macOS", MAC, "checked"], ["Linux", ARCH, "checked"]]
  },
  {
    id: "btop",
    group: "terminal",
    name: "btop",
    os: ["macos", "linux"],
    how: "cmd",
    gens: ["btop"],
    puts: [
      { put: "files", gen: "btop", to: "~/.config/btop/themes" },
      { put: "line", file: "~/.config/btop/btop.conf", match: "^color_theme\\s*=", line: 'color_theme = "{id}"', onlyIfExists: true }
    ],
    lead: ["Machine \u7528\u6570\u636E\u7A97\u90A3\u5957\u989C\u8272\uFF1A\u6A44\u6984\u5E95\u3001\u5361\u5176\u8272\u7684\u5B57\uFF1BSamaritan \u7528\u5B83\u552F\u4E00\u7684\u8FD1\u9ED1\u3002", "Machine uses the data surface, olive with khaki text; Samaritan uses its one near-black.", "Machine \u306F\u30C7\u30FC\u30BF\u9762\u306E\u914D\u8272\uFF08\u30AA\u30EA\u30FC\u30D6\u306B\u30AB\u30FC\u30AD\u306E\u6587\u5B57\uFF09\u3001Samaritan \u306F\u552F\u4E00\u306E\u9ED2\u306B\u8FD1\u3044\u9762\u3092\u4F7F\u3044\u307E\u3059\u3002"],
    then: [["\u91CD\u5F00 btop\u3002", "Restart btop.", "btop \u3092\u518D\u8D77\u52D5\u3057\u307E\u3059\u3002"]],
    know: [["btop.conf \u91CC theme_background = false \u7684\u8BDD\uFF0Cbtop \u4E0D\u753B\u81EA\u5DF1\u7684\u5E95\uFF0C\u770B\u5230\u7684\u662F\u7EC8\u7AEF\u7684\u5E95\u8272\u3002", "With theme_background = false in btop.conf, btop draws no background of its own and you see the terminal's.", "btop.conf \u3067 theme_background = false \u306B\u3059\u308B\u3068\u3001btop \u306F\u80CC\u666F\u3092\u63CF\u304B\u305A\u3001\u30BF\u30FC\u30DF\u30CA\u30EB\u306E\u80CC\u666F\u304C\u898B\u3048\u307E\u3059\u3002"]],
    seen: daily("macOS", "Linux")
  },
  {
    id: "atuin",
    group: "terminal",
    name: "Atuin",
    os: ["macos", "linux"],
    how: "cmd",
    gens: ["atuin"],
    puts: [
      { put: "files", gen: "atuin", to: "~/.config/atuin/themes" },
      { put: "blocktext", file: "~/.config/atuin/config.toml", body: '[theme]\nname = "{id}"', comment: "#", clash: "^\\[theme\\]" }
    ],
    lead: ["\u5386\u53F2\u641C\u7D22\u754C\u9762\u7684\u989C\u8272\uFF1A\u9009\u4E2D\u7684\u90A3\u6761\u662F\u5F3A\u8C03\u8272\u3002", "The history search's colours: the selected entry carries the accent.", "\u5C65\u6B74\u691C\u7D22\u306E\u914D\u8272\u3002\u9078\u629E\u4E2D\u306E\u9805\u76EE\u304C\u30A2\u30AF\u30BB\u30F3\u30C8\u8272\u3067\u3059\u3002"],
    seen: daily("macOS", "Linux")
  },
  {
    id: "fzf",
    group: "terminal",
    name: "fzf",
    os: ["macos", "linux", "windows"],
    how: "cmd",
    gens: ["fzf"],
    puts: [{ put: "files", gen: "fzf", to: "~/.config/poi", strip: "", only: "^colors$" }],
    lead: ["\u4E00\u884C --color \u53C2\u6570\uFF1A\u5339\u914D\u7684\u5B57\u3001\u63D0\u793A\u7B26\u548C\u6307\u9488\u662F\u5F3A\u8C03\u8272\u3002", "One --color option: matches, the prompt and the pointer in the accent.", "--color \u30AA\u30D7\u30B7\u30E7\u30F3 1 \u884C\u3002\u4E00\u81F4\u90E8\u5206\u3001\u30D7\u30ED\u30F3\u30D7\u30C8\u3001\u30DD\u30A4\u30F3\u30BF\u304C\u30A2\u30AF\u30BB\u30F3\u30C8\u8272\u3067\u3059\u3002"],
    then: [['\u5728 shell \u914D\u7F6E\u91CC\u52A0\u4E00\u884C\uFF1Aexport FZF_DEFAULT_OPTS="$FZF_DEFAULT_OPTS $(cat ~/.config/poi/colors)"', `Add one line to your shell's startup file: export FZF_DEFAULT_OPTS="$FZF_DEFAULT_OPTS $(cat ~/.config/poi/colors)"`, '\u30B7\u30A7\u30EB\u306E\u8A2D\u5B9A\u306B 1 \u884C\u8FFD\u52A0\u3057\u307E\u3059: export FZF_DEFAULT_OPTS="$FZF_DEFAULT_OPTS $(cat ~/.config/poi/colors)"']],
    seen: daily("macOS", "Linux")
  },
  // ---- editors ----
  {
    id: "neovim",
    group: "editors",
    name: "Neovim",
    os: ["macos", "linux", "windows"],
    how: "cmd",
    gens: ["neovim"],
    puts: [{ put: "files", gen: "neovim", to: "~/.config/nvim" }],
    lead: ["\u4E00\u4EFD\u81EA\u5E26\u5168\u90E8\u989C\u8272\u7684 colorscheme\uFF0C\u4E0D\u4F9D\u8D56\u63D2\u4EF6\u3002", "A colorscheme that carries all its colours and needs no plugin.", "\u3059\u3079\u3066\u306E\u8272\u3092\u81EA\u524D\u3067\u6301\u3064 colorscheme\u3002\u30D7\u30E9\u30B0\u30A4\u30F3\u306F\u4E0D\u8981\u3067\u3059\u3002"],
    then: [['\u5728 Neovim \u91CC\u8FD0\u884C :colorscheme {id}\uFF0C\u60F3\u957F\u671F\u7528\u5C31\u5199\u8FDB init.lua\uFF1Avim.cmd.colorscheme("{id}")', 'Run :colorscheme {id} in Neovim; to keep it, put vim.cmd.colorscheme("{id}") in init.lua.', 'Neovim \u3067 :colorscheme {id} \u3092\u5B9F\u884C\u3057\u307E\u3059\u3002\u5E38\u7528\u3059\u308B\u306A\u3089 init.lua \u306B vim.cmd.colorscheme("{id}") \u3092\u66F8\u304D\u307E\u3059\u3002']],
    know: [["\u6BCF\u4E2A\u9AD8\u4EAE\u7EC4\u7684\u989C\u8272\u548C\u4F5C\u8005\u65E5\u5E38\u7528\u7684\u624B\u5199\u914D\u7F6E\u4E00\u81F4\uFF0C\u8FD9\u4EFD\u751F\u6210\u7684\u6587\u4EF6\u672C\u8EAB\u8FD8\u6CA1\u6709\u65E5\u5E38\u7528\u8FC7\u3002", "Every highlight group has the colours of the hand-written config the author uses daily; this generated file itself has not been in daily use yet.", "\u5404\u30CF\u30A4\u30E9\u30A4\u30C8\u30B0\u30EB\u30FC\u30D7\u306E\u8272\u306F\u3001\u4F5C\u8005\u304C\u65E5\u5E38\u4F7F\u3063\u3066\u3044\u308B\u624B\u66F8\u304D\u306E\u8A2D\u5B9A\u3068\u540C\u3058\u3067\u3059\u3002\u3053\u306E\u751F\u6210\u30D5\u30A1\u30A4\u30EB\u81EA\u4F53\u306F\u3001\u307E\u3060\u65E5\u5E38\u3067\u306F\u4F7F\u3063\u3066\u3044\u307E\u305B\u3093\u3002"]],
    seen: [["macOS", MAC, "checked"], ["Linux", ARCH, "checked"]]
  },
  {
    id: "zed",
    group: "editors",
    name: "Zed",
    os: ["macos", "linux", "windows"],
    how: "cmd",
    gens: ["zed"],
    puts: [{ put: "files", gen: "zed", to: "~/.config/zed/themes", only: "\\.json$" }],
    lead: ["\u7F16\u8F91\u5668\u3001\u9762\u677F\u548C\u7EC8\u7AEF\u4E00\u8D77\u6362\uFF0C\u8BED\u6CD5\u989C\u8272\u53D6\u81EA\u7EC8\u7AEF\u7684 16 \u8272\u3002", "Editor, panels and terminal together, with syntax colours drawn from the terminal's 16.", "\u30A8\u30C7\u30A3\u30BF\u3001\u30D1\u30CD\u30EB\u3001\u30BF\u30FC\u30DF\u30CA\u30EB\u3092\u307E\u3068\u3081\u3066\u3002\u69CB\u6587\u306E\u8272\u306F\u30BF\u30FC\u30DF\u30CA\u30EB\u306E 16 \u8272\u304B\u3089\u53D6\u308A\u307E\u3059\u3002"],
    then: [["\u6253\u5F00\u4E3B\u9898\u9009\u62E9\u5668\uFF08\u2318 K \u2318 T\uFF0C\u6216 Ctrl K Ctrl T\uFF09\uFF0C\u9009\u8FD9\u5957\u4E3B\u9898\u3002", "Open the theme selector (\u2318 K \u2318 T, or Ctrl K Ctrl T) and pick the theme.", "\u30C6\u30FC\u30DE\u30BB\u30EC\u30AF\u30BF\uFF08\u2318 K \u2318 T\u3001\u307E\u305F\u306F Ctrl K Ctrl T\uFF09\u3092\u958B\u304D\u3001\u3053\u306E\u30C6\u30FC\u30DE\u3092\u9078\u3073\u307E\u3059\u3002"]],
    seen: daily("macOS", "Linux")
  },
  {
    id: "vscode",
    group: "editors",
    name: "VS Code",
    os: ["macos", "linux", "windows"],
    how: "cmd",
    gens: ["vscode"],
    unverified: true,
    puts: [{ put: "files", gen: "vscode", to: "~/.vscode/extensions/poi-theme" }],
    lead: ["\u4E00\u4E2A\u4E0D\u7528\u6253\u5305\u7684\u4E3B\u9898\u6269\u5C55\uFF1A\u4E24\u5957\u4E3B\u9898\uFF0C\u5DE5\u4F5C\u53F0\u548C\u8BED\u6CD5\u989C\u8272\u90FD\u6709\u3002", "A theme extension that needs no packaging: both themes, workbench and syntax colours.", "\u30D1\u30C3\u30B1\u30FC\u30B8\u5316\u306E\u8981\u3089\u306A\u3044\u30C6\u30FC\u30DE\u62E1\u5F35\u30022 \u3064\u306E\u30C6\u30FC\u30DE\u3001\u30EF\u30FC\u30AF\u30D9\u30F3\u30C1\u3068\u69CB\u6587\u306E\u8272\u3092\u542B\u307F\u307E\u3059\u3002"],
    then: [["\u91CD\u5F00 VS Code\uFF0C\u5728\u300C\u9996\u9009\u9879 \u2192 \u4E3B\u9898 \u2192 \u989C\u8272\u4E3B\u9898\u300D\u91CC\u9009 POI Machine \u6216 POI Samaritan\u3002", "Restart VS Code and pick POI Machine or POI Samaritan under Preferences \u2192 Theme \u2192 Color Theme.", "VS Code \u3092\u518D\u8D77\u52D5\u3057\u3001\u300C\u57FA\u672C\u8A2D\u5B9A \u2192 \u30C6\u30FC\u30DE \u2192 \u914D\u8272\u30C6\u30FC\u30DE\u300D\u3067 POI Machine \u304B POI Samaritan \u3092\u9078\u3073\u307E\u3059\u3002"]],
    know: [["\u8FD9\u4E2A\u7AEF\u662F\u65B0\u5199\u7684\uFF1A\u6587\u4EF6\u80FD\u89E3\u6790\uFF0C\u5BF9\u6BD4\u5EA6\u8FC7\u7EBF\uFF0C\u8FD8\u6CA1\u6709\u5728 VS Code \u91CC\u6253\u5F00\u8FC7\u3002", "This port is new: its files parse and its contrast passes, and it has not been opened in VS Code yet.", "\u3053\u306E\u30DD\u30FC\u30C8\u306F\u65B0\u898F\u3067\u3059\u3002\u30D5\u30A1\u30A4\u30EB\u306F\u89E3\u6790\u3067\u304D\u3001\u30B3\u30F3\u30C8\u30E9\u30B9\u30C8\u3082\u57FA\u6E96\u3092\u6E80\u305F\u3057\u307E\u3059\u304C\u3001VS Code \u3067\u306F\u307E\u3060\u958B\u3044\u3066\u3044\u307E\u305B\u3093\u3002"]],
    seen: [["VS Code", "\u2014", "checked"]]
  },
  // ---- input ----
  {
    id: "rime-squirrel",
    group: "input",
    name: ["Rime \xB7 \u9F20\u987B\u7BA1", "Rime \xB7 Squirrel", "Rime \xB7 Squirrel"],
    os: ["macos"],
    how: "rime",
    gens: ["rime-squirrel"],
    puts: [{ put: "rime", file: "~/Library/Rime/squirrel.custom.yaml", gen: "rime-squirrel", from: "squirrel.custom.yaml" }],
    lead: ["\u5019\u9009\u7A97\u7684\u914D\u8272\u65B9\u6848\uFF0C\u4F5C\u4E3A\u8865\u4E01\u5199\u8FDB squirrel.custom.yaml\uFF0C\u96FE\u51C7\u62FC\u97F3\u548C\u5176\u5B83\u65B9\u6848\u7167\u5E38\u66F4\u65B0\u3002", "The candidate window's colour scheme, added as a patch in squirrel.custom.yaml, so rime_ice and other schemas keep updating as they are.", "\u5019\u88DC\u30A6\u30A3\u30F3\u30C9\u30A6\u306E\u914D\u8272\u3092\u3001squirrel.custom.yaml \u306B\u30D1\u30C3\u30C1\u3068\u3057\u3066\u8FFD\u52A0\u3057\u307E\u3059\u3002rime_ice \u306A\u3069\u306E\u30B9\u30AD\u30FC\u30DE\u306F\u305D\u306E\u307E\u307E\u66F4\u65B0\u3067\u304D\u307E\u3059\u3002"],
    then: [["\u91CD\u65B0\u90E8\u7F72\uFF1A\u8F93\u5165\u6CD5\u83DC\u5355\u91CC\u70B9\u300C\u91CD\u65B0\u90E8\u7F72\u300D\uFF0C\u6216\u6309 \u2303 \u2325 `\u3002", "Redeploy: the input menu, then Deploy, or \u2303 \u2325 `.", "\u518D\u30C7\u30D7\u30ED\u30A4\u3057\u307E\u3059\u3002\u5165\u529B\u30E1\u30CB\u30E5\u30FC\u306E\u300CDeploy\u300D\u3001\u307E\u305F\u306F \u2303 \u2325 `\u3002"]],
    know: [
      ["\u96FE\u51C7\u62FC\u97F3\u81EA\u5E26 squirrel.yaml\uFF0C\u66F4\u65B0\u65F6\u4F1A\u8986\u76D6\u5B83\u3002\u5B89\u88C5\u5668\u4E0D\u78B0\u90A3\u4E2A\u6587\u4EF6\uFF0C\u53EA\u5199\u65C1\u8FB9\u7684 .custom.yaml\u3002", "rime_ice ships its own squirrel.yaml and overwrites it when it updates. The installer never touches that file, only the .custom.yaml beside it.", "rime_ice \u306F\u72EC\u81EA\u306E squirrel.yaml \u3092\u6301\u3061\u3001\u66F4\u65B0\u6642\u306B\u4E0A\u66F8\u304D\u3057\u307E\u3059\u3002\u30A4\u30F3\u30B9\u30C8\u30FC\u30E9\u306F\u305D\u306E\u30D5\u30A1\u30A4\u30EB\u306B\u306F\u89E6\u308C\u305A\u3001\u96A3\u306E .custom.yaml \u3060\u3051\u3092\u66F8\u304D\u307E\u3059\u3002"],
      ["\u4F60\u7684 .custom.yaml \u5DF2\u7ECF\u9009\u4E86\u914D\u8272\u65B9\u6848\u7684\u8BDD\uFF0C\u53EA\u6362\u90A3\u4E00\u9879\uFF0C\u539F\u6587\u4EF6\u7559\u4E00\u4EFD squirrel.custom.yaml.pre-poi\u3002", "If your .custom.yaml already picks a colour scheme, only that choice is replaced, and the file as it was is kept as squirrel.custom.yaml.pre-poi.", ".custom.yaml \u3067\u65E2\u306B\u914D\u8272\u3092\u9078\u3093\u3067\u3044\u308B\u5834\u5408\u3001\u305D\u306E\u9805\u76EE\u3060\u3051\u3092\u7F6E\u304D\u63DB\u3048\u3001\u5143\u306E\u30D5\u30A1\u30A4\u30EB\u306F squirrel.custom.yaml.pre-poi \u3068\u3057\u3066\u6B8B\u3057\u307E\u3059\u3002"],
      ["Rime \u7684\u989C\u8272\u5148\u5199\u84DD\u8272\uFF0C\u662F 0xBBGGRR\u3002\u8981\u6284\u989C\u8272\u8BF7\u6284\u751F\u6210\u7684\u6587\u4EF6\uFF0C\u4E0D\u8981\u6284\u8272\u677F\u3002", "Rime writes colours blue first, as 0xBBGGRR. Copy values from the generated file, not from the palette.", "Rime \u306E\u8272\u306F\u9752\u304C\u5148\u306E 0xBBGGRR \u3067\u3059\u3002\u5024\u306F\u30D1\u30EC\u30C3\u30C8\u3067\u306F\u306A\u304F\u3001\u751F\u6210\u3055\u308C\u305F\u30D5\u30A1\u30A4\u30EB\u304B\u3089\u30B3\u30D4\u30FC\u3057\u3066\u304F\u3060\u3055\u3044\u3002"]
    ],
    seen: daily("macOS")
  },
  {
    id: "fcitx5",
    group: "input",
    name: "Rime \xB7 fcitx5",
    os: ["linux"],
    how: "rime",
    gens: ["fcitx5"],
    puts: [
      { put: "files", gen: "fcitx5", to: "~/.local/share/fcitx5/themes/{id}" },
      { put: "line", file: "~/.config/fcitx5/conf/classicui.conf", match: "^Theme=", line: "Theme={id}" }
    ],
    lead: ["fcitx5 \u7ECF\u5178\u754C\u9762\u7684\u4E3B\u9898\uFF1A\u4E00\u4EFD theme.conf \u548C\u56DB\u4E2A\u5C0F\u56FE\u3002", "A theme for fcitx5's classic UI: one theme.conf and four small pictures.", "fcitx5 \u306E\u30AF\u30E9\u30B7\u30C3\u30AF UI \u7528\u30C6\u30FC\u30DE\u3002theme.conf 1 \u3064\u3068\u5C0F\u3055\u306A\u753B\u50CF 4 \u3064\u3002"],
    then: [["\u8FD0\u884C fcitx5 -r \u91CD\u542F\u8F93\u5165\u6CD5\u3002", "Restart the input method with fcitx5 -r.", "fcitx5 -r \u3067\u5165\u529B\u30E1\u30BD\u30C3\u30C9\u3092\u518D\u8D77\u52D5\u3057\u307E\u3059\u3002"]],
    know: [["classicui.conf \u91CC\u5F00\u4E86 UseDarkTheme \u7684\u8BDD\uFF0C\u6DF1\u8272\u4E0B\u7528\u7684\u662F DarkTheme \u90A3\u4E00\u9879\uFF0C\u8981\u4E00\u8D77\u6539\u3002", "If classicui.conf has UseDarkTheme on, the DarkTheme entry is the one used in dark mode; change that too.", "classicui.conf \u3067 UseDarkTheme \u304C\u6709\u52B9\u306A\u5834\u5408\u3001\u30C0\u30FC\u30AF\u6642\u306F DarkTheme \u306E\u9805\u76EE\u304C\u4F7F\u308F\u308C\u307E\u3059\u3002\u305D\u3061\u3089\u3082\u5909\u66F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002"]],
    seen: daily("Linux")
  },
  {
    id: "rime-weasel",
    group: "input",
    name: ["Rime \xB7 \u5C0F\u72FC\u6BEB", "Rime \xB7 Weasel", "Rime \xB7 Weasel"],
    os: ["windows"],
    how: "rime",
    gens: ["rime-weasel"],
    unverified: true,
    puts: [{ put: "rime", file: "~/AppData/Roaming/Rime/weasel.custom.yaml", gen: "rime-weasel", from: "weasel.custom.yaml" }],
    lead: ["\u548C\u9F20\u987B\u7BA1\u540C\u4E00\u5957\u989C\u8272\uFF0C\u5199\u8FDB weasel.custom.yaml\uFF0C\u76F4\u89D2\u3001\u4E00\u50CF\u7D20\u7684\u8FB9\u3002", "The same colours as Squirrel's, in weasel.custom.yaml, with square corners and a one-pixel border.", "Squirrel \u3068\u540C\u3058\u8272\u3092 weasel.custom.yaml \u306B\u3002\u89D2\u306F\u76F4\u89D2\u3001\u67A0\u306F 1 \u30D4\u30AF\u30BB\u30EB\u3067\u3059\u3002"],
    then: [["\u91CD\u65B0\u90E8\u7F72\uFF1A\u5F00\u59CB\u83DC\u5355\u91CC\u7684\u300C\u5C0F\u72FC\u6BEB \u2192 \u91CD\u65B0\u90E8\u7F72\u300D\u3002", "Redeploy: Weasel \u2192 Deploy in the Start menu.", "\u518D\u30C7\u30D7\u30ED\u30A4\u3057\u307E\u3059\u3002\u30B9\u30BF\u30FC\u30C8\u30E1\u30CB\u30E5\u30FC\u306E\u300CWeasel \u2192 Deploy\u300D\u3002"]],
    know: [["\u8FD9\u4E2A\u7AEF\u662F\u65B0\u5199\u7684\uFF0C\u8FD8\u6CA1\u6709\u5728\u771F\u5B9E\u7684 Windows \u684C\u9762\u4E0A\u770B\u8FC7\u3002", "This port is new and has not been seen on a real Windows desktop.", "\u3053\u306E\u30DD\u30FC\u30C8\u306F\u65B0\u898F\u3067\u3001\u5B9F\u969B\u306E Windows \u30C7\u30B9\u30AF\u30C8\u30C3\u30D7\u3067\u306F\u307E\u3060\u78BA\u8A8D\u3057\u3066\u3044\u307E\u305B\u3093\u3002"]],
    seen: [["Windows", "Windows 11", "checked"]]
  },
  // ---- desktop ----
  {
    id: "kde-plasma",
    group: "desktop",
    name: "KDE Plasma",
    os: ["linux"],
    how: "cmd",
    gens: ["kde-colors", "kde-plasma-theme", "kde-aurorae", "kde-splash", "kde-conf"],
    puts: [
      { put: "files", gen: "kde-colors", to: "~/.local/share/color-schemes" },
      { put: "files", gen: "kde-plasma-theme", to: "~/.local/share/plasma/desktoptheme/{id}" },
      { put: "files", gen: "kde-aurorae", to: "~/.local/share/aurorae/themes" },
      { put: "files", gen: "kde-splash", to: "~/.local/share/plasma/look-and-feel/poi.{key}.splash", only: "^splash/", strip: "splash/" }
    ],
    lead: ["\u914D\u8272\u65B9\u6848\u3001\u9762\u677F\u4E3B\u9898\u3001\u5E26\u89D2\u6807\u7684\u7A97\u53E3\u8FB9\u6846\u548C\u767B\u5F55\u540E\u7684\u542F\u52A8\u753B\u9762\u3002\u56FE\u6807\u662F\u5355\u72EC\u7684\u7AEF\uFF0C\u5F00\u673A\u753B\u9762\u4E5F\u662F\u3002", "Colour schemes, the panel theme, window borders with corner marks and the splash screen. Icons are a port of their own, and so is the boot screen.", "\u914D\u8272\u3001\u30D1\u30CD\u30EB\u30C6\u30FC\u30DE\u3001\u89D2\u30DE\u30FC\u30AF\u4ED8\u304D\u306E\u30A6\u30A3\u30F3\u30C9\u30A6\u67A0\u3001\u30B9\u30D7\u30E9\u30C3\u30B7\u30E5\u753B\u9762\u3002\u30A2\u30A4\u30B3\u30F3\u3068\u8D77\u52D5\u753B\u9762\u306F\u5225\u306E\u30DD\u30FC\u30C8\u3067\u3059\u3002"],
    then: [
      ["\u6587\u4EF6\u88C5\u597D\u540E\uFF0C\u5728\u300C\u7CFB\u7EDF\u8BBE\u7F6E \u2192 \u989C\u8272\u548C\u4E3B\u9898\u300D\u91CC\u4F9D\u6B21\u9009\uFF1A\u989C\u8272\u3001Plasma \u5916\u89C2\u3001\u7A97\u53E3\u88C5\u9970\u3001\u6B22\u8FCE\u5C4F\u5E55\u3002", "With the files in place, pick each under System Settings \u2192 Colors & Themes: Colors, Plasma Style, Window Decorations, Splash Screen.", "\u30D5\u30A1\u30A4\u30EB\u3092\u5165\u308C\u305F\u3089\u3001\u300C\u30B7\u30B9\u30C6\u30E0\u8A2D\u5B9A \u2192 \u8272\u3068\u30C6\u30FC\u30DE\u300D\u3067\u9806\u306B\u9078\u3073\u307E\u3059\u3002\u8272\u3001Plasma \u30B9\u30BF\u30A4\u30EB\u3001\u30A6\u30A3\u30F3\u30C9\u30A6\u306E\u98FE\u308A\u3001\u30B9\u30D7\u30E9\u30C3\u30B7\u30E5\u753B\u9762\u3002"],
      ["\u6216\u8005\u7528\u547D\u4EE4\uFF1Aplasma-apply-colorscheme {scheme}\uFF0Cplasma-apply-desktoptheme {id}\u3002", "Or by command: plasma-apply-colorscheme {scheme}, then plasma-apply-desktoptheme {id}.", "\u30B3\u30DE\u30F3\u30C9\u3067\u3082\u53EF\u80FD\u3067\u3059: plasma-apply-colorscheme {scheme}\u3001\u7D9A\u3051\u3066 plasma-apply-desktoptheme {id}\u3002"]
    ],
    know: [
      ["\u9762\u677F\u7684\u4F4D\u7F6E\u4E0D\u53D8\uFF0C\u8FD9\u4E2A\u7AEF\u53EA\u6539\u5B83\u4EEC\u600E\u4E48\u753B\u3002", "Your panels stay where they are. The port changes how they are drawn, not where they sit.", "\u30D1\u30CD\u30EB\u306E\u4F4D\u7F6E\u306F\u5909\u308F\u308A\u307E\u305B\u3093\u3002\u5909\u308F\u308B\u306E\u306F\u63CF\u304D\u65B9\u3060\u3051\u3067\u3059\u3002"],
      ["\u8FD9\u4E00\u7248\u7684\u5B89\u88C5\u5668\u53EA\u653E\u6587\u4EF6\uFF0C\u4E0D\u66FF\u4F60\u8FD0\u884C\u7CFB\u7EDF\u547D\u4EE4\uFF0C\u6240\u4EE5\u8981\u81EA\u5DF1\u70B9\u4E00\u6B21\u6216\u6572\u4E00\u6B21\u3002", "In this version the installer only places files and runs no system command for you, so the picking is yours to do once.", "\u3053\u306E\u30D0\u30FC\u30B8\u30E7\u30F3\u306E\u30A4\u30F3\u30B9\u30C8\u30FC\u30E9\u306F\u30D5\u30A1\u30A4\u30EB\u3092\u7F6E\u304F\u3060\u3051\u3067\u3001\u30B7\u30B9\u30C6\u30E0\u30B3\u30DE\u30F3\u30C9\u306F\u5B9F\u884C\u3057\u307E\u305B\u3093\u3002\u9078\u629E\u306F\u4E00\u5EA6\u3001\u81EA\u5206\u3067\u884C\u3044\u307E\u3059\u3002"],
      ["Chrome \u81EA\u5DF1\u753B\u6807\u9898\u680F\uFF0C\u4E0D\u5403\u7A97\u53E3\u8FB9\u6846\uFF0C\u9664\u975E\u5728\u5B83\u7684\u8BBE\u7F6E\u91CC\u5F00\u300C\u4F7F\u7528\u7CFB\u7EDF\u6807\u9898\u680F\u548C\u8FB9\u6846\u300D\u3002", 'Chrome draws its own title bar and ignores the window borders unless you turn on "Use system title bar and borders" in its settings.', "Chrome \u306F\u81EA\u524D\u3067\u30BF\u30A4\u30C8\u30EB\u30D0\u30FC\u3092\u63CF\u304F\u305F\u3081\u3001\u8A2D\u5B9A\u3067\u300C\u30B7\u30B9\u30C6\u30E0\u306E\u30BF\u30A4\u30C8\u30EB\u30D0\u30FC\u3068\u67A0\u7DDA\u3092\u4F7F\u7528\u300D\u3092\u6709\u52B9\u306B\u3057\u306A\u3044\u9650\u308A\u3001\u30A6\u30A3\u30F3\u30C9\u30A6\u67A0\u306F\u53CD\u6620\u3055\u308C\u307E\u305B\u3093\u3002"]
    ],
    seen: [["Plasma 6", "Arch Linux", "daily"]]
  },
  {
    id: "kde-boot",
    group: "desktop",
    name: ["\u5F00\u673A\u753B\u9762", "Boot screen", "\u8D77\u52D5\u753B\u9762"],
    os: ["linux"],
    how: "hand",
    gens: ["kde-boot"],
    lead: ["Plymouth \u7684\u5F00\u673A\u52A8\u753B\uFF1A\u56DB\u4E2A\u89D2\u7684\u6846\u548C\u516D\u683C\u8FDB\u5EA6\u3002\u8981 root\uFF0C\u6240\u4EE5\u4E0D\u968F\u666E\u901A\u5B89\u88C5\u4E00\u8D77\u88C5\u3002", "A Plymouth boot animation: the box of four corners and six progress squares. It needs root, so the plain install never includes it.", "Plymouth \u306E\u8D77\u52D5\u30A2\u30CB\u30E1\u30FC\u30B7\u30E7\u30F3\u3002\u56DB\u9685\u306E\u67A0\u3068 6 \u3064\u306E\u9032\u6357\u30DE\u30B9\u3002root \u304C\u5FC5\u8981\u306A\u306E\u3067\u3001\u901A\u5E38\u306E\u30A4\u30F3\u30B9\u30C8\u30FC\u30EB\u306B\u306F\u542B\u307E\u308C\u307E\u305B\u3093\u3002"],
    then: [
      ["\u628A\u6587\u4EF6\u5199\u5230\u4E00\u4E2A\u6587\u4EF6\u5939\uFF1Anpx poi-theme files kde-boot -o ~/poi-boot", "Write the files to a folder: npx poi-theme files kde-boot -o ~/poi-boot", "\u30D5\u30A1\u30A4\u30EB\u3092\u30D5\u30A9\u30EB\u30C0\u306B\u66F8\u304D\u51FA\u3057\u307E\u3059: npx poi-theme files kde-boot -o ~/poi-boot"],
      ["Plymouth \u8BFB PNG\uFF1A\u628A\u6BCF\u4E2A SVG \u8F6C\u4E00\u4E0B\uFF0C\u4F8B\u5982 rsvg-convert frame-0.svg -o frame-0.png\u3002", "Plymouth reads PNG: convert each SVG, for example rsvg-convert frame-0.svg -o frame-0.png.", "Plymouth \u306F PNG \u3092\u8AAD\u307F\u307E\u3059\u3002\u5404 SVG \u3092\u5909\u63DB\u3057\u307E\u3059\u3002\u4F8B: rsvg-convert frame-0.svg -o frame-0.png"],
      ["\u7528 root \u628A .plymouth\u3001.script \u548C\u8FD9\u4E9B PNG \u653E\u8FDB /usr/share/plymouth/themes/{id}/\uFF0C\u8FD0\u884C plymouth-set-default-theme -R {id}\u3002", "As root, put the .plymouth, the .script and the PNGs in /usr/share/plymouth/themes/{id}/, then run plymouth-set-default-theme -R {id}.", "root \u3067 .plymouth\u3001.script \u3068 PNG \u3092 /usr/share/plymouth/themes/{id}/ \u306B\u7F6E\u304D\u3001plymouth-set-default-theme -R {id} \u3092\u5B9F\u884C\u3057\u307E\u3059\u3002"]
    ],
    know: [
      ["-R \u4F1A\u91CD\u5EFA initramfs\uFF0C\u5927\u7EA6\u4E00\u5206\u949F\u3002\u56DE\u539F\u6837\uFF1Aplymouth-set-default-theme -R \u52A0\u4F60\u539F\u6765\u7684\u4E3B\u9898\u540D\u3002", "-R rebuilds the initramfs, about a minute. To go back: plymouth-set-default-theme -R with the theme you had.", "-R \u306F initramfs \u3092\u518D\u69CB\u7BC9\u3057\u307E\u3059\uFF08\u7D04 1 \u5206\uFF09\u3002\u5143\u306B\u623B\u3059\u306B\u306F\u3001\u4EE5\u524D\u306E\u30C6\u30FC\u30DE\u540D\u3067 plymouth-set-default-theme -R \u3092\u5B9F\u884C\u3057\u307E\u3059\u3002"],
      ["\u516C\u5F00\u7248\u7684\u56FE\u6848\u662F\u91CD\u65B0\u753B\u7684\uFF0C\u8FD8\u6CA1\u6709\u5728\u771F\u673A\u4E0A\u5F00\u673A\u770B\u8FC7\u3002", "The drawing in this release is new and has not been watched on a real boot.", "\u516C\u958B\u7248\u306E\u56F3\u67C4\u306F\u63CF\u304D\u76F4\u3057\u305F\u3082\u306E\u3067\u3001\u5B9F\u6A5F\u306E\u8D77\u52D5\u3067\u306F\u307E\u3060\u78BA\u8A8D\u3057\u3066\u3044\u307E\u305B\u3093\u3002"]
    ],
    seen: [["Plymouth", "Arch Linux", "checked"]]
  },
  {
    id: "macos",
    group: "desktop",
    name: "macOS",
    os: ["macos"],
    how: "hand",
    gens: ["macos"],
    lead: ["\u5F3A\u8C03\u8272\u3001\u9009\u4E2D\u6587\u5B57\u7684\u9AD8\u4EAE\u8272\u548C\u6DF1\u8272\u5916\u89C2\uFF0C\u548C\u4E3B\u9898\u5BF9\u4E0A\u3002", "The accent colour, the text highlight colour and the dark appearance, matched to the theme.", "\u30A2\u30AF\u30BB\u30F3\u30C8\u30AB\u30E9\u30FC\u3001\u30C6\u30AD\u30B9\u30C8\u306E\u5F37\u8ABF\u8868\u793A\u8272\u3001\u30C0\u30FC\u30AF\u5916\u89B3\u3092\u30C6\u30FC\u30DE\u306B\u5408\u308F\u305B\u307E\u3059\u3002"],
    then: [
      ["\u770B\u8FD9\u5957\u4E3B\u9898\u7528\u54EA\u4E9B\u503C\uFF1Anpx poi-theme files macos\uFF0C\u6253\u5F00\u91CC\u9762\u7684 macos \u6587\u4EF6\u3002", "See the values the theme uses: npx poi-theme files macos, then open the macos file inside.", "\u30C6\u30FC\u30DE\u304C\u4F7F\u3046\u5024\u3092\u78BA\u8A8D\u3057\u307E\u3059: npx poi-theme files macos \u3092\u5B9F\u884C\u3057\u3001\u4E2D\u306E macos \u30D5\u30A1\u30A4\u30EB\u3092\u958B\u304D\u307E\u3059\u3002"],
      ["\u5728\u300C\u7CFB\u7EDF\u8BBE\u7F6E \u2192 \u5916\u89C2\u300D\u91CC\u9009\u6DF1\u8272\uFF0C\u5F3A\u8C03\u8272\u548C\u9AD8\u4EAE\u8272\u9009\u6700\u63A5\u8FD1\u7684\u4E00\u9879\uFF08Machine \u662F\u9EC4\u8272\uFF0CSamaritan \u662F\u7EA2\u8272\uFF09\u3002", "Under System Settings \u2192 Appearance choose Dark, and the nearest accent and highlight (yellow for Machine, red for Samaritan).", "\u300C\u30B7\u30B9\u30C6\u30E0\u8A2D\u5B9A \u2192 \u5916\u89B3\u300D\u3067\u30C0\u30FC\u30AF\u3092\u9078\u3073\u3001\u30A2\u30AF\u30BB\u30F3\u30C8\u30AB\u30E9\u30FC\u3068\u5F37\u8ABF\u8868\u793A\u8272\u306F\u6700\u3082\u8FD1\u3044\u3082\u306E\u3092\u9078\u3073\u307E\u3059\uFF08Machine \u306F\u9EC4\u3001Samaritan \u306F\u8D64\uFF09\u3002"],
      ["\u8981\u7CBE\u786E\u7684\u9AD8\u4EAE\u8272\uFF1Adefaults write -g AppleHighlightColor -string \u52A0\u6587\u4EF6\u91CC highlight \u7684\u503C\uFF0C\u7136\u540E\u91CD\u5F00\u5E94\u7528\u3002", "For the exact highlight: defaults write -g AppleHighlightColor -string with the file's highlight value, then reopen your apps.", "\u6B63\u78BA\u306A\u5F37\u8ABF\u8868\u793A\u8272\u306B\u3059\u308B\u306B\u306F\u3001defaults write -g AppleHighlightColor -string \u306B\u30D5\u30A1\u30A4\u30EB\u306E highlight \u306E\u5024\u3092\u6307\u5B9A\u3057\u3001\u30A2\u30D7\u30EA\u3092\u958B\u304D\u76F4\u3057\u307E\u3059\u3002"]
    ],
    know: [["macOS \u7684\u7A97\u53E3\u6837\u5F0F\u6362\u4E0D\u4E86\uFF0C\u8FD9\u4E2A\u7AEF\u53EA\u52A8\u7CFB\u7EDF\u8BA9\u6539\u7684\u90A3\u51E0\u9879\u3002", "macOS does not let a theme restyle its windows; this port sets only what the system offers.", "macOS \u3067\u306F\u30A6\u30A3\u30F3\u30C9\u30A6\u306E\u898B\u305F\u76EE\u306F\u5909\u3048\u3089\u308C\u307E\u305B\u3093\u3002\u3053\u306E\u30DD\u30FC\u30C8\u304C\u6271\u3046\u306E\u306F\u3001\u30B7\u30B9\u30C6\u30E0\u304C\u8A31\u3059\u9805\u76EE\u3060\u3051\u3067\u3059\u3002"]],
    seen: daily("macOS")
  },
  {
    id: "icons",
    group: "desktop",
    name: ["\u56FE\u6807", "Icon sets", "\u30A2\u30A4\u30B3\u30F3"],
    os: ["linux"],
    how: "cmd",
    gens: ["icons-classic", "icons-line"],
    puts: [
      { put: "files", gen: "icons-classic", to: "~/.local/share/icons", themes: ["machine"] },
      { put: "files", gen: "icons-line", to: "~/.local/share/icons", themes: ["samaritan"] }
    ],
    lead: ["Machine \u662F\u5168\u5F69\u7684\u62DF\u7269\u56FE\u6807\uFF0CSamaritan \u662F\u5355\u8272\u7EBF\u6761\u56FE\u6807\uFF1B\u6CA1\u6709\u753B\u5230\u7684\u56FE\u6807\u7528\u5B83\u4EEC\u7EE7\u627F\u7684\u90A3\u4E00\u5957\u3002", "Full-colour icons in the old raised manner for Machine, one-colour line icons for Samaritan; what neither draws comes from the set it inherits.", "Machine \u306F\u7ACB\u4F53\u7684\u306A\u30D5\u30EB\u30AB\u30E9\u30FC\u3001Samaritan \u306F\u5358\u8272\u306E\u7DDA\u753B\u3002\u63CF\u3044\u3066\u3044\u306A\u3044\u30A2\u30A4\u30B3\u30F3\u306F\u3001\u7D99\u627F\u5143\u306E\u30BB\u30C3\u30C8\u304B\u3089\u53D6\u308A\u307E\u3059\u3002"],
    then: [["\u5728\u300C\u7CFB\u7EDF\u8BBE\u7F6E \u2192 \u989C\u8272\u548C\u4E3B\u9898 \u2192 \u56FE\u6807\u300D\u91CC\u9009\u5B83\u3002", "Pick it under System Settings \u2192 Colors & Themes \u2192 Icons.", "\u300C\u30B7\u30B9\u30C6\u30E0\u8A2D\u5B9A \u2192 \u8272\u3068\u30C6\u30FC\u30DE \u2192 \u30A2\u30A4\u30B3\u30F3\u300D\u3067\u9078\u3073\u307E\u3059\u3002"]],
    know: [
      ["\u7EE7\u627F\u7684\u662F Tango \u548C Flat Remix\uFF0C\u6CA1\u88C5\u7684\u8BDD\u7F3A\u7684\u56FE\u6807\u4F1A\u843D\u5230\u7CFB\u7EDF\u9ED8\u8BA4\u3002", "They inherit Tango and Flat Remix; without those installed, missing icons fall back to the system default.", "Tango \u3068 Flat Remix \u3092\u7D99\u627F\u3057\u307E\u3059\u3002\u5165\u3063\u3066\u3044\u306A\u3044\u5834\u5408\u3001\u8DB3\u308A\u306A\u3044\u30A2\u30A4\u30B3\u30F3\u306F\u30B7\u30B9\u30C6\u30E0\u65E2\u5B9A\u306B\u306A\u308A\u307E\u3059\u3002"],
      ["\u7EBF\u6761\u56FE\u6807\u7684\u5B57\u5F62\u6765\u81EA Lucide\uFF08ISC \u8BB8\u53EF\uFF09\u3002", "The line glyphs are from Lucide, under the ISC licence.", "\u7DDA\u753B\u306E\u30B0\u30EA\u30D5\u306F Lucide\uFF08ISC \u30E9\u30A4\u30BB\u30F3\u30B9\uFF09\u306E\u3082\u306E\u3067\u3059\u3002"]
    ],
    seen: [["Plasma 6", "Arch Linux", "daily"]]
  },
  {
    id: "wallpaper",
    group: "desktop",
    name: ["\u58C1\u7EB8", "Wallpaper", "\u58C1\u7D19"],
    os: ["macos", "linux", "windows"],
    how: "own",
    gens: ["wallpaper"],
    lead: ["\u6309\u4F60\u7684\u5C4F\u5E55\u5C3A\u5BF8\u73B0\u753B\u7684\u77E2\u91CF\u58C1\u7EB8\uFF0C\u4E0D\u662F\u7F29\u653E\u7684\u56FE\u7247\u3002", "A vector wallpaper drawn for your screen's size, not a picture scaled to fit.", "\u753B\u9762\u30B5\u30A4\u30BA\u306B\u5408\u308F\u305B\u3066\u305D\u306E\u5834\u3067\u63CF\u304F\u30D9\u30AF\u30BF\u30FC\u58C1\u7D19\u3002\u62E1\u5927\u7E2E\u5C0F\u3057\u305F\u753B\u50CF\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002"],
    then: [
      ['npx poi-theme wallpaper --width 3840 --height 2160 --host "My Mac" -o wallpaper.svg\uFF0C\u6216\u8005\u5728\u672C\u7AD9\u9996\u9875\u586B\u5C3A\u5BF8\u76F4\u63A5\u4E0B\u8F7D\u3002', `npx poi-theme wallpaper --width 3840 --height 2160 --host "My Mac" -o wallpaper.svg, or set the size on this site's front page and download it.`, 'npx poi-theme wallpaper --width 3840 --height 2160 --host "My Mac" -o wallpaper.svg \u3092\u5B9F\u884C\u3059\u308B\u304B\u3001\u3053\u306E\u30B5\u30A4\u30C8\u306E\u30C8\u30C3\u30D7\u3067\u30B5\u30A4\u30BA\u3092\u5165\u308C\u3066\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9\u3057\u307E\u3059\u3002'],
      ["macOS \u7684\u684C\u9762\u56FE\u7247\u4E0D\u8BA4 SVG\uFF1A\u7528\u9996\u9875\u7684 PNG \u6309\u94AE\uFF0C\u6216 rsvg-convert \u8F6C\u4E00\u4E0B\u518D\u8BBE\u3002", "macOS does not take an SVG as a desktop picture: use the PNG button on the front page, or convert it with rsvg-convert first.", "macOS \u306F\u30C7\u30B9\u30AF\u30C8\u30C3\u30D7\u30D4\u30AF\u30C1\u30E3\u306B SVG \u3092\u4F7F\u3048\u307E\u305B\u3093\u3002\u30C8\u30C3\u30D7\u306E PNG \u30DC\u30BF\u30F3\u3092\u4F7F\u3046\u304B\u3001rsvg-convert \u3067\u5909\u63DB\u3057\u3066\u304B\u3089\u8A2D\u5B9A\u3057\u307E\u3059\u3002"]
    ],
    know: [["\u5F00\u7BB1\u53EA\u753B\u8FD9\u4E00\u53F0\u7535\u8111\u3002\u8868\u91CC\u7684\u5176\u5B83\u673A\u5668\u662F\u4F60\u81EA\u5DF1\u7684\uFF0C\u7528 --fleet \u7ED9\u4E00\u4E2A JSON \u6587\u4EF6\u3002", "Out of the box it draws only this computer. The other rows are your own machines: pass a JSON file with --fleet.", "\u521D\u671F\u72B6\u614B\u3067\u306F\u3053\u306E\u30B3\u30F3\u30D4\u30E5\u30FC\u30BF\u3060\u3051\u3092\u63CF\u304D\u307E\u3059\u3002\u307B\u304B\u306E\u884C\u306F\u81EA\u5206\u306E\u30DE\u30B7\u30F3\u3067\u3059\u3002--fleet \u306B JSON \u30D5\u30A1\u30A4\u30EB\u3092\u6E21\u3057\u307E\u3059\u3002"]],
    seen: [["macOS", MAC, "daily"], ["Linux", ARCH, "daily"]]
  },
  {
    id: "fonts",
    group: "desktop",
    name: ["\u5B57\u4F53", "Fonts", "\u30D5\u30A9\u30F3\u30C8"],
    os: ["macos", "linux", "windows"],
    how: "hand",
    gens: [],
    lead: ["\u754C\u9762\u7528 IBM Plex Sans\uFF0C\u7B49\u5BBD\u7528 IBM Plex Mono\uFF0C\u58C1\u7EB8\u4E0A\u7684\u5927\u5B57\u7528 Jost\u3002\u90FD\u662F\u5F00\u6E90\u5B57\u4F53\uFF0C\u4E3B\u9898\u4E0D\u9644\u5E26\u5B57\u4F53\u6587\u4EF6\u3002", "IBM Plex Sans for the interface, IBM Plex Mono for fixed width, Jost for the large words on the wallpaper. All open fonts; the theme ships no font files.", "UI \u306F IBM Plex Sans\u3001\u7B49\u5E45\u306F IBM Plex Mono\u3001\u58C1\u7D19\u306E\u5927\u304D\u306A\u6587\u5B57\u306F Jost\u3002\u3044\u305A\u308C\u3082\u30AA\u30FC\u30D7\u30F3\u30D5\u30A9\u30F3\u30C8\u3067\u3001\u30C6\u30FC\u30DE\u306B\u30D5\u30A9\u30F3\u30C8\u30D5\u30A1\u30A4\u30EB\u306F\u542B\u307F\u307E\u305B\u3093\u3002"],
    then: [
      ["macOS\uFF1Abrew install --cask font-ibm-plex-sans font-ibm-plex-mono font-jost", "macOS: brew install --cask font-ibm-plex-sans font-ibm-plex-mono font-jost", "macOS: brew install --cask font-ibm-plex-sans font-ibm-plex-mono font-jost"],
      ["Arch Linux\uFF1Asudo pacman -S ttf-ibm-plex\uFF0CJost \u4ECE Google Fonts \u4E0B\u8F7D\u3002", "Arch Linux: sudo pacman -S ttf-ibm-plex; Jost from Google Fonts.", "Arch Linux: sudo pacman -S ttf-ibm-plex\u3002Jost \u306F Google Fonts \u304B\u3089\u5165\u624B\u3057\u307E\u3059\u3002"],
      ["Windows\uFF1A\u4ECE IBM Plex \u548C Jost \u7684\u53D1\u5E03\u9875\u4E0B\u8F7D\u540E\u5B89\u88C5\u3002", "Windows: download IBM Plex and Jost from their release pages and install them.", "Windows: IBM Plex \u3068 Jost \u3092\u305D\u308C\u305E\u308C\u306E\u914D\u5E03\u30DA\u30FC\u30B8\u304B\u3089\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9\u3057\u3066\u30A4\u30F3\u30B9\u30C8\u30FC\u30EB\u3057\u307E\u3059\u3002"]
    ],
    know: [["\u6CA1\u88C5\u8FD9\u4E9B\u5B57\u4F53\u4E5F\u80FD\u7528\uFF1A\u6BCF\u4E2A\u7AEF\u90FD\u5199\u4E86\u540E\u5907\u5B57\u4F53\uFF0C\u4E2D\u6587\u548C\u65E5\u6587\u672C\u6765\u5C31\u7528\u7CFB\u7EDF\u5B57\u4F53\u3002", "Everything works without them: every port names fallbacks, and Chinese and Japanese text uses the system's fonts anyway.", "\u5165\u308C\u306A\u304F\u3066\u3082\u4F7F\u3048\u307E\u3059\u3002\u5404\u30DD\u30FC\u30C8\u306F\u4EE3\u66FF\u30D5\u30A9\u30F3\u30C8\u3092\u6307\u5B9A\u3057\u3066\u304A\u308A\u3001\u4E2D\u56FD\u8A9E\u3068\u65E5\u672C\u8A9E\u306F\u3082\u3068\u3082\u3068\u30B7\u30B9\u30C6\u30E0\u30D5\u30A9\u30F3\u30C8\u3092\u4F7F\u3044\u307E\u3059\u3002"]],
    seen: [["macOS", MAC, "daily"], ["Linux", ARCH, "daily"]]
  },
  // ---- apps ----
  {
    id: "chrome",
    group: "apps",
    name: "Chrome",
    os: ["macos", "linux", "windows"],
    how: "hand",
    gens: ["chrome"],
    lead: ["\u4E00\u4E2A\u53EA\u6709 manifest \u7684\u6D4F\u89C8\u5668\u4E3B\u9898\uFF1A\u6807\u7B7E\u680F\u3001\u5DE5\u5177\u680F\u548C\u65B0\u6807\u7B7E\u9875\u7684\u989C\u8272\u3002", "A browser theme that is one manifest: the colours of the tab strip, the toolbar and the new tab page.", "manifest \u3060\u3051\u306E\u30D6\u30E9\u30A6\u30B6\u30C6\u30FC\u30DE\u3002\u30BF\u30D6\u30D0\u30FC\u3001\u30C4\u30FC\u30EB\u30D0\u30FC\u3001\u65B0\u3057\u3044\u30BF\u30D6\u30DA\u30FC\u30B8\u306E\u8272\u3067\u3059\u3002"],
    then: [
      ["\u628A\u6587\u4EF6\u5199\u5230\u4E00\u4E2A\u6587\u4EF6\u5939\uFF1Anpx poi-theme files chrome -o ~/poi-chrome", "Write the file to a folder: npx poi-theme files chrome -o ~/poi-chrome", "\u30D5\u30A1\u30A4\u30EB\u3092\u30D5\u30A9\u30EB\u30C0\u306B\u66F8\u304D\u51FA\u3057\u307E\u3059: npx poi-theme files chrome -o ~/poi-chrome"],
      ["\u6253\u5F00 chrome://extensions\uFF0C\u5F00\u300C\u5F00\u53D1\u8005\u6A21\u5F0F\u300D\u3002", "Open chrome://extensions and turn on Developer mode.", "chrome://extensions \u3092\u958B\u304D\u3001\u300C\u30C7\u30D9\u30ED\u30C3\u30D1\u30FC \u30E2\u30FC\u30C9\u300D\u3092\u6709\u52B9\u306B\u3057\u307E\u3059\u3002"],
      ["\u70B9\u300C\u52A0\u8F7D\u5DF2\u89E3\u538B\u7684\u6269\u5C55\u7A0B\u5E8F\u300D\uFF0C\u9009\u90A3\u4E2A\u6587\u4EF6\u5939\u3002\u56DE\u539F\u6837\uFF1A\u300C\u8BBE\u7F6E \u2192 \u5916\u89C2 \u2192 \u91CD\u7F6E\u4E3A\u9ED8\u8BA4\u4E3B\u9898\u300D\u3002", "Choose Load unpacked and pick that folder. To go back: Settings \u2192 Appearance \u2192 Reset to default.", "\u300C\u30D1\u30C3\u30B1\u30FC\u30B8\u5316\u3055\u308C\u3066\u3044\u306A\u3044\u62E1\u5F35\u6A5F\u80FD\u3092\u8AAD\u307F\u8FBC\u3080\u300D\u3067\u305D\u306E\u30D5\u30A9\u30EB\u30C0\u3092\u9078\u3073\u307E\u3059\u3002\u5143\u306B\u623B\u3059\u306B\u306F\u300C\u8A2D\u5B9A \u2192 \u30C7\u30B6\u30A4\u30F3 \u2192 \u30C7\u30D5\u30A9\u30EB\u30C8\u306B\u623B\u3059\u300D\u3002"]
    ],
    seen: daily("macOS", "Linux")
  },
  {
    id: "telegram",
    group: "apps",
    name: "Telegram Desktop",
    os: ["macos", "linux", "windows"],
    how: "hand",
    gens: ["telegram"],
    lead: ["\u4E00\u4E2A .tdesktop-theme \u6587\u4EF6\uFF0C\u7531 Telegram \u81EA\u5E26\u591C\u95F4\u4E3B\u9898\u7684\u8272\u8868\u9010\u8272\u6362\u7B97\u800C\u6765\u3002", "One .tdesktop-theme file, worked out colour by colour from Telegram's own night theme.", ".tdesktop-theme \u30D5\u30A1\u30A4\u30EB 1 \u3064\u3002Telegram \u6A19\u6E96\u306E\u591C\u9593\u30C6\u30FC\u30DE\u306E\u8272\u8868\u304B\u3089 1 \u8272\u305A\u3064\u5909\u63DB\u3057\u305F\u3082\u306E\u3067\u3059\u3002"],
    then: [
      ["\u628A\u6587\u4EF6\u5199\u51FA\u6765\uFF1Anpx poi-theme files telegram -o ~/poi-telegram", "Write the file out: npx poi-theme files telegram -o ~/poi-telegram", "\u30D5\u30A1\u30A4\u30EB\u3092\u66F8\u304D\u51FA\u3057\u307E\u3059: npx poi-theme files telegram -o ~/poi-telegram"],
      ["\u5728 Telegram \u91CC\uFF1A\u300C\u8BBE\u7F6E \u2192 \u804A\u5929\u8BBE\u7F6E \u2192 \u4ECE\u6587\u4EF6\u9009\u62E9\u300D\uFF0C\u9009\u8FD9\u4E2A\u6587\u4EF6\uFF0C\u70B9\u300C\u4FDD\u7559\u66F4\u6539\u300D\u3002", "In Telegram: Settings \u2192 Chat Settings \u2192 Choose from file, pick the file, then Keep changes.", "Telegram \u3067\u300C\u8A2D\u5B9A \u2192 \u30C1\u30E3\u30C3\u30C8\u8A2D\u5B9A \u2192 \u30D5\u30A1\u30A4\u30EB\u304B\u3089\u9078\u629E\u300D\u3092\u958B\u304D\u3001\u3053\u306E\u30D5\u30A1\u30A4\u30EB\u3092\u9078\u3093\u3067\u300C\u5909\u66F4\u3092\u4FDD\u6301\u300D\u3092\u62BC\u3057\u307E\u3059\u3002"],
      ["\u5B83\u653E\u5728\u591C\u95F4\u90A3\u4E00\u683C\u3002\u300C\u81EA\u52A8\u591C\u95F4\u6A21\u5F0F\u300D\u8DDF\u968F\u7CFB\u7EDF\u65F6\u53EF\u80FD\u5207\u56DE\u65E5\u95F4\u4E3B\u9898\uFF0C\u5173\u6389\u5B83\u518D\u5F00\u591C\u95F4\u6A21\u5F0F\u3002", "It sits in the night slot. With auto-night mode following the system Telegram may switch back to the day theme; turn that off and switch night mode on.", "\u591C\u9593\u30B9\u30ED\u30C3\u30C8\u306B\u5165\u308A\u307E\u3059\u3002\u81EA\u52D5\u591C\u9593\u30E2\u30FC\u30C9\u304C\u30B7\u30B9\u30C6\u30E0\u306B\u5F93\u3046\u8A2D\u5B9A\u3060\u3068\u663C\u306E\u30C6\u30FC\u30DE\u306B\u623B\u308B\u3053\u3068\u304C\u3042\u308B\u306E\u3067\u3001\u30AA\u30D5\u306B\u3057\u3066\u304B\u3089\u591C\u9593\u30E2\u30FC\u30C9\u3092\u6709\u52B9\u306B\u3057\u307E\u3059\u3002"]
    ],
    know: [
      ["Mac App Store \u91CC\u90A3\u4E2A\u539F\u751F Telegram \u4E0D\u8BA4\u8FD9\u4E2A\u683C\u5F0F\uFF0C\u8981\u7528 Telegram Desktop\u3002", "The native Telegram from the Mac App Store does not read this format; it needs Telegram Desktop.", "Mac App Store \u306E\u30CD\u30A4\u30C6\u30A3\u30D6\u7248 Telegram \u306F\u3053\u306E\u5F62\u5F0F\u3092\u8AAD\u3081\u307E\u305B\u3093\u3002Telegram Desktop \u304C\u5FC5\u8981\u3067\u3059\u3002"],
      ["\u53EA\u6838\u5BF9\u8FC7\u6587\u5B57\u548C\u5E95\u8272\u7684\u5BF9\u6BD4\u5EA6\uFF0C\u6CA1\u6709\u5728 Telegram \u91CC\u9010\u5C4F\u770B\u8FC7\u3002", "Only the contrast of text against background has been checked; it has not been looked through screen by screen in Telegram.", "\u78BA\u8A8D\u3057\u305F\u306E\u306F\u6587\u5B57\u3068\u80CC\u666F\u306E\u30B3\u30F3\u30C8\u30E9\u30B9\u30C8\u3060\u3051\u3067\u3059\u3002Telegram \u4E0A\u3067\u753B\u9762\u3054\u3068\u306B\u306F\u898B\u3066\u3044\u307E\u305B\u3093\u3002"],
      ["\u8272\u8868\u6765\u81EA Telegram Desktop\uFF0C\u6240\u4EE5\u8FD9\u4E00\u4E2A\u6587\u4EF6\u5939\u662F GPL-3.0\uFF0C\u4ED3\u5E93\u5176\u4F59\u90E8\u5206\u662F MIT\u3002", "The base palette comes from Telegram Desktop, so this one folder is GPL-3.0 while the rest of the repository is MIT.", "\u57FA\u306B\u306A\u308B\u8272\u8868\u306F Telegram Desktop \u7531\u6765\u306E\u305F\u3081\u3001\u3053\u306E\u30D5\u30A9\u30EB\u30C0\u3060\u3051 GPL-3.0 \u3067\u3001\u30EA\u30DD\u30B8\u30C8\u30EA\u306E\u6B8B\u308A\u306F MIT \u3067\u3059\u3002"]
    ],
    seen: [["Telegram Desktop", "\u2014", "checked"]]
  },
  {
    id: "slack",
    group: "apps",
    name: "Slack",
    os: ["macos", "linux", "windows"],
    how: "hand",
    gens: ["slack"],
    lead: ["\u56DB\u4E2A\u989C\u8272\u7684\u4E00\u4E32\u5B57\uFF1A\u5BFC\u822A\u3001\u9009\u4E2D\u3001\u5728\u7EBF\u3001\u901A\u77E5\u3002", "A string of four colours: navigation, selection, presence, notifications.", "4 \u8272\u3092\u4E26\u3079\u305F\u6587\u5B57\u5217\u3002\u30CA\u30D3\u30B2\u30FC\u30B7\u30E7\u30F3\u3001\u9078\u629E\u3001\u5728\u5E2D\u3001\u901A\u77E5\u3002"],
    then: [
      ["\u770B\u8FD9\u4E32\u5B57\uFF1Anpx poi-theme files slack\uFF0C\u6216\u672C\u9875\u4E0B\u9762\u7684\u6587\u4EF6\u3002", "Get the string: npx poi-theme files slack, or the file below on this page.", "\u6587\u5B57\u5217\u3092\u53D6\u5F97\u3057\u307E\u3059: npx poi-theme files slack\u3001\u307E\u305F\u306F\u3053\u306E\u30DA\u30FC\u30B8\u4E0B\u306E\u30D5\u30A1\u30A4\u30EB\u3002"],
      ["\u5728 Slack \u91CC\uFF1A\u300C\u504F\u597D\u8BBE\u7F6E \u2192 \u5916\u89C2 \u2192 \u81EA\u5B9A\u4E49\u4E3B\u9898 \u2192 \u5BFC\u5165\u300D\uFF0C\u8D34\u8FDB\u53BB\u3002", "In Slack: Preferences \u2192 Appearance \u2192 Custom theme \u2192 Import, and paste it.", "Slack \u3067\u300C\u74B0\u5883\u8A2D\u5B9A \u2192 \u5916\u89B3 \u2192 \u30AB\u30B9\u30BF\u30E0\u30C6\u30FC\u30DE \u2192 \u30A4\u30F3\u30DD\u30FC\u30C8\u300D\u3092\u958B\u304D\u3001\u8CBC\u308A\u4ED8\u3051\u307E\u3059\u3002"]
    ],
    know: [["Slack \u7684\u4E3B\u9898\u5B58\u5728\u8D26\u53F7\u91CC\uFF0C\u6BCF\u4E2A\u5DE5\u4F5C\u533A\u4E00\u4EFD\uFF0C\u4F1A\u540C\u6B65\u5230\u4F60\u6240\u6709\u7684\u8BBE\u5907\u3002", "Slack keeps the theme in your account, one per workspace, and syncs it to all your devices.", "Slack \u306E\u30C6\u30FC\u30DE\u306F\u30A2\u30AB\u30A6\u30F3\u30C8\u306B\u4FDD\u5B58\u3055\u308C\u3001\u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9\u3054\u3068\u306B 1 \u3064\u3001\u3059\u3079\u3066\u306E\u30C7\u30D0\u30A4\u30B9\u306B\u540C\u671F\u3055\u308C\u307E\u3059\u3002"]],
    seen: daily("macOS", "Linux")
  },
  {
    id: "alma",
    group: "apps",
    name: "Alma",
    os: ["macos", "linux"],
    how: "cmd",
    gens: ["alma"],
    puts: [{ put: "files", gen: "alma", to: "~/.config/alma", only: "^plugins/", themes: ["machine"] }],
    lead: ["Alma \u7684\u4E3B\u9898\u63D2\u4EF6\uFF1AMachine \u7684\u7C73\u8272\u7ECF\u5178\u7A97\u53E3\u3002\u4EE3\u7801\u989C\u8272\u90FD\u662F\u5728\u7C73\u8272\u548C\u8FD1\u767D\u4E0A\u8BFB\u5F97\u6E05\u7684\u6DF1\u8272\u3002", "A theme plugin for Alma: Machine's beige classic windows, with code colours dark enough to read on beige and near-white.", "Alma \u7528\u306E\u30C6\u30FC\u30DE\u30D7\u30E9\u30B0\u30A4\u30F3\u3002Machine \u306E\u30D9\u30FC\u30B8\u30E5\u306E\u30AF\u30E9\u30B7\u30C3\u30AF\u306A\u30A6\u30A3\u30F3\u30C9\u30A6\u3067\u3001\u30B3\u30FC\u30C9\u306E\u8272\u306F\u30D9\u30FC\u30B8\u30E5\u3067\u3082\u767D\u306B\u8FD1\u3044\u9762\u3067\u3082\u8AAD\u3081\u308B\u6FC3\u3055\u3067\u3059\u3002"],
    then: [["\u91CD\u5F00 Alma\uFF0C\u5728\u8BBE\u7F6E\u91CC\u9009 POI Light\u3002", "Restart Alma and pick POI Light in its settings.", "Alma \u3092\u518D\u8D77\u52D5\u3057\u3001\u8A2D\u5B9A\u3067 POI Light \u3092\u9078\u3073\u307E\u3059\u3002"]],
    know: [
      ["Alma \u7684\u4E3B\u8FDB\u7A0B\u53EA\u5728\u542F\u52A8\u65F6\u8BFB\u4E00\u6B21\u63D2\u4EF6\u4E3B\u9898\uFF0C\u6240\u4EE5\u6362\u4E86\u989C\u8272\u8981\u91CD\u5F00\u3002", "Alma reads a plugin's theme once as it starts, so a change of colours needs a restart.", "Alma \u306F\u30D7\u30E9\u30B0\u30A4\u30F3\u306E\u30C6\u30FC\u30DE\u3092\u8D77\u52D5\u6642\u306B\u4E00\u5EA6\u3060\u3051\u8AAD\u3080\u305F\u3081\u3001\u8272\u3092\u5909\u3048\u305F\u3089\u518D\u8D77\u52D5\u304C\u5FC5\u8981\u3067\u3059\u3002"],
      ["Samaritan \u6CA1\u6709\u63D2\u4EF6\uFF1Afiles \u91CC\u90A3\u4EFD JSON \u662F\u5B83\u7684\u989C\u8272\u8868\uFF0C\u4F9B\u81EA\u5DF1\u5199\u7684\u5207\u6362\u811A\u672C\u7528\u3002", "Samaritan has no plugin: the JSON among the files is its colour table, for a switcher script of your own.", "Samaritan \u306B\u306F\u30D7\u30E9\u30B0\u30A4\u30F3\u304C\u3042\u308A\u307E\u305B\u3093\u3002files \u306B\u542B\u307E\u308C\u308B JSON \u306F\u305D\u306E\u8272\u8868\u3067\u3001\u81EA\u4F5C\u306E\u5207\u308A\u66FF\u3048\u30B9\u30AF\u30EA\u30D7\u30C8\u5411\u3051\u3067\u3059\u3002"]
    ],
    seen: daily("macOS", "Linux")
  },
  // ---- web ----
  {
    id: "css",
    group: "web",
    name: ["CSS \u53D8\u91CF\u548C\u7EC4\u4EF6", "CSS variables and components", "CSS \u5909\u6570\u3068\u30B3\u30F3\u30DD\u30FC\u30CD\u30F3\u30C8"],
    os: ["web"],
    how: "npm",
    gens: ["css"],
    lead: ["tokens.css \u662F\u4E09\u79CD\u5916\u89C2\u7684\u81EA\u5B9A\u4E49\u5C5E\u6027\uFF0Cpoi.css \u518D\u52A0\u4E0A\u672C\u7AD9\u7528\u7684\u90A3\u5957\u7EC4\u4EF6\uFF1A\u51F8\u8D77\u548C\u51F9\u9677\u4E24\u79CD\u6750\u8D28\u3001\u6807\u9898\u6761\u3001\u72B6\u6001\u884C\u3001\u89D2\u6807\u3002", "tokens.css holds the custom properties of the three looks; poi.css adds the components this site is built from: the raised and sunken materials, the title strip, the status line, the corner marks.", "tokens.css \u306F 3 \u3064\u306E\u5916\u89B3\u306E\u30AB\u30B9\u30BF\u30E0\u30D7\u30ED\u30D1\u30C6\u30A3\u3002poi.css \u306F\u305D\u308C\u306B\u3001\u3053\u306E\u30B5\u30A4\u30C8\u3067\u4F7F\u3063\u3066\u3044\u308B\u30B3\u30F3\u30DD\u30FC\u30CD\u30F3\u30C8\uFF08\u6D6E\u304D\u51FA\u3057\u3068\u7AAA\u307F\u306E 2 \u3064\u306E\u7D20\u6750\u3001\u30BF\u30A4\u30C8\u30EB\u5E2F\u3001\u30B9\u30C6\u30FC\u30BF\u30B9\u884C\u3001\u89D2\u30DE\u30FC\u30AF\uFF09\u3092\u52A0\u3048\u305F\u3082\u306E\u3067\u3059\u3002"],
    then: [
      ['npm install poi-theme\uFF0C\u7136\u540E import "poi-theme/poi.css"\uFF1B\u6216\u8005\u76F4\u63A5\u5F15\u7528 https://poi.pseudoyu.com/poi.css\u3002', 'npm install poi-theme, then import "poi-theme/poi.css"; or link https://poi.pseudoyu.com/poi.css directly.', 'npm install poi-theme \u306E\u3042\u3068 import "poi-theme/poi.css"\u3002\u307E\u305F\u306F https://poi.pseudoyu.com/poi.css \u3092\u76F4\u63A5\u8AAD\u307F\u8FBC\u307F\u307E\u3059\u3002'],
      ['\u5728 <html> \u4E0A\u8BBE data-appearance="light" \u6216 "dark" \u9009 Machine \u7684\u4E24\u79CD\u5916\u89C2\uFF0C\u8BBE data-theme="samaritan" \u9009 Samaritan\u3002', `On <html>, data-appearance="light" or "dark" picks one of Machine's two looks, and data-theme="samaritan" picks Samaritan.`, '<html> \u306B data-appearance="light" \u304B "dark" \u3092\u4ED8\u3051\u308B\u3068 Machine \u306E 2 \u3064\u306E\u5916\u89B3\u3001data-theme="samaritan" \u3092\u4ED8\u3051\u308B\u3068 Samaritan \u306B\u306A\u308A\u307E\u3059\u3002']
    ],
    know: [["\u989C\u8272\u53EA\u7528\u53D8\u91CF\uFF0C\u4E0D\u8981\u6284\u5341\u516D\u8FDB\u5236\u503C\uFF1A\u6362\u5916\u89C2\u65F6\u53D8\u91CF\u4F1A\u8DDF\u7740\u6362\u3002", "Use the variables, never a copied hex: the variables change with the look.", "\u8272\u306F\u5FC5\u305A\u5909\u6570\u3067\u6307\u5B9A\u3057\u300116 \u9032\u5024\u3092\u30B3\u30D4\u30FC\u3057\u306A\u3044\u3067\u304F\u3060\u3055\u3044\u3002\u5916\u89B3\u3092\u5207\u308A\u66FF\u3048\u308B\u3068\u5909\u6570\u304C\u5207\u308A\u66FF\u308F\u308A\u307E\u3059\u3002"]],
    seen: [["Web", "poi.pseudoyu.com", "site"]]
  },
  {
    id: "tailwind",
    group: "web",
    name: ["Tailwind \u9884\u8BBE", "Tailwind preset", "Tailwind \u30D7\u30EA\u30BB\u30C3\u30C8"],
    os: ["web"],
    how: "npm",
    gens: ["tailwind"],
    lead: ["Tailwind CSS 4 \u7684\u9884\u8BBE\uFF1A\u628A\u89D2\u8272\u53D8\u6210\u5DE5\u5177\u7C7B\uFF08bg-poi-bg\u3001text-poi-text\u3001border-poi-edge\uFF09\uFF0C\u4E00\u4E2A\u7C7B\u8DDF\u7740\u4E09\u79CD\u5916\u89C2\u8D70\u3002", "A preset for Tailwind CSS 4: the roles as utilities (bg-poi-bg, text-poi-text, border-poi-edge), so one class follows all three looks.", "Tailwind CSS 4 \u7528\u306E\u30D7\u30EA\u30BB\u30C3\u30C8\u3002\u30ED\u30FC\u30EB\u3092\u30E6\u30FC\u30C6\u30A3\u30EA\u30C6\u30A3\uFF08bg-poi-bg\u3001text-poi-text\u3001border-poi-edge\uFF09\u306B\u3057\u30011 \u3064\u306E\u30AF\u30E9\u30B9\u304C 3 \u3064\u306E\u5916\u89B3\u306B\u8FFD\u5F93\u3057\u307E\u3059\u3002"],
    then: [['npm install poi-theme\uFF0C\u5728\u4F60\u7684 CSS \u91CC @import "tailwindcss"; \u4E4B\u540E\u52A0 @import "poi-theme/tailwind";', 'npm install poi-theme, then in your CSS add @import "poi-theme/tailwind"; after @import "tailwindcss";', 'npm install poi-theme \u306E\u3042\u3068\u3001CSS \u306E @import "tailwindcss"; \u306E\u5F8C\u308D\u306B @import "poi-theme/tailwind"; \u3092\u8FFD\u52A0\u3057\u307E\u3059\u3002']],
    know: [["\u8FD9\u4E2A\u9884\u8BBE\u80FD\u751F\u6210\uFF0C\u8FD8\u6CA1\u6709\u5728\u4E00\u4E2A\u771F\u5B9E\u7684 Tailwind \u9879\u76EE\u91CC\u6784\u5EFA\u8FC7\u3002", "The preset is generated, and has not yet been built into a real Tailwind project.", "\u3053\u306E\u30D7\u30EA\u30BB\u30C3\u30C8\u306F\u751F\u6210\u6E08\u307F\u3067\u3059\u304C\u3001\u5B9F\u969B\u306E Tailwind \u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u3067\u306F\u307E\u3060\u30D3\u30EB\u30C9\u3057\u3066\u3044\u307E\u305B\u3093\u3002"]],
    seen: [["Tailwind CSS 4", "\u2014", "checked"]]
  }
];
var PORT2 = Object.fromEntries(PORTS.map((p) => [p.id, p]));
var portName = (p, lang2) => typeof p.name === "string" ? p.name : say(p.name, lang2);
function resolveId(id, os2) {
  if (id === "rime") return os2 === "macos" ? "rime-squirrel" : os2 === "linux" ? "fcitx5" : "rime-weasel";
  if (id === "kde") return "kde-plasma";
  return id;
}
var HOW = {
  cmd: ["\u4E00\u6761\u547D\u4EE4", "One command", "\u30B3\u30DE\u30F3\u30C9 1 \u3064"],
  rime: ["\u4E00\u6761\u547D\u4EE4\uFF0C\u540D\u5B57\u5199 rime", "One command, id rime", "\u30B3\u30DE\u30F3\u30C9 1 \u3064\uFF08id \u306F rime\uFF09"],
  own: ["\u5B83\u81EA\u5DF1\u7684\u547D\u4EE4", "Its own command", "\u5C02\u7528\u30B3\u30DE\u30F3\u30C9"],
  npm: ["\u4ECE npm \u88C5", "From npm", "npm \u304B\u3089"],
  hand: ["\u624B\u52A8\u51E0\u6B65", "By hand, a few steps", "\u624B\u52D5\u3067\u6570\u30B9\u30C6\u30C3\u30D7"]
};
var OS_NAME = { macos: "macOS", linux: "Linux", windows: "Windows", web: "Web" };
var SEEN = {
  daily: ["\u540C\u6837\u7684\u6587\u4EF6\u6BCF\u5929\u5728\u7528", "The same files, in daily use", "\u540C\u3058\u30D5\u30A1\u30A4\u30EB\u3092\u6BCE\u65E5\u4F7F\u7528"],
  checked: ["\u751F\u6210\u5E76\u505A\u8FC7\u683C\u5F0F\u68C0\u67E5\uFF0C\u8FD8\u6CA1\u5728\u771F\u5B9E\u73AF\u5883\u91CC\u770B\u8FC7", "Generated and format-checked, not yet seen in the real thing", "\u751F\u6210\u3068\u5F62\u5F0F\u30C1\u30A7\u30C3\u30AF\u306E\u307F\u3002\u5B9F\u74B0\u5883\u3067\u306F\u672A\u78BA\u8A8D"],
  site: ["\u672C\u7AD9\u5C31\u662F\u7528\u5B83\u642D\u7684", "This site is built with it", "\u3053\u306E\u30B5\u30A4\u30C8\u81EA\u4F53\u304C\u3053\u308C\u3067\u4F5C\u3089\u308C\u3066\u3044\u307E\u3059"]
};

// src/install/plan.ts
var names = (theme9) => {
  const m = meta(theme9);
  return { id: m.id, key: m.key, scheme: m.scheme, title: m.title };
};
function fill3(text3, theme9) {
  const n = names(theme9);
  return text3.replace(/\{(id|key|scheme|title)\}/g, (_m, k) => n[k]);
}
function portFiles(port, theme9, params = {}) {
  return port.gens.flatMap((gen32) => run(gen32, theme9, params[gen32] ?? {}).map((f) => ({ gen: gen32, path: port.gens.length > 1 ? `${gen32}/${f.path}` : f.path, data: f.data, mode: f.mode })));
}
var applies = (put, theme9, os2) => (!put.on || put.on.includes(os2)) && (put.put !== "files" || !put.themes || put.themes.includes(theme9));
function filesOf(put, theme9, params) {
  const only = put.only ? new RegExp(fill3(put.only, theme9)) : null;
  return run(put.gen, theme9, params[put.gen] ?? {}).filter((f) => !only || only.test(f.path)).map((f) => ({ ...f, to: fill3(put.to, theme9) + "/" + (put.strip && f.path.startsWith(put.strip) ? f.path.slice(put.strip.length) : f.path) }));
}
var text2 = (gen32, from, theme9, params) => {
  const f = run(gen32, theme9, params[gen32] ?? {}).find((x) => x.path === fill3(from, theme9));
  if (!f) throw new Error(`${gen32} writes no ${from}`);
  return String(f.data);
};
function rimeParts(yaml) {
  const lines2 = yaml.split("\n"), start = lines2.findIndex((l) => /^patch:\s*$/.test(l));
  const set = {}, block2 = [];
  let schemeKey2 = "", inBlock = false;
  for (const l of lines2.slice(start + 1)) {
    if (!l.trim()) continue;
    const top = /^ {2}(\S[^:]*):[ \t]*(.*)$/.exec(l);
    if (top && !l.startsWith("   ")) {
      const value = top[2].replace(/\s+#.*$/, "");
      if (value === "") {
        inBlock = true;
        if (!schemeKey2) schemeKey2 = top[1];
        block2.push(l.slice(2));
      } else {
        inBlock = false;
        set[top[1]] = value;
      }
    } else if (inBlock) block2.push(l.slice(2));
  }
  return { set, schemeKey: schemeKey2, scheme: block2.join("\n") + "\n" };
}
function plan(id, theme9, os2, params = {}) {
  const port = PORT2[id], steps = [];
  for (const put of port.puts ?? []) {
    if (!applies(put, theme9, os2)) continue;
    if (put.put === "files") for (const f of filesOf(put, theme9, params)) steps.push({ do: "file", to: f.to, data: f.data, mode: f.mode });
    else if (put.put === "line") steps.push({ do: "line", file: put.file, match: put.match, line: fill3(put.line, theme9), onlyIfExists: put.onlyIfExists });
    else if (put.put === "block") steps.push({ do: "block", file: put.file, comment: put.comment, clash: put.clash, body: text2(put.gen, put.from, theme9, params) });
    else if (put.put === "blocktext") steps.push({ do: "block", file: put.file, comment: put.comment, clash: put.clash, body: fill3(put.body, theme9) });
    else steps.push({ do: "rime", file: put.file, ...rimeParts(text2(put.gen, put.from, theme9, params)) });
  }
  return steps;
}
var WHAT = {
  file: ["\u65B0\u6587\u4EF6", "New file", "\u65B0\u898F\u30D5\u30A1\u30A4\u30EB"],
  files: ["\u65B0\u589E {n} \u4E2A\u6587\u4EF6", "{n} new files", "\u65B0\u898F\u30D5\u30A1\u30A4\u30EB {n} \u500B"],
  line: ["\u4E00\u884C\uFF1A{x}", "One line: {x}", "1 \u884C: {x}"],
  block: ["\u672B\u5C3E\u52A0\u4E00\u6BB5\uFF0C\u5E26\u8D77\u6B62\u6807\u8BB0\uFF0C\u5171 {n} \u884C", "A block at the end, between two marker comments, {n} lines", "\u672B\u5C3E\u306B\u30D6\u30ED\u30C3\u30AF\u3092\u8FFD\u52A0\uFF08\u958B\u59CB\u3068\u7D42\u4E86\u306E\u76EE\u5370\u3064\u304D\u3001{n} \u884C\uFF09"],
  rime: ["patch \u4E0B {n} \u9879\uFF1A\u914D\u8272\u65B9\u6848\u672C\u8EAB\uFF0C\u4EE5\u53CA\u7528\u54EA\u4E00\u5957", "{n} keys under patch: the colour scheme itself, and which scheme is in use", "patch \u306E\u4E0B\u306B {n} \u9805\u76EE: \u914D\u8272\u305D\u306E\u3082\u306E\u3068\u3001\u3069\u308C\u3092\u4F7F\u3046\u304B"]
};
function changes(id, theme9, os2, lang2) {
  const port = PORT2[id], li = ["zh", "en", "ja"].indexOf(lang2), rows = [];
  for (const put of port.puts ?? []) {
    if (!applies(put, theme9, os2)) continue;
    if (put.put === "files") {
      const fs3 = filesOf(put, theme9, {});
      if (fs3.length === 1) rows.push([fs3[0].to, WHAT.file[li]]);
      else if (fs3.length) rows.push([fill3(put.to, theme9) + "/", WHAT.files[li].replace("{n}", String(fs3.length))]);
    } else if (put.put === "line") rows.push([put.file, WHAT.line[li].replace("{x}", fill3(put.line, theme9))]);
    else if (put.put === "block" || put.put === "blocktext") {
      const body = put.put === "block" ? text2(put.gen, put.from, theme9, {}) : fill3(put.body, theme9);
      rows.push([put.file, WHAT.block[li].replace("{n}", String(body.trimEnd().split("\n").length))]);
    } else {
      const parts = rimeParts(text2(put.gen, put.from, theme9, {}));
      rows.push([put.file, WHAT.rime[li].replace("{n}", String(Object.keys(parts.set).length + 1))]);
    }
  }
  return rows;
}

// src/install/engine.ts
import { createHash } from "node:crypto";
import * as fs from "node:fs";
import * as path from "node:path";
var Refused = class extends Error {
};
var sha = (data) => createHash("sha256").update(data).digest("hex");
var MARK = "poi-theme";
var Installer = class {
  home;
  stateFile;
  dryRun;
  /** Test hook: throw after this many writes, as if the process had been killed. */
  dieAfter = Infinity;
  writes = 0;
  constructor(opts) {
    this.home = opts.home;
    this.stateFile = opts.stateFile ?? path.join(opts.home, ".local", "state", "poi", "installed.json");
    this.dryRun = !!opts.dryRun;
  }
  /** "~/x" and "%NAME%/x" to a real path under this home. */
  resolve(p) {
    if (p.startsWith("~/")) return path.join(this.home, p.slice(2));
    return p;
  }
  state() {
    try {
      return JSON.parse(fs.readFileSync(this.stateFile, "utf8"));
    } catch {
      return { version: 1, ports: {} };
    }
  }
  saveState(s) {
    if (this.dryRun) return;
    this.atomic(this.stateFile, JSON.stringify(s, null, 2) + "\n", void 0, false);
  }
  read(file) {
    try {
      return fs.readFileSync(file, "utf8");
    } catch {
      return null;
    }
  }
  /** Writes through a symlink, by rename, never leaving half a file. */
  atomic(file, data, mode, count = true) {
    if (this.dryRun) return;
    if (count && ++this.writes > this.dieAfter) throw new Error("killed (test)");
    let target = file;
    try {
      target = fs.realpathSync(file);
    } catch {
    }
    fs.mkdirSync(path.dirname(target), { recursive: true });
    const tmp = target + ".poi-tmp";
    fs.writeFileSync(tmp, data, mode === void 0 ? {} : { mode });
    if (mode === void 0) {
      try {
        fs.chmodSync(tmp, fs.statSync(target).mode);
      } catch {
      }
    }
    fs.renameSync(tmp, target);
  }
  /** Copies a file to <name>.pre-poi the first time it is about to be changed. */
  backup(file) {
    if (this.dryRun || !fs.existsSync(file)) return;
    const b = file + ".pre-poi";
    if (!fs.existsSync(b)) fs.copyFileSync(file, b);
  }
  /** After an undo: a backup the file is equal to again has done its job. */
  dropBackup(file, notes) {
    const b = file + ".pre-poi";
    if (!fs.existsSync(b)) return;
    const now = fs.existsSync(file) ? fs.readFileSync(file) : null;
    if (now && now.equals(fs.readFileSync(b))) {
      if (!this.dryRun) fs.rmSync(b);
    } else notes.push(`${b} kept: ${path.basename(file)} is not what it was before the first install`);
  }
  install(port, theme9, steps) {
    const st = this.state(), old = st.ports[port];
    const res = { port, ok: true, wrote: [], notes: [] };
    if (old && (old.theme !== theme9 || old.items.some((i) => i.do === "file" && !steps.some((s) => s.do === "file" && this.resolve(s.to) === i.to)))) {
      this.uninstall(port);
    }
    const before = this.state().ports[port];
    const items = [];
    for (const s of steps) {
      if (s.do === "block" && s.clash) {
        const cur = this.read(this.resolve(s.file));
        if (cur !== null && new RegExp(s.clash, "m").test(this.stripBlock(cur, s.comment).text)) throw new Refused(`${s.file} already has a section this port would add a second time; add these lines by hand:
${s.body}`);
      }
      if (s.do === "rime") this.rimeCheck(this.read(this.resolve(s.file)), s);
    }
    for (const s of steps) {
      const prev = before?.items.find((i) => i.do === s.do && ("to" in i ? i.to : i.file) === this.resolve("to" in s ? s.to : s.file));
      if (s.do === "file") {
        const to = this.resolve(s.to);
        items.push({ do: "file", to, sha: sha(s.data), had: prev ? prev.had : fs.existsSync(to) && sha(fs.readFileSync(to)) !== sha(s.data) });
      } else if (s.do === "line") {
        const file = this.resolve(s.file), cur = this.read(file);
        if (cur === null && s.onlyIfExists) {
          res.notes.push(`${s.file} is not there; when it is, add: ${s.line}`);
          continue;
        }
        if (prev) {
          items.push({ ...prev, line: s.line });
          continue;
        }
        const re = new RegExp(s.match), was = cur === null ? void 0 : cur.split("\n").find((l) => re.test(l));
        items.push({ do: "line", file, line: s.line, previous: was ?? null, lead: cur !== null && was === void 0 && cur !== "" && !cur.endsWith("\n"), created: cur === null });
      } else if (s.do === "block") {
        const file = this.resolve(s.file), cur = this.read(file);
        if (prev) {
          items.push(prev);
          continue;
        }
        items.push({ do: "block", file, comment: s.comment, lead: cur !== null && cur !== "" && !cur.endsWith("\n"), created: cur === null });
      } else {
        const file = this.resolve(s.file), cur = this.read(file);
        if (prev) {
          items.push(prev);
          continue;
        }
        const previous = {};
        for (const k of Object.keys(s.set)) previous[k] = cur === null ? null : this.rimeGet(cur, k);
        items.push({ do: "rime", file, previous, schemeKey: s.schemeKey, created: cur === null, addedPatch: cur === null || /^patch:[ \t]*$/m.test(cur) ? "" : (cur === "" || cur.endsWith("\n") ? "" : "\n") + "patch:\n" });
      }
    }
    st.ports[port] = { theme: theme9, at: (/* @__PURE__ */ new Date()).toISOString(), items, done: false };
    const fresh = this.state();
    fresh.ports[port] = st.ports[port];
    this.saveState(fresh);
    for (const s of steps) {
      if (s.do === "file") {
        const to = this.resolve(s.to), it = items.find((i) => i.do === "file" && i.to === to);
        if (fs.existsSync(to) && sha(fs.readFileSync(to)) === it.sha) continue;
        if (it.had) this.backup(to);
        this.atomic(to, s.data, s.mode);
        res.wrote.push(to);
      } else if (s.do === "line") {
        const file = this.resolve(s.file), it = items.find((i) => i.do === "line" && i.file === file);
        if (!it) continue;
        const cur = this.read(file) ?? "";
        const next = this.lineSet(cur, s.match, s.line, it);
        if (next !== cur || !fs.existsSync(file)) {
          if (!it.created) this.backup(file);
          this.atomic(file, next);
          res.wrote.push(file);
        }
      } else if (s.do === "block") {
        const file = this.resolve(s.file), it = items.find((i) => i.do === "block" && i.file === file);
        const cur = this.read(file) ?? "";
        const bare = this.stripBlock(cur, s.comment, it.lead).text;
        const next = bare + (it.lead ? "\n" : "") + this.blockText(s.comment, s.body);
        if (next !== cur || !fs.existsSync(file)) {
          if (!it.created) this.backup(file);
          this.atomic(file, next);
          res.wrote.push(file);
        }
      } else {
        const file = this.resolve(s.file), it = items.find((i) => i.do === "rime" && i.file === file);
        const cur = this.read(file);
        const next = this.rimeSet(cur, s, it);
        if (next !== cur) {
          if (!it.created) this.backup(file);
          this.atomic(file, next);
          res.wrote.push(file);
        }
      }
    }
    const end = this.state();
    if (end.ports[port]) {
      end.ports[port].done = true;
      this.saveState(end);
    }
    return res;
  }
  uninstall(port) {
    const st = this.state(), ps = st.ports[port];
    const res = { port, ok: true, wrote: [], notes: [] };
    if (!ps) {
      res.ok = false;
      res.notes.push(`${port} is not installed`);
      return res;
    }
    for (const it of [...ps.items].reverse()) {
      if (it.do === "file") {
        if (!fs.existsSync(it.to)) continue;
        if (sha(fs.readFileSync(it.to)) !== it.sha) {
          res.notes.push(`${it.to} left: it was changed after the install`);
          continue;
        }
        const b = it.to + ".pre-poi";
        if (it.had && fs.existsSync(b)) {
          if (!this.dryRun) {
            this.atomic(it.to, fs.readFileSync(b), void 0, false);
            fs.rmSync(b);
          }
        } else if (!this.dryRun) {
          fs.rmSync(it.to);
          this.pruneDirs(path.dirname(it.to));
        }
        res.wrote.push(it.to);
      } else {
        const cur = this.read(it.file);
        if (cur === null) continue;
        let next = cur;
        if (it.do === "line") next = this.lineUnset(cur, it);
        else if (it.do === "block") next = this.stripBlock(cur, it.comment, it.lead).text;
        else next = this.rimeUnset(cur, it);
        if (next !== cur) {
          if (it.created && next.trim() === "") {
            if (!this.dryRun) {
              fs.rmSync(it.file);
              this.pruneDirs(path.dirname(it.file));
            }
          } else this.atomic(it.file, next, void 0, false);
          res.wrote.push(it.file);
        }
        this.dropBackup(it.file, res.notes);
      }
    }
    const end = this.state();
    delete end.ports[port];
    this.saveState(end);
    return res;
  }
  /** What is installed against what is on disk now. */
  doctor() {
    return Object.entries(this.state().ports).map(([port, ps]) => {
      const problems = [];
      if (!ps.done) problems.push("the last install did not finish; run it again");
      for (const it of ps.items) {
        if (it.do === "file") {
          if (!fs.existsSync(it.to)) problems.push(`${it.to} is gone`);
          else if (sha(fs.readFileSync(it.to)) !== it.sha) problems.push(`${it.to} was changed after the install`);
        } else {
          const cur = this.read(it.file);
          if (cur === null) problems.push(`${it.file} is gone`);
          else if (it.do === "line" && !cur.split("\n").includes(it.line)) problems.push(`${it.file} no longer has the line: ${it.line}`);
          else if (it.do !== "line" && !cur.includes(`>>> ${MARK}`)) problems.push(`${it.file} no longer has the block this port added`);
        }
      }
      return { port, theme: ps.theme, problems };
    });
  }
  /** Removes folders an uninstall left empty, up to the home folder. */
  pruneDirs(dir) {
    while (dir.startsWith(this.home) && dir !== this.home) {
      try {
        fs.rmdirSync(dir);
      } catch {
        return;
      }
      dir = path.dirname(dir);
    }
  }
  // ---- one line ----
  lineSet(cur, match, line, it) {
    const lines2 = cur.split("\n");
    const mine = lines2.indexOf(line);
    if (mine >= 0) return cur;
    const re = new RegExp(match);
    const at = lines2.findIndex((l) => re.test(l));
    if (at >= 0) {
      lines2[at] = line;
      return lines2.join("\n");
    }
    return cur + (it.lead ? "\n" : "") + line + "\n";
  }
  lineUnset(cur, it) {
    const lines2 = cur.split("\n"), at = lines2.indexOf(it.line);
    if (at < 0) return cur;
    if (it.previous !== null) {
      lines2[at] = it.previous;
      return lines2.join("\n");
    }
    lines2.splice(at, 1);
    let out2 = lines2.join("\n");
    if (it.lead && out2.endsWith("\n")) out2 = out2.slice(0, -1);
    return out2;
  }
  // ---- a marked block ----
  blockText(comment, body) {
    return `${comment} >>> ${MARK}
${body.replace(/\n*$/, "")}
${comment} <<< ${MARK}
`;
  }
  stripBlock(cur, comment, lead = false) {
    const a = cur.indexOf(`${comment} >>> ${MARK}
`), endMark = `${comment} <<< ${MARK}
`;
    const b = cur.indexOf(endMark, a);
    if (a < 0 || b < 0) return { text: cur, had: false };
    let head = cur.slice(0, a);
    if (lead && head.endsWith("\n")) head = head.slice(0, -1);
    return { text: head + cur.slice(b + endMark.length), had: true };
  }
  // ---- Rime: keys under patch: ----
  // The file is edited as text so comments and order stay as they are. Only the plain shape is handled
  // (a block-style `patch:` map with `a/b: value` keys); anything else is refused with the lines to add by hand.
  rimeCheck(cur, s) {
    if (cur === null) return;
    const byHand = `add these under patch: by hand:
${Object.entries(s.set).map(([k, v]) => `  ${k}: ${v}`).join("\n")}
${s.scheme}`;
    if (/^patch:[ \t]*[^ \t\n#]/m.test(cur)) throw new Refused(`${s.file}: patch is written on one line; ${byHand}`);
    if (/^\t/m.test(cur)) throw new Refused(`${s.file}: indented with tabs; ${byHand}`);
    const bare = this.rimeStrip(cur);
    if (new RegExp(`^\\s+["']?${s.schemeKey.replace(/[/.]/g, "\\$&")}["']?:`, "m").test(bare)) throw new Refused(`${s.file}: already has ${s.schemeKey}, not added by this installer; ${byHand}`);
    if (/^\s+["']?(style|preset_color_schemes)["']?:\s*$/m.test(bare)) throw new Refused(`${s.file}: sets style or preset_color_schemes as a whole map; ${byHand}`);
  }
  rimeKeyRe(key2) {
    return new RegExp(`^(\\s+)(["']?)${key2.replace(/[/.]/g, "\\$&")}\\2:[ \\t]*(.*)$`, "m");
  }
  rimeGet(cur, key2) {
    const m = this.rimeKeyRe(key2).exec(this.rimeStrip(cur));
    return m ? m[0] : null;
  }
  rimeStrip(cur) {
    const a = cur.search(new RegExp(`^[ ]*# >>> ${MARK}\\n`, "m"));
    if (a < 0) return cur;
    const endRe = new RegExp(`^[ ]*# <<< ${MARK}\\n`, "m"), rest2 = cur.slice(a), m = endRe.exec(rest2);
    if (!m) return cur;
    return cur.slice(0, a) + rest2.slice(m.index + m[0].length);
  }
  rimeSet(cur, s, it) {
    let text3 = cur === null ? "patch:\n" : this.rimeStrip(cur);
    if (!/^patch:[ \t]*$/m.test(text3)) text3 += it.addedPatch || "patch:\n";
    const after = text3.slice(text3.search(/^patch:[ \t]*$/m)).split("\n").slice(1).find((l) => l.trim() && !l.trim().startsWith("#"));
    const pad = after && /^ +/.test(after) ? /^ +/.exec(after)[0] : "  ";
    const fresh = [];
    for (const [k, v] of Object.entries(s.set)) {
      const re = this.rimeKeyRe(k);
      if (it.previous[k] !== null && re.test(text3)) text3 = text3.replace(re, (_m, sp, q) => `${sp}${q}${k}${q}: ${v}`);
      else fresh.push(`${pad}${k}: ${v}`);
    }
    const scheme3 = s.scheme.replace(/\n*$/, "").split("\n").map((l) => pad + l).join("\n");
    const block2 = `${pad}# >>> ${MARK}
${fresh.length ? fresh.join("\n") + "\n" : ""}${scheme3}
${pad}# <<< ${MARK}
`;
    return text3.replace(/^patch:[ \t]*$\n?/m, (m) => (m.endsWith("\n") ? m : m + "\n") + block2);
  }
  rimeUnset(cur, it) {
    let text3 = this.rimeStrip(cur);
    for (const [k, prev] of Object.entries(it.previous)) {
      if (prev === null) continue;
      text3 = text3.replace(this.rimeKeyRe(k), () => prev);
    }
    if (it.addedPatch && text3.endsWith(it.addedPatch)) text3 = text3.slice(0, -it.addedPatch.length);
    if (it.created && text3 === "patch:\n") text3 = "";
    return text3;
  }
};

// src/mcp/stdio.ts
import { createInterface } from "node:readline";

// src/ports/page.ts
var T = {
  runsOn: ["\u8FD0\u884C\u5728", "Runs on", "\u5BFE\u5FDC\u74B0\u5883"],
  install: ["\u5B89\u88C5", "Install", "\u30A4\u30F3\u30B9\u30C8\u30FC\u30EB"],
  undo: ["\u64A4\u9500", "Undo", "\u5143\u306B\u623B\u3059"],
  changes: ["\u5B83\u4F1A\u6539\u4EC0\u4E48", "What it changes", "\u5909\u66F4\u3055\u308C\u308B\u3082\u306E"],
  then: ["\u7136\u540E", "Then", "\u305D\u306E\u3042\u3068"],
  steps: ["\u6B65\u9AA4", "Steps", "\u624B\u9806"],
  know: ["\u9700\u8981\u77E5\u9053\u7684", "Good to know", "\u77E5\u3063\u3066\u304A\u304F\u3053\u3068"],
  seen: ["\u5728\u54EA\u91CC\u68C0\u67E5\u8FC7", "Where it has been checked", "\u78BA\u8A8D\u3057\u305F\u74B0\u5883"],
  files: ["\u6587\u4EF6", "Files", "\u30D5\u30A1\u30A4\u30EB"],
  unverified: ["\u672A\u5728\u771F\u5B9E\u684C\u9762\u4E0A\u9A8C\u8BC1", "Not yet seen on a real desktop", "\u5B9F\u6A5F\u3067\u306F\u672A\u78BA\u8A8D"],
  undoText: ["\u628A\u88C5\u8FDB\u53BB\u7684\u4E1C\u897F\u539F\u6837\u53D6\u51FA\uFF1A\u65B0\u6587\u4EF6\u5220\u6389\uFF0C\u52A0\u7684\u884C\u548C\u6BB5\u62FF\u6389\uFF0C\u88C5\u4E4B\u524D\u5C31\u6709\u7684\u6587\u4EF6\u6309 .pre-poi \u5907\u4EFD\u8FD8\u539F\u3002", "Takes out exactly what went in: new files are removed, added lines and blocks are taken out, and a file that was there before comes back from its .pre-poi copy.", "\u5165\u308C\u305F\u3082\u306E\u3092\u305D\u306E\u307E\u307E\u53D6\u308A\u9664\u304D\u307E\u3059\u3002\u65B0\u898F\u30D5\u30A1\u30A4\u30EB\u306F\u524A\u9664\u3001\u8FFD\u52A0\u3057\u305F\u884C\u3084\u30D6\u30ED\u30C3\u30AF\u306F\u9664\u53BB\u3001\u5143\u304B\u3089\u3042\u3063\u305F\u30D5\u30A1\u30A4\u30EB\u306F .pre-poi \u306E\u30B3\u30D4\u30FC\u304B\u3089\u623B\u3057\u307E\u3059\u3002"]
};
var t = (key2, lang2) => say(T[key2], lang2);
function installCommand(id) {
  const p = PORT2[id];
  if (p.how === "cmd") return `${NPX} install ${id}`;
  if (p.how === "rime") return `${NPX} install rime`;
  return null;
}
var mainOs = (id) => {
  const o = PORT2[id].os.find((x) => x !== "web");
  return o ?? "macos";
};
function portMarkdown(id, lang2, theme9 = "machine", base = "https://poi.pseudoyu.com") {
  const p = PORT2[id], os2 = mainOs(id), cmd = installCommand(id), out2 = [];
  const f = (l) => fill3(say(l, lang2), theme9);
  out2.push(`# ${portName(p, lang2)}`, "", f(p.lead), "");
  out2.push(`- id: \`${id}\``, `- ${t("runsOn", lang2)}: ${p.os.map((o) => OS_NAME[o]).join(", ")}`, `- ${t("install", lang2)}: ${say(HOW[p.how], lang2)}${p.unverified ? ` (${t("unverified", lang2)})` : ""}`, `- ${say(GROUPS.find(([g2]) => g2 === p.group)[1], lang2)}`, "");
  if (cmd) {
    out2.push(`## ${t("install", lang2)}`, "", "```sh", cmd + (theme9 === "samaritan" ? " --theme samaritan" : ""), "```", "");
    const rows = changes(id, theme9, os2, lang2);
    if (rows.length) out2.push(`## ${t("changes", lang2)}`, "", ...rows.map(([where, what]) => `- \`${where}\`: ${what}`), "");
    if (p.then?.length) out2.push(`## ${t("then", lang2)}`, "", ...p.then.map((s) => `- ${f(s)}`), "");
    out2.push(`## ${t("undo", lang2)}`, "", "```sh", cmd.replace(" install ", " uninstall "), "```", "", t("undoText", lang2), "");
  } else if (p.then?.length) {
    out2.push(`## ${t("steps", lang2)}`, "", ...p.then.map((s, i) => `${i + 1}. ${f(s)}`), "");
  }
  if (p.know?.length) out2.push(`## ${t("know", lang2)}`, "", ...p.know.map((s) => `- ${f(s)}`), "");
  out2.push(`## ${t("seen", lang2)}`, "", ...p.seen.map(([on, system, state]) => `- ${on}${system !== "\u2014" ? ` (${system})` : ""}: ${say(SEEN[state], lang2)}`), "");
  const files = portFiles(p, theme9);
  if (files.length) out2.push(`## ${t("files", lang2)}`, "", ...files.slice(0, 40).map((x) => `- ${base}/files/${id}/${theme9}/${x.path}`), ...files.length > 40 ? [`- \u2026 ${files.length - 40} more: ${NPX} files ${id}`] : [], "");
  return out2.join("\n");
}

// src/preview/svg.ts
var esc2 = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
var MONO = "'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace";
var doc = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="${MONO}">${body}</svg>
`;
function paletteSvg(theme9) {
  const p = palette(theme9), s = surfaces(theme9), names2 = Object.keys(s), a = ansi(theme9);
  const cw = 104, lw = 120, rh = 64, w = lw + cw * ROLES.length + 32, h = 56 + rh * names2.length + 72;
  let body = `<rect width="${w}" height="${h}" fill="${p.bg}"/><text x="16" y="30" font-size="13" font-weight="600" fill="${p.accent}" letter-spacing="2">POI ${esc2(p.title.toUpperCase())}</text>`;
  ROLES.forEach((r2, i) => {
    body += `<text x="${lw + 16 + i * cw}" y="30" font-size="11" fill="${p.mute}">${r2}</text>`;
  });
  names2.forEach((name, row2) => {
    const y2 = 44 + row2 * rh;
    body += `<text x="16" y="${y2 + 24}" font-size="12" fill="${p.fg}">${esc2(name)}</text>`;
    ROLES.forEach((r2, i) => {
      const c2 = s[name][r2], on = contrast(c2, "#000000") > contrast(c2, "#ffffff") ? "#000000" : "#ffffff";
      body += `<rect x="${lw + 16 + i * cw}" y="${y2}" width="${cw - 8}" height="40" fill="${c2}" stroke="${p.faint}"/><text x="${lw + 22 + i * cw}" y="${y2 + 25}" font-size="11" fill="${on}">${c2}</text>`;
    });
  });
  const y = 52 + names2.length * rh;
  body += `<text x="16" y="${y + 22}" font-size="12" fill="${p.fg}">ansi 0-15</text>`;
  a.forEach((c2, i) => {
    body += `<rect x="${lw + 16 + i * ((cw * ROLES.length - 8) / 16)}" y="${y}" width="${(cw * ROLES.length - 8) / 16}" height="32" fill="${c2}"/>`;
  });
  return doc(w, h, body);
}
function terminalSvg(theme9) {
  const p = palette(theme9), a = ansi(theme9), w = 640, h = 300;
  const bg = p.term_bg ?? p.bg, fg = p.term_fg ?? p.fg, dim = p.term_dim ?? p.mute;
  const rows = [
    [[">#", p.accent], [" git status --short", fg]],
    [[" A", a[10]], ["  ports/rime-weasel/gen.ts", fg]],
    [[" M", a[3]], ["  tokens/" + theme9 + ".json", fg]],
    [[" D", a[9]], ["  ports/ghostty/old-theme", fg]],
    [[">#", p.accent], [" poi-theme doctor", fg]],
    [[">#  ghostty:" + "-".repeat(12) + "  ", dim], ["Done", a[10]]],
    [[">#  rime-squirrel:" + "-".repeat(6) + "  ", dim], ["Done", a[10]]],
    [[">#", p.accent], [" ", fg]]
  ];
  let body = `<rect width="${w}" height="${h}" fill="${bg}"/><rect width="${w}" height="24" fill="${p.bg}"/><text x="10" y="16" font-size="11" font-weight="600" fill="${p.accent}">Terminal</text>`;
  rows.forEach((row2, i) => {
    body += `<text x="14" y="${52 + i * 22}" font-size="13" xml:space="preserve">` + row2.map(([txt, c2]) => `<tspan fill="${c2}">${esc2(txt)}</tspan>`).join("") + "</text>";
  });
  body += `<rect x="38" y="${52 + 7 * 22 - 12}" width="8" height="15" fill="${p.accent}"/>`;
  a.forEach((c2, i) => {
    body += `<rect x="${i * (w / 16)}" y="${h - 14}" width="${w / 16}" height="14" fill="${c2}"/>`;
  });
  return doc(w, h, body);
}
function imeSvg(theme9) {
  const p = palette(theme9), w = 420, h = 110, cands = ["\u4E3B\u9898", "\u4E3B\u4F53", "\u795D", "\u4E3B", "\u4F4F"];
  let body = `<rect width="${w}" height="${h}" fill="${p.bg}"/><rect x="20" y="20" width="${w - 40}" height="70" fill="${p.panel}" stroke="${p.faint}" stroke-width="2"/><text x="32" y="42" font-size="13" fill="${p.accent}">zhu ti</text>`;
  let x = 28;
  cands.forEach((c2, i) => {
    const cw = 30 + c2.length * 18;
    if (i === 0) body += `<rect x="${x}" y="52" width="${cw}" height="30" fill="${p.accent}"/>`;
    body += `<text x="${x + 8}" y="73" font-size="12" fill="${i === 0 ? p.on_accent : p.mute}">${i + 1}</text><text x="${x + 22}" y="73" font-size="16" font-family="'PingFang SC', 'Noto Sans CJK SC', 'Microsoft YaHei', sans-serif" fill="${i === 0 ? p.on_accent : p.hi ?? p.fg}">${c2}</text>`;
    x += cw + 4;
  });
  return doc(w, h, body);
}

// src/mcp/server.ts
var PROTOCOLS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
var theme8 = { type: "string", enum: THEMES, description: "machine or samaritan" };
var lang = { type: "string", enum: LANGS, description: "zh, en or ja; en when absent" };
var TOOLS = [
  { name: "list_themes", description: "The themes, what each is, and their surfaces with the eight roles and four signals of each.", inputSchema: { type: "object", properties: {}, additionalProperties: false } },
  { name: "get_tokens", description: "A theme's tokens as Design Tokens JSON, CSS custom properties or a Tailwind CSS 4 preset; with `surface`, only that surface's roles as JSON.", inputSchema: { type: "object", properties: { theme: theme8, format: { type: "string", enum: ["json", "css", "tailwind"] }, surface: { type: "string" } }, required: ["theme"], additionalProperties: false } },
  { name: "list_ports", description: "The ports (one per tool the theme is written for): id, name, group, where it runs and how it installs. `os` narrows the list.", inputSchema: { type: "object", properties: { os: { type: "string", enum: ["macos", "linux", "windows", "web"] }, lang }, additionalProperties: false } },
  { name: "get_port", description: "One port: its files for a theme (text inline, large sets as addresses), where each goes, the steps to install and to undo, and what to know. `file` returns one file's full content. This server writes nothing: your agent writes the files where the person can see it.", inputSchema: { type: "object", properties: { id: { type: "string" }, theme: theme8, os: { type: "string", enum: ["macos", "linux", "windows"] }, lang, file: { type: "string", description: "a path from the port's file list" } }, required: ["id"], additionalProperties: false } },
  { name: "preview", description: "A picture (SVG) of the palette, a terminal, the Rime candidate window or a wallpaper in a theme, with its address.", inputSchema: { type: "object", properties: { theme: theme8, kind: { type: "string", enum: ["palette", "terminal", "ime", "wallpaper"] }, width: { type: "integer", minimum: 640, maximum: 7680 }, height: { type: "integer", minimum: 360, maximum: 4320 }, host: { type: "string", maxLength: 40 } }, required: ["theme", "kind"], additionalProperties: false } },
  { name: "check_colors", description: "Checks CSS against a theme: every colour that is not in the theme, each with the nearest token, and the contrast of each rule's text on its background.", inputSchema: { type: "object", properties: { css: { type: "string", maxLength: 2e5 }, theme: theme8 }, required: ["css", "theme"], additionalProperties: false } }
];
var Bad = class extends Error {
};
var need = (cond, msg) => {
  if (!cond) throw new Bad(msg);
};
var themeOf = (v) => {
  need(THEMES.includes(v), `theme must be one of: ${THEMES.join(", ")}`);
  return v;
};
var langOf = (v) => LANGS.includes(v) ? v : "en";
var textOf = (data) => typeof data === "string" ? data : null;
function wallpaperSvg(th, width = 3840, height = 2160, host) {
  const w = Math.min(7680, Math.max(640, Math.round(width) || 3840)), h = Math.min(4320, Math.max(360, Math.round(height) || 2160));
  const params = { width: w, height: h };
  if (host) params.host = host.slice(0, 40);
  return String(run("wallpaper", th, params)[0].data);
}
function checkColors(css, th) {
  const known = allColors(th), byHex = /* @__PURE__ */ new Map();
  for (const [name, hex] of Object.entries(known)) if (!byHex.has(hex)) byHex.set(hex, name);
  for (const c2 of ansi(th)) if (!byHex.has(c2)) byHex.set(c2, "ansi");
  const hexOf2 = (raw) => {
    const m = /^#([0-9a-f]{3,8})$/i.exec(raw.trim());
    if (m && [3, 4, 6, 8].includes(m[1].length)) return normalizeHex(raw.trim()).slice(0, 7);
    const r2 = /^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i.exec(raw.trim());
    return r2 ? "#" + [r2[1], r2[2], r2[3]].map((n) => Math.min(255, +n).toString(16).padStart(2, "0")).join("") : null;
  };
  const found2 = /* @__PURE__ */ new Map();
  for (const m of css.matchAll(/#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)/g)) {
    const h = hexOf2(m[0]);
    if (h) found2.set(h, (found2.get(h) ?? 0) + 1);
  }
  const outside = [...found2].filter(([h]) => !byHex.has(h)).map(([hex, uses]) => {
    let best = "", bestD = Infinity;
    for (const [k, name] of byHex) {
      const d = distance(hex, k);
      if (d < bestD) {
        bestD = d;
        best = `${name} ${k}`;
      }
    }
    return { hex, uses, nearest: best };
  });
  const pairs = [];
  for (const rule of css.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const decl = (prop) => {
      const m = new RegExp(`(?:^|;)\\s*${prop}\\s*:\\s*([^;]+)`, "i").exec(rule[2]);
      return m ? hexOf2(m[1].replace(/!important/, "")) : null;
    };
    const fg = decl("color"), bg = decl("background-color") ?? decl("background");
    if (fg && bg) {
      const ratio = Math.round(contrast(fg, bg) * 10) / 10;
      pairs.push({ selector: rule[1].trim().replace(/\s+/g, " "), text: fg, background: bg, ratio, pass: ratio >= 4.5 });
    }
  }
  return { theme: th, colours: found2.size, outside, pairs, summary: `${outside.length} outside the theme of ${found2.size} colours; ${pairs.filter((p) => !p.pass).length} of ${pairs.length} pairs under 4.5:1` };
}
function call(name, a) {
  if (name === "list_themes") {
    return { text: JSON.stringify(THEMES.map((t2) => {
      const m = meta(t2);
      return { key: t2, id: m.id, title: m.title, about: m.about, surfaces: surfaces(t2) };
    }), null, 2) };
  }
  if (name === "get_tokens") {
    const th = themeOf(a.theme), format = a.format ?? "json";
    if (a.surface !== void 0) {
      const s = surfaces(th);
      need(s[a.surface], `surface must be one of: ${Object.keys(s).join(", ")}`);
      return { text: JSON.stringify({ theme: th, surface: a.surface, roles: s[a.surface] }, null, 2) };
    }
    if (format === "json") return { text: JSON.stringify(tokens(th), null, 2) };
    need(format === "css" || format === "tailwind", "format must be json, css or tailwind");
    return { text: String(run(format, th).find((f) => f.path === (format === "css" ? "tokens.css" : "poi.css")).data) };
  }
  if (name === "list_ports") {
    const l = langOf(a.lang);
    need(a.os === void 0 || a.os in OS_NAME, "os must be macos, linux, windows or web");
    return { text: JSON.stringify(PORTS.filter((p) => !a.os || p.os.includes(a.os)).map((p) => ({ id: p.id, name: portName(p, l), group: say(GROUPS.find(([g2]) => g2 === p.group)[1], l), runs_on: p.os, install: say(HOW[p.how], l), unverified: !!p.unverified, page: `${SITE}${langPath(l)}/ports/${p.id}.md` })), null, 2) };
  }
  if (name === "get_port") {
    const p = PORT2[a.id];
    need(p, `no port ${a.id}; list_ports has the ids`);
    const th = themeOf(a.theme ?? "machine"), l = langOf(a.lang), os2 = a.os ?? mainOs(p.id);
    need(["macos", "linux", "windows"].includes(os2), "os must be macos, linux or windows");
    const files = portFiles(p, th);
    if (a.file !== void 0) {
      const f = files.find((x) => x.path === a.file);
      need(f, `no file ${a.file} in ${p.id}; get_port without file lists them`);
      const txt = textOf(f.data);
      return { text: txt ?? `binary, ${f.data.length} bytes: ${SITE}/files/${p.id}/${th}/${f.path}` };
    }
    const inline = files.length <= 12;
    return { text: JSON.stringify({
      id: p.id,
      name: portName(p, l),
      theme: th,
      os: os2,
      about: fill3(say(p.lead, l), th),
      install: say(HOW[p.how], l),
      command: installCommand(p.id),
      undo: installCommand(p.id)?.replace(" install ", " uninstall ") ?? null,
      changes: changes(p.id, th, os2, l).map(([where, what]) => ({ where, what })),
      steps: (p.then ?? []).map((s) => fill3(say(s, l), th)),
      know: (p.know ?? []).map((s) => fill3(say(s, l), th)),
      unverified: !!p.unverified,
      files: files.map((f) => {
        const txt = textOf(f.data);
        return { path: f.path, url: `${SITE}/files/${p.id}/${th}/${f.path}`, ...inline && txt !== null && txt.length <= 2e4 ? { content: txt } : { bytes: f.data.length } };
      }),
      note: inline ? void 0 : "Many files: each has an address, or ask again with `file` for one file's content."
    }, null, 2) };
  }
  if (name === "preview") {
    const th = themeOf(a.theme);
    need(["palette", "terminal", "ime", "wallpaper"].includes(a.kind), "kind must be palette, terminal, ime or wallpaper");
    const svg = a.kind === "palette" ? paletteSvg(th) : a.kind === "terminal" ? terminalSvg(th) : a.kind === "ime" ? imeSvg(th) : wallpaperSvg(th, a.width, a.height, a.host);
    const q = a.kind === "wallpaper" ? `/wallpaper.svg?theme=${th}&width=${a.width ?? 3840}&height=${a.height ?? 2160}${a.host ? "&host=" + encodeURIComponent(a.host) : ""}` : `/preview/${a.kind}.svg?theme=${th}`;
    return { text: SITE + q, svg };
  }
  if (name === "check_colors") {
    need(typeof a.css === "string", "css must be a string");
    return { text: JSON.stringify(checkColors(a.css, themeOf(a.theme)), null, 2) };
  }
  throw new Bad(`no tool ${name}`);
}
var RESOURCES = () => [
  ...THEMES.map((t2) => ({ uri: `poi://tokens/${t2}`, name: `${meta(t2).title} tokens`, mimeType: "application/json" })),
  { uri: "poi://design", name: "The design in words", mimeType: "text/markdown" },
  ...PORTS.map((p) => ({ uri: `poi://ports/${p.id}`, name: `Port: ${portName(p, "en")}`, mimeType: "text/markdown" }))
];
function readResource(uri) {
  const m = /^poi:\/\/(tokens|ports)\/([a-z0-9-]+)$/.exec(uri);
  if (uri === "poi://design") return { uri, mimeType: "text/markdown", text: DESIGN };
  if (m?.[1] === "tokens" && THEMES.includes(m[2])) return { uri, mimeType: "application/json", text: JSON.stringify(tokens(m[2]), null, 2) };
  if (m?.[1] === "ports" && PORT2[m[2]]) return { uri, mimeType: "text/markdown", text: portMarkdown(m[2], "en") };
  throw new Bad(`no resource ${uri}`);
}
function handle(msg) {
  if (!msg || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") return { jsonrpc: "2.0", id: msg?.id ?? null, error: { code: -32600, message: "Invalid Request" } };
  if (msg.id === void 0) return null;
  const ok = (result) => ({ jsonrpc: "2.0", id: msg.id, result });
  const p = msg.params ?? {};
  try {
    switch (msg.method) {
      case "initialize":
        return ok({
          protocolVersion: PROTOCOLS.includes(p.protocolVersion) ? p.protocolVersion : PROTOCOLS[0],
          capabilities: { tools: {}, resources: {} },
          serverInfo: { name: "poi", title: "POI theme", version: VERSION },
          instructions: "POI is a theme for the whole computer. Read tokens and ports here; write files yourself, where the person can see and refuse it. Colours go by role, never by copied hex."
        });
      case "ping":
        return ok({});
      case "tools/list":
        return ok({ tools: TOOLS });
      case "tools/call": {
        try {
          const r2 = call(p.name, p.arguments ?? {});
          return ok({ content: [{ type: "text", text: r2.text }, ...r2.svg ? [{ type: "text", text: r2.svg }] : []], isError: false });
        } catch (e) {
          if (e instanceof Bad && !/^no tool /.test(e.message)) return ok({ content: [{ type: "text", text: e.message }], isError: true });
          throw e;
        }
      }
      case "resources/list":
        return ok({ resources: RESOURCES() });
      case "resources/templates/list":
        return ok({ resourceTemplates: [{ uriTemplate: "poi://tokens/{theme}", name: "A theme's tokens", mimeType: "application/json" }, { uriTemplate: "poi://ports/{id}", name: "A port's page", mimeType: "text/markdown" }] });
      case "resources/read":
        return ok({ contents: [readResource(String(p.uri))] });
      case "prompts/list":
        return ok({ prompts: [] });
      default:
        return { jsonrpc: "2.0", id: msg.id, error: { code: -32601, message: `Method not found: ${msg.method}` } };
    }
  } catch (e) {
    if (e instanceof Bad) return { jsonrpc: "2.0", id: msg.id, error: { code: -32602, message: e.message } };
    return { jsonrpc: "2.0", id: msg.id, error: { code: -32603, message: "Internal error" } };
  }
}

// src/mcp/stdio.ts
function serveStdio() {
  return new Promise((resolve3) => {
    const rl = createInterface({ input: process.stdin });
    rl.on("line", (line) => {
      if (!line.trim()) return;
      let msg;
      try {
        msg = JSON.parse(line);
      } catch {
        process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }) + "\n");
        return;
      }
      const out2 = Array.isArray(msg) ? msg.map(handle).filter(Boolean) : handle(msg);
      if (out2 && (!Array.isArray(out2) || out2.length)) process.stdout.write(JSON.stringify(out2) + "\n");
    });
    rl.on("close", resolve3);
  });
}

// src/cli.ts
var HELP = `poi-theme ${VERSION}: one theme for the whole computer. ${SITE}

  poi-theme list                         the ports, and which are installed here
  poi-theme install [id ...]             install ports; with no id, asks about each tool it finds
  poi-theme apply <machine|samaritan>    switch everything installed to the other theme
  poi-theme uninstall [id ...]           take ports out again; with no id, all of them
  poi-theme doctor                       compare what was installed with what is on disk
  poi-theme files <id> [-o <folder>]     write a port's files to a folder, for the ports installed by hand
  poi-theme tokens [theme] [--format json|css|tailwind]
  poi-theme wallpaper [--width N --height N --host NAME --fleet FILE] [-o FILE]
  poi-theme mcp                          the read-only MCP server "poi", over stdio

  --theme machine|samaritan   the theme (machine)
  --yes                       do not ask
  --dry-run                   say what would change, change nothing
  --home <folder>             work under this folder in place of your home folder
`;
var argv = process.argv.slice(2);
var flag = (name) => {
  const i = argv.indexOf(name);
  if (i < 0) return void 0;
  const v = argv[i + 1];
  argv.splice(i, 2);
  return v;
};
var has = (name) => {
  const i = argv.indexOf(name);
  if (i < 0) return false;
  argv.splice(i, 1);
  return true;
};
var home2 = flag("--home") ?? os.homedir();
var thisOs = flag("--os") ?? (process.platform === "darwin" ? "macos" : process.platform === "win32" ? "windows" : "linux");
var themeArg = flag("--theme");
var yes = has("--yes") || has("-y");
var dryRun = has("--dry-run");
var out = flag("-o") ?? flag("--out");
var [command, ...rest] = argv;
var die = (msg) => {
  console.error(msg);
  process.exit(1);
};
var themeOf2 = (v) => v === void 0 ? "machine" : THEMES.includes(v) ? v : die(`theme must be one of: ${THEMES.join(", ")}`);
var row = (name, state) => console.log(`>#  ${name}:${"-".repeat(Math.max(2, 26 - name.length))}  ${state}`);
var short = (p) => p.startsWith(home2) ? "~" + p.slice(home2.length) : p;
var SIGNS = {
  ghostty: ["~/.config/ghostty"],
  herdr: ["~/.config/herdr"],
  "claude-code": ["~/.claude"],
  starship: ["$starship"],
  fastfetch: ["$fastfetch"],
  btop: ["~/.config/btop"],
  atuin: ["~/.config/atuin"],
  fzf: ["$fzf"],
  neovim: ["~/.config/nvim", "$nvim"],
  zed: ["~/.config/zed"],
  vscode: ["~/.vscode"],
  "rime-squirrel": ["~/Library/Rime"],
  fcitx5: ["~/.config/fcitx5"],
  "rime-weasel": ["~/AppData/Roaming/Rime"],
  "kde-plasma": ["$plasmashell"],
  icons: ["$plasmashell"],
  alma: ["~/.config/alma"],
  "windows-terminal": ["~/AppData/Local/Microsoft/Windows Terminal"]
};
function found(id) {
  return (SIGNS[id] ?? []).some((s) => {
    if (s.startsWith("~/")) return fs2.existsSync(path2.join(home2, s.slice(2)));
    return (process.env.PATH ?? "").split(path2.delimiter).some((d) => d && fs2.existsSync(path2.join(d, s.slice(1))));
  });
}
var installable = () => PORTS.filter((p) => p.puts && p.os.includes(thisOs));
var idsOf = (list2) => list2.map((x) => {
  const id = resolveId(x, thisOs);
  if (!PORT2[id]) die(`no port ${x}; poi-theme list has the ids`);
  return id;
});
async function main() {
  const ins = new Installer({ home: home2, dryRun });
  if (!command || command === "help" || command === "--help" || command === "-h") {
    console.log(HELP);
    return;
  }
  if (command === "--version" || command === "-v") {
    console.log(VERSION);
    return;
  }
  if (command === "list") {
    const st = ins.state();
    for (const p of PORTS) {
      const on = st.ports[p.id];
      console.log(`${p.id.padEnd(18)}${portName(p, "en").padEnd(30)}${p.os.map((o) => OS_NAME[o]).join(", ").padEnd(24)}${say(HOW[p.how], "en").padEnd(24)}${on ? "installed, " + on.theme : ""}`);
    }
    return;
  }
  if (command === "install") {
    const theme9 = themeOf2(themeArg);
    let ids = idsOf(rest);
    if (!ids.length) {
      const here = installable().filter((p) => found(p.id));
      if (!here.length) {
        console.log("Found none of the tools the theme has a port for. Name one: poi-theme install <id>  (poi-theme list)");
        return;
      }
      if (yes || dryRun) ids = here.map((p) => p.id);
      else {
        const rl = createInterface2({ input: process.stdin, output: process.stdout });
        for (const p of here) {
          const a = (await rl.question(`${portName(p, "en")} (${p.id}): install? [Y/n] `)).trim().toLowerCase();
          if (a === "" || a === "y" || a === "yes") ids.push(p.id);
        }
        rl.close();
      }
    }
    let failed = false;
    for (const id of ids) {
      const p = PORT2[id];
      if (!p.puts) {
        row(id, "By hand");
        for (const s of p.then ?? []) console.log("    " + fill3(say(s, "en"), theme9));
        continue;
      }
      if (!p.os.includes(thisOs)) {
        row(id, `Skipped: runs on ${p.os.map((o) => OS_NAME[o]).join(", ")}`);
        continue;
      }
      const steps = plan(id, theme9, thisOs);
      if (!steps.length) {
        row(id, "Nothing to install for " + meta(theme9).title);
        for (const s of p.know ?? []) console.log("    " + fill3(say(s, "en"), theme9));
        continue;
      }
      try {
        const r2 = ins.install(id, theme9, steps);
        row(id, dryRun ? "Would install" : "Done");
        if (dryRun) for (const s of steps) console.log("    " + (s.do === "file" ? s.to : `${s.file} (${s.do})`));
        else for (const w of r2.wrote.slice(0, 6)) console.log("    " + short(w));
        if (r2.wrote.length > 6) console.log(`    \u2026 and ${r2.wrote.length - 6} more`);
        for (const n of r2.notes) console.log("    note: " + n);
        for (const s of p.then ?? []) console.log("    then: " + fill3(say(s, "en"), theme9));
      } catch (e) {
        failed = true;
        row(id, e instanceof Refused ? "Not installed" : "Failed");
        console.log("    " + e.message.replace(/\n/g, "\n    "));
      }
    }
    if (failed) process.exitCode = 1;
    return;
  }
  if (command === "apply") {
    const theme9 = themeOf2(rest[0] ?? themeArg ?? die("apply needs a theme: machine or samaritan"));
    const st = ins.state(), ids = Object.keys(st.ports);
    if (!ids.length) {
      console.log("Nothing is installed yet. Start with: poi-theme install");
      return;
    }
    for (const id of ids) {
      const steps = plan(id, theme9, thisOs);
      try {
        if (!steps.length) {
          ins.uninstall(id);
          row(id, `Removed: no files for ${meta(theme9).title}`);
          continue;
        }
        ins.install(id, theme9, steps);
        row(id, "Done");
      } catch (e) {
        process.exitCode = 1;
        row(id, "Failed");
        console.log("    " + e.message.replace(/\n/g, "\n    "));
      }
    }
    return;
  }
  if (command === "uninstall") {
    const ids = rest.length ? idsOf(rest) : Object.keys(ins.state().ports);
    if (!ids.length) {
      console.log("Nothing is installed.");
      return;
    }
    for (const id of ids) {
      const r2 = ins.uninstall(id);
      row(id, r2.ok ? dryRun ? "Would remove" : "Removed" : "Not installed");
      for (const n of r2.notes) if (r2.ok) console.log("    note: " + short(n));
    }
    return;
  }
  if (command === "doctor") {
    const list2 = ins.doctor();
    if (!list2.length) {
      console.log("Nothing is installed.");
      return;
    }
    for (const d of list2) {
      row(d.port, d.problems.length ? "Check" : `Done (${d.theme})`);
      for (const p of d.problems) console.log("    " + short(p));
    }
    if (list2.some((d) => d.problems.length)) process.exitCode = 1;
    return;
  }
  if (command === "files") {
    const id = idsOf(rest.slice(0, 1))[0] ?? die("files needs a port id");
    const theme9 = themeOf2(themeArg), files = portFiles(PORT2[id], theme9);
    if (!files.length) {
      console.log(`${id} has no files of its own.`);
      return;
    }
    const dir = path2.resolve(out ?? `poi-${id}`);
    for (const f of files) {
      const to = path2.join(dir, f.path);
      fs2.mkdirSync(path2.dirname(to), { recursive: true });
      fs2.writeFileSync(to, f.data);
    }
    console.log(`${files.length} file${files.length === 1 ? "" : "s"} in ${dir}`);
    for (const s of PORT2[id].puts ? [] : PORT2[id].then ?? []) console.log("  " + fill3(say(s, "en"), theme9));
    return;
  }
  if (command === "tokens") {
    const theme9 = themeOf2(rest[0] ?? themeArg), format = flag("--format") ?? "json";
    if (format === "json") process.stdout.write(JSON.stringify(tokens(theme9), null, 2) + "\n");
    else if (format === "css") process.stdout.write(String(run("css", theme9).find((f) => f.path === "tokens.css").data));
    else if (format === "tailwind") process.stdout.write(String(run("tailwind", theme9)[0].data));
    else die("format must be json, css or tailwind");
    return;
  }
  if (command === "wallpaper") {
    const theme9 = themeOf2(themeArg), params = {};
    const w = flag("--width"), h = flag("--height"), host = flag("--host"), fleet = flag("--fleet");
    if (w) params.width = +w;
    if (h) params.height = +h;
    if (host) params.host = host;
    if (fleet) Object.assign(params, JSON.parse(fs2.readFileSync(fleet, "utf8")));
    const svg = String(run("wallpaper", theme9, params)[0].data);
    if (out) {
      fs2.writeFileSync(out, svg);
      console.log(out);
    } else process.stdout.write(svg);
    return;
  }
  if (command === "mcp") {
    await serveStdio();
    return;
  }
  die(`no command ${command}

${HELP}`);
}
main().catch((e) => die(String(e?.message ?? e)));
