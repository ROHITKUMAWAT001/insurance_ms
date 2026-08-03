const STATS = [
  { label: "Policies managed", value: "12,480+", suffix: "" },
  { label: "Claims processed", value: "8,760+", suffix: "" },
  { label: "Customers served", value: "15,230+", suffix: "" },
  { label: "Avg. claim turnaround", value: "3", suffix: " days" },
];

export function Stats() {
  return (
    <section className="bg-navy py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
        {STATS.map((s) => (
          <div key={s.label} className="text-center">
            <p className="font-display text-4xl sm:text-5xl font-semibold text-cream mb-2">{s.value}{s.suffix}</p>
            <p className="text-sm text-cream/60 font-medium">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
