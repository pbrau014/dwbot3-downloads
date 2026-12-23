# DWBot3 0.1.16

**Your first battle · Participant guide** (4:54)  
Follow Boo from your invitation through battle submission and checking your score. Turn on sound for the narration.

https://github.com/user-attachments/assets/d853dfaf-b90f-4fe7-8e98-04871199fc3e

**Four nights, one Cup · Complete tournament guide** (49:05)  
Follow the Admiralty from tournament setup to final payouts. Jump to 35:57 for connection recovery, 40:39 for a score correction or 44:55 for the prize pool.

https://github.com/user-attachments/assets/c2cccb2a-7e03-4728-b539-e392b16e0a65

| Download the guides | Full HD video | English captions |
|---|---|---|
| Your first battle | [Participant guide · 4:54](https://github.com/pbrau014/dwbot3-downloads/releases/download/v0.1.16/dwbot3-participant-guide.mp4) | [SRT](https://github.com/pbrau014/dwbot3-downloads/releases/download/v0.1.16/dwbot3-participant-guide.srt) |
| Four nights, one Cup | [Complete tournament guide · 49:05](https://github.com/pbrau014/dwbot3-downloads/releases/download/v0.1.16/dwbot3-instructional-guide.mp4) | [SRT](https://github.com/pbrau014/dwbot3-downloads/releases/download/v0.1.16/dwbot3-instructional-guide.srt) |

The guides use a fictional tournament, AI voices and illustrative World of Warships replay footage. Save each SRT beside its matching video for subtitles.

DWBot3 helps World of Warships tournament organizers schedule games, review battle evidence, score results, and publish standings. Participants can check their schedule, send the evidence their event requires, and follow the organizer’s published results.

| Choose your role | Start here |
|---|---|
| Tournament organizer | [Download Organizer for Windows 11 x64](https://github.com/pbrau014/dwbot3-downloads/releases/download/v0.1.16/DWBOT-Setup-0.1.16-x64.exe). Open **Documents and references** inside the Organizer for the Organizer Manual. |
| Participant using a browser | Open the event link your organizer sent you. No installation is required. |
| Participant using the Windows app | [Download Participant Reader for Windows 11 x64](https://github.com/pbrau014/dwbot3-downloads/releases/download/v0.1.16/DWBOT3-Reader-Win11-Setup-0.1.16.exe) |
| Participant instructions | [Download the Participant Manual (PDF)](https://github.com/pbrau014/dwbot3-downloads/releases/download/v0.1.16/DWBOT_Participant_Manual.pdf) |
| Tournament background and tactics | [Find the Admiralty series](#about-the-admiralty) |

[Installer checksums](https://github.com/pbrau014/dwbot3-downloads/releases/download/v0.1.16/SHA256SUMS.txt) · [Release notes](https://github.com/pbrau014/dwbot3-downloads/releases/tag/v0.1.16) · [License](LICENSE) · [Privacy](PRIVACY.md) · [Third-party materials](COMPONENTS.md)

## Getting started

Use Windows 11 x64 build 22000 or later for either installer. Before you run the installer, right-click it and open **Properties → Digital Signatures**. Select the signature, open **Details** and check that Windows reports a valid signature for Patrick Brault. In PowerShell, run `Get-FileHash -Algorithm SHA256` followed by a space and the quoted path to the downloaded file. Compare the result with the matching filename in the checksums. Stop if either check fails. Read the license and install for your Windows account. For a browser-only participant, use the tournament link you receive from the organizer.

Organizers can start offline. To let participants connect remotely, complete the Reader connection checks using Tailscale Funnel. Keep the Organizer running while participants connect. Discord features require a configured bot and channel permissions.

Open **Documents and references** from the application to download PDFs or open the Admiralty HTML editions in a new tab. The Organizer Manual is available only to organizers. Participants can open their manual from either Reader. Installed materials are available offline. A browser connecting to an organizer needs a working connection.

### Starting the installed Reader

On Windows, press **Windows + R**, enter `%LOCALAPPDATA%\Programs\DWBOT Reader` and open **Start-DWBOT-Participant.cmd**. Your browser opens the local Reader. Add your organizer’s event profile under **Your tournaments**. A browser invitation works without the Windows installation.

### Before relying on replay results

The Organizer needs compatible local game data for verified ship mapping. The installer omits the game catalog. Use an authorized reference set matching the replay build. For example, for build 13533378, put `ships.manifest.json`, `battle-results-constants.source.json` and `battle-results-constants.provenance.json` under `%LOCALAPPDATA%\DWBOT3\data\game-data\13533378`. If you set `DWBOT_GAME_DATA_ROOT`, point it to the parent of the build folder. Restart the Organizer and check readiness with a matching replay before the tournament. File names alone do not establish compatibility. Keep unverified results out of scoring.

### Updating an installation

Older releases that check the former development repository may no longer find updates. Back up your event and Reader data, keep the previous installer, close the app and install the current signed version for your role from [Releases](https://github.com/pbrau014/dwbot3-downloads/releases). If you used an earlier preview with the same version, compare the installer checksum. A version check alone cannot distinguish those builds.

The Organizer checks for newer releases. Use the Windows installer to update the standalone Reader. Signed event updates refresh tournament information only. GitHub’s automatic source downloads contain the distribution documents. For installation, choose the signed **.exe** for your role.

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
