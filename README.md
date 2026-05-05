# Noir Social Command

Single Page Application in React + Tailwind CSS for a noir cinematic social media command center.

## What is included

- Brand multiselect with `theinsuranceboss`, `thelifeinsuranceboss`, `quickcoverageinsurance`, and `raemarketingservices`.
- Add account modal for new brands or profiles.
- Social network toggles for X, Facebook, Instagram, TikTok, LinkedIn, and YouTube.
- Dynamic character counter based on selected network limits.
- Image/video dropzone.
- `Publicar Ahora` button that posts a JSON payload to an n8n webhook.
- Noir cinematic visual language with amber/gold active states.

## Run it

```bash
npm install
npm run dev
```

## Notes

Update `webhookUrl` in `src/App.jsx` with your real VPS n8n webhook URL before publishing.
