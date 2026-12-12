/* eslint-disable */
"use client";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useGetAllBookingsQuery } from "@/redux/api/bookingApi";
import Loader from "@/components/shared/Loader";

const COLORS = [
  "#3f6b4f", // pantry green
  "#b3243f", // jam
  "#f2c14e", // butter
  "#7a5230", // roux
  "#8fa98a", // sage
  "#1d2b44", // ink
  "#c99a22", // dark butter
];

const MealTypeCostPieChart = () => {
  const { data, isLoading, isError } = useGetAllBookingsQuery({
    page: 1,
    limit: 1000,
  });

  if (isLoading) return <Loader />;
  if (isError || !data?.data)
    return <p className="text-jam-deep">Failed to load data</p>;

  const bookings = data.data;

  // Calculate total cost per meal type
  const costByType: Record<string, number> = {};
  bookings.forEach((booking: any) => {
    booking.mealIds.forEach((meal: any) => {
      const type = meal.type || "UNKNOWN";
      const price = Number(meal.price) || 0;
      costByType[type] = (costByType[type] || 0) + price;
    });
  });

  const chartData = Object.entries(costByType).map(([type, total]) => ({
    name: type,
    value: total,
  }));

  return (
    <div className="flex h-[420px] w-full flex-col">
      <h2 className="mb-2 text-center font-display text-xl text-ink">
        Meal Type Cost Distribution
      </h2>
      <div className="min-h-0 flex-1">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            // labelLine={false}
            // label={({ name, percent }) =>
            //   `${name} (${(percent * 100).toFixed(0)}%)`
            // }
            outerRadius={130}
            fill="#3f6b4f"
            stroke="#fffbf0"
            strokeWidth={3}
            dataKey="value"
          >
            {chartData.map((_, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip
            formatter={(value: number) => `$${value.toFixed(2)}`}
            contentStyle={{ background: "#fffbf0", border: "1.5px solid #1d2b44", borderRadius: 6, boxShadow: "3px 3px 0 #f2c14e", color: "#1d2b44" }}
          />
          <Legend wrapperStyle={{ color: "#1d2b44", fontSize: 13 }} />
        </PieChart>
      </ResponsiveContainer>
      </div>
    </div>
  );
};

export default MealTypeCostPieChart;
