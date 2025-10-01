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

## API Documentation

### Events API

#### GET /api/events
Fetch events with optional filtering.

**Query Parameters:**
- `category` (optional): Filter by event category
- `search` (optional): Search in event name, description, or location

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "eventId": "string",
      "eventName": "string",
      "description": "string",
      "dateTime": "string",
      "location": "string",
      "ticketPrice": "string",
      "currentTickets": number,
      "maxTickets": number,
      "category": "string",
      "image": "string",
      "organizerAddress": "string",
      "tokenContractAddress": "string"
    }
  ]
}
```

#### POST /api/events
Create a new event.

**Request Body:**
```json
{
  "eventName": "string",
  "description": "string",
  "dateTime": "string",
  "location": "string",
  "ticketPrice": "string",
  "maxTickets": number,
  "category": "string"
}
```

### Tickets API

#### GET /api/tickets
Fetch user tickets.

**Query Parameters:**
- `ownerAddress`: Wallet address of the ticket owner

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "ticketId": "string",
      "eventId": "string",
      "ownerAddress": "string",
      "issuanceTimestamp": number,
      "isValid": boolean,
      "eventName": "string",
      "date": "string",
      "location": "string"
    }
  ]
}
```

#### POST /api/tickets
Purchase a ticket.

**Request Body:**
```json
{
  "eventId": "string",
  "ownerAddress": "string",
  "eventName": "string",
  "date": "string",
  "location": "string"
}
```

#### PUT /api/tickets
Validate a ticket.

**Request Body:**
```json
{
  "ticketId": "string"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "ticketId": "string",
    "isValid": boolean,
    "eventName": "string",
    "ownerAddress": "string"
  }
}
```

### Communities API

#### GET /api/communities
Fetch communities with optional filtering.

**Query Parameters:**
- `topic` (optional): Filter by community topic
- `search` (optional): Search in community name or description

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "communityId": "string",
      "communityName": "string",
      "description": "string",
      "topic": "string",
      "members": number
    }
  ]
}
```

#### POST /api/communities
Join a community.

**Request Body:**
```json
{
  "communityId": "string",
  "userAddress": "string"
}
```

### AI Recommendations API

#### POST /api/ai/recommendations
Get AI-powered event recommendations.

**Request Body:**
```json
{
  "userPreferences": ["string"],
  "pastEvents": ["string"],
  "location": "string"
}
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "eventName": "string",
      "description": "string",
      "category": "string",
      "price": "string",
      "reasoning": "string"
    }
  ]
}
```

## Environment Variables

Create a `.env.local` file with the following variables:

```bash
# Required: OnchainKit API Key
NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_onchainkit_api_key

# Optional: OpenAI API Key for AI recommendations
OPENAI_API_KEY=your_openai_api_key

# Optional: Upstash Redis for caching
UPSTASH_REDIS_REST_URL=your_redis_url
UPSTASH_REDIS_REST_TOKEN=your_redis_token
```

## Deployment

This app is designed to run as a Base Mini App. Deploy to Vercel or any Next.js compatible platform.

## License

MIT
