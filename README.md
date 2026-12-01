# Global Editorial Team Annual Experience

An open-source, responsive web experience for a global editorial team annual gathering.

## What this prototype includes

- A home screen with six experience chapters
- Presentation mode for a host, with keyboard and on-screen navigation
- Participant view designed for phones
- A local contribution wall for proud moments, lessons and shout-outs
- A closing team credits section
- Responsive layouts for large screens, tablets and phones

## Important prototype note

This first version is a front-end prototype. Presentation state is not synchronised across devices. The phone preview is a responsive preview within the same app, not a separate participant session. Contributions are stored in the visitor's browser only and are not shared with the host or other participants. There is no login or account requirement. Host-to-participant follow mode, independent participant sessions, QR joining and shared contributions are not implemented yet.

A shared experience will require a backend service and a deployment configuration. Do not enter confidential organisational information or personal information into this public prototype.

## Run locally

Requirements: Node.js 18 or later.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build

```bash
npm run build
npm run preview
```

## Deploy

This project can be deployed as a static site on Vercel or another static hosting service. Connect this repository, use `npm run build` as the build command, and `dist` as the output directory.

## Brand palette

The interface uses the supplied MSC palette only:

- Navy `#284181`
- Cyan `#00BFDF`
- Orange `#F7943F`
- Dark grey `#5A5A5A`
- Blue `#436AB3`
- Light blue `#6DCCF6`
- Light grey `#E6E7E8`
- Grey `#D1D3D4`
- Mid grey `#939598`
- Yellow `#FDB913`
- White `#FFFFFF`

## Content structure

1. The highlights — what we made possible
2. The work — what we created
3. The craft — quality and improvements
4. Across the world — global collaboration
5. The moments — proud moments, lessons and memories
6. And finally — the people behind the work

Replace clearly marked sample content with approved material before the event.

## Licence

MIT. See [LICENSE](./LICENSE).
