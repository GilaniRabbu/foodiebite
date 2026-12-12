"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

type Props = {
  totalBookings: number;
  upcomingBookings: number;
  canceled: number;
  totalSpend: number;
};

const UserBookingChart = ({
  totalBookings,
  upcomingBookings,
  canceled,
  totalSpend,
}: Props) => {
  const data = [
    {
      name: "Total",
      value: totalBookings,
    },
    {
      name: "Upcoming",
      value: upcomingBookings,
    },
    {
      name: "Canceled",
      value: canceled,
    },
    {
      name: "Total Spend",
      value: totalSpend,
    },
  ];

  return (
    <div className="paper h-[400px]" data-reveal="up" data-reveal-delay="150">
      <div className="flex h-full w-full flex-col p-5">
        <h3 className="mb-4 text-center font-display text-xl text-ink">
          Booking Overview Chart
        </h3>
        <div className="min-h-0 flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="4 4" stroke="#e6d5b4" vertical={false} />
            <XAxis dataKey="name" tick={{ fill: "#4f5b73", fontSize: 12 }} axisLine={{ stroke: "#94855f" }} tickLine={false} />
            <YAxis allowDecimals={false} tick={{ fill: "#4f5b73", fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip cursor={{ fill: "rgba(242,193,78,0.18)" }} contentStyle={{ background: "#fffbf0", border: "1.5px solid #1d2b44", borderRadius: 6, boxShadow: "3px 3px 0 #f2c14e", color: "#1d2b44" }} />
            <Bar dataKey="value" fill="#b3243f" radius={[4, 4, 0, 0]} maxBarSize={72} />
          </BarChart>
        </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default UserBookingChart;
