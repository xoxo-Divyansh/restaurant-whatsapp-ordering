import Link from "next/link";
import type { Restaurant } from "@/types/restaurant";

type HeroSectionProps = {
  restaurant: Restaurant;
};

export function HeroSection({ restaurant }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,#fed7aa,transparent_34%),linear-gradient(135deg,#fff7ed,#fffdf8_48%,#fef3c7)]">
      <div className="mx-auto grid min-h-[calc(100vh-73px)] max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1.05fr_0.95fr] lg:py-20">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-700">
            Local restaurant website system
          </p>
          <h1 className="mt-5 max-w-3xl text-5xl font-black tracking-tight text-stone-950 sm:text-6xl lg:text-7xl">
            {restaurant.name} ordering experience, ready for Growth MVP.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-700">
            {restaurant.tagline} This static layout sets up the restaurant
            homepage structure before menu rendering, cart, and WhatsApp order
            enquiry logic are added in later phases.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              className="rounded-full bg-orange-600 px-6 py-3 text-center text-sm font-bold text-white shadow-lg shadow-orange-600/20 transition hover:bg-orange-700"
              href="/menu"
            >
              Preview menu
            </Link>
            <Link
              className="rounded-full border border-stone-300 bg-white/70 px-6 py-3 text-center text-sm font-bold text-stone-900 transition hover:border-orange-300 hover:text-orange-700"
              href="/contact"
            >
              View contact
            </Link>
          </div>
        </div>

        <div className="rounded-[2rem] border border-orange-100 bg-white/80 p-4 shadow-2xl shadow-orange-950/10">
          <div className="rounded-[1.5rem] bg-stone-950 p-5 text-white">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-orange-500 px-3 py-1 text-xs font-bold">
                Static preview
              </span>
              <span className="text-sm text-orange-100">Open today</span>
            </div>
            <div className="mt-8 grid gap-4">
              {["Tandoori Platter", "Paneer Wrap", "Cold Coffee"].map(
                (item, index) => (
                  <div
                    className="flex items-center justify-between rounded-2xl bg-white/10 p-4"
                    key={item}
                  >
                    <div>
                      <p className="font-semibold">{item}</p>
                      <p className="text-sm text-stone-300">
                        Popular dish placeholder
                      </p>
                    </div>
                    <span className="text-lg font-black text-orange-200">
                      0{index + 1}
                    </span>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

