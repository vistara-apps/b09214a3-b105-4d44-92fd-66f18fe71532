import { NextRequest, NextResponse } from 'next/server';

// Mock data - in production, this would come from a database
const mockEvents = [
  {
    eventId: '1',
    eventName: 'Mortech & Utensils',
    description: 'The onsen - A unique experience combining traditional Japanese hot springs with modern technology discussions.',
    dateTime: '2024-03-15T18:00:00Z',
    location: 'Tokyo, Japan',
    organizerAddress: '0x1234567890123456789012345678901234567890',
    ticketPrice: '0.05',
    maxTickets: 100,
    currentTickets: 45,
    category: 'Tech',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400',
    tokenContractAddress: '0xabcdef1234567890abcdef1234567890abcdef12',
  },
  {
    eventId: '2',
    eventName: 'Cactus, Owl & Dinner in the Country',
    description: 'An intimate gathering featuring local artists, musicians, and food enthusiasts in a rustic countryside setting.',
    dateTime: '2024-03-18T19:30:00Z',
    location: 'Austin, TX',
    organizerAddress: '0x2345678901234567890123456789012345678901',
    ticketPrice: '0.03',
    maxTickets: 50,
    currentTickets: 32,
    category: 'Art',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=400',
    tokenContractAddress: '0xbcdef1234567890abcdef1234567890abcdef123',
  },
  {
    eventId: '3',
    eventName: 'Ideas & Chickery Tech Conference',
    description: 'Get from science - Exploring the intersection of science, technology, and innovative ideas.',
    dateTime: '2024-03-20T09:00:00Z',
    location: 'San Francisco, CA',
    organizerAddress: '0x3456789012345678901234567890123456789012',
    ticketPrice: '0.08',
    maxTickets: 200,
    currentTickets: 89,
    category: 'Tech',
    image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400',
    tokenContractAddress: '0xcdef1234567890abcdef1234567890abcdef1234',
  },
  {
    eventId: '4',
    eventName: 'Bakes in Lorinda',
    description: 'Base disciples gathering for baking workshops and community discussions.',
    dateTime: '2024-03-22T14:00:00Z',
    location: 'New York, NY',
    organizerAddress: '0x4567890123456789012345678901234567890123',
    ticketPrice: '0.04',
    maxTickets: 75,
    currentTickets: 67,
    category: 'Food',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400',
    tokenContractAddress: '0xdef1234567890abcdef1234567890abcdef12345',
  },
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const search = searchParams.get('search');

    let filteredEvents = mockEvents;

    if (category && category !== 'All') {
      filteredEvents = filteredEvents.filter(event => event.category === category);
    }

    if (search) {
      const searchLower = search.toLowerCase();
      filteredEvents = filteredEvents.filter(event =>
        event.eventName.toLowerCase().includes(searchLower) ||
        event.description.toLowerCase().includes(searchLower) ||
        event.location.toLowerCase().includes(searchLower)
      );
    }

    return NextResponse.json({
      success: true,
      data: filteredEvents,
    });
  } catch (error) {
    console.error('Error fetching events:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch events' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { eventName, description, dateTime, location, ticketPrice, maxTickets, category } = body;

    // In production, validate and save to database
    const newEvent = {
      eventId: Date.now().toString(),
      eventName,
      description,
      dateTime,
      location,
      organizerAddress: '0x' + Math.random().toString(16).substr(2, 40), // Mock address
      ticketPrice,
      maxTickets,
      currentTickets: 0,
      category,
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400', // Default image
      tokenContractAddress: '0x' + Math.random().toString(16).substr(2, 40), // Mock contract
    };

    mockEvents.push(newEvent);

    return NextResponse.json({
      success: true,
      data: newEvent,
    });
  } catch (error) {
    console.error('Error creating event:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create event' },
      { status: 500 }
    );
  }
}

