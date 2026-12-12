/* eslint-disable */
"use client";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  // Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { useGetAllBookingsQuery } from "@/redux/api/bookingApi";
import Loader from "@/components/shared/Loader";

// Color palette
const COLORS = [
  "#3f6b4f", // pantry green
  "#b3243f", // jam
  "#f2c14e", // butter
  "#7a5230", // roux
  "#8fa98a", // sage
  "#1d2b44", // ink
  "#c99a22", // dark butter
];

const MealTypeBarChart = () => {
  const { data, isLoading, isError } = useGetAllBookingsQuery({
    page: 1,
    limit: 1000,
  });

  if (isLoading) return <Loader />;
  if (isError || !data?.data)
    return <p className="text-jam-deep">Failed to load chart data</p>;

  const bookings = data.data;

  // Count meal types
  const mealTypeCounts: Record<string, number> = {};
  bookings.forEach((booking: any) => {
    booking.mealIds.forEach((meal: any) => {
      const type = meal.type || "UNKNOWN";
      mealTypeCounts[type] = (mealTypeCounts[type] || 0) + 1;
    });
  });

  // Transform into chart data
  const chartData = Object.entries(mealTypeCounts).map(([type, count]) => ({
    name: type,
    value: count,
    fill: COLORS[Math.floor(Math.random() * COLORS.length)],
  }));

  return (
    <div className="flex h-[420px] w-full flex-col">
      <h2 className="mb-2 text-center font-display text-xl text-ink">
        Meal Type Distribution
      </h2>
      <div className="min-h-0 flex-1">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          margin={{ top: 20, right: 30, left: 10, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="4 4" stroke="#e6d5b4" vertical={false} />
          <XAxis dataKey="name" tick={{ fill: "#4f5b73", fontSize: 12 }} axisLine={{ stroke: "#94855f" }} tickLine={false} />
          <YAxis allowDecimals={false} tick={{ fill: "#4f5b73", fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip cursor={{ fill: "rgba(242,193,78,0.18)" }} contentStyle={{ background: "#fffbf0", border: "1.5px solid #1d2b44", borderRadius: 6, boxShadow: "3px 3px 0 #f2c14e", color: "#1d2b44" }} />
          {/* <Legend /> */}
          <Bar dataKey="value" radius={[4, 4, 0, 0]} maxBarSize={72}>
            {chartData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      </div>
    </div>
  );
};

export default MealTypeBarChart;
