"use client";

import { Utensils, BellRing, Truck, Wine } from "lucide-react";
import ContainerWrapper from "../common/ContainerWrapper";

const services = [
    {
        icon: <Utensils className="h-7 w-7 text-jam" />,
        title: "Fine Dining",
        description: "Savor gourmet meals crafted by award-winning chefs in an upscale ambiance.",
    },
    {
        icon: <BellRing className="h-7 w-7 text-jam" />,
        title: "Table Reservation",
        description: "Easily book your table online to enjoy uninterrupted service.",
    },
    {
        icon: <Truck className="h-7 w-7 text-jam" />,
        title: "Express Delivery",
        description: "Hot and fresh meals delivered swiftly to your door.",
    },
    {
        icon: <Wine className="h-7 w-7 text-jam" />,
        title: "Curated Bar",
        description: "Exclusive wines and spirits selected to elevate your palate.",
    },
];

export default function OurServices() {
    return (
        <section className="bg-crust-soft py-20 lg:py-24">
            <ContainerWrapper>
                <div className="mb-14 grid items-end gap-6 lg:grid-cols-2 lg:gap-16">
                    <h2 className="text-4xl leading-tight text-ink sm:text-5xl" data-reveal="up">
                        Our Signature Services
                    </h2>
                    <p className="text-lg leading-relaxed text-ink-soft lg:pb-2" data-reveal="up" data-reveal-delay="120">
                        Experience culinary excellence and top-tier hospitality crafted just for you.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="cutout group rounded-lg border border-crust-deep/60 border-t-4 border-t-jam bg-paper p-7"
                            data-reveal="up"
                            data-reveal-delay={index * 110}
                        >
                            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-md border border-crust bg-butter/35">
                                {service.icon}
                            </div>
                            <h3 className="mb-2 font-display text-2xl text-ink">
                                {service.title}
                            </h3>
                            <p className="text-sm leading-relaxed text-ink-soft">{service.description}</p>
                        </div>
                    ))}
                </div>
            </ContainerWrapper>
        </section>
    );
}
