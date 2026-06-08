const offers = [
  "Lunch combo placeholder",
  "Cafe special placeholder",
  "Family meal placeholder",
];

export function OffersPreview() {
  return (
    <section className="px-5 py-16">
      <div className="mx-auto max-w-6xl rounded-[2rem] bg-orange-600 px-6 py-12 text-white shadow-xl shadow-orange-700/20 sm:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-100">
            Offers
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Seasonal deals preview
          </h2>
          <p className="mt-4 text-base leading-7 text-orange-50">
            Offers are static for now. Dynamic offer data and real menu links
            come in later phases.
          </p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {offers.map((offer) => (
            <div
              className="rounded-3xl border border-white/20 bg-white/15 p-5 backdrop-blur"
              key={offer}
            >
              <p className="text-lg font-bold">{offer}</p>
              <p className="mt-2 text-sm leading-6 text-orange-50">
                A polished card space for restaurant promos and combos.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
