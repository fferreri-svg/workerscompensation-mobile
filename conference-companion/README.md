# WorkersCompensation.com Conference Companion

A mobile-friendly, no-login conference organizer. Version 0.3.0 stores records locally in the visitor's browser using browser local storage. It does not require a WordPress account and does not send conference records to the WordPress server.

## Install and use

1. Upload the plugin ZIP through **WordPress → Plugins → Add New → Upload Plugin**.
2. Activate **WorkersCompensation.com Conference Companion**.
3. Add the shortcode `[conference_companion]` to a WordPress page.
4. Visitors can open the page and start using it immediately. No registration or sign-in is required.

## Features

- Conference and session organization
- Session notes and action items
- Contacts and exhibitor details
- Follow-up tasks and ideas
- JSON backup export
- Responsive mobile interface
- Text-only records; no photo or business-card file storage

## Important storage and privacy details

- Records are saved in the browser's local storage on the device and browser being used.
- Records are not synchronized between devices or browsers and are not stored in WordPress.
- Clearing browser data, using private/incognito browsing, changing browsers/devices, or some browser storage restrictions can make records unavailable or erase them.
- Users should export a JSON backup regularly, especially before changing devices or clearing browser data.
- This version is best suited to personal devices, not shared/public computers. Anyone with access to the same browser profile may be able to view the saved workspace.
- The WordPress administrator cannot retrieve locally stored records if a visitor loses them.
- Existing account-based records from version 0.2.0 are not automatically migrated into local browser storage. They remain in the WordPress database; this update does not delete them.

## Shortcode

`[conference_companion]`

No login or account is required.
