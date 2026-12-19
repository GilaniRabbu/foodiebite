"use client";
import { useState } from "react";
import Image from "next/image";
import { Clock, Users, Check, X } from "lucide-react";
import { useGetMealByIdQuery } from "@/redux/api/mealApi";
import ContainerWrapper from "@/components/common/ContainerWrapper";

interface MealDetailsProps {
  id: string;
}

interface MealImage {
  url: string;
  altText: string;
  _id?: string;
  id: string;
}

export default function MealDetails({ id }: MealDetailsProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const { data, isLoading, isError } = useGetMealByIdQuery(id);

  const meal = data?.data;

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl animate-pulse space-y-6 px-5 py-10 sm:px-8">
        <div className="h-[400px] rounded-lg bg-crust" />
        <div className="h-6 w-3/4 rounded bg-crust" />
        <div className="h-4 w-1/2 rounded bg-crust" />
        <div className="h-4 w-full rounded bg-crust" />
        <div className="h-4 w-5/6 rounded bg-crust" />
      </div>
    );
  }

  if (isError || !meal)
    return (
      <p className="py-10 text-center font-display text-xl text-jam-deep">
        Failed to load meal details.
      </p>
    );

  const images = meal?.images?.map((img: MealImage) => img.url) ?? [
    "/placeholder.svg",
  ];

  return (
    <div className="py-12 lg:py-16">
      <ContainerWrapper>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image Section */}
          <div className="space-y-4" data-reveal="left">
            {/* Main Image */}
            <div className="relative aspect-square overflow-hidden rounded-lg bg-crust-soft p-0 shadow-[8px_8px_0_var(--butter)]">
              <Image
                src={images[selectedImage]}
                alt={meal.name}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>

            {/* Thumbnail Images */}
            <div className="flex gap-3 pt-3">
              {images.map((imgUrl: string, index: number) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative h-20 w-20 cursor-pointer overflow-hidden rounded-md border-2 transition-colors ${
                    selectedImage === index
                      ? "border-jam"
                      : "border-crust hover:border-ink"
                  }`}
                >
                  <Image
                    src={imgUrl}
                    alt={`Thumbnail ${index + 1}`}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Details Section */}
          <div
            className="space-y-6"
            data-reveal="right"
            data-reveal-delay="150"
          >
            {/* Categories (Tags) */}
            <div className="flex flex-wrap gap-2 mb-3">
              {meal.categories.map((category: string) => (
                <span key={category} className="tag tag-neutral !px-3 !py-1">
                  {category}
                </span>
              ))}
            </div>

            {/* Meal Title */}
            <div>
              <h1 className="text-4xl leading-tight text-ink lg:text-5xl">
                {meal.name}
              </h1>
            </div>

            {/* Meal Description */}
            <p className="text-lg leading-relaxed text-ink-soft">
              {meal.description}
            </p>

            {/* Price Info */}
            <div className="flex items-center gap-4">
              <span className="font-display text-4xl text-jam">
                ${meal.price.toFixed(2)}
              </span>
            </div>

            {/* Basic Info */}
            <div className="flex gap-6 border-y border-dotted border-ink/30 py-4">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-jam" />
                <span className="font-medium text-ink">15-20 min</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-jam" />
                <span className="font-medium text-ink">2-4 servings</span>
              </div>
            </div>

            {/* Availability Badge */}
            <div>
              {meal.isAvailable ? (
                <span className="tag tag-confirmed !px-3 !py-1">
                  <Check className="mr-1 h-4 w-4" /> Available
                </span>
              ) : (
                <span className="tag tag-cancelled !px-3 !py-1">
                  <X className="mr-1 h-4 w-4" /> Not available
                </span>
              )}
            </div>

            {/* Description Expanded */}
            <div>
              <h2 className="mb-4 text-2xl text-ink">Keywords / Details</h2>
              <ul className="list-inside list-disc space-y-1.5 leading-relaxed text-ink marker:text-jam">
                <li>Fresh Ingredients</li>
                <li>Popular Choice</li>
                <li>Balanced Meal</li>
                <li>Chef&apos;s Special</li>
              </ul>
            </div>
          </div>
        </div>
      </ContainerWrapper>
    </div>
  );
}
