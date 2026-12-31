# Coffee Snob

A single-page coffee recipe calculator. Choose a water amount and brew ratio to
see how much coffee to use.

## Getting started

From this directory, install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```text
src/
  app/                                  Next.js routes, document layout, global styles
  features/
    recipe-calculator/
      components/                       Calculator interface
      lib/                              Brew-ratio calculation
public/                                 Static assets
```

The route in `src/app` stays small; product UI and domain logic live together
inside their feature folder. Add future product features under `src/features`,
and put UI or utilities there unless they are genuinely shared.

The calculator uses the formula `coffee (g) = water (ml) / ratio`. Its current
brew ratios are 1:15, 1:16, and 1:17.

## Project checks

```bash
npm run lint
npm run build
```
