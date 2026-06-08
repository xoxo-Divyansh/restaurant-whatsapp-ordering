import { SectionHeading } from "@/components/sections/section-heading";

const dishes = [
  {
    name: "Veg Burger",
    description: "Fresh bun, crunchy patty, house sauce.",
    price: "₹80",
  },
  {
    name: "Paneer Tikka Roll",
    description: "Smoky paneer, onions, mint chutney.",
    price: "₹140",
  },
  {
    name: "Cold Coffee",
    description: "Chilled cafe-style coffee placeholder.",
    price: "₹90",
  },
];

export function PopularDishesPreview() {
  return (
    <section className="px-5 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          description="Static dish cards for this sprint. Real menu data rendering arrives in Phase 3."
          eyebrow="Popular picks"
          title="Customer favourites preview"
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {dishes.map((dish) => (
            <article
              className="rounded-3xl border border-orange-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-950/10"
              key={dish.name}
            >
              <div className="flex aspect-[4/3] items-center justify-center rounded-2xl bg-gradient-to-br from-orange-100 to-amber-100 text-5xl">
                🍽️
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-stone-950">
                    {dish.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-stone-600">
                    {dish.description}
                  </p>
                </div>
                <span className="rounded-full bg-orange-50 px-3 py-1 text-sm font-bold text-orange-700">
                  {dish.price}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

