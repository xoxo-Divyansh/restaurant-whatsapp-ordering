import type { Restaurant } from "@/types/restaurant";

export const restaurant: Restaurant = {
  name: "Zaika Junction",
  tagline: "Fresh local favourites, ordered through WhatsApp.",
  description:
    "A demo restaurant profile for the Growth Variant MVP foundation.",
  phone: "+91 98765 43210",
  whatsappNumber: "919876543210",
  address: "123 Food Street, Market Road",
  city: "Demo City",
  googleMapUrl: "https://maps.google.com",
  openingHours: [
    { day: "Monday", open: "10:00 AM", close: "10:00 PM" },
    { day: "Tuesday", open: "10:00 AM", close: "10:00 PM" },
    { day: "Wednesday", open: "10:00 AM", close: "10:00 PM" },
    { day: "Thursday", open: "10:00 AM", close: "10:00 PM" },
    { day: "Friday", open: "10:00 AM", close: "11:00 PM" },
    { day: "Saturday", open: "10:00 AM", close: "11:00 PM" },
    { day: "Sunday", open: "11:00 AM", close: "10:00 PM" },
  ],
  socialLinks: {
    instagram: "https://instagram.com/zaikajunction",
    facebook: "https://facebook.com/zaikajunction",
  },
};

