import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { restaurant } from "@/data/restaurant";

const categoryPreview = ["Starters", "Main Course", "Beverages", "Combos"];

export default function MenuPage() {
  return (
    <>
      <SiteHeader restaurant={restaurant} />
      <main>
        <section className="bg-[linear-gradient(135deg,#fff7ed,#fffdf8)] px-5 py-16">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-700">
              Static menu placeholder
            </p>
            <h1 className="mt-4 text-5xl font-black tracking-tight text-stone-950">
              Menu
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-700">
              Category-wise menu rendering will be implemented in the next
              phase. This page currently defines the layout space only.
            </p>
          </div>
        </section>

        <section className="px-5 py-14">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {categoryPreview.map((category) => (
                <article
                  className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm"
                  key={category}
                >
                  <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-orange-100 text-2xl">
                    🍲
                  </div>
                  <h2 className="text-xl font-bold text-stone-950">
                    {category}
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-stone-600">
                    Static category preview. Food item cards will connect to
                    structured menu data in Phase 3.
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-10 rounded-3xl border border-dashed border-orange-300 bg-orange-50 p-6 text-center">
              <p className="text-base font-semibold text-stone-900">
                Full menu rendering will be implemented in the next phase.
              </p>
              <p className="mt-2 text-sm text-stone-600">
                Search, filters, cart, and WhatsApp checkout are intentionally
                not active in this sprint.
              </p>
              <Link
                className="mt-5 inline-flex rounded-full bg-stone-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-700"
                href="/"
              >
                Back to homepage
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter restaurant={restaurant} />
    </>
  );
}
