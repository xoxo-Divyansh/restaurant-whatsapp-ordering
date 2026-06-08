export type Offer = {
  id: string;
  title: string;
  description: string;
  price?: number;
  originalPrice?: number;
  image?: string;
  active: boolean;
  validUntil?: string;
  itemIds?: string[];
};

export const offers: Offer[] = [];

