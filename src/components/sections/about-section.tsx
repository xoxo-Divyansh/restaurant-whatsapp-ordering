const reasons = [
  "Mobile-first browsing for local customers",
  "Clear menu structure for future ordering flow",
  "Professional layout suitable for small food brands",
];

export function AboutSection() {
  return (
    <section className="bg-white px-5 py-16">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-700">
            Why choose us
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-950 sm:text-4xl">
            Built for restaurants that want direct customer enquiries.
          </h2>
          <p className="mt-5 text-base leading-7 text-stone-600">
            This layout keeps the business story simple: show the restaurant,
            preview the menu, highlight offers, and guide customers toward
            contact before the interactive ordering phases begin.
          </p>
        </div>
        <div className="grid gap-4">
          {reasons.map((reason, index) => (
            <div
              className="flex gap-4 rounded-3xl border border-orange-100 bg-[#fffdf8] p-5"
              key={reason}
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-orange-100 font-black text-orange-700">
                {index + 1}
              </span>
              <p className="font-semibold leading-7 text-stone-800">{reason}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

