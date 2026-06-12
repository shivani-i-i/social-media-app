# PulseX Social

A responsive Twitter-inspired social media frontend built with React, Tailwind CSS, React Router, and a JSON Server mock API.

## Features

- Fixed top navbar with search and dark mode toggle
- Responsive sidebar navigation and mobile bottom nav
- Tweet composer with emoji picker, image upload preview, and character counter
- Optimistic like and delete actions with API sync
- Timeline feed with loading, empty, and error states
- Profile page with cover header, stats, and authored posts
- Explore page with trending hashtags and search-driven discovery

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- React Router
- JSON Server

## Run Locally

1. Install dependencies:

   `npm install`

2. Start the mock API:

   `npm run api`

3. Start the frontend:

   `npm run dev`

## API Endpoints

- `GET /tweets`
- `POST /tweets`
- `PATCH /tweets/:id`
- `DELETE /tweets/:id`
- `GET /profile`

## Folder Structure

- `src/components` reusable UI blocks
- `src/pages` route pages
- `src/context` shared app state
- `src/services` API client
- `src/data` fallback mock content

## Notes

- If JSON Server is not running, the app falls back to seeded demo data and shows a retry banner.
- The image upload preview is persisted in the tweet payload as a data URL for demo purposes.