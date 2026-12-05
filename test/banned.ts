// Words that must not be in this repository or in anything it writes: the title of the series this project
// nods to, and names from the private setup the generators were first written for. They are spelled in
// pieces so that this file passes its own check. (A font named after its maker is not the person.)
const WORDS = [["Person of ", "Interest"], ["the ", "show"], ["term", "-theme"], ["poi-theme", "-gen"], ["tools", "/poi"], ["computers", "/"], ["The ", "Machine"], ["the", "-machine"]];
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
export const BANNED = new RegExp(WORDS.map((w) => esc(w.join(""))).join("|") + "|\\bY" + "u\\b(?! Gothic)");
