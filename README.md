# Skills List frontend

This Vue 3 frontend uses Vite. Use Node.js 20.19+ within major 20, or Node.js 22.12+, and npm.

```sh
npm ci
npm run serve
```

`npm run build` creates the production site in `dist/`. `npm run preview` serves that build locally.

The API base URL is set in `src/http/APIService.js`. The backend must enforce authorization for any protected skill operations; hiding controls in this frontend is not access control.
