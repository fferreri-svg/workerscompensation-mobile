# WorkersCompensation.com Conference Companion

A mobile-first WordPress plugin for conference attendees. Version 0.2.0 provides text-only, account-based workspaces for conferences, session notes, contacts, exhibitor visits, follow-up tasks and idea capture.

## Install

1. Upload the `conference-companion` folder as a ZIP through **WordPress → Plugins → Add New → Upload Plugin**, or copy it into `wp-content/plugins/`.
2. Activate **WorkersCompensation.com Conference Companion**.
3. Create a WordPress page named **Conference Companion**.
4. Add this shortcode to the page: `[conference_companion]`.
5. Ensure WordPress registration is configured if visitors should be able to create accounts. The plugin uses the site's existing WordPress login and account system.

## Included

- Sign-in gate; each saved record is associated with the logged-in WordPress account.
- Create conference workspaces, session notes, contacts, exhibitors, follow-up tasks and ideas.
- Capture contact details manually in structured fields.
- Capture slide takeaways by typing notes or using the phone's built-in keyboard dictation.
- Track vendors, booth numbers, products/services discussed and requested follow-ups.
- Export saved text records as a JSON backup in the browser.
- Responsive mobile interface and dashboard counts.
- Text records are stored in WordPress; no third-party cloud account is required.

## Deliberately text-only: no photo or business-card file storage

This version does not provide file-upload controls, does not upload photos to the WordPress Media Library, and does not store slide photographs or business-card images. It also does not retain image attachments or image URLs in newly created records.

Automated OCR / AI extraction from a photo is **not included yet**. A future OCR feature should process an image transiently, show extracted text for attendee confirmation, and discard the original image without saving it to the site's Media Library or permanent storage. That processing workflow must be designed and tested before being advertised as available.

The plugin cannot remove media files that may already have been uploaded to the WordPress Media Library by an earlier version. Those files are outside the plugin's record cleanup and should be reviewed separately by a WordPress administrator if any were created during testing.

## Important launch considerations

- Uses WordPress authentication, REST API nonces and per-user record ownership checks.
- Test record access using ordinary subscriber-level accounts before public launch; WordPress private-post capabilities can vary by role and configuration.
- Use HTTPS, keep WordPress and plugins updated, configure backups, and publish an appropriate privacy/retention notice.
- Voice dictation can use the phone's built-in keyboard dictation. Recording/transcription is not uploaded or processed by this plugin.
- The plugin does not send email or calendar reminders yet.

## Shortcode

`[conference_companion]`

Unauthenticated visitors see a sign-in link. Logged-in users see their own records only.

## Future enhancements

Transient OCR for slides and business cards (without retaining source images), AI summaries of confirmed text, agenda import, calendar reminders, team workspaces, and branded conference/event workspaces.
