# DWBot3 · Tournament Organizer and Participant Reader

## [Get DWBot3 Organizer from the Microsoft Store ↗](https://apps.microsoft.com/store/detail/XPDF7KZ0HWH331)

**Windows 11 x64 · Version 0.1.16** · Store ID `XPDF7KZ0HWH331`

Run a World of Warships tournament from the first roster to the final standings. Schedule games, review battle evidence, calculate scores and publish results for your players.

**Playing in a tournament?** Open the event link your organizer sent you. You can join in your browser without installing the Organizer.

[Participant Manual (PDF)](https://github.com/pbrau014/dwbot3-downloads/releases/download/v0.1.16/DWBOT_Participant_Manual.pdf) · [Watch the guides](#the-road-to-grand-yolo) · [Other downloads](#standalone-windows-downloads)

## Get started

| Your role | First steps |
|---|---|
| Tournament organizer | [Install DWBot3 Organizer](https://apps.microsoft.com/store/detail/XPDF7KZ0HWH331), then open **DWBot3 Organizer** from Start. Open **Documents and references** for the Organizer Manual. |
| Participant with an event link | Open the link in your browser. Follow the invitation or request access if registration is open. |
| Participant with a Windows event profile | [Install Participant Reader](https://github.com/pbrau014/dwbot3-downloads/releases/download/v0.1.16/DWBOT3-Reader-Win11-Setup-0.1.16.exe) and add the profile under **Your tournaments**. |
| Tournament background and tactics | [Find the Admiralty series](#about-the-admiralty) |

Organizers can start offline. To let participants connect remotely, complete the Reader connection checks using Tailscale Funnel. Keep the Organizer running while participants connect. Discord features require a configured bot and channel permissions.

Open **Documents and references** from the application to download PDFs or open the Admiralty HTML editions in a new tab. The Organizer Manual is available only to organizers. Participants can open their manual from either Reader. Installed materials are available offline. A browser connecting to an organizer needs a working connection.

## Moving from DWBot2

The old **dwbot** listing (DWBot2) is [unavailable to new customers](https://learn.microsoft.com/en-us/windows/apps/publish/publish-your-app/remove-an-app-and-add-on). Existing installations can still run. **DWBot3 Organizer** is a separate Store app. Installing it does not automatically upgrade DWBot2 or transfer its tournament history.

Finish any active DWBot2 event first. Save and check your backups and exports, and keep the old installation available until you have verified everything you need. For your next event, [install DWBot3 Organizer](https://apps.microsoft.com/store/detail/XPDF7KZ0HWH331) and set up the event there. Keep DWBot2 databases separate from DWBot3.

## Standalone Windows downloads

Use Windows 11 x64 build 22000 or later. For a new Organizer installation, start with the **[Microsoft Store](https://apps.microsoft.com/store/detail/XPDF7KZ0HWH331)**. Choose one Organizer installation method on each PC.

- [Organizer for Windows · standalone EXE](https://github.com/pbrau014/dwbot3-downloads/releases/download/v0.1.16/DWBOT-Setup-0.1.16-x64.exe) for organizers who need the direct download.
- [Participant Reader for Windows · standalone EXE](https://github.com/pbrau014/dwbot3-downloads/releases/download/v0.1.16/DWBOT3-Reader-Win11-Setup-0.1.16.exe) for participants who want the installed Reader.

For a downloaded EXE, open **Properties → Digital Signatures** and verify that Windows reports a valid signature for Patrick Brault. Compare its SHA-256 with the [GitHub installer checksums](https://github.com/pbrau014/dwbot3-downloads/releases/download/v0.1.16/SHA256SUMS.txt). Stop if either check fails. These checksums apply to the GitHub files. The Microsoft Store distributes a separate MSI.

[Release notes](https://github.com/pbrau014/dwbot3-downloads/releases/tag/v0.1.16) · [Store license](LICENSE) · [Original GitHub installer terms](https://github.com/pbrau014/dwbot3-downloads/blob/15d52c859c5ec3eba3c4359a62c098e2a60e4069/LICENSE) · [Privacy](PRIVACY.md) · [Third-party materials](COMPONENTS.md)

### Starting the installed Reader

On Windows, press **Windows + R**, enter `%LOCALAPPDATA%\Programs\DWBOT Reader` and open **Start-DWBOT-Participant.cmd**. Your browser opens the local Reader. Add your organizer’s event profile under **Your tournaments**. A browser invitation works without the Windows installation.

### Before relying on replay results

The Organizer needs compatible local game data for verified ship mapping. The installer omits the game catalog. Use an authorized reference set matching the replay build. For example, for build 13533378, put `ships.manifest.json`, `battle-results-constants.source.json` and `battle-results-constants.provenance.json` under `%LOCALAPPDATA%\DWBOT3\data\game-data\13533378`. If you set `DWBOT_GAME_DATA_ROOT`, point it to the parent of the build folder. Restart the Organizer and check readiness with a matching replay before the tournament. File names alone do not establish compatibility. Keep unverified results out of scoring.

### Updating an installation

Back up your tournament or Reader data before changing installations. Close the app and keep the previous installer if you used a direct download. For the Store edition, use [the Organizer listing](https://apps.microsoft.com/store/detail/XPDF7KZ0HWH331). For the standalone edition, use the signed installer for your role from [Releases](https://github.com/pbrau014/dwbot3-downloads/releases). A matching version number alone does not identify an installer.

### Switching between the two DWBot3 Organizer installers

1. Between events, stop the Organizer and verify a backup outside its managed folders. Keep a copy of the previous installer if you used a direct download.
2. Remove the previous Organizer in **Settings → Apps → Installed apps**. If the standalone uninstaller asks to remove local data and backups, choose **No**. Removing the Store edition keeps those files. Check with other Windows users before removing a computer-wide installation.
3. Install one edition, then open it from the same Windows account. Verify your events, standings and backup history before accepting new submissions. If anything is missing, stop and keep your backup intact. Check the [data locations](PRIVACY.md#information-dwbot-stores) before attempting recovery.

Signed event updates refresh tournament information only. GitHub's automatic source archives contain the distribution documents. Choose the Store listing or a signed Windows installer to run DWBot3.

## The Road to Grand YOLO

Follow the Admiralty through four nights of the North Atlantic Cruiser Cup. Start with Part 2 if you’re joining as a player, or Part 3 if you’re running a tournament. Turn on sound for the dialogue.

**[Download the complete film in Full HD (1:43:09, 866 MB)](https://github.com/pbrau014/dwbot3-downloads/releases/download/v0.1.16/dwbot3-road-to-grand-yolo.mp4)** · [English captions for the complete film](https://github.com/pbrau014/dwbot3-downloads/releases/download/v0.1.16/dwbot3-road-to-grand-yolo.srt)

### Part 1 · Welcome to the Admiralty (7:16)

Why did the captain who made the winning shot possible stay home? Meet the crew and see how a scoring decision shapes the next tournament.

https://github.com/user-attachments/assets/ba080b72-7235-418b-afca-c1020bccea7a

[Download Part 1](https://github.com/pbrau014/dwbot3-downloads/releases/download/v0.1.16/dwbot3-road-to-grand-yolo-part-1.mp4) · [English captions for Part 1](https://github.com/pbrau014/dwbot3-downloads/releases/download/v0.1.16/dwbot3-road-to-grand-yolo-part-1.srt)

### Part 2 · Participant Guide (20:23)

Join the Cup, confirm your assignment, submit battle evidence and check your receipt. See how to reconnect without sending a duplicate.

https://github.com/user-attachments/assets/72dcb798-9a62-4a40-befd-168049b41b8b

[Download Part 2](https://github.com/pbrau014/dwbot3-downloads/releases/download/v0.1.16/dwbot3-road-to-grand-yolo-part-2.mp4) · [English captions for Part 2](https://github.com/pbrau014/dwbot3-downloads/releases/download/v0.1.16/dwbot3-road-to-grand-yolo-part-2.srt)

### Part 3 · Complete Tournament Guide (55:36)

Build the rosters, schedule four nights and choose how players connect. Follow a disputed score from the original report through review, recalculation and updated standings.

https://github.com/user-attachments/assets/465be667-0f50-478c-b974-1694f98e42bd

[Download Part 3](https://github.com/pbrau014/dwbot3-downloads/releases/download/v0.1.16/dwbot3-road-to-grand-yolo-part-3.mp4) · [English captions for Part 3](https://github.com/pbrau014/dwbot3-downloads/releases/download/v0.1.16/dwbot3-road-to-grand-yolo-part-3.srt)

### Part 4 · The Final Ledger (19:54)

Compare performance metrics, see how class and tier coefficients change prize shares, and check the Grand YOLO calculation against the doubloon pool.

https://github.com/user-attachments/assets/ab431840-eb13-4acf-b35f-1ac690345197

[Download Part 4](https://github.com/pbrau014/dwbot3-downloads/releases/download/v0.1.16/dwbot3-road-to-grand-yolo-part-4.mp4) · [English captions for Part 4](https://github.com/pbrau014/dwbot3-downloads/releases/download/v0.1.16/dwbot3-road-to-grand-yolo-part-4.srt)

For subtitles, download the matching MP4 and SRT files and keep them together with their original names. Each part’s captions start from its own beginning. Use the Full HD film for a closer look at controls and score tables.

The film uses a fictional tournament, AI voices and illustrative World of Warships replay footage.

## What organizers can do

- Run the Organizer on Windows 11 x64. Set the tournament schedule, roster, team slots, scoring rules and evidence requirements. Review the effective settings before freezing a game.
- Choose Discord, Direct, Hybrid or Offline communication. For remote Reader access, configure Tailscale Funnel for the participant route. Keep the Organizer’s administration interface on the host. Offline events can use organizer-distributed signed updates.
- Review replays, extracted battle measurements, and requested screenshots. Confirm the participant, scheduled battle and source before approving a result. Enter values manually for metrics that require screenshot evidence.
- Score games, review corrections, and publish updated standings. At nightly and tournament closeout, review the configured pool, distributed amount, and remaining balance. USD figures are estimates, and side prizes are tracked separately.
- Back up your data before upgrading. The Windows installer supports keeping event data when you uninstall. Keep a verified copy of your backup and previous installer for recovery.

## What participants can do

- Open the Browser Reader using the link from your organizer. On Windows you can also install the standalone Reader to store event profiles and open signed update files. On macOS, use the Browser Reader.
- Join with an invitation or request access when registration is enabled. Check published schedules, game identifiers, results, and standings.
- Review the measurements extracted from a local replay or battle log before confirming a submission. Your original `python.log` stays on your device. The Reader sends approved battle measurements and matching game details. Upload a replay or screenshot when your organizer requires it and you approve sending it.
- Follow the receipt after submitting. Use the enabled correction or messaging options if you need to follow up. If a manual metric is in use, provide the screenshot your organizer requests for manual review.

## If your connection drops

Check your receipt before submitting again. Reconnect to the same event and refresh the standings. If access has expired or was revoked, contact the organizer. If the event uses signed files, open the latest update for that event in the installed Reader.

## Help, privacy and licensing

Use the Participant Manual to get started. For event access, evidence, or scoring questions, contact your organizer. For software issues or a confidential report, contact [Patrick Brault on LinkedIn](https://www.linkedin.com/in/patrickjbrault/) to request a private support channel. Say only that you need DWBot support. Do not include personal details, credentials, invite links, screenshots, diagnostic files, replays or logs in the initial message. Never send passwords or tokens. Before sharing diagnostics, remove invitations, credentials, personal information, and local path details. Use the downloadable calculator workbook to compare like-for-like scoring scenarios. Your organizer’s published results are the official tournament record.

The signed packages include the DWBot end-user terms and third-party notices. Existing rights under earlier grants and separate component licenses remain in effect.

## About the Admiralty

The Admiralty series is the community and strategy collection behind YOLO tournaments. The First Election handbook tells the fleet’s history and describes its leadership. The Tactical Strategy dossier and Three-Class Playbook explain roles and coordinated play. The YOLO Chronicle, Rules and Tactics, and decision architecture documents follow the tournament from the Pilot through the Race and Grand YOLO. The Tournament Administration and Integrity dossier covers evidence and organizer responsibilities. Open **Documents and references → All docs** in the Organizer or Reader. Choose a PDF to download or an HTML edition to open in a new tab.

A public project dedicated to Island Hugging and Capture Control: https://github.com/pbrau014/classTactics

[Patrick_James_Brault_Portfolio_Complete.pdf](https://github.com/user-attachments/files/36738390/Patrick_James_Brault_Portfolio_Complete.pdf)

---

<p align="center">
  <a href="https://pbrau014.github.io/dwbot3-downloads/films/"><img src="./docs/films/marquee.svg" width="100%" alt="Watch The Admiralty, all eight books in one film"></a>
</p>

<h1 align="center"><a href="https://pbrau014.github.io/dwbot3-downloads/films/">The Admiralty · The Complete Film</a></h1>

<p align="center">
  <b>Eight books &nbsp; · &nbsp; 77 story chapters &nbsp; · &nbsp; English captions &nbsp; · &nbsp; Full HD download</b><br>
  <a href="https://pbrau014.github.io/dwbot3-downloads/films/">▶ Watch the complete film · 6:28:30</a> &nbsp; • &nbsp;
  <a href="https://pbrau014.github.io/dwbot3-downloads/films/?film=complete&amp;start=credits#watch">Jump to the dance credits</a> &nbsp; • &nbsp;
  <a href="https://pbrau014.github.io/dwbot3-downloads/films/#books">Browse the eight books</a><br>
  <a href="https://pbrau014.github.io/dwbot3-downloads/films/#downloads">Download films and captions</a> &nbsp; • &nbsp;
  <a href="https://github.com/pbrau014/dwbot3-downloads/releases/download/admiralty-eight-books-20261228/The-Admiralty-Eight-Books-Web.mp4">720p MP4</a> &nbsp; • &nbsp;
  <a href="https://github.com/pbrau014/dwbot3-downloads/releases/tag/admiralty-eight-books-20261228">Full-quality edition on GitHub</a><br>
  <em>The closing vocal contains explicit language.</em>
</p>
