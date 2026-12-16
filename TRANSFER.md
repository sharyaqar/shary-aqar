# SHARY AQAR transfer record

Date: 2026-12-16. New identity/specs kept: SHARY AQAR, yellow/white, 6th of October & Sheikh Zayed, sale/rent, open site (no gate), WhatsApp 01032926503, Nawy-like search. Old site/data NOT deleted.

## Code transferred (forks into github.com/sharyaqar)
- kareememad01/shari-aqar -> https://github.com/sharyaqar/shari-aqar-archive
- kareememad01/shary-aqar-firebase -> https://github.com/sharyaqar/shary-aqar-firebase
- kareememad01/shary-aqar -> https://github.com/sharyaqar/shary-aqar-old
- New live repo: https://github.com/sharyaqar/shary-aqar ; Pages https://sharyaqar.github.io/shary-aqar/ ; Cloudflare https://sharyaqar.pages.dev/

## Data
Old Firebase project shari-aqar collections: properties, leads, admins. New Firebase project SHARY AQAR (shary-aqar) under sharyaqar@gmail.com.
Homepage displays transferred listings by reading old Firestore properties read-only, new WhatsApp, no old lead gate/phone.
Next: create Firestore + web app in new project, copy properties/leads/admins (incl. base64 images), set rules, point homepage/admin to new config, add sharyaqar@gmail.com admin/owner. Keep old as backup.

## Cloudflare
Old workers incl. shari-aqar-telegram preserved. New sharyaqar.pages.dev live.
Remaining: verify Pages project under sharyaqar@gmail.com, connect to sharyaqar/shary-aqar for auto-deploy, copy worker/telegram code from archive with new WhatsApp; re-enter secrets in new account, do not copy old secrets.
