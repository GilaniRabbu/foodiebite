import CountUp from "../common/CountUp";

export default function StatsSection() {
  const stats = [
    {
      number: "2k",
      label: "Our Daily Order",
    },
    {
      number: "18",
      label: "Specialist Chef",
    },
    {
      number: "126",
      label: "Our Menu & Dish",
    },
    {
      number: "80",
      label: "Our Members",
    },
  ];

  return (
    <div className="mt-20 bg-ink">
      <div className="gingham-ink h-2" aria-hidden="true" />
      <div className="container mx-auto grid grid-cols-2 gap-y-12 px-5 py-16 sm:px-8 md:grid-cols-4 md:divide-x md:divide-flour/15">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="flex flex-col items-center px-4 text-center"
            data-reveal="up"
            data-reveal-delay={index * 120}
          >
            <div className="mb-2 font-display text-5xl text-butter md:text-6xl">
              <CountUp value={stat.number} />
            </div>
            <div className="text-sm font-semibold tracking-wide text-flour/85">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
      <div className="gingham-ink h-2" aria-hidden="true" />
    </div>
  );
}
