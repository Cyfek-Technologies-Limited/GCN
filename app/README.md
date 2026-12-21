# App Router page map

Each page route has its own `page.tsx` file under `app/`. Put route-specific page markup and content directly in that file. For example, `app/newsroom/page.tsx` serves `/newsroom`, while `app/newsroom/[slug]/page.tsx` serves an individual article.

The shared site header and footer are in `components/site-frame.tsx`. Data used by pages and API routes lives under `lib/` and `data/`. A few intentional aliases re-export an equivalent route or redirect to a specific section, such as `/all-courses` and `/admin/ten-questions`.

Copied source assets are served through `app/asset-proxy/[host]/[...path]/route.ts`; normal project assets remain in `public/`.
