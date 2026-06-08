import Link from "next/link";
import type { Restaurant } from "@/types/restaurant";

type SiteFooterProps = {
  restaurant: Restaurant;
};

export function SiteFooter({ restaurant }: SiteFooterProps) {
  return (
    <footer className="border-t border-orange-100 bg-stone-950 text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="text-lg font-bold">{restaurant.name}</p>
          <p className="mt-3 max-w-md text-sm leading-6 text-stone-300">
            A static Growth Variant layout foundation for local restaurants,
            cafes, and cloud kitchens.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold text-orange-200">Explore</p>
          <div className="mt-3 flex flex-col gap-2 text-sm text-stone-300">
            <Link className="hover:text-white" href="/">
              Home
            </Link>
            <Link className="hover:text-white" href="/menu">
              Menu
            </Link>
            <Link className="hover:text-white" href="/contact">
              Contact
            </Link>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-orange-200">Visit</p>
          <p className="mt-3 text-sm leading-6 text-stone-300">
            {restaurant.address}
            <br />
            {restaurant.city}
          </p>
        </div>
      </div>
    </footer>
  );
}

