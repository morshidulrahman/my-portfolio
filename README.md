# my-portfolio

Portfolio of Morshidul Rahman.

Next.js static site: home, work, project pages, about, contact.

    npm install
    npm run dev       # http://localhost:3000
    npm run build     # writes the finished site to /out

Live at https://morshidulrahman.vercel.app (Vercel). The build writes a static site to `out/`.

- Text, jobs, contact details: `data/site.ts`
- Projects: `data/projects.ts`
- Phone apps and their store links: `apps` in `data/projects.ts`
- Project pictures: drawn in `art/scenes.html`, rendered with `npm run art`. They use sample data. Live sites use captures of their public home pages in `art/live`.
- Set `url` in `data/site.ts` to the final address, so link previews work.
