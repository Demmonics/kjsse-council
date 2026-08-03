# KJSSE Students Council

Frontend for the KJSSE Students Council: a home page, a team page, and an
event registration page. Registration is handled entirely by Google
Forms — there's no backend or payment gateway.

```
kjsse-council/
└── client/   React (Vite) + Tailwind CSS
```

## 1. Install dependencies

```bash
cd client
npm install
```

## 2. Add your Google Form links

Open `client/src/data/content.js` and replace each event's
`googleFormUrl` with the real form link:

```js
{
  id: 'abhiyantriki',
  title: 'Abhiyantriki',
  ...
  googleFormUrl: 'https://forms.gle/your-real-form-id',
}
```

## 3. Run it

```bash
cd client
npm run dev
# → Local: http://localhost:5173
```

The `/register` page lets a visitor pick an event and opens that event's
Google Form in a new tab. Clicking "Register" on an event card on the
home page preselects that event.

## Tech stack

React (Vite), Tailwind CSS v3, react-router-dom, Zustand, lucide-react,
Three.js (`@react-three/fiber` / `@react-three/drei` installed and ready
to use, not currently used anywhere).
