import { Award, Truck, Headphones } from "lucide-react";
import ContainerWrapper from "@/components/common/ContainerWrapper";

interface ServiceFeatureProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const ServiceFeature = ({ icon, title, description }: ServiceFeatureProps) => (
  <div className="paper-flat cutout h-full space-y-4 border-t-4 border-t-jam p-8 text-center">
    {/* Icon Container */}
    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-md border border-crust bg-butter/35">
      <div>{icon}</div>
    </div>
    {/* Title */}
    <h3 className="text-2xl uppercase tracking-wide text-ink">{title}</h3>
    {/* Description */}
    <p className="mx-auto max-w-xs leading-relaxed text-ink-soft">
      {description}
    </p>
  </div>
);

export default function HowItWorks() {
  const services = [
    {
      icon: <Award className="w-10 h-10 text-jam" />,
      title: "Premium Quality",
      description:
        "We live perfect dining experience where Experience quick and efficient",
    },
    {
      icon: <Truck className="w-10 h-10 text-jam" />,
      title: "Quickly Delivery",
      description:
        "We live perfect dining experience where Experience quick and efficient",
    },
    {
      icon: <Headphones className="w-10 h-10 text-jam" />,
      title: "24/7 Support",
      description:
        "We live perfect dining experience where Experience quick and efficient",
    },
  ];

  return (
    <section className="py-20 lg:py-24">
      <ContainerWrapper>
        {/* Header Section */}
        <div className="text-center mb-16 space-y-4" data-reveal="up">
          <h2 className="text-4xl text-ink lg:text-5xl">
            How We Deliver{" "}
            <span
              className="marker"
              data-reveal="marker"
              data-reveal-delay="700"
            >
              Exceptional Service
            </span>
          </h2>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-ink-soft">
            We are committed to delivering exceptional service through a
            combination of dedication, expertise, and a customer-centric
            approach.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="relative h-full"
              data-reveal="up"
              data-reveal-delay={index * 130}
            >
              <ServiceFeature
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            </div>
          ))}
        </div>

        {/* Additional Content */}
        <div className="mt-16 text-center" data-reveal="zoom">
          <p className="inline-block cursor-pointer rounded-md bg-butter px-6 py-3 font-semibold text-ink shadow-[4px_4px_0_var(--ink)]">
            Trusted by 10,000+ customers worldwide
          </p>
        </div>
      </ContainerWrapper>
    </section>
  );
}
