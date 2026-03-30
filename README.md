# IG Feed Redirect

A Chrome extension that redirects IG's home feed to the "Following" feed for a distraction-free browsing experience.

## Features

- Toggle redirection on/off via popup
- Persists settings locally
- Automatic redirect for IG home page
- Clean, minimal UI

## Installation

1. Download or clone this repository.
2. Open Chrome and go to `chrome://extensions/`.
3. Enable "Developer mode" in the top right.
4. Click "Load unpacked" and select the extension folder.
5. The extension is now installed and ready to use.

## Usage

- Click the extension icon in the toolbar.
- Use the toggle to enable/disable redirection.
- When enabled, visiting `instagram.com` will redirect to the following feed.

## Permissions

- `declarativeNetRequest`: For URL redirection
- `storage`: To save toggle state
- `webNavigation` and `tabs`: For navigation handling
- Host permissions: Limited to `https://www.instagram.com/*`
