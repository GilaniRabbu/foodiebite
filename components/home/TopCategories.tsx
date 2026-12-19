/* eslint-disable */
"use client";
import { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Pagination from "../common/Pagination";
import {
  useGetAllCategoriesQuery,
  useGetMealsByCategoryQuery,
} from "@/redux/api/mealApi";
import Loader from "../shared/Loader";

export default function TopCategories() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [page, setPage] = useState(1);
  const limit = 4;

  // Fetch all categories dynamically
  const {
    data: categoriesData,
    error: categoriesError,
    isLoading: categoriesLoading,
  } = useGetAllCategoriesQuery(undefined);

  // Fetch meals based on selected category and pagination
  // If "All" selected, fetch all meals or handle accordingly
  const {
    data: mealsData,
    error: mealsError,
    isLoading: mealsLoading,
  } = useGetMealsByCategoryQuery(
    selectedCategory === "All"
      ? { category: "", page, limit }
      : { category: selectedCategory, page, limit }
  );

  // console.log("Meals Data", mealsData?.data?.data);

  // totalPages for pagination (assumes backend sends total count or total pages)
  // Here I assume your API returns { data: [...], total: number }
  // You can adapt if backend returns something else
  const totalItems = mealsData?.data?.meta?.total || 0;
  const totalPages = Math.ceil(totalItems / limit);

  // When category changes, reset page to 1
  useEffect(() => {
    setPage(1);
  }, [selectedCategory]);

  if (categoriesLoading) return <Loader />;
  if (categoriesError)
    return <div className="text-jam-deep">Error loading categories</div>;

  return (
    <div className="pt-16">
      {/* Top Categories Section */}
      <div className="mb-8">
        <div className="mb-7 flex items-end gap-5" data-reveal="up">
          <h2 className="text-3xl text-ink lg:text-4xl">Top Categories</h2>
          <span
            aria-hidden="true"
            className="mb-2 hidden flex-1 border-b-2 border-dotted border-ink/30 sm:block"
          />
        </div>
        <div className="flex flex-wrap gap-3" data-reveal="up" data-reveal-delay="100">
          <button
            key="all"
            onClick={() => setSelectedCategory("All")}
            className={`cursor-pointer rounded-md border-[1.5px] px-5 py-2 text-sm font-semibold transition-colors duration-150 ${
              selectedCategory === "All"
                ? "border-ink bg-ink text-butter"
                : "border-crust-deep bg-paper text-ink hover:border-ink hover:bg-butter/30"
            }`}
          >
            All
          </button>

          {categoriesData?.data?.map((category: string) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`cursor-pointer rounded-md border-[1.5px] px-5 py-2 text-sm font-semibold transition-colors duration-150 ${
                selectedCategory === category
                  ? "border-ink bg-ink text-butter"
                  : "border-crust-deep bg-paper text-ink hover:border-ink hover:bg-butter/30"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Meals Section */}
      <div>
        {mealsLoading && <p className="text-ink-soft">Loading meals...</p>}
        {mealsError && <p className="text-jam-deep">Error loading meals.</p>}
        {!mealsLoading && !mealsError && mealsData?.data?.length === 0 && (
          <p className="text-ink-soft">No meals found.</p>
        )}

        <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {mealsData?.data?.data?.map((item: any, i: number) => (
            <div
              key={item._id}
              className="cutout paper-flat flex flex-col overflow-hidden"
              data-reveal="up"
              data-reveal-delay={(i % 4) * 90}
            >
              <div className="p-2 pb-0">
              <div className="relative h-48 w-full overflow-hidden rounded-sm bg-crust-soft">
                <Image
                  src={item.images?.[0]?.url || "/default-meal.jpg"}
                  alt={item.images?.[0]?.altText || item.name}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="mb-1.5 truncate font-display text-lg leading-tight text-ink">
                  {item.name}
                </h3>
                <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-ink-soft">
                  {item.description}
                </p>
                <div className="mt-auto flex items-center justify-between border-t border-dotted border-ink/25 pt-3">
                  <div className="flex items-baseline gap-2">
                    <span className="text-[0.6875rem] font-bold tracking-[0.1em] text-ink-soft">
                      PRICE:
                    </span>
                    <span className="font-display text-xl text-jam">
                      ${item.price.toFixed(2)}
                    </span>
                    {/* You can add originalPrice if your API provides it */}
                  </div>
                  <Link
                    href={`/meals/${item._id}`}
                    aria-label={`View ${item.name}`}
                    className="flex h-9 w-9 items-center justify-center rounded-md bg-ink text-butter transition-colors hover:bg-jam hover:text-paper"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={(newPage) => setPage(newPage)}
        />
      </div>
    </div>
  );
}
