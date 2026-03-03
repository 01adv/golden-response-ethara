export interface TicketTier {
  id: string;
  name: string;
  price: number;
  description: string;
}

export interface Conference {
  id: string;
  title: string;
  tagline: string;
  description: string;
  location: string;
  date: string; // ISO date string
  tags: string[];
  agenda: string[];
  ticketTiers: TicketTier[];
}

