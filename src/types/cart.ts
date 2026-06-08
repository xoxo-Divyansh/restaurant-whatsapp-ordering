export type CartItem = {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  total: number;
};

export type CustomerOrderDetails = {
  name: string;
  address: string;
  paymentMethod?: "cash" | "upi" | "card" | "other";
  note?: string;
};

