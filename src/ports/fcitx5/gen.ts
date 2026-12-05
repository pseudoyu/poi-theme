// fcitx5's candidate window and menu (~/.local/share/fcitx5/themes/<name>): theme.conf and its four pictures.
import { text, type Gen } from "../../core/port.ts";
import type { Pal } from "../../core/tokens.ts";

function conf(p: Pal): string {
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

const chevron = (d: string, stroke: string) => '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="20" viewBox="0 0 16 20">' +
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="1.6"/></svg>\n`;

export const gen: Gen = {
  id: "fcitx5",
  files: ({ p }) => [
    text("theme.conf", conf(p)),
    text("prev.svg", chevron("M10.5 5 5.5 10l5 5", p.ink2)),
    text("next.svg", chevron("M5.5 5l5 5-5 5", p.ink2)),
    text("arrow.svg", chevron("M5.5 5l5 5-5 5", p.ink2)),
    text("radio.svg", '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">' +
      `<rect x="8" y="8" width="8" height="8" fill="${p.accent}"/></svg>\n`),
  ],
};
