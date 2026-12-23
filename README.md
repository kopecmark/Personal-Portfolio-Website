# Mark Kopec Personal Site

A single static HTML page hosted on [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/). Live at [mkopec.com](https://www.mkopec.com).

No build step, no dependencies. The page lives in `public/index.html`; `wrangler.toml` tells Cloudflare to serve the `public/` folder. Every push to `master` deploys through Workers Builds.
