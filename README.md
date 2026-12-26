# Twitter Word Blocker

A Chrome extension (Manifest V3) that hides tweets on X/Twitter if they contain anything from your blacklist. The list is managed through a small popup and applies instantly, with no page reload.

## Features

- Add words or whole sentences to the blacklist from the popup
- Remove any entry with one click
- A tweet is hidden if it contains any blacklisted entry (case-insensitive)
- Tweets are hidden live as you scroll (via `MutationObserver`)
- Blacklist is saved in `chrome.storage.local`

## Project structure

```
.
├── manifest.json     # Extension config (MV3)
├── content.js        # Runs on x.com / twitter.com, hides matching tweets
├── popup.html        # Popup UI
└── popup.js          # Popup logic: add / remove / render words
```

## Installation

1. Open `chrome://extensions`.
2. Enable **Developer mode** (top right).
3. Click **Load unpacked** and select the project folder.
4. Open x.com and refresh the tab.

## Usage

1. Click the extension icon.
2. Type a word or sentence and click **Add** (or press Enter).
3. Any tweet containing a blacklisted entry is hidden immediately.
4. Click the **X** button next to an entry to remove it from the blacklist.

## How it works

- `popup.js` reads and writes the `blocked` array (the blacklist) in `chrome.storage.local`.
- `content.js` loads the same array, scans every `article[data-testid="tweet"]` and hides each tweet whose text contains any blacklisted entry.
- `chrome.storage.onChanged` keeps the content script in sync when the popup changes the list.

## Permissions

| Permission | Reason |
|---|---|
| `storage` | Save the blacklist |
| Host: `x.com`, `twitter.com` | Run the content script on those sites |

## Troubleshooting

- **Nothing is hidden:** reload the extension in `chrome://extensions`, then refresh the Twitter tab.
- **`Extension context invalidated`:** the extension was reloaded while the tab was open. Refresh the tab.
- **Tweets are no longer detected:** Twitter may have changed its markup. Update the `data-testid="tweet"` selector in `content.js`.
- **Errors in the content script:** check the console of the Twitter tab (F12), not the popup.

## Limitations

- Matching is by substring, so `wad` also hides tweets containing `wadas`.
- Only visible tweet text is checked, not images.
- Selectors depend on Twitter's current DOM structure.
