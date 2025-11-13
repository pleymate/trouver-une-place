# TrouverUnePlace.com

A free web application to help users find parking spots in Paris using the Paris Open Data API. Features include interactive maps, heatmaps, and filtering capabilities.

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful, accessible component library
- **react-icons** - Icon library
- **Mapbox GL** - Interactive maps with theme-aware styling

## Getting Started

First, install dependencies:

```bash
npm install
```

### Mapbox Setup

This project uses Mapbox for the interactive map. You'll need to set up a Mapbox access token:

1. Sign up for a free account at [Mapbox](https://www.mapbox.com/)
2. Get your access token from the [Mapbox account page](https://account.mapbox.com/access-tokens/)
3. Create a `.env.local` file in the root directory:
   ```
   NEXT_PUBLIC_MAPBOX_TOKEN=your_mapbox_token_here
   ```

The map will automatically use the dark or light style based on your website's theme.

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Project Structure

```
├── app/              # Next.js App Router pages
├── components/       # React components
│   └── ui/          # shadcn/ui components
├── lib/             # Utility functions
└── public/          # Static assets
```

## Adding shadcn/ui Components

To add new shadcn/ui components, use:

```bash
npx shadcn@latest add [component-name]
```

For example:
```bash
npx shadcn@latest add button
npx shadcn@latest add card
```

## Git Hooks

This project includes a pre-commit hook that automatically increments the minor version in `package.json` every time you commit. The version will increment from `0.1.0` → `0.2.0` → `0.3.0`, etc.

The hook is located at `.git/hooks/pre-commit` and runs automatically before each commit.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [shadcn/ui Components](https://ui.shadcn.com)
- [react-icons](https://react-icons.github.io/react-icons/)
- [Paris Open Data](https://opendata.paris.fr/)
