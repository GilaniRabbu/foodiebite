/* eslint-disable */
"use client";

import { Calendar, Clock, CheckCircle2, XCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useGetBookingsByUserIdQuery } from "@/redux/api/bookingApi";
import Loader from "@/components/shared/Loader";

type Props = {
  userId: string;
};

const BookingSummary = ({ userId }: Props) => {
  const { data, isLoading } = useGetBookingsByUserIdQuery({
    userId,
    page: 1,
    limit: 100,
  });

  if (isLoading) return <Loader />;

  const bookings = data?.data || [];

  const total = bookings.length;
  const confirmed = bookings.filter(
    (b: any) => b.status === "CONFIRMED"
  ).length;
  const pending = bookings.filter((b: any) => b.status === "PENDING").length;
  const canceled = bookings.filter((b: any) => b.status === "CANCELLED").length;

  const summaryCards = [
    {
      title: "Total Bookings",
      value: total,
      icon: Calendar,
      iconBg: "bg-crust-soft",
      iconColor: "text-ink",
    },
    {
      title: "Confirmed Bookings",
      value: confirmed,
      icon: CheckCircle2,
      iconBg: "bg-[#dde9dc]",
      iconColor: "text-pantry",
    },
    {
      title: "Pending Bookings",
      value: pending,
      icon: Clock,
      iconBg: "bg-[#fbe9b8]",
      iconColor: "text-[#8a5f00]",
    },
    {
      title: "Canceled Bookings",
      value: canceled,
      icon: XCircle,
      iconBg: "bg-[#f6d9dd]",
      iconColor: "text-jam-deep",
    },
  ];

  return (
    <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
      {summaryCards.map((card, index) => {
        const Icon = card.icon;
        return (
          <Card key={index} className="gap-0 py-0" data-reveal="up" data-reveal-delay={index * 90}>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className={`rounded-md border border-crust p-3 ${card.iconBg}`}>
                  <Icon className={`w-6 h-6 ${card.iconColor}`} />
                </div>
                <div>
                  <p className="font-display text-3xl leading-none text-ink">
                    {card.value}
                  </p>
                  <p className="mt-1 text-sm font-medium text-ink-soft">{card.title}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default BookingSummary;
