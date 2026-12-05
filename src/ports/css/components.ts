// The web layer of the theme: two materials (raised, sunken), a groove between groups, the title strip,
// the status line, and corner marks on the one thing in focus. No radius anywhere; a shadow only where
// something floats. Every colour is a custom property from tokens.css.
export const COMPONENTS = `* { box-sizing: border-box; }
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
