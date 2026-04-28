# Decibel DJ Platform App

This project converts the standalone `djplatform.html` page into a React app running on Vite.

## Requirements

- Node.js 20+

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL shown in the terminal.

## Build

```bash
npm run build
npm run preview
```

## Tests

```bash
npm run test
```

## Features added

- Data split into reusable modules under `src/data/`
- React components for each page section under `src/components/`
- Client-side validation for booking and DJ registration forms
- `localStorage` draft persistence for both forms
- Submission history panel with persisted booking/profile entries
- API-ready persistence abstraction in `src/services/submissions/submissionService.js`

## Project structure

- `index.html` - app shell with React mount point
- `src/main.jsx` - React entry file
- `src/app/App.jsx` - composition root for all sections
- `src/data/catalog/*.js` - DJ/video/event/review datasets
- `src/components/*/*.jsx` - reusable UI grouped by concern
- `src/hooks/forms/usePersistedForm.js` - shared form persistence hook
- `src/services/submissions/submissionService.js` - submission + draft storage service
- `src/utils/validation/validation.js` - form validation rules
- `src/utils/validation/validation.test.js` - unit tests for validation
- `src/styles/global/main.css` - global styles

