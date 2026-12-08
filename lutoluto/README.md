# LutoLuto

You can run these from the repository root or from this `lutoluto` folder.

1. `npm install`
2. `npm run dev`
3. Open the URL Vite prints (usually http://localhost:5173)

Routes:

- `/login`, `/signup`
- `/` (home: recipe list, requires login)
- `/recipes/:id` (recipe details)
- `/recipes/new` (add a recipe), `/recipes/:id/edit` (edit a recipe), `/my-recipes` (manage your added recipes)
- `/categories` (list), `/categories/:id` (view), `/categories/new` (add), `/categories/manage` (management)

There is no backend yet: accounts, categories, and user-added recipes are stored in the browser's localStorage
(see `src/context/`), and sample users, categories and recipes live in `src/data/sample.js`.
Passwords are not stored or checked. Demo login: `demo@lutoluto.com` with any password.

Config lives in `.env` (copy from `.env.example`). Dependencies live in `package.json`.
