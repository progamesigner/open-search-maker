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

The site is a static Next.js export (`out/`) served by Cloudflare Workers static assets. GitHub Actions ([`.github/workflows/deploy.yaml`](.github/workflows/deploy.yaml)) lints and builds every push.

Branch pushes upload a preview under the branch alias, including on `main`. The run summary shows the URL. Dependabot skips uploads.

Push a `v*` tag to publish a GitHub Release after the checks pass. The version must match `package.json`. Use semantic versioning. Stable tags such as `v1.2.3` deploy to production. Prerelease tags such as `v1.2.3-alpha.1`, `v1.2.3-beta` and `v1.2.3-rc.1` publish a prerelease without deploying. If deployment fails, rerun the original tag workflow.

It needs the `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` repository secrets, and the `NEXT_PUBLIC_DPASTE_API` repository variable (the paste API used to share generated OpenSearch XML).
