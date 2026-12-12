import { MapPin, Clock, Calendar } from "lucide-react";

const infoData = [
  {
    icon: <MapPin className="h-6 w-6 text-butter" />,
    title: "Locate Us",
    description: "123 Main Street, Downtown",
  },
  {
    icon: <Clock className="h-6 w-6 text-butter" />,
    title: "Open Hours",
    description: "Monday - Sunday: 9:00 AM - 11:00 PM",
  },
  {
    icon: <Calendar className="h-6 w-6 text-butter" />,
    title: "Reservation",
    description: "Call us at +880 123-4567",
  },
];

export default function ServiceInfo() {
  return (
    <div className="mt-6 border-y-[1.5px] border-ink bg-butter py-12">
      <div className="container mx-auto flex flex-col justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:gap-0 lg:divide-x lg:divide-ink/25">
        {infoData.map((item, index) => (
          <div
            key={index}
            className="flex flex-1 items-center gap-5 lg:justify-center lg:px-6"
            data-reveal="up"
            data-reveal-delay={index * 120}
          >
            <div className="shrink-0">
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-ink shadow-[3px_3px_0_var(--jam)]">
                {item.icon}
              </div>
            </div>
            <div className="flex-1 lg:flex-none">
              <h3 className="font-display text-xl text-ink">{item.title}</h3>
              <p className="text-sm leading-relaxed text-ink/85">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
