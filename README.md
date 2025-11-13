# TrouverUnePlace.com

A free web application to help users find parking spots in Paris using the Paris Open Data API. Features include interactive maps, heatmaps, and filtering capabilities.

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful, accessible component library
- **react-icons** - Icon library

## Getting Started

First, install dependencies:

```bash
npm install
```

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
