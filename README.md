# EventSphere - AI-Powered Event Discovery

A Next.js Base Mini App for discovering local events, receiving AI-driven recommendations, and managing tokenized tickets on the Base network.

## Features

- 🎫 **Tokenized Tickets**: Secure, verifiable digital tickets on Base
- 🤖 **AI Recommendations**: Personalized event suggestions
- 👥 **Community Hub**: Connect with like-minded individuals
- 💳 **Wallet Integration**: Seamless Base wallet connectivity
- 📱 **Mobile-First**: Optimized for mobile experience

## Tech Stack

- Next.js 15 with App Router
- React 19
- OnchainKit for Base integration
- TypeScript
- Tailwind CSS
- Lucide React icons

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file:
```bash
cp .env.local.example .env.local
```

3. Add your OnchainKit API key to `.env.local`

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
app/
├── components/       # Reusable UI components
├── events/          # Events page
├── communities/     # Communities page
├── tickets/         # Tickets page
├── profile/         # Profile page
├── layout.tsx       # Root layout
├── page.tsx         # Home page
└── providers.tsx    # OnchainKit provider

lib/
├── types.ts         # TypeScript types
├── constants.ts     # App constants
└── utils.ts         # Utility functions
```

## Design System

- **Theme**: Warm social theme with dark teal background and coral accents
- **Colors**: 
  - Background: #0f4c5c (dark teal)
  - Accent: #ff6b6b (coral)
  - Surface: #1a5f7a (lighter teal)
- **Border Radius**: 16px (soft, rounded)
- **Typography**: System fonts with proper hierarchy

## License

MIT
