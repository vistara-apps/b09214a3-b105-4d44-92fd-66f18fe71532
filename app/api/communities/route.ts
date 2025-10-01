import { NextRequest, NextResponse } from 'next/server';

// Mock data - in production, this would come from a database
const mockCommunities = [
  {
    communityId: '1',
    communityName: 'Web3 Builders',
    description: 'Building the decentralized future together. Join fellow developers, entrepreneurs, and innovators shaping the next generation of web3 applications.',
    topic: 'Technology',
    members: 1234,
    trending: true,
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400',
  },
  {
    communityId: '2',
    communityName: 'NFT Collectors',
    description: 'Discover and discuss digital art. Connect with collectors, artists, and enthusiasts in the vibrant NFT community.',
    topic: 'Art',
    members: 856,
    trending: false,
    image: 'https://images.unsplash.com/photo-1640340434855-6084b1f4901c?w=400',
  },
  {
    communityId: '3',
    communityName: 'DeFi Enthusiasts',
    description: 'Exploring decentralized finance. Learn about yield farming, liquidity provision, and the future of money.',
    topic: 'Finance',
    members: 2341,
    trending: true,
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400',
  },
  {
    communityId: '4',
    communityName: 'Local Foodies',
    description: 'Food lovers unite! Share recipes, discover local restaurants, and organize food-related events in your area.',
    topic: 'Food',
    members: 567,
    trending: false,
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400',
  },
  {
    communityId: '5',
    communityName: 'Music Makers',
    description: 'For musicians, producers, and music enthusiasts. Share tracks, collaborate, and discover live music events.',
    topic: 'Music',
    members: 892,
    trending: true,
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400',
  },
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const topic = searchParams.get('topic');
    const search = searchParams.get('search');

    let filteredCommunities = mockCommunities;

    if (topic) {
      filteredCommunities = filteredCommunities.filter(community => community.topic === topic);
    }

    if (search) {
      const searchLower = search.toLowerCase();
      filteredCommunities = filteredCommunities.filter(community =>
        community.communityName.toLowerCase().includes(searchLower) ||
        community.description.toLowerCase().includes(searchLower) ||
        community.topic.toLowerCase().includes(searchLower)
      );
    }

    return NextResponse.json({
      success: true,
      data: filteredCommunities,
    });
  } catch (error) {
    console.error('Error fetching communities:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch communities' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { communityId, userAddress } = body;

    if (!communityId || !userAddress) {
      return NextResponse.json(
        { success: false, error: 'communityId and userAddress are required' },
        { status: 400 }
      );
    }

    const community = mockCommunities.find(c => c.communityId === communityId);

    if (!community) {
      return NextResponse.json(
        { success: false, error: 'Community not found' },
        { status: 404 }
      );
    }

    // In production, this would:
    // 1. Check if user is already a member
    // 2. Process micro-transaction if required
    // 3. Add user to community in database

    community.members += 1;

    return NextResponse.json({
      success: true,
      data: {
        communityId,
        userAddress,
        joinedAt: new Date().toISOString(),
        message: `Successfully joined ${community.communityName}`,
      },
    });
  } catch (error) {
    console.error('Error joining community:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to join community' },
      { status: 500 }
    );
  }
}

