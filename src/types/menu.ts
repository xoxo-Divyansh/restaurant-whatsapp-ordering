export type FoodType = "veg" | "non-veg" | "egg" | "other";

export type MenuCategory = {
  id: string;
  name: string;
  slug: string;
  description?: string;
  displayOrder: number;
  active: boolean;
};

export type MenuItem = {
  id: string;
  name: string;
  slug: string;
  category: string;
  price: number;
  type: FoodType;
  description: string;
  image?: string;
  available: boolean;
  popular: boolean;
  spiceLevel?: "mild" | "medium" | "hot";
  tags?: string[];
};

