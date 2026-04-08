# Rheumatology PCP Toolkit

This package contains a ready-to-deploy React/Vite app for PCP use.

## Features
- SLE ACR 1987 classifier
- RA early screening module
- Bilingual toggle (English / Hausa)
- Patient ID / date / clinician fields
- Referral advice
- Print / Save summary
- CSV export for research and audit
- Basic offline support (PWA-style service worker)

## Deploy (Vercel)
1. Extract this zip
2. Run:
   npm install
   npm run dev
3. For deployment:
   - Push to GitHub
   - Import into Vercel
   - Deploy

## Share to PCPs
After deployment, send the public URL by WhatsApp/SMS.
Users can open it on their phones and choose "Add to Home Screen".

## Google Sheets live syncing (optional)
If you want live submission instead of CSV export:
1. Create a Google Sheet
2. Create a Google Apps Script web app that receives POST requests
3. Add fetch() submission logic in App.jsx
4. Save patient summaries to the sheet automatically

## Recommended next steps
- Review Hausa wording with a native clinical reviewer
- Add institutional branding
- Add SLICC / 2019 EULAR-ACR criteria if needed
- Validate in a pilot PCP cohort before wider rollout
