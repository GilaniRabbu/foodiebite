/* eslint-disable */
"use client";
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useGetAllMealsQuery } from "@/redux/api/mealApi";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import Loader from "@/components/shared/Loader";
import Image from "next/image";
import MealsForm from "./MealsForm";

const MealsOverview = () => {
  const [open, setOpen] = useState(false);
  const { data, isLoading, isError } = useGetAllMealsQuery(undefined);

  if (isLoading) <Loader />;

  if (isError || !data?.data) {
    return <div className="text-jam-deep">Failed to load meals.</div>;
  }

  const meals = data.data;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title" data-reveal="up">Meals Management</h1>
        <p className="page-sub" data-reveal="up" data-reveal-delay="80">
          Manage your restaurant&apos;s menu items and pricing
        </p>
      </div>

      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        <Card className="gap-2 border-t-4 border-t-butter py-5" data-reveal="up" data-reveal-delay="0">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-0">
            <CardTitle className="!font-sans !text-[0.6875rem] !leading-none font-bold uppercase tracking-[0.1em] text-ink-soft">Total Meals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="font-display text-4xl leading-none text-ink">28</div>
            <p className="text-xs text-ink-soft">+2 from last month</p>
          </CardContent>
        </Card>
        <Card className="gap-2 border-t-4 border-t-butter py-5" data-reveal="up" data-reveal-delay="90">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-0">
            <CardTitle className="!font-sans !text-[0.6875rem] !leading-none font-bold uppercase tracking-[0.1em] text-ink-soft">Active Meals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="font-display text-4xl leading-none text-ink">20</div>
            <p className="text-xs text-ink-soft">Currently available</p>
          </CardContent>
        </Card>
        <Card className="gap-2 border-t-4 border-t-butter py-5" data-reveal="up" data-reveal-delay="180">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-0">
            <CardTitle className="!font-sans !text-[0.6875rem] !leading-none font-bold uppercase tracking-[0.1em] text-ink-soft">Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="font-display text-4xl leading-none text-ink">5</div>
            <p className="text-xs text-ink-soft">
              Different categories
            </p>
          </CardContent>
        </Card>
        <Card className="gap-2 border-t-4 border-t-butter py-5" data-reveal="up" data-reveal-delay="270">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-0">
            <CardTitle className="!font-sans !text-[0.6875rem] !leading-none font-bold uppercase tracking-[0.1em] text-ink-soft">Avg. Price</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="font-display text-4xl leading-none text-ink">$18</div>
            <p className="text-xs text-ink-soft">Across all meals</p>
          </CardContent>
        </Card>
      </div>

      <div className="paper-flat flex flex-wrap items-center justify-between gap-4 p-4 sm:px-6">
        <h2 className="font-display text-xl text-ink md:text-2xl">
          All Meals Details
        </h2>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>
              Create Meal
            </Button>
          </DialogTrigger>

          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create a New Meal</DialogTitle>
              <DialogDescription>
                Fill the form below to add a new meal.
              </DialogDescription>
            </DialogHeader>

            <MealsForm onSuccess={() => setOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>
      <div className="paper-flat overflow-x-auto px-2 py-1" data-reveal="up">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="min-w-[120px]">Image</TableHead>
              <TableHead className="min-w-[150px]">Name</TableHead>
              <TableHead className="min-w-[120px]">Type</TableHead>
              <TableHead className="min-w-[120px]">Price</TableHead>
              <TableHead className="min-w-[120px]">Available</TableHead>
              <TableHead className="min-w-[120px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {meals.map((meal: any) => (
              <TableRow key={meal._id}>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Image
                      src={meal.images?.[0]?.url || "/placeholder.png"}
                      alt={meal.images?.[0]?.altText || "Meal image"}
                      width={50}
                      height={50}
                      className="aspect-square rounded-md border border-crust object-cover"
                    />
                  </div>
                </TableCell>
                <TableCell className="font-display text-base text-ink">
                  {meal.name}
                </TableCell>
                <TableCell>
                  <span className="tag tag-neutral">
                    {meal.type}
                  </span>
                </TableCell>
                <TableCell className="font-display text-lg text-ink">${meal.price.toFixed(2)}</TableCell>
                <TableCell>
                  <span
                    className={`tag ${
                      meal.isAvailable ? "tag-confirmed" : "tag-cancelled"
                    }`}
                  >
                    {meal.isAvailable ? "Yes" : "No"}
                  </span>
                </TableCell>
                <TableCell>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="cursor-pointer text-jam-deep hover:bg-[#f6d9dd] hover:text-jam-deep"
                    // onClick={() => handleDelete(meal._id)}
                  >
                    <Trash2 size={16} />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default MealsOverview;
