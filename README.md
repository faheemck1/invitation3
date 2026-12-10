# Farhana & Sufail — Nikah Invitation

A lightweight, mobile-friendly invitation website made with plain HTML, CSS and JavaScript. No framework, build step, database or paid service is required.

## Run locally
1. Download and extract the project ZIP.
2. Open the `farhana-sufail-nikah` folder.
3. Double-click `index.html` to preview it in a browser. For a more realistic local server, use VS Code's Live Server extension.

## Publish with GitHub and Vercel

### 1. Create a GitHub repository
1. Sign in at https://github.com.
2. Click **New repository**.
3. Name it `farhana-sufail-nikah` and choose Public or Private.
4. Create the repository.

### 2. Upload the website files
1. Open the new repository.
2. Choose **Add file → Upload files**.
3. Upload `index.html`, `style.css`, `script.js`, `README.md`, and the complete `assets` folder (which contains `nikah-theme.jpeg`).
4. Click **Commit changes**.
5. Check that `index.html` is in the repository root and the image is at `assets/nikah-theme.jpeg`.

### 3. Deploy on Vercel
1. Sign in at https://vercel.com using GitHub.
2. Click **Add New → Project**.
3. Import the `farhana-sufail-nikah` repository.
4. In project settings, select **Other** as the framework preset if Vercel asks.
5. Leave Build Command and Output Directory empty; there is no build step.
6. Click **Deploy**.
7. Vercel will provide a live URL. Open it on your phone to test the invitation.

### 4. Updating the invitation
Edit the relevant text in `index.html`. The countdown date is in `script.js` (`eventDate`). The calendar event date/time is also in `script.js` (`DTSTART` and `DTEND`). Push/commit the changes to GitHub; Vercel automatically redeploys.

## Important notes
- The invitation information is taken from the supplied image: Farhana & Sufail, Sunday 3 January 2027, 11:00 AM, Kuyyalil House.
- The Maps button opens a Google Maps search for “Kuyyalil House”. Since no street address or map pin was supplied, confirm the exact venue result before sharing the invitation.
- The page uses Google Fonts when internet access is available; system fallback fonts are included.
- The scratch card can also be opened with a mouse, touch or stylus.
