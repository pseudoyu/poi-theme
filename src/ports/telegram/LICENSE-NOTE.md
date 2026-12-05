# Licence of this folder

This folder alone is under the GNU General Public License, version 3 (GPL-3.0). The rest of the repository is
under the MIT licence.

Why: `night-palette.ts` holds the colours of Telegram Desktop's night theme
(`Telegram/Resources/night.tdesktop-theme` in https://github.com/telegramdesktop/tdesktop), and Telegram Desktop
is GPL-3.0, with an OpenSSL exception. The generator here (`gen.ts`) recolours that palette, so the
`.tdesktop-theme` files it writes derive from it and carry the same licence.

- Text of the licence: https://www.gnu.org/licenses/gpl-3.0.txt
- Telegram Desktop's own notice: https://github.com/telegramdesktop/tdesktop/blob/dev/LICENSE and `LEGAL` beside it

Nothing outside this folder imports from it except the list of generators, so the palette can be left out of a
build by dropping the `telegram` generator from that list.
