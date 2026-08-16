# Altair Deutsch – German Learning Platform

A comprehensive, fully static Next.js German learning application.

## Features

- **12 structured lessons** covering beginner to intermediate topics
- **12 grammar cheat sheets** with tables, examples and tips (cases, articles, word order, modals, separable verbs…)
- **450+ vocabulary words** organized in 15 categories (easily expandable)
- **Interactive flashcard practice** with local progress tracking
- Search & filter vocabulary by category and level
- Gender labels (der/die/das) and plurals where relevant
- Responsive design with light/dark mode support
- Zero backend – all data is static on the frontend

## Getting Started

```bash
cd german-learning
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
  app/           # Next.js App Router pages
    lessons/     # Lesson list + [slug]
    grammar/     # Grammar list + [slug]
    vocabulary/  # Browser + practice
  components/    # Navbar, MarkdownContent
  data/          # Static data (lessons, grammar, vocabulary, categories, types)
```

## Expanding Vocabulary

Edit `src/data/vocabulary.ts` and add more `VocabWord` entries. The UI automatically picks them up.

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Fully client-side interactivity where needed (flashcards, filters)

No external UI libraries – pure Tailwind for a lightweight footprint.
