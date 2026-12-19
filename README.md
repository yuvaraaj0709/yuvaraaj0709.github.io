# YUVARAAJ D. — Portfolio

A responsive React + CSS portfolio using a dark navy and teal visual theme.

## Run locally
1. Install Node.js (LTS).
2. Extract this ZIP.
3. Open a terminal in this folder.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open the local address shown in the terminal.

## Build
Run `npm run build`. The production website is created in `dist/`.

## Publish at yuvaraaj0709.github.io
1. Create a GitHub repository named exactly `yuvaraaj0709.github.io`.
2. Upload the contents of this folder to the repository (not the ZIP itself).
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **GitHub Actions**.
5. The included workflow `.github/workflows/deploy.yml` builds and publishes the site.
6. Wait for the workflow to finish, then visit `https://yuvaraaj0709.github.io`.

## Personalize before publishing
- Replace the initials placeholder with a profile photo when ready.
- Add real repository and live-demo URLs in `src/data.js` when projects are uploaded/deployed.
- Add the actual resume PDF in `public/` and update the resume link in `src/App.jsx`.
- The contact form uses a `mailto:` handoff. It opens the visitor's email app; it does not silently send or store messages. For direct website submissions, connect a trusted form service or backend.

## Project status labels
TaskQuest and NearMiss Atlas are planning-stage concepts. NEXORA PULSE is a working prototype, not a medically validated diagnostic product. Resumecraft is marked completed based on the supplied project details.
