# Portfolio

Personal design portfolio, built with [Astro](https://astro.build).

## Commands

| Command           | Action                                      |
| ----------------- | ------------------------------------------- |
| `npm install`     | Install dependencies                        |
| `npm run dev`     | Start local dev server at `localhost:4321`  |
| `npm run build`   | Build the production site to `./dist/`      |
| `npm run preview` | Preview the production build locally        |

## Structure

```
public/            Static files served as-is (favicon, videos)
src/
  assets/          Work (work/) and Playground (playground/) images,
                   the portraits (about/) and
                   background textures (textures/)
  components/      Reusable UI components
  data/            Site links (site.ts), Work page content (projects.ts),
                   Playground content (playground.ts),
                   and earlier star works not in use (works.ts)
  layouts/         Page shells (BaseLayout.astro)
  pages/           Routes — each file becomes a page
  styles/          Global CSS
  utils/           Star shape
```
