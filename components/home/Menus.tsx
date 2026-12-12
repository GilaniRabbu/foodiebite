/* eslint-disable */
"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { useGetAllMealsQuery } from "@/redux/api/mealApi";
import { toast } from "sonner";
import {
  addMeal,
  removeMeal,
  selectSelectedMeals,
} from "@/redux/slice/selectedMealsSlice";
import { useDispatch, useSelector } from "react-redux";
import Loader from "../shared/Loader";
import { ChevronRight } from "lucide-react";

const Menus = () => {
  const { data, isLoading, isError } = useGetAllMealsQuery(undefined);
  console.log(data);
  const router = useRouter();
  const dispatch = useDispatch();
  const selectedMeals = useSelector(selectSelectedMeals);

  // Group meals by type
  const groupedMeals: Record<string, any[]> = data?.data?.reduce(
    (acc: Record<string, any[]>, meal: any) => {
      if (!acc[meal.type]) acc[meal.type] = [];
      acc[meal.type].push(meal);
      return acc;
    },
    {}
  );

  const isMealSelected = (mealId: string) =>
    selectedMeals.some((m: any) => m._id === mealId);

  const handleCheckboxChange = (meal: any) => {
    if (isMealSelected(meal._id)) {
      dispatch(removeMeal(meal._id));
    } else {
      dispatch(addMeal(meal));
    }
  };

  const handleBookTable = () => {
    if (selectedMeals.length === 0) {
      return toast.error("Please select at least one meal.");
    }
    router.push("/booking");
  };

  if (isLoading) {
    return <Loader />;
  }
  if (isError) {
    return (
      <div className="flex items-center justify-center p-10">
        <p className="font-display text-2xl text-jam">No Menu Items Found</p>
      </div>
    );
  }

  return (
    <div className="bg-cream pb-10 pt-20">
      <div className="text-center">
        {groupedMeals &&
          Object.entries(groupedMeals).map(([type, meals]) => (
            <div key={type} className="mb-16">
              <div className="mb-10 flex items-center gap-5">
                <span
                  aria-hidden="true"
                  className="h-[5px] flex-1 origin-right border-y border-ink/40"
                  data-reveal="line"
                />
                <h3
                  className="font-display text-3xl uppercase tracking-[0.14em] text-ink lg:text-4xl"
                  data-reveal="up"
                >
                  {type}
                </h3>
                <span
                  aria-hidden="true"
                  className="h-[5px] flex-1 origin-left border-y border-ink/40"
                  data-reveal="line"
                />
              </div>
              <div className="grid grid-cols-1 gap-x-14 gap-y-7 lg:grid-cols-2">
                {meals.map((meal: any, idx: number) => (
                  <div
                    key={meal._id}
                    className="flex items-start gap-4 border-b border-crust pb-6"
                    data-reveal={idx % 2 === 0 ? "left" : "right"}
                    data-reveal-delay={Math.floor(idx / 2) * 80}
                  >
                    {meal.images?.[0]?.url && (
                      <img
                        src={meal.images[0].url}
                        alt={meal.images[0].altText}
                        className="h-20 w-20 shrink-0 rounded-md border border-crust-deep/50 object-cover"
                      />
                    )}
                    <div className="min-w-0 flex-1 text-left">
                      <div className="flex items-baseline gap-2">
                        <h4 className="min-w-0 truncate font-display text-lg leading-tight text-ink lg:whitespace-normal">
                          {meal.name}
                        </h4>
                        <span
                          aria-hidden="true"
                          className="min-w-4 flex-1 border-b-2 border-dotted border-ink/35"
                        />
                        <span className="font-display text-xl text-jam">
                          ${meal.price}
                        </span>
                      </div>
                      <p className="mt-1 block text-sm leading-relaxed text-ink-soft lg:hidden">
                        {(meal.description ?? "")
                          .split(" ")
                          .slice(0, 10)
                          .join(" ")}
                        {(meal.description ?? "").split(" ").length > 10 &&
                          "..."}
                      </p>
                      <p className="mt-1 mb-1 line-clamp-2 hidden text-sm leading-relaxed text-ink-soft lg:block">
                        {meal.description ?? ""}
                      </p>
                      <div>
                        <button
                          onClick={() => router.push(`/meals/${meal._id}`)}
                          className="mt-1 flex cursor-pointer items-center gap-1 text-sm font-semibold text-jam underline-offset-4 hover:underline"
                        >
                          <span>View Details</span>
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <input
                      type="checkbox"
                      className="tick mt-0.5"
                      aria-label={`Select ${meal.name}`}
                      checked={isMealSelected(meal._id)}
                      onChange={() => handleCheckboxChange(meal)}
                    />
                  </div>
                ))}
              </div>

              <div className="mt-10 text-center" data-reveal="up">
                <button
                  onClick={handleBookTable}
                  className="btn btn-primary btn-lg"
                >
                  Book a Table
                </button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Menus;
