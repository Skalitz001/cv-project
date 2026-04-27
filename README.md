# CV Project

A browser-based CV builder built with React and Vite. The application lets users enter general information, education history, and work experience, then switch each section into a clean display mode that can be printed or exported as a PDF through the browser print dialog.

## Features

- Editable general information section for name, email, and phone number.
- Dynamic education and experience sections with support for multiple entries.
- Add and delete controls for repeated education and experience records.
- Local persistence through `localStorage`, so submitted data remains available after a page refresh.
- Print-friendly styling that removes app controls and formats the saved CV content for document output.
- Responsive CSS layout for desktop and smaller screens.

## Tech Stack

- React 19
- Vite 8
- JavaScript
- CSS custom properties and media queries
- Browser APIs: `localStorage`, `crypto.randomUUID()`, and `window.print()`

## Project Structure

```text
cv-project/
|-- index.html
|-- package.json
|-- src/
|   |-- App.jsx
|   |-- main.jsx
|   |-- components/
|   |   |-- Education.jsx
|   |   |-- Experience.jsx
|   |   `-- GeneralInfo.jsx
|   `-- styles/
|       |-- App.css
|       `-- index.css
`-- vite.config.js
```

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Run linting:

```bash
npm run lint
```

## Usage

1. Fill in the general information, education, and experience forms.
2. Submit each section to switch it from edit mode to display mode.
3. Use the edit controls to revise submitted content.
4. Use the add and delete controls to manage multiple education or experience entries.
5. Select `Print / Export PDF` to open the browser print dialog and save or print the formatted CV.

## Data Persistence

The app stores submitted data in the browser using these `localStorage` keys:

- `info-cv`
- `education-cv`
- `experience-cv`

This keeps CV data available in the same browser until the user clears site data or local storage.

## Code Quality

The project uses ESLint with the Vite React configuration, React Hooks rules, React Refresh checks, and recommended JavaScript rules. Run `npm run lint` before submitting changes.
