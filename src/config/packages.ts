export type PackageKey = "starter" | "growth" | "premium";

export type PackageConfig = {
  key: PackageKey;
  label: string;
  features: {
    cart: boolean;
    admin: boolean;
    search: boolean;
    offers: boolean;
    itemLevelWhatsApp: boolean;
    customerDetails: boolean;
    enquiryStorage: boolean;
    analytics: boolean;
  };
};

export const packages: Record<PackageKey, PackageConfig> = {
  starter: {
    key: "starter",
    label: "Starter Variant",
    features: {
      cart: false,
      admin: false,
      search: false,
      offers: true,
      itemLevelWhatsApp: true,
      customerDetails: false,
      enquiryStorage: false,
      analytics: false,
    },
  },
  growth: {
    key: "growth",
    label: "Growth Variant",
    features: {
      cart: true,
      admin: false,
      search: true,
      offers: true,
      itemLevelWhatsApp: false,
      customerDetails: true,
      enquiryStorage: false,
      analytics: false,
    },
  },
  premium: {
    key: "premium",
    label: "Premium Variant",
    features: {
      cart: true,
      admin: true,
      search: true,
      offers: true,
      itemLevelWhatsApp: false,
      customerDetails: true,
      enquiryStorage: true,
      analytics: true,
    },
  },
};

export const activePackage = packages.growth;

