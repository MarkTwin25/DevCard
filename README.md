# DevCard

DevCard is a small app to create a personal developer card in the browser. You fill in your details, add skills and projects, see the card update in the preview, and then download it as a PDF.

This is one of my first projects with React, so I used it to practice components, hooks, controlled inputs, form validation and a bit of responsive design.

## Demo

![DevCard demo](./demo.gif)

## Try it!
DevCard Link: https://dev-card-lovat.vercel.app/

## Features

- Edit name, role, bio and profile picture and see the preview update.
- Add and remove skills.
- Add, edit and delete projects (title + link).
- Download the card as a PDF.
- Works on desktop and mobile. On small screens you switch between editor and preview.

## Built with

- React 19 + Vite
- Plain CSS
- react-icons for the icons
- html-to-image and jsPDF for the PDF export
- uuid to generate ids

## Getting started

You need Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173` by default.

Other scripts:

```bash
npm run build    # production build
npm run preview  # serve the build locally
npm run lint     # run ESLint
```

## How to use it

1. Write your name, role and bio. Those three are required to download.
2. Upload a photo if you want. A default image is used otherwise.
3. Add your skills with the "+ Skill" button.
4. Add your projects with a title and a link, then press "Load Projects" so they show up in the preview.
5. Click "Download" in the header to get the PDF.

On mobile, use the button in the header to switch between the editor and the preview.

## Project structure

```
src/
├── App.jsx              # state, logic and PDF export
├── main.jsx             # React entry point
├── components/
│   ├── Header.jsx
│   ├── Editor.jsx
│   ├── Preview.jsx
│   ├── Profile.jsx
│   ├── Skills.jsx
│   └── Projects.jsx
└── styles/              # one CSS file per component
```

Most of the state lives in `App.jsx` and is passed down to the components as props. The PDF export takes a snapshot of the preview with `html-to-image` and puts it into a PDF with `jsPDF`.

## Notes

A few things are still simple and could be improved:

- There's no persistence, so refreshing the page clears the card. I'd like to add localStorage.
- The preview only updates after pressing "Load Projects". It would be cleaner to update it automatically.
- Project links aren't validated, for example adding `https://` when it's missing.
- There are no tests yet.
- All the state is in `App.jsx` with props passed down. Splitting it with `useReducer` or Context would be a good next step.
