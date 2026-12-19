import Image from "next/image";
import ContainerWrapper from "@/components/common/ContainerWrapper";
import CountUp from "@/components/common/CountUp";

interface StatItemProps {
  label: string;
  value: string;
  color: string;
  delay?: number;
}

const StatItem = ({ label, value, color, delay = 0 }: StatItemProps) => (
  <div
    className="border-l-4 border-butter pl-5"
    data-reveal="up"
    data-reveal-delay={delay}
  >
    <div className={`mb-1 font-display text-5xl ${color}`}>
      <CountUp value={value} />
    </div>
    <div className="text-sm font-semibold text-ink-soft">{label}</div>
  </div>
);

export default function Facts() {
  const stats = [
    {
      label: "Satisfied Clients",
      value: "250+",
      color: "text-jam",
    },
    {
      label: "Food Categories",
      value: "145+",
      color: "text-pantry",
    },
    {
      label: "Award Win",
      value: "25+",
      color: "text-ink",
    },
  ];

  return (
    <section className="border-y border-crust py-20 bg-crust-soft lg:py-24">
      <ContainerWrapper>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image Section */}
          <div className="relative" data-reveal="left">
            <div className="relative w-full max-w-md mx-auto">
              {/* Decorative dots */}
              <div className="absolute -top-4 -right-4 w-20 h-20 opacity-30">
                <div className="grid grid-cols-4 gap-2">
                  {[...Array(16)].map((_, i) => (
                    <div key={i} className="h-2 w-2 rounded-full bg-jam"></div>
                  ))}
                </div>
              </div>

              {/* Main image */}
              <div className="relative rounded-md bg-paper p-3 shadow-[8px_8px_0_var(--jam)]">
                <div className="relative aspect-square overflow-hidden rounded-sm bg-crust-soft">
                  <Image
                    src="/menu-img-1.jpg"
                    alt="Chef holding a delicious burger"
                    className="object-cover"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    priority
                  />
                </div>
              </div>

              {/* Decorative dots bottom left */}
              <div className="absolute -bottom-6 -left-6 w-16 h-16 opacity-30">
                <div className="grid grid-cols-3 gap-2">
                  {[...Array(9)].map((_, i) => (
                    <div key={i} className="h-2 w-2 rounded-full bg-jam"></div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="space-y-8">
            {/* Main heading */}
            <div>
              <h2
                className="text-4xl leading-[1.1] text-ink lg:text-5xl"
                data-reveal="up"
                data-reveal-delay="100"
              >
                We provide more than a{" "}
                <span
                  className="marker"
                  data-reveal="marker"
                  data-reveal-delay="800"
                >
                  variety of services.
                </span>
              </h2>
            </div>

            {/* Description */}
            <p
              className="text-lg leading-relaxed text-ink-soft"
              data-reveal="up"
              data-reveal-delay="220"
            >
              This type of restaurant typically serves food and beverages, along
              with light refreshments such as baked goods or snacks.
            </p>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-8 py-4 sm:grid-cols-3">
              {stats.map((stat, index) => (
                <StatItem
                  key={index}
                  label={stat.label}
                  value={stat.value}
                  color={stat.color}
                  delay={index * 120}
                />
              ))}
            </div>
          </div>
        </div>
      </ContainerWrapper>
    </section>
  );
}
