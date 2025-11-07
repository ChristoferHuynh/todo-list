# Todo List App

A beautiful and modern todo list application built with [Next.js](https://nextjs.org) and [Material-UI](https://mui.com/).

## Features

- ✅ Add new tasks
- ✅ Mark tasks as complete/incomplete
- ✅ Delete tasks
- ✅ **Drag and drop reordering** - Reorder tasks by dragging them
- ✅ **Tabbed interface** - Separate tabs for active and completed tasks
- ✅ Track completion progress
- ✅ Beautiful Material Design interface
- ✅ Fully responsive design
- ✅ TypeScript for type safety

## Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Material-UI (MUI)** - React component library
- **@dnd-kit** - Modern drag and drop library for React
- **Emotion** - CSS-in-JS styling solution
- **Roboto Font** - Material Design typography

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the todo list app.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with MUI theme
│   ├── page.tsx            # Todo list main page
│   └── globals.css         # Global styles
└── components/
    └── ThemeRegistry.tsx   # MUI theme configuration
```

## Development

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.

The project uses Material-UI components for a consistent and accessible user interface. The theme can be customized in `src/components/ThemeRegistry.tsx`.

## Learn More

To learn more about the technologies used:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API
- [Material-UI Documentation](https://mui.com/) - learn about MUI components and theming
- [TypeScript Documentation](https://www.typescriptlang.org/docs/) - learn about TypeScript

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
