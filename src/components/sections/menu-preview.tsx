import Link from "next/link";
import { SectionHeading } from "@/components/sections/section-heading";

const categories = ["Starters", "Main Course", "Beverages", "Combos"];

export function MenuPreview() {
  return (
    <section className="bg-white px-5 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          description="A clean menu preview area for future category-wise rendering, search, and filters."
          eyebrow="Menu structure"
          title="Browse by category soon"
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <div
              className="rounded-3xl border border-stone-200 bg-[#fffdf8] p-6"
              key={category}
            >
              <p className="text-xl font-bold text-stone-950">{category}</p>
              <p className="mt-3 text-sm leading-6 text-stone-600">
                Static placeholder for Phase 2. Menu items will be connected in
                Phase 3.
              </p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            className="inline-flex rounded-full bg-stone-950 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-700"
            href="/menu"
          >
            Open menu page
          </Link>
        </div>
      </div>
    </section>
  );
}

