<img align="right" src="assets/project-logo.png" width="88" alt="Who Owns YouTube? logo">

# Who Owns YouTube?

See who owns or invests in a YouTube channel as you browse. This userscript adds a small **⚠** beside channel names with documented deals. Open the marker to see the companies involved, the deal type, dates and sources.

**[Install Who Owns YouTube?](https://raw.githubusercontent.com/notapples/Who-Owns-YouTube/main/who-owns-youtube.user.js)** · [Channel list](channels.json) · [Suggest a correction](https://github.com/notapples/Who-Owns-YouTube/issues/new)

## Install

1. Add [Violentmonkey](https://violentmonkey.github.io/) or [Tampermonkey](https://www.tampermonkey.net/) to your browser.
2. [Open the userscript](https://raw.githubusercontent.com/notapples/Who-Owns-YouTube/main/who-owns-youtube.user.js) and choose **Install**. If you see code, copy it into a new script in your manager and save.
3. Reload YouTube. Try [Veritasium](https://www.youtube.com/@veritasium) or [Smosh](https://www.youtube.com/@smosh) to see a marked channel.

## How to use it

**Hover** over ⚠ for a summary. **Click or tap** to keep the panel open while you follow its sources. Press **Esc** or click outside the panel to close it. The script leaves your feed order unchanged.

## How to read a channel’s ownership history

The same marker covers several kinds of deals. Check the date and the source before drawing conclusions about who controls a channel today.

| What the panel shows | What to look for |
| --- | --- |
| Acquisition or creator buyout | Who bought the channel or company, and whether ownership changed again later. |
| Private equity or minority investment | Which business received the investment and how large a stake the investor acquired. |
| Revenue licensing | Which videos or revenue streams the agreement covers. A creator can license revenue and keep the channel. |

**No marker?** The channel may be missing from the list, the script may not have matched its handle, or the list may have failed to load. A missing marker tells you nothing definitive about independence.

## How it works

The [channel list](channels.json) covers more than 350 channels across gaming, news, entertainment and other categories.

The [userscript](who-owns-youtube.user.js) fetches the public channel database from GitHub and matches handles and channel IDs in your browser. Your watch history stays out of that request. Database updates don’t require reinstalling the script.

[Suggest a channel or report a correction](https://github.com/notapples/Who-Owns-YouTube/issues/new) with the channel URL and a source for the deal.

## License

[MIT License](LICENSE)
