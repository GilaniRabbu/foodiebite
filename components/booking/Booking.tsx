/* eslint-disable */
"use client";

import React, { useState, ChangeEvent, FormEvent, useMemo } from "react";
import { useCreateBookingMutation } from "@/redux/api/bookingApi";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/redux/store";
import {
  removeMeal,
  clearSelectedMeals,
} from "@/redux/slice/selectedMealsSlice";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface FormData {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  reservationDate: string;
  reservationTime: string;
  numberOfGuests: string;
}

const Booking: React.FC = () => {
  const [createBooking, { isLoading }] = useCreateBookingMutation();
  const dispatch = useDispatch();
  const router = useRouter();

  // Get full meal objects from Redux store
  const selectedMeals = useSelector(
    (state: RootState) => state.selectedMeals.selectedMeals
  );

  // Group meals by type
  const groupedSelectedMeals: Record<string, any[]> = useMemo(() => {
    return selectedMeals.reduce((acc: Record<string, any[]>, meal: any) => {
      if (!acc[meal.type]) acc[meal.type] = [];
      acc[meal.type].push(meal);
      return acc;
    }, {});
  }, [selectedMeals]);

  // Calculate grand total
  const grandTotal = useMemo(() => {
    return selectedMeals.reduce((sum, meal) => sum + Number(meal.price), 0);
  }, [selectedMeals]);

  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    reservationDate: "",
    reservationTime: "",
    numberOfGuests: "",
  });

  const handleRemoveMeal = (mealId: string): void => {
    dispatch(removeMeal(mealId));
  };

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ): void => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBookingSubmit = async (
    e: FormEvent<HTMLFormElement>
  ): Promise<void> => {
    e.preventDefault();

    const mealIds = selectedMeals.map((meal) => meal._id);

    const payload = {
      ...formData,
      numberOfGuests: Number(formData.numberOfGuests),
      mealIds,
    };

    try {
      const res = await createBooking(payload).unwrap();
      if (res.success) {
        dispatch(clearSelectedMeals());
        toast.success(res.message);
        const ids = res.data.map((b: any) => b).join(",");
        router.push(`/booking/success?bookingIds=${ids}`);
      }
    } catch (err) {
      console.error("Booking error:", err);
    }
  };

  return (
    <div className="container mx-auto max-w-4xl px-5 py-12 sm:px-8">
      <h2 className="mb-8 text-4xl text-ink" data-reveal="up">
        Your Booking Details
      </h2>

      {selectedMeals.length === 0 ? (
        <p className="text-ink-soft">No meals selected.</p>
      ) : (
        <>
          {Object.entries(groupedSelectedMeals).map(([type, meals]) => {
            const subtotal = meals.reduce(
              (sum, meal) => sum + Number(meal.price),
              0
            );

            return (
              <div key={type} className="mb-8">
                <h3 className="mb-4 flex items-center gap-4 text-2xl uppercase tracking-[0.12em] text-ink after:h-[5px] after:flex-1 after:border-y after:border-ink/40 after:content-['']">
                  {type}
                </h3>
                <ul className="space-y-4">
                  {meals.map((meal, mi) => (
                    <li
                      key={meal._id}
                      className="paper-flat relative flex items-center justify-between gap-2 p-4"
                    data-reveal="up"
                    data-reveal-delay={mi * 80}

                    >
                      <div className="flex-1 pr-4">
                        <h4 className="font-display text-lg text-ink">{meal.name}</h4>
                        <p className="text-sm text-ink-soft">
                          {meal.description}
                        </p>
                      </div>

                      <div className="text-right font-display text-xl text-jam md:w-24">
                        ${meal.price}
                      </div>

                      <button
                        className="btn btn-danger btn-sm ml-2 md:ml-4"
                        onClick={() => handleRemoveMeal(meal._id)}
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 text-right font-semibold text-ink-soft">
                  Subtotal for {type}: ${subtotal.toFixed(2)}
                </div>
              </div>
            );
          })}

          {/* Grand Total */}
          <div className="mt-8 mb-10 border-t-2 border-dotted border-ink/40 pt-5 text-right font-display text-3xl text-ink">
            Grand Total: ${grandTotal.toFixed(2)}
          </div>

          {/* Booking Form */}
          <form
            onSubmit={handleBookingSubmit}
            className="paper mt-10 space-y-6 p-6 sm:p-8"
          data-reveal="up"
          >
            {/* Form Heading */}
            <div className="border-l-4 border-jam pl-4">
              <h3 className="text-2xl text-ink">
                Reservation Details
              </h3>
              <p className="mt-1 text-sm text-ink-soft">
                Please fill in your information to book a table
              </p>
            </div>

            {/* Form Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  label: "First Name",
                  name: "firstName",
                  type: "text",
                  placeholder: "John",
                },
                {
                  label: "Last Name",
                  name: "lastName",
                  type: "text",
                  placeholder: "Doe",
                },
                {
                  label: "Email Address",
                  name: "email",
                  type: "email",
                  placeholder: "your@email.com",
                },
                {
                  label: "Phone Number",
                  name: "phone",
                  type: "tel",
                  placeholder: "(123) 456-7890",
                },
                {
                  label: "Number of Guests",
                  name: "numberOfGuests",
                  type: "select",
                },
                {
                  label: "Reservation Date",
                  name: "reservationDate",
                  type: "date",
                },
                {
                  label: "Reservation Time",
                  name: "reservationTime",
                  type: "time",
                },
              ].map((input) =>
                input.type === "select" ? (
                  <div key={input.name} className="space-y-2">
                    <label
                      htmlFor={input.name}
                      className="field-label"
                    >
                      {input.label}
                    </label>
                    <select
                      id={input.name}
                      name={input.name}
                      value={formData[input.name as keyof FormData]}
                      onChange={handleInputChange}
                      className="field"
                      required
                    >
                      <option value="">Select guests</option>
                      {[1, 2, 3, 4, 5, 6].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? "Guest" : "Guests"}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div key={input.name} className="space-y-2">
                    <label
                      htmlFor={input.name}
                      className="field-label"
                    >
                      {input.label}
                    </label>
                    <input
                      id={input.name}
                      type={input.type}
                      name={input.name}
                      placeholder={input.placeholder}
                      value={formData[input.name as keyof FormData]}
                      onChange={handleInputChange}
                      className="field"
                      required
                    />
                  </div>
                )
              )}
            </div>

            {/* Submit */}
            <div className="pt-4">
              <button
                type="submit"
                className={`btn btn-primary btn-block btn-lg ${
                  isLoading ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {isLoading ? "Reserving..." : "Confirm Reservation"}
              </button>
            </div>

            <p className="mt-4 text-center text-xs text-ink-soft">
              By booking a table, you agree to our reservation policy and
              cancellation terms.
            </p>
          </form>
        </>
      )}
    </div>
  );
};

export default Booking;
