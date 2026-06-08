import Link from "next/link";
import type { Restaurant } from "@/types/restaurant";

type SiteHeaderProps = {
  restaurant: Restaurant;
};

const navItems = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({ restaurant }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-orange-100/80 bg-[#fffdf8]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link className="flex items-center gap-3" href="/">
          <span className="flex size-10 items-center justify-center rounded-full bg-orange-600 text-base font-bold text-white shadow-sm">
            ZJ
          </span>
          <span>
            <span className="block text-base font-bold tracking-tight text-stone-950">
              {restaurant.name}
            </span>
            <span className="hidden text-xs text-stone-500 sm:block">
              Growth Variant MVP
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-stone-700 md:flex">
          {navItems.map((item) => (
            <Link className="transition hover:text-orange-700" href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          className="rounded-full bg-stone-950 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-700"
          href="/contact"
        >
          Contact us
        </Link>
      </div>
    </header>
  );
}

