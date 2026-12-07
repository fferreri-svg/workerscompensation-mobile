# WorkersCompensation.com Conference Companion

A mobile-first WordPress plugin for conference attendees. The first release provides private, account-based workspaces for conferences, session notes, slide/photo attachments, business-card/contact records, exhibitor tracking, follow-up tasks and idea capture.

## Install

1. Upload the `conference-companion` folder as a ZIP through **WordPress → Plugins → Add New → Upload Plugin**, or copy it into `wp-content/plugins/`.
2. Activate **WorkersCompensation.com Conference Companion**.
3. Create a WordPress page named **Conference Companion**.
4. Add this shortcode to the page: `[conference_companion]`.
5. Ensure WordPress registration is configured if visitors should be able to create accounts. The plugin uses the site's existing WordPress login and account system.

## Included in this MVP

- Sign-in gate; each record is private to the logged-in WordPress account.
- Create conference workspaces, sessions/notes, contacts, exhibitors, tasks and ideas.
- Attach photos or images to records using the WordPress Media Library.
- Export a conference's saved records as a JSON file from the browser.
- Responsive mobile interface and dashboard counts.
- Data stored in WordPress, under the attendee's account; no third-party cloud account is required.

## Important MVP boundaries

- Photo capture and secure media storage are included. Automated OCR / AI extraction from slide photos and business cards is **not yet enabled**; this requires choosing and configuring a trusted OCR/AI provider and privacy/retention rules. Users can add extracted details manually in this first release.
- Voice dictation can use the phone's built-in keyboard dictation. Recording/transcription is not uploaded or processed by this plugin.
- The plugin does not send email or calendar reminders yet.
- This MVP uses WordPress authentication, REST API nonces, per-user record ownership checks, and the site's Media Library. Use HTTPS, keep WordPress and plugins updated, configure backups, and review privacy policy / retention practices before public launch.

## Shortcode

`[conference_companion]`

Unauthenticated visitors see a sign-in link. Logged-in users see their own records only.

## Future integrations

OCR for slides and business cards, AI summaries, agenda import, calendar reminders, team workspaces, and branded conference/event workspaces.
