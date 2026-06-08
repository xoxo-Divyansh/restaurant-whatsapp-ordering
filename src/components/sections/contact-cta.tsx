import Link from "next/link";
import type { Restaurant } from "@/types/restaurant";

type ContactCtaProps = {
  restaurant: Restaurant;
};

export function ContactCta({ restaurant }: ContactCtaProps) {
  return (
    <section className="px-5 py-16">
      <div className="mx-auto grid max-w-6xl gap-6 rounded-[2rem] border border-orange-100 bg-white p-6 shadow-xl shadow-orange-950/5 md:grid-cols-[1fr_0.85fr] md:p-10">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-700">
            Visit or call
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-950">
            Ready for the contact and location section.
          </h2>
          <p className="mt-4 text-base leading-7 text-stone-600">
            {restaurant.address}, {restaurant.city}. Real map integration and
            WhatsApp enquiry behavior will be handled in later phases.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              className="rounded-full bg-orange-600 px-6 py-3 text-center text-sm font-bold text-white transition hover:bg-orange-700"
              href="/contact"
            >
              Open contact page
            </Link>
            <span className="rounded-full border border-stone-300 px-6 py-3 text-center text-sm font-bold text-stone-800">
              {restaurant.phone}
            </span>
          </div>
        </div>
        <div className="flex min-h-56 items-center justify-center rounded-3xl bg-gradient-to-br from-stone-900 to-stone-700 p-6 text-center text-white">
          <div>
            <p className="text-4xl">📍</p>
            <p className="mt-4 text-lg font-bold">Map placeholder</p>
            <p className="mt-2 text-sm text-stone-300">
              Google Map embed comes later.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

