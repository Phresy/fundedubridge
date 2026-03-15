// components/Impact.tsx
export default function Impact() {
  const stats = [
    { label: "Laptops Delivered", value: "2,480" },
    { label: "Active Universities", value: "112" },
    { label: "Total Grants Issued", value: "$1.2M" },
  ];

  return (
    <section className="bg-bridge-navy py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {stats.map((stat, i) => (
            <div key={i} className="border-l border-white/20 pl-8">
              <p className="font-serif text-5xl font-light md:text-7xl">{stat.value}</p>
              <p className="mt-4 text-sm font-semibold tracking-widest uppercase text-bridge-emerald">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}