# FixCampus

FixCampus is a campus complaint and follow-up portal. Signed-in students share a campus-wide issue board, can follow reports, discuss updates, and support shared problems. Admins have a separate operations dashboard for triage, status updates, and campus insights.

## Run locally

Requires Python 3.10 or newer. The backend uses only Python’s standard library and SQLite; there are no package installs.

```bash
python3 server.py
```

Open [http://127.0.0.1:8765](http://127.0.0.1:8765). The database is created and seeded automatically on first run in `data/fixcampus.sqlite3`.

## Demo accounts

All demo accounts use the password `campus123`.

| Role | Email |
| --- | --- |
| Student | `student@fixcampus.demo` |
| Admin | `admin@fixcampus.demo` |
| Campus member | `member@fixcampus.demo` |

Use the **Student view** and **Admin view** buttons on the sign-in screen to enter without typing credentials.

## Pages and interactions

- Student dashboard, report form, report list, campus feed, and complaint detail with history and comments.
- Admin dashboard, triage queue, and insights page.
- Complaint create, read, update while Pending, and delete while Pending.
- Admin status changes for Pending, In Progress, and Resolved, recorded in a visible timeline.
- Campus feed support counts and comments.
- Search, status filters, category/urgency selection, mobile navigation, animated charts, and accessible reduced-motion styles.
- Renameable voice assistant with navigation, search, status counts, and report-form dictation commands.

## Voice assistant

Click **Ask Fixie** and allow microphone access once. While the listening indicator is on, say the assistant’s name (or **“Hey Fixie”**) followed by a command. To register a report, say “Fixie, register a complaint”; when Fixie asks what happened, describe the issue and Fixie will save it to the shared campus board. Rename the assistant from its panel or say “change your name to Nova”; the wake phrase updates to **“Nova”** or **“Hey Nova.”** Try “open my reports,” “open the campus dashboard,” “find Wi-Fi,” or “how many are pending?”

Speech recognition depends on browser support and microphone permission; `SpeechRecognition` is not available in every widely used browser. Some browsers use an online speech service, so use the text command field if you prefer not to use voice input or your browser does not support it. [MDN’s Web Speech API guide](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API) describes these browser differences and processing modes.

After publishing the project to GitHub, add the repository URL here before submitting the hackathon entry.

## Project files

- `server.py` — authenticated API, SQLite schema/seeding, and static file server.
- `web/` — responsive frontend, role-specific dashboards, and assistant.
- `design-system/fixcampus/` — UI/UX Pro Max generated design system and CSS tokens.
- `data/` — created locally at startup; database files are ignored by Git.
