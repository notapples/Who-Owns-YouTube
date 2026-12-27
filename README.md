# Who Owns YouTube?

[![Install Who Owns YouTube?](https://img.shields.io/badge/Install-Userscript-2ea44f?style=for-the-badge)](https://raw.githubusercontent.com/notapples/Who-Owns-YouTube/main/who-owns-youtube.user.js)

See who owns or invests in a YouTube channel. A small **⚠** beside the channel name shows where you can find details. Your feed stays the same.

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/) in your browser.
2. [Get the userscript](https://raw.githubusercontent.com/notapples/Who-Owns-YouTube/main/who-owns-youtube.user.js) and choose **Install**.
3. Reload YouTube and try [Veritasium](https://www.youtube.com/@veritasium) or [Smosh](https://www.youtube.com/@smosh).

If you see code instead of an install prompt, paste it into a new Tampermonkey script and save.

## How to use it

- **Hover over ⚠** to see who’s involved, the type of deal and any known dates.
- **Click or tap ⚠** to keep the panel open and read the sources.
- **Press Esc** or click outside to close it.

## How it works

The script loads the [channel list](channels.json) from GitHub and matches YouTube handles and channel IDs in your browser. The script never sends your watch history to GitHub.

The panel distinguishes ownership changes from minority investments and revenue deals. Some deals are historical. A channel without a triangle may simply be missing from the list.

[Suggest a channel or report a correction](https://github.com/notapples/Who-Owns-YouTube/issues/new) · [View the script](who-owns-youtube.user.js)
