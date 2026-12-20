# Open Search Maker

https://open-search-maker.0x148.com

A simple tool to easily add custom search engines to browsers that support OpenSearch.

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Deploying to Cloudflare

The site is a static Next.js export (`out/`) served by Cloudflare Workers static assets. `deploy/vite.config.ts` uses Cloudflare Vite plugin 2.x to package `out/`; `deploy/cloudflare.config.ts` sets the Worker name, domain and request handling. Build the site with `npm run build` before running `npx cf build` or `npx cf dev` from `deploy/`. GitHub Actions runs the checks in `checks.yaml` before `deploy.yaml` uploads a preview for every branch push, including `main`. The run summary shows the preview URL. Dependabot only runs checks and builds. Cloudflare credentials are available only to the upload and production deployment steps.

Push a SemVer `v*` tag to run `release.yaml`. The tag must match `package.json`. The same commit must already have a successful `main` push workflow. The workflow verifies that run and the remote tag before publishing a GitHub Release. Stable releases such as `v1.2.3` call the production job in `deploy.yaml`; prereleases such as `v1.2.3-rc.1` only publish on GitHub. If deployment fails, rerun the original tag workflow.

The deploy jobs run `cf build --mode preview` and `cf workers versions create --prebuilt --mode preview --preview-alias` for previews, and `cf build --mode production` and `cf deploy --prebuilt --mode production` for production, from `deploy/`.

It needs the `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` repository secrets, and the `NEXT_PUBLIC_DPASTE_API` repository variable (the paste API used to share generated OpenSearch XML).
