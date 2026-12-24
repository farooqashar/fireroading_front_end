# FireRoad053 (front end)

Front-end website for FireRoad053, an MIT 15.053 group project that plans a student's path through MIT classes using an optimization model. The model itself lives in the separate `farooqashar/fireroading` repo; this site does not call it.

Live site: https://fireroad053.vercel.app/

## Features

- Landing page describing FireRoad053, with links to the two pages below
- `/Classes`: pick a course from a list of relevant MIT subjects (autocomplete) and see its title, description, rating, instructors, units and catalog link, fetched live from the public FireRoad API (`https://fireroad.mit.edu/courses/lookup/<subject>`)
- `/Input`: a form (name and two 0-100 sliders) for entering preferences; Submit currently only shows a confirmation alert

## Tech stack

- Next.js 15, React 18
- Material UI v5 (`@mui/material`, `@mui/icons-material`)
- Browser Fetch API for course lookups
- Hosted on Vercel

## Run locally

Use Node.js 24 locally or on Vercel.

```bash
npm ci
npm run dev      # development server on http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Project structure

```
pages/
  index.jsx           Landing page
  Classes/index.jsx   Course picker
  Classes/Class.jsx   Course card that fetches data from the FireRoad API
  Input.jsx           Preferences input form
  app.module.css      Shared styles
public/               Favicon and static assets
```
