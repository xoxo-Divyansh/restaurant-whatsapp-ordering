import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { restaurant } from "@/data/restaurant";

export default function ContactPage() {
  return (
    <>
      <SiteHeader restaurant={restaurant} />
      <main>
        <section className="bg-[linear-gradient(135deg,#fff7ed,#fffdf8)] px-5 py-16">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-700">
              Contact placeholder
            </p>
            <h1 className="mt-4 text-5xl font-black tracking-tight text-stone-950">
              Contact
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-700">
              Restaurant contact and map section will be implemented with real
              details in a later phase. This sprint creates the static layout.
            </p>
          </div>
        </section>

        <section className="px-5 py-14">
          <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="space-y-6">
              <article className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm">
                <h2 className="text-2xl font-bold text-stone-950">
                  Restaurant address
                </h2>
                <p className="mt-4 leading-7 text-stone-600">
                  {restaurant.address}
                  <br />
                  {restaurant.city}
                </p>
              </article>

              <article className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm">
                <h2 className="text-2xl font-bold text-stone-950">
                  Opening hours
                </h2>
                <div className="mt-5 space-y-3">
                  {restaurant.openingHours.slice(0, 4).map((hours) => (
                    <div
                      className="flex items-center justify-between gap-4 text-sm"
                      key={hours.day}
                    >
                      <span className="font-semibold text-stone-800">
                        {hours.day}
                      </span>
                      <span className="text-stone-600">
                        {hours.open} - {hours.close}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-sm text-stone-500">
                  Full opening-hours formatting comes later.
                </p>
              </article>
            </div>

            <div className="space-y-6">
              <article className="rounded-3xl bg-stone-950 p-6 text-white shadow-xl shadow-stone-950/10">
                <h2 className="text-2xl font-bold">
                  WhatsApp/contact CTA placeholder
                </h2>
                <p className="mt-4 leading-7 text-stone-300">
                  Contact buttons are present as static layout elements only.
                  WhatsApp enquiry generation will be implemented in Phase 6.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <span className="rounded-full bg-orange-600 px-5 py-3 text-center text-sm font-bold text-white">
                    WhatsApp CTA placeholder
                  </span>
                  <span className="rounded-full border border-white/20 px-5 py-3 text-center text-sm font-bold text-white">
                    {restaurant.phone}
                  </span>
                </div>
              </article>

              <article className="flex min-h-80 items-center justify-center rounded-3xl border border-dashed border-orange-300 bg-orange-50 p-6 text-center">
                <div>
                  <p className="text-5xl">🗺️</p>
                  <h2 className="mt-4 text-2xl font-bold text-stone-950">
                    Google Map placeholder
                  </h2>
                  <p className="mt-3 max-w-md text-sm leading-6 text-stone-600">
                    Actual Google Map embed is intentionally not integrated in
                    this sprint.
                  </p>
                  <Link
                    className="mt-6 inline-flex rounded-full bg-orange-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-700"
                    href="/"
                  >
                    Back to homepage
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter restaurant={restaurant} />
    </>
  );
}
