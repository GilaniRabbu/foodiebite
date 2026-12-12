"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarDays, MapPin, Heart, TrendingUp, Mail, Phone } from "lucide-react";
import { useSelector } from "react-redux";
import { selectCurrentUser } from "@/redux/slice/authSlice";
import { useGetBookingsByUserIdQuery } from "@/redux/api/bookingApi";
import Loader from "@/components/shared/Loader";
import UserBookingChart from "./UserBookingChart";

export default function UserOverview() {
  const user = useSelector(selectCurrentUser);
  const userId = user?._id;

  const { data, isLoading, isError } = useGetBookingsByUserIdQuery(
    { userId: userId as string, page: 1, limit: 100 },
    { skip: !userId }
  );

  if (!userId) return null;
  if (isLoading) return <Loader />;

  // ✅ bookings for the logged in user
  const bookings = data?.data || [];

  const fullName =
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
    user?.email ||
    "Guest";
  const initials =
    `${user?.firstName?.[0] ?? ""}${user?.lastName?.[0] ?? ""}`.toUpperCase() ||
    fullName.charAt(0).toUpperCase();

  // ✅ Metrics calculation based on user bookings
  const totalBookings = bookings.length;
  const upcomingBookings = bookings.filter(
    (b) => b.status === "PENDING"
  ).length;
  const totalSpend = bookings.reduce(
    (acc, curr) => acc + Number(curr.total || 0),
    0
  );
  const canceled = bookings.filter((b) => b.status === "CANCELLED").length;

  const metrics = [
    {
      title: "Total Bookings",
      value: totalBookings,
      icon: CalendarDays,
    },
    {
      title: "Upcoming Bookings",
      value: upcomingBookings,
      icon: MapPin,
    },
    {
      title: "Total Spend",
      value: `$${totalSpend}`,
      icon: Heart,
    },
    {
      title: "Canceled Booking",
      value: canceled,
      icon: TrendingUp,
    },
  ];

  return (
    <div className="space-y-4">
      {/* Logged in user identity */}
      <Card className="gap-0 py-0" data-reveal="up">
        <CardContent className="flex flex-col gap-4 p-6 md:flex-row md:items-center">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-[1.5px] border-ink bg-butter">
            <span className="font-display text-xl text-ink">
              {initials}
            </span>
          </div>
          <div className="flex-1">
            <p className="font-display text-2xl text-ink">{fullName}</p>
            <p className="th-small mt-1 capitalize !tracking-wider">
              {user?.role ? `${user.role.toLowerCase()} account` : "account"}
            </p>
          </div>
          <div className="flex flex-col gap-2 text-sm text-ink-soft md:items-end">
            {user?.email && (
              <span className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-jam" />
                {user.email}
              </span>
            )}
            {user?.phone && (
              <span className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-jam" />
                {user.phone}
              </span>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, mi) => {
          const Icon = metric.icon;
          return (
            <Card
              key={metric.title}
              className="relative gap-3 overflow-hidden border-t-4 border-t-butter py-5"
              data-reveal="up"
              data-reveal-delay={mi * 90}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-0">
                <CardTitle className="!font-sans !text-[0.6875rem] !leading-none font-bold uppercase tracking-[0.1em] text-ink-soft">
                  {metric.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-jam" />
              </CardHeader>
              <CardContent>
                <div className="font-display text-4xl leading-none text-ink">{metric.value}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {isError ? (
        <div className="rounded-md border border-[#e9b4bc] bg-[#f6d9dd] p-4 text-sm font-medium text-jam-deep">
          Failed to load your bookings.
        </div>
      ) : (
        <UserBookingChart
          totalBookings={totalBookings}
          upcomingBookings={upcomingBookings}
          canceled={canceled}
          totalSpend={totalSpend}
        />
      )}
    </div>
  );
}
