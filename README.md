# Project README

## Deploy to Netlify

This project is pre-configured for Netlify. Follow these steps to deploy:

1. **Push your code to a Git repository** (GitHub, GitLab, or Bitbucket).

2. **Log in to [Netlify](https://app.netlify.com)** and click **"Add new site" > "Import an existing project"**.

3. **Select your repository** and use these build settings:
   - **Build command:** `npm run build:netlify`
   - **Publish directory:** Leave empty (Netlify auto-detects the output from `.netlify/`)

4. **Required environment variables** — add these in **Site settings > Environment variables**:

   | Variable | Value | Reason |
   |----------|-------|--------|
   | `NODE_VERSION` | `20` | Ensures Node 20 runtime |
   | `DEPLOY_TARGET` | `netlify` | Tells the build to use the Nitro Netlify preset |

   > These are also set in `netlify.toml`, but adding them in the dashboard ensures they are applied during all build stages.

5. **Deploy** — Netlify will build and publish your site automatically on every push.

### SPA routing & assets

- `public/_redirects` handles client-side routing (`/* → /index.html`) and proxies Lovable assets (`/__l5e/* → CDN`).
- No manual redirect rules are needed in the Netlify dashboard.
