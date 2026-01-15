# cool-loking-modmenu-for-grab-level-downloader

## ⚠️ Disclaimer

**I do not show responsibility for any consequences of using this tool.** Use at your own risk. This is a personal project and is provided as-is without warranties or guarantees. Users are responsible for their own actions and any outcomes resulting from using this bookmarklet.

## About

A bookmarklet that adds a styled mod menu to your browser for downloading levels. This tool provides a mod menu interface integrated directly into web pages.

## Features

- 🎨 **Styled Mod Menu UI** - Cyan and neon theme with gradient effects
- 🎮 **Grab VR Integration** - Download levels directly from Grab VR API
- 📥 **Single Level Download** - Enter user ID and level ID, download instantly
- 📦 **Batch Download** - Download multiple Grab VR levels at once
- ℹ️ **Level Details** - Fetch and view level metadata before downloading
- 💾 **Auto-save** - Downloads directly to your device
- 🔧 **Flexible Input** - Supports `userid:levelid` format or grabvr.quest URLs

## How to Use

### Installation

1. Copy all the code from `bookmarklet.js`
2. Create a new bookmark in your browser
3. In the bookmark URL field, paste: `javascript:` followed by the entire bookmarklet code
4. Save and name it "Mod Menu" or similar

### Alternative Method (Simpler)

1. Go to any web page
2. Open your browser's Developer Console (F12 or right-click → Inspect)
3. Paste the entire code from `bookmarklet.js` in the console
4. Press Enter

### Usage

1. Click your "Mod Menu" bookmark (or it appears if pasted in console)
2. A cyan-themed mod menu appears in the top-right corner
3. **Single Download:**
   - Enter a level ID in format: `userid:levelid` (e.g., `12345:67890`)
   - Or paste a grabvr.quest URL: `https://grabvr.quest/levels/viewer/?level=12345:67890`
   - Optionally set a custom filename
   - Click "📥 Download Grab Level"
4. **View Level Details:**
   - Enter a level ID as above
   - Click "ℹ️ Fetch Level Details"
   - Level metadata displays in the details box
5. **Batch Download:**
   - Enter multiple level IDs (one per line)
   - Click "📦 Batch Download Levels"
   - Levels download sequentially with delays to prevent rate limiting
6. Close with the ✕ button

## API Endpoints Used

- `https://api.slin.dev/grab/v1/details/{userid}/{levelid}` - Get level information
- `https://api.slin.dev/grab/v1/download/{userid}/{levelid}/{downloadnum}` - Download level data
- `https://grabvr.quest/levels/viewer/?level={userid}:{levelid}` - View level info (reference)

## Level ID Format

Grab VR levels are identified by: `userid:levelid`

Examples:
- `12345:67890`
- `98765:54321`

These can be found in grabvr.quest level viewer URLs.

## Files

- `bookmarklet.js` - Complete bookmarklet code ready to use
- `README.md` - This documentation