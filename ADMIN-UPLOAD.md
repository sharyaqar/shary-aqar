# Admin, clients & unit image upload

Admin page: admin.html — visible only after sign-in as sharyaqar@gmail.com (ADMIN_EMAILS in admin.html; firestore.rules and storage.rules enforce the same email server-side). Anyone else sees only the login screen / is signed out. Do not rely on hiding UI alone: publish firestore.rules + storage.rules in Firebase project shary-aqar, enable Google sign-in, and add authorized domains sharyaqar.github.io and sharyaqar.pages.dev in Firebase Auth.

## Easy clients view
Open Admin -> Clients/Leads, then 'Easy clients view' in the yellow upload panel: leads become large cards with Call and WhatsApp buttons. Existing search, status filter, and CSV export remain.

## Image compression (before upload, in browser)
Max dimension 1600px, WebP (JPEG fallback), quality stepped down until <=800 KB (Storage/Cloudflare) or <=450 KB (Firestore embedded). Previews show original -> compressed size and dimensions, with download of compressed file.

## Destinations (choose in admin panel)
1. Firebase Storage (recommended): uploads to units/{unitCode}/{timestamp}-{name} in bucket shary-aqar.firebasestorage.app, saves download URL into unit images. Requires Storage enabled + storage.rules published.
2. Firestore embedded: compressed data URL stored in properties.images. Works without Storage; keep few/small images (1 MB doc limit).
3. Cloudflare: POST FormData(file, unit) with Firebase ID token to your Worker URL; Worker must verify token email == sharyaqar@gmail.com, store in R2/Images, return JSON {url}. Paste Worker URL in admin (saved in browser). Minimal Worker: verify JWT via https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com or use a shared secret header set only in Worker + admin prompt; reject >2 MB and non-images; put to R2 bucket binding BUCKET key units/{unit}/{name}; return public URL.
4. Google Drive: compress in admin, download compressed files, upload to Drive folder, share anyone-with-link, paste share link in admin -> converted to https://drive.google.com/thumbnail?id=FILE_ID&sz=w1600 for unit images. Direct in-page Drive upload requires creating a Google OAuth Web client ID (Drive API, scope drive.file) for sharyaqar@gmail.com and adding it to admin; link mode needs no keys and avoids exposing tokens.

After upload, image URLs appear in the panel box and are copied into any unit images field; save the unit to attach them.
