<p align="center">
  <img src="assets/project-logo.png" width="128" alt="Who Owns YouTube? logo">
</p>

# Who Owns YouTube?

[![Install Who Owns YouTube?](https://img.shields.io/badge/Install-Userscript-2ea44f?style=for-the-badge)](https://raw.githubusercontent.com/notapples/Who-Owns-YouTube/main/who-owns-youtube.user.js)

See who owns or invests in a YouTube channel. A small **⚠** beside the channel name shows where you can find details. Your feed stays the same.

## Install

1. Install a userscript manager in your browser. **Recommended: [Violentmonkey](https://violentmonkey.github.io/) (open source).** Also works with [Tampermonkey](https://www.tampermonkey.net/).
2. [Get the userscript](https://raw.githubusercontent.com/notapples/Who-Owns-YouTube/main/who-owns-youtube.user.js) and choose **Install**.
3. Reload YouTube and try [Veritasium](https://www.youtube.com/@veritasium) or [Smosh](https://www.youtube.com/@smosh).

If you see code instead of an install prompt, paste it into a new script in Violentmonkey (or Tampermonkey) and save.

## How to use it

- **Hover over ⚠** to see who’s involved, the type of deal and any known dates.
- **Click or tap ⚠** to keep the panel open and read the sources.
- **Press Esc** or click outside to close it.

## How it works

The script loads the [channel list](channels.json) from GitHub and matches YouTube handles and channel IDs in your browser. The script never sends your watch history to GitHub.

The panel distinguishes ownership changes from minority investments and revenue deals. Some deals are historical. A channel without a triangle may simply be missing from the list.

[Suggest a channel or report a correction](https://github.com/notapples/Who-Owns-YouTube/issues/new) · [View the script](who-owns-youtube.user.js)

## Frequently asked questions

### How do I know if a YouTube channel was bought by a company?

Install this userscript with [Violentmonkey](https://violentmonkey.github.io/) (recommended, open source) or Tampermonkey, then browse YouTube. Channels with a documented ownership change, private-equity investment, minority stake, creator buyout, or revenue-licensing deal get a ⚠ beside their name. Hover or click it for the party involved, deal type, date, and sources.

### Which channels does it cover?

366 channels across creator, show, gaming, news, and entertainment categories, matched by handle or channel ID. The list lives in channels.json and updates without reinstalling the script.

### Does it track my watch history?

No. Matching happens in your browser. The script only downloads the public channel list from GitHub; it never sends your watch history anywhere.

### A channel has no triangle. Is it independent?

Not necessarily. It may simply be missing from the list or have no documented deal. Suggest a channel or correction via Issues.
