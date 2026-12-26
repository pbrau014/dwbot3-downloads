# DWBot3 0.1.16 privacy notice

This notice covers the Windows Organizer, Windows Participant Reader and Browser Participant Reader. Patrick Brault publishes DWBot3. Your tournament organizer manages the event and its records.

## Information DWBOT stores

DWBOT stores the information an organizer or participant enters or imports to operate an event. Depending on enabled features, this can include event and tournament settings, participant names and game/Discord identifiers, schedules, submitted results, score inputs and calculations, review and correction history, screenshots or other evidence, application logs, and local backups. The application also stores operational state needed to resume work.

Where the Organizer installs depends on how you get it.

- **Microsoft Store.** Windows installs DWBot3 Organizer for the computer under `%ProgramFiles%\DWBot3 Organizer`. Windows may ask for administrator approval. Open **DWBot3 Organizer** from Start.
- **Standalone download.** The GitHub installer places the Organizer under `%LOCALAPPDATA%\Programs\DWBOT` for the current Windows user. It offers optional automatic startup at sign-in, off by default, and saves installation logs under `%LOCALAPPDATA%\DWBOT3\logs`.

Both editions open the Organizer in your default browser on this computer. By default, each Windows account uses its own `%LOCALAPPDATA%\DWBOT3\data` folder for the database, evidence and runtime diagnostics, and `%LOCALAPPDATA%\DWBOT3\backups` for managed backups. Switching installation methods under the same Windows account can reuse those files. Logs may contain local paths and error details.

Credentials used by configured integrations are stored through Windows Credential Manager. They are not intended to be written into application configuration files or included in backups. **DWBOT data and backup files are not encrypted by the application.** Protect the Windows account and backup locations accordingly. A person with access to the Windows profile or an exported backup may be able to read its contents.

The Participant Reader can restore text drafts from browser storage for 24 hours. Expired drafts may remain stored until cleared. If a participant enables local recovery and starts a replay upload, the pending replay file can be kept in browser storage and, in the installed Reader, its local disk outbox until confirmed or removed. DWBot does not encrypt these temporary copies. The Reader scans `python.log` on the participant device and sends only the required measurements and permitted game or battle details after review. The complete log, unrelated account information and machine information stay on the device. The original game file remains intact. A separate replay or requested screenshot can be sent in full after confirmation. Screenshots are for organizer review and may contain information visible in the image.

At startup, the Reader removes app-managed saved uploads containing an older full `python.log`, including combined replay-and-log uploads. Separate replay-only uploads are preserved. A participant may need to select the original replay again after a combined upload is removed; this avoids changing an uncertain delivery under its old receipt or creating a duplicate. If cleanup fails, evidence recovery is paused and the Reader reports the problem instead of retrying an old full-log upload. DWBOT's separate local operational logs record application diagnostics; they do not store participant `python.log` contents. Runtime logs rotate automatically. Standalone installer logs may remain until you remove them.

The installed Reader can queue up to 64 diagnostic events in browser storage and send them to its local service. These can include an event name, time, error category and trace identifier. Events older than seven days are excluded from delivery. This age limit does not erase all stored copies. Local diagnostic files rotate by size. Clearing site data can remove drafts and pending browser uploads. Verify your receipts first. The installed Reader also stores event profiles and may retain pending files separately on disk.

## Information sent to other services

DWBot is local-first. With Discord configured, it can validate the organizer’s bot configuration, exchange enabled event messages or evidence and publish approved results. The Organizer also checks GitHub Releases for newer stable versions. That version check shares standard connection metadata and carries no event data or credentials. An organizer can approve an HTTPS participant route. DWBot’s verified remote deployment uses Tailscale Funnel. The participant gateway supports enrollment, the configured participant view and permitted submissions over scoped routes. Database access and Organizer controls stay on the host. Tunnel and Discord providers may process connection metadata and the content sent through their services. Signed participant updates carry the configured participant view and can also be shared as an offline file.

Organizers should explain who can review submissions, which channels will receive them and how long the event records and backups will be kept. Check screenshots for unrelated personal information before sending. Treat evidence shared with an external service as a separate copy.

Anyone who can reach the public Reader library can access its public documents, including the publisher’s portfolio. Opening an external link, such as the LinkedIn credit, connects your browser to that service.

Do not enter participant or event information unless you have permission to process and share it with the selected services. Check the privacy terms of any service to which you choose to send information. The application source does not implement a first-party analytics or advertising feature; this statement is limited to the application code and is not a guarantee about third-party services, dependencies, or Windows itself.

## Retention and deletion

Removing the Store Organizer leaves the Windows user’s event data and managed backups in place. The standalone Organizer uninstaller asks whether to remove the program, local event data and managed backups. Choose **No** to remove the program only. Choosing **Yes** also removes the local event data and managed backups. Copies saved outside the managed folders remain separate.

Requested roster exports are saved to Desktop, then Documents, with `%LOCALAPPDATA%\DWBOT3\Exports` as the fallback. Backups follow the local policy and may retain readable copies of application records. Deleting a local record does not delete copies already exported, backed up, or sent to an external service.

## Security and access

Use a password-protected Windows account, keep Windows and DWBOT updated, restrict access to the profile and backup folders, and keep backups in a location you control. Do not share installer logs or diagnostic bundles without checking them for personal or event information.

## Privacy questions

For event records, contact your tournament organizer. For a software privacy question, [contact Patrick Brault on LinkedIn](https://www.linkedin.com/in/patrickjbrault/) to request a private channel. Say only that you need DWBot support. Do not send personal details, invitations, passwords, screenshots, logs, replay files or diagnostic reports through LinkedIn.
