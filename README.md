# RetroCast Widget

A frameless macOS desktop app that displays [Weather.com's RetroCast](https://weather.com/retro/) — a retro-styled live weather loop inspired by The Weather Channel's classic Local on the 8s.

Built with Electron.

## Features

- Frameless, borderless window (no browser chrome)
- Locked aspect ratio (644:483) when resizing
- Fullscreen support
- First launch opens the city picker — choose your city, then click "Start RetroCast"
- Subsequent launches auto-start the weather loop immediately
- City is remembered between sessions
- Auto-restarts the loop when it cycles back to the landing page

## Prerequisites

- macOS (Apple Silicon)
- [Node.js](https://nodejs.org/) (v18+)

## Build

```bash
npm install
npm run dist
```

The `.app` and `.dmg` will be in `dist/`. Open the DMG and drag **RetroCast Widget** to Applications.

## Usage

Launch from Applications, or use the CLI launcher:

```bash
retrocast-widget              # Launch normally (auto-starts)
retrocast-widget --reset-city # Clear saved city, pick a new one
```

### CLI Launcher Setup

```bash
cp scripts/retrocast-widget ~/.local/bin/
chmod +x ~/.local/bin/retrocast-widget
```

Ensure `~/.local/bin` is in your `PATH`.

## Development

```bash
npm install
npm start
```

## How It Works

Electron loads `https://weather.com/retro/` in a frameless window. Injected JavaScript handles:

1. **First launch detection** — checks `localStorage` for a `retrocast-configured` flag
2. **City picker** — if unconfigured, auto-opens the "Change Location" settings panel
3. **Auto-start** — if configured, auto-clicks "Start RetroCast" whenever the button appears (including between loops)
4. **Flag persistence** — listens for manual "Start RetroCast" clicks and sets the flag

To change your city, run `retrocast-widget --reset-city` which clears saved data so the city picker opens on next launch.

## Disclaimer

This is an unofficial fan project, not affiliated with or endorsed by The Weather Channel or The Weather Company. The Weather Channel is a trademark of The Weather Company, LLC.
