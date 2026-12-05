import { text, type Gen } from "../../core/port.ts";
import type { Pal, ThemeKey } from "../../core/tokens.ts";

// Starship styles name the terminal's ANSI colours, so the prompt follows whatever terminal theme is on.
// at: the sign between user and host; ok: the prompt mark after a command that worked; jobs: the jobs mark.
const LOOK: Record<ThemeKey, { note: string; at: string; ok: string; jobs: string }> = {
  machine: {
    note: "White frame and names, yellow for the ㉿ and the prompt mark (yellow marks what is selected), red only\n# for a failed command.",
    at: "bright-yellow", ok: "bright-yellow", jobs: "yellow",
  },
  samaritan: {
    note: "White frame and names, red for the ㉿; the prompt mark is white and turns red after a failed command.",
    at: "bright-red", ok: "bright-white", jobs: "bright-black",
  },
};

function config(p: Pal): string {
  const { note, at, ok, jobs } = LOOK[p.key as ThemeKey];
  return `# POI ${p.title} for Starship: a two-line prompt in the style of Kali Linux's zsh prompt:
#   ┌──(user㉿host)-[~/path]
#   >#
# ${note}
# Use it as ~/.config/starship.toml, or point STARSHIP_CONFIG at this file.

add_newline = true
command_timeout = 10000

format = """
[┌──](white)$python[\\\\(](white)$username[㉿](bold ${at})$hostname[\\\\)-\\\\[](white)$directory[\\\\]](white)
$character"""

right_format = "$git_branch$status$jobs"

[python]
detect_extensions = []
detect_files = []
detect_folders = []
format = '[\\(\${virtualenv}\\)─](white)'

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
truncation_symbol = "…/"

[character]
success_symbol = "[>#](bold ${ok})"
error_symbol = "[>#](bold bright-red)"
format = "$symbol "

[status]
disabled = false
format = " $status [⨯](bold bright-red)"

[jobs]
number_threshold = 1
symbol_threshold = 1
format = " $number [⚙](bold ${jobs})"

[git_branch]
format = "[$branch](bright-black)"
`;
}

export const gen: Gen = {
  id: "starship",
  files({ p }) { return [text("starship.toml", config(p))]; },
};
