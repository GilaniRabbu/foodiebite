/* eslint-disable */
"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, DollarSign, Users, Utensils } from "lucide-react";
import { useGetAllBookingsQuery } from "@/redux/api/bookingApi";
import Loader from "@/components/shared/Loader";
import MealTypePieChart from "./MealTypePieChart";
import MealTypeCostPieChart from "./MealTypeCostPieChart";

export default function AdminOverview() {
  const { data, isLoading, isError } = useGetAllBookingsQuery({
    page: 1,
    limit: 1000, // large enough to include all
  });

  if (isLoading) return <Loader />;
  if (isError || !data?.data)
    return <p className="text-jam-deep">Failed to load stats</p>;

  const bookings = data.data;

  const totalBookings = bookings.length;
  const totalRevenue = bookings.reduce(
    (sum: any, b: any) => sum + Number(b.total || 0),
    0
  );
  const totalUsers = new Set(bookings.map((b: any) => b.email)).size;
  const totalMealsOrdered = bookings.reduce(
    (sum: any, b: any) => sum + (b.mealIds?.length || 0),
    0
  );

  const stats = [
    {
      label: "Total Bookings",
      value: totalBookings,
      icon: Calendar,
      color: "text-pantry",
      description: "All customer reservations",
    },
    {
      label: "Total Revenue",
      value: `$${totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      color: "text-jam",
      description: "Revenue from orders",
    },
    {
      label: "Total Meals Dist.",
      value: totalMealsOrdered,
      icon: Utensils,
      color: "text-ink",
      description: "All meals across bookings",
    },
    {
      label: "Total Customers",
      value: totalUsers,
      icon: Users,
      color: "text-[#7a5230]",
      description: "Unique customers served",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="page-title" data-reveal="up">Admin Dashboard</h1>
        <p className="page-sub" data-reveal="up" data-reveal-delay="80">
          Here&apos;s a snapshot of the restaurant&apos;s performance.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card
              key={index}
              className="relative gap-0 overflow-hidden border-t-4 border-t-butter py-5"
              data-reveal="up"
              data-reveal-delay={index * 90}
            >
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="th-small mb-2">{stat.label}</p>
                    <p className="font-display text-4xl leading-none text-ink">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-xs text-ink-soft">
                      {stat.description}
                    </p>
                  </div>
                  <div className={`rounded-md border border-crust bg-crust-soft p-3 ${stat.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
      <div className="pt-5 pb-10 grid gap-4 grid-cols-1 md:grid-cols-2">
        <Card className="relative overflow-hidden" data-reveal="up" data-reveal-delay="150">
          <CardContent>
            <MealTypePieChart />
          </CardContent>
        </Card>
        <Card className="relative overflow-hidden" data-reveal="up" data-reveal-delay="300">
          <CardContent>
            <MealTypeCostPieChart />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
