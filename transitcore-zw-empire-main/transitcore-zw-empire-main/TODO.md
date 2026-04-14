# TODO: Disable "Made with Blink" Badge on Web Deploy

## Plan Steps
1. [x] **Edit index.html**: Conditionally load badge script only in local dev (not on production web deploys like Vercel).
   - Condition: `if (import.meta.env.DEV)` → Loads script only locally.
   - Expected: Local `npm run dev` → badge shows; `npm run preview` / Vercel → hidden.
2. [ ] Test locally: `npm run dev` (badge visible), `npm run build && npm run preview` (hidden).
3. [ ] Push to GitHub/Vercel → Verify badge hidden on deployed site.
4. [ ] [Complete] Clean up TODO.md.

Next: Test and deploy.
