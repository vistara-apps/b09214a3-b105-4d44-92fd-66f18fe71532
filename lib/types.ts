export interface User {
  walletAddress: string;
  preferences: string[];
  pastAttendance: string[];
  communitySubscriptions: string[];
}

export interface Event {
  eventId: string;
  eventName: string;
  description: string;
  dateTime: string;
  location: string;
  organizerAddress: string;
  ticketPrice: string;
  maxTickets: number;
  tokenContractAddress?: string;
  image?: string;
}

export interface Ticket {
  ticketId: string;
  eventId: string;
  ownerAddress: string;
  issuanceTimestamp: number;
  isValid: boolean;
}

export interface Community {
  communityId: string;
  communityName: string;
  description: string;
  topic: string;
  members: number;
}
