# TypeRacer - Typing Games

> All games related to typing. Test your speed, improve your accuracy, and become a keyboard master.

![TypeRacer Home](https://app.devin.ai/attachments/217f3820-5823-4b73-beca-e01668d201b1/localhost_5173_073850.png)

![Typing Test](https://app.devin.ai/attachments/7511af06-6ae4-41b0-9977-8b3ee7c0d44f/localhost_5173_073856.png)

## Features

- **Classic Typing Test** — Timed tests with selectable durations (15s, 30s, 60s, 120s) and difficulty levels (easy, medium, hard)
- **Passage Mode** — Type famous quotes and passages with no time limit
- **Practice Mode** — Build speed gradually with easier word sets
- **Real-time Stats** — Live WPM, accuracy percentage, and countdown timer
- **Character-level Highlighting** — Green for correct, red for incorrect, highlighted cursor, dimmed pending characters
- **Results Screen** — Detailed breakdown of WPM, accuracy, time, errors, and total keystrokes
- **Keyboard Shortcuts** — `Tab + Enter` to restart, `Escape` to go home
- **Dark Mode** — Beautiful dark theme by default with a monospace font
- **Responsive Design** — Works on desktop, tablet, and mobile
- **Deterministic Text Generation** — Seed-based random generation for reproducible tests

## Tech Stack

- **[Vite](https://vitejs.dev/)** — Fast build tool and dev server
- **[React 18](https://react.dev/)** — UI framework
- **[TypeScript](https://www.typescriptlang.org/)** — Type-safe JavaScript
- **[Tailwind CSS 3](https://tailwindcss.com/)** — Utility-first CSS framework
- **[React Router 6](https://reactrouter.com/)** — Client-side routing
- **[Vitest](https://vitest.dev/)** — Unit testing framework
- **[ESLint](https://eslint.org/)** + **[Prettier](https://prettier.io/)** — Code quality and formatting

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) >= 18
- npm >= 9

### Installation

```bash
# Clone the repository
git clone https://github.com/gpsanant/typing-game.git
cd typing-game

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at [http://localhost:5173](http://localhost:5173).

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start the Vite development server with hot reload |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint on all TypeScript/TSX files |
| `npm run format` | Format source files with Prettier |
| `npm run format:check` | Check if files are properly formatted |
| `npm run typecheck` | Run TypeScript type checking without emitting |
| `npm run test` | Run unit tests with Vitest |
| `npm run test:watch` | Run tests in watch mode |

## Project Structure

```
src/
├── components/       # Reusable React components
│   ├── Layout.tsx        # App shell with header and navigation
│   ├── TextDisplay.tsx   # Character-level highlighted text display
│   ├── StatsDisplay.tsx  # Real-time WPM, accuracy, and timer
│   └── ResultsScreen.tsx # Post-test results and breakdown
├── data/             # Word lists and typing content
│   ├── easyWords.ts      # ~200 common short words
│   ├── mediumWords.ts    # ~1000 everyday words
│   ├── hardWords.ts      # ~2500+ words with punctuation and numbers
│   └── passages.ts       # 24 curated quotes and passages
├── hooks/            # Custom React hooks
│   └── useTypingEngine.ts # Core typing engine (keystroke tracking, WPM, accuracy)
├── pages/            # Route-level page components
│   ├── Home.tsx          # Landing page with game mode cards
│   └── TypingTest.tsx    # Classic typing test with all controls
├── types/            # TypeScript type definitions
│   └── index.ts          # Shared types and interfaces
├── utils/            # Utility functions
│   ├── generateText.ts   # Random text generation with difficulty/seed support
│   └── seededRandom.ts   # Deterministic PRNG for reproducible tests
├── App.tsx           # Root component with routing
├── main.tsx          # Application entry point
└── index.css         # Tailwind CSS base styles
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run tests and linting:
   ```bash
   npm run test
   npm run lint
   npm run typecheck
   ```
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

### Code Style

- Follow the existing ESLint and Prettier configuration
- Use TypeScript strictly — avoid `any` types
- Write unit tests for utilities and hooks
- Use Tailwind CSS for styling (no inline styles or CSS modules)

## License

ISC
