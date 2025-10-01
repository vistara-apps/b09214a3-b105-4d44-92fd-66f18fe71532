import { NextRequest, NextResponse } from 'next/server';

// Mock data - in production, this would come from a database
const mockTickets = [
  {
    ticketId: 'TKT-001234',
    eventId: '1',
    ownerAddress: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
    issuanceTimestamp: Date.now() - 86400000, // 1 day ago
    isValid: true,
    eventName: 'Mortech & Utensils',
    date: 'Mar 15, 2024',
    location: 'Tokyo, Japan',
  },
  {
    ticketId: 'TKT-001235',
    eventId: '2',
    ownerAddress: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
    issuanceTimestamp: Date.now() - 172800000, // 2 days ago
    isValid: true,
    eventName: 'Cactus, Owl & Dinner in the Country',
    date: 'Mar 18, 2024',
    location: 'Austin, TX',
  },
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const ownerAddress = searchParams.get('ownerAddress');

    if (!ownerAddress) {
      return NextResponse.json(
        { success: false, error: 'ownerAddress parameter required' },
        { status: 400 }
      );
    }

    const userTickets = mockTickets.filter(ticket => ticket.ownerAddress === ownerAddress);

    return NextResponse.json({
      success: true,
      data: userTickets,
    });
  } catch (error) {
    console.error('Error fetching tickets:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch tickets' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { eventId, ownerAddress, eventName, date, location } = body;

    if (!eventId || !ownerAddress) {
      return NextResponse.json(
        { success: false, error: 'eventId and ownerAddress are required' },
        { status: 400 }
      );
    }

    // In production, this would:
    // 1. Check if tickets are available
    // 2. Process blockchain transaction
    // 3. Mint NFT ticket
    // 4. Save to database

    const ticketId = `TKT-${Date.now().toString().slice(-6)}`;

    const newTicket = {
      ticketId,
      eventId,
      ownerAddress,
      issuanceTimestamp: Date.now(),
      isValid: true,
      eventName,
      date,
      location,
    };

    mockTickets.push(newTicket);

    return NextResponse.json({
      success: true,
      data: newTicket,
      message: 'Ticket purchased successfully',
    });
  } catch (error) {
    console.error('Error purchasing ticket:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to purchase ticket' },
      { status: 500 }
    );
  }
}

// Validate ticket for entry
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { ticketId } = body;

    if (!ticketId) {
      return NextResponse.json(
        { success: false, error: 'ticketId is required' },
        { status: 400 }
      );
    }

    const ticket = mockTickets.find(t => t.ticketId === ticketId);

    if (!ticket) {
      return NextResponse.json(
        { success: false, error: 'Ticket not found' },
        { status: 404 }
      );
    }

    // In production, validate on-chain
    const isValid = ticket.isValid && (Date.now() - ticket.issuanceTimestamp) < (30 * 24 * 60 * 60 * 1000); // 30 days validity

    return NextResponse.json({
      success: true,
      data: {
        ticketId,
        isValid,
        eventName: ticket.eventName,
        ownerAddress: ticket.ownerAddress,
      },
    });
  } catch (error) {
    console.error('Error validating ticket:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to validate ticket' },
      { status: 500 }
    );
  }
}

