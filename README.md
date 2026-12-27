# Who Owns YouTube?

A small amber warning triangle beside a channel name opens a sourced account of its ownership or financing. Videos stay in place. The script never hides, dims or ranks channels.

**[Install with Tampermonkey](https://raw.githubusercontent.com/notapples/Who-Owns-YouTube/main/who-owns-youtube.user.js)** · [Browse the database](channels.json) · [Report a correction](https://github.com/notapples/Who-Owns-YouTube/issues/new)

## Get started

1. Install [Tampermonkey](https://www.tampermonkey.net/) and enable userscripts in your browser.
2. Open the install link above and choose **Install**. If the browser shows the code, paste it into a new Tampermonkey script and save.
3. Reload YouTube. Try [Veritasium](https://www.youtube.com/@veritasium), [Smosh](https://www.youtube.com/@smosh) or [MrBeast](https://www.youtube.com/@MrBeast).

Hover or focus the triangle to preview details. Click, tap or press Enter to keep the panel open and follow the sources. Escape, the close button or a click outside dismisses it.

## How to read the results

The initial database covers 250 channels. A triangle points to a documented relationship. A missing triangle can mean the channel is unlisted or the page lacks a usable identifier. It says nothing about independence.

| Label | Meaning |
| --- | --- |
| Private equity backing | A fund invested directly or through a company in the ownership chain. Read the details for the level of control. |
| Corporate ownership | A company owns the associated brand or publication, or acquired it in a documented transaction. |
| Creator buyout | Creators bought the business or gained control. |
| Minority stake | An investor held less than a controlling majority at the time described. |
| Investment · stake undisclosed | A disclosed equity investment with no percentage confirmed by the cited sources. |
| Revenue licensing | The creator entered a financing arrangement involving video revenue. Ownership does not transfer through the license. |

Dates refer to the event or announcement shown. Historical arrangements can end. Portfolio entries identify a brand’s parent and may lack a transaction date. A company’s relationship with a brand does not establish ownership of an individual presenter’s personal channel or editorial control over a given video.

## Coverage and privacy

The script runs across desktop and mobile YouTube, including Home, subscriptions, search, watch pages, channel headers and Shorts. It matches exact channel IDs and handles where YouTube exposes them. It skips comments and many mentions. Cards without a usable link, experimental layouts and the native mobile app may show no indicator.

Each page load requests one public JSON file from GitHub’s raw content service. Matching happens locally. The script sends no channel names, watch history or video IDs to a lookup service. GitHub receives the database request. No embedded list, tracking or persistent cache is used. If the request fails, reload when GitHub is available.

## Corrections and additions

Please include the canonical YouTube channel ID and handle, the affected brand, the transaction date if known and a public source confirming the relationship. Prefer company announcements, filings or reliable reporting. For a sale, distinguish a proposed transaction from a completed one. Identify the actual investment target and flag later changes. Sponsorships, guesses and display-name matches alone are insufficient.

In [channels.json](channels.json), each channel’s `refs` point to shared records under `facts`. Keep IDs and handles unique. Each fact needs a type, party, note and at least one HTTPS source. Leave the date empty when no date is documented.
