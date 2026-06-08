export type OpeningHours = {
  day: string;
  open: string;
  close: string;
  closed?: boolean;
};

export type SocialLinks = {
  instagram?: string;
  facebook?: string;
  youtube?: string;
  website?: string;
};

export type Restaurant = {
  name: string;
  tagline: string;
  description: string;
  phone: string;
  whatsappNumber: string;
  address: string;
  city: string;
  googleMapUrl: string;
  openingHours: OpeningHours[];
  socialLinks?: SocialLinks;
  logo?: string;
  brandColors?: {
    primary: string;
    secondary: string;
    accent?: string;
  };
};

