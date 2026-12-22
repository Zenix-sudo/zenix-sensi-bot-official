# ZENIX SENSI BOT

<p align="center">
  <strong>Your Device. Your Sensitivity.</strong><br>
  <em>A modern Android gaming companion for device intelligence, sensitivity guidance, and practical gaming utilities.</em>
</p>

<p align="center">
  <a href="https://zenixsudo.vercel.app">Official Website</a> •
  <a href="https://youtube.com/@ajitnoxyyy">YouTube</a> •
  <a href="https://t.me/vortex_zenix">Telegram</a> •
  <a href="mailto:zenixxajit@gmail.com">Contact</a>
</p>

---

## Overview

**ZENIX SENSI BOT** is an independent Android gaming companion built by **AJIT NISHAD**, operating under the **AJIT // ZENIX** brand. It helps players understand their device, organize sensitivity settings, practice drag gestures, preview HUD layouts, and maintain personal configuration profiles in one focused experience.

This repository contains the official static website and documentation portal for the application. The website includes a responsive product showcase, interactive browser demo, bilingual user manual, FAQ, privacy and fair-gameplay information, developer profile, and APK download portal.

> **Important:** ZENIX SENSI BOT is an independent utility. It does not provide cheats, aimbots, hacks, exploits, or unauthorized modifications, and it is not affiliated with or endorsed by Garena or Free Fire.

## Product Information

| Property | Details |
| --- | --- |
| Application | ZENIX SENSI BOT |
| Package name | `com.zenix.sensibot` |
| Current version | `1.0.0` |
| Platform | Android |
| Minimum OS | Android 8.0+ |
| Developer | AJIT NISHAD |
| Brand identity | AJIT // ZENIX ♾️ |
| Website hosting | Vercel |
| Repository | `zenix-sensi-bot-official` |

## Core Features

### Sensi Studio
- General, Red Dot, 2X Scope, 4X Scope, Sniper Scope, and Free Look controls
- Custom sensitivity profiles
- Practical guidance for testing and fine-tuning values

### Device Intelligence
- Phone model and Android version overview
- Processor, RAM, display resolution, refresh rate, and density information
- Battery and device capability awareness

### DPI Intelligence
- Current display density and DPI reference information
- DPI recommendations and scaling guidance
- Clear explanation of Android's protected system limitations

### Drag Lab
- Interactive drag-practice pad
- Swipe distance and gesture-duration feedback
- Movement-path visualization for practice and consistency

### HUD Designer
- Fire-button size and positioning guidance
- Layout preview canvas
- Notes for organizing a personal HUD setup

### Performance Lab
- RAM, storage, and battery overview
- Thermal-awareness notes
- Practical steps for maintaining a responsive gaming setup

### Profile Vault
- Save and edit custom profiles
- Compare configurations
- Import and export profile data in JSON format

### Official Web Experience
- Mobile-first responsive interface
- Interactive browser demo using sample data
- Hindi and English user manual
- FAQ and troubleshooting center
- Privacy and fair-gameplay information
- Centralized APK release configuration

## Website Structure

```text
.
├── index.html              # Main product landing page
├── config.js               # Central app, release, screenshot, and link configuration
├── script.js               # Navigation, demo, lightbox, FAQ, language, and download logic
├── style.css               # Shared responsive black and neon-green design system
├── vercel.json             # Static Vercel deployment configuration
├── pages/
│   ├── demo.html           # Interactive browser-based demo
│   ├── download.html       # Official APK download portal
│   ├── manual.html         # Hindi + English user manual
│   ├── faq.html            # Frequently asked questions
│   ├── privacy.html        # Privacy and fair-gameplay policy
│   └── about.html          # Developer and official links
└── assets/
    ├── logo/               # Local logo fallback assets
    └── screenshots/         # Local screenshot fallback assets
```

## Official Links

- **Official Website:** https://zenixsudo.vercel.app
- **Official GitHub:** https://github.com/Zenix-sudo
- **YouTube:** https://youtube.com/@ajitnoxyyy
- **Telegram:** https://t.me/vortex_zenix
- **Email:** zenixxajit@gmail.com

## Configure the APK Download

The download portal is controlled from `config.js`. Before publishing an APK release, update the following fields:

```js
apkDownloadUrl: "https://github.com/Zenix-sudo/zenix-sensi-bot-official/releases/download/v1.0.0/zenix-sensi-bot-v1.0.0.apk",
apkFileSize: "YOUR_FILE_SIZE",
version: "1.0.0",
releaseDate: "Initial Release v1.0.0",
```

If `apkDownloadUrl` remains set to the placeholder value, the website intentionally shows a **Download Coming Soon** state instead of linking to an unverified file.

## Run Locally

This is a static HTML/CSS/JavaScript website and does not require a build step.

```bash
git clone https://github.com/Zenix-sudo/zenix-sensi-bot-official.git
cd zenix-sensi-bot-official
python3 -m http.server 8080
```

Open `http://localhost:8080` in a browser. Running through a local HTTP server is recommended so that all page navigation and browser features behave consistently.

## Deploy on Vercel

1. Import this repository into Vercel.
2. Select the **Other** framework preset.
3. Keep the project as a static site with no build command.
4. Set the output directory to the repository root.
5. Deploy and verify the home page, demo, manual, FAQ, privacy, about, and download pages.

The included `vercel.json` provides the static deployment configuration.

## Design Direction

The website uses a focused black and neon-green visual system to match the ZENIX identity. It is designed for fast scanning, mobile usability, clear calls to action, accessible content hierarchy, and consistent navigation across all pages.

## Safety and Fair-Gameplay Notice

ZENIX SENSI BOT is intended for device awareness, training, organization, and user-controlled configuration guidance. It does not alter protected Android settings automatically, bypass game security, or modify game files. Recommendations are starting points only; sensitivity results vary by device, touch response, display, and personal playstyle.

Always follow the rules and terms of service of the games and platforms you use.

## Credits

Designed and developed by **AJIT NISHAD** under the **AJIT // ZENIX ♾️** brand.

© 2026 AJIT // ZENIX. All rights reserved.
