/* eslint-disable */
"use client";
import { useSearchParams } from "next/navigation";
import { CheckCircle } from "lucide-react";
import { useGetBookingByIdQuery } from "@/redux/api/bookingApi";
import React from "react";
import Link from "next/link";
import Loader from "@/components/shared/Loader";
import { motion } from "framer-motion";

const BookingSuccess = () => {
  const searchParams = useSearchParams();
  const bookingIdsParam = searchParams.get("bookingIds");
  const bookingId = bookingIdsParam?.split(",")[0] || "";

  const { data, isLoading, isError } = useGetBookingByIdQuery(bookingId, {
    skip: !bookingId,
  });

  if (isLoading) return <Loader />;

  if (isError || !data?.data) {
    return (
      <div className="py-12 text-center font-display text-xl text-jam-deep">
        Failed to load booking information.
      </div>
    );
  }

  const booking = data.data;

  return (
    <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 lg:py-16">
      {/* Animated Success Header */}
      <motion.div
        className="text-center mb-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, type: "spring", stiffness: 100 }}
        >
          <span className="inline-block" data-reveal="zoom"><CheckCircle className="mx-auto mb-4 h-16 w-16 text-pantry" /></span>
        </motion.div>
        <h1 className="mb-3 text-4xl text-ink sm:text-5xl" data-reveal="up" data-reveal-delay="150">
          Booking Successful!
        </h1>
        <p className="text-lg text-ink-soft">
          Thank you for choosing{" "}
          <span className="marker font-semibold text-ink">FoodieBite</span>.
        </p>
        <p className="mt-3 text-sm text-ink-soft">
          Booking Ref:{" "}
          <span className="rounded border border-crust bg-crust-soft px-2 py-0.5 font-mono text-ink">
            {booking._id}
          </span>
        </p>
      </motion.div>

      {/* Meals Section */}
      {booking.mealIds?.length > 0 && (
        <motion.div
          className="paper mb-8 p-6 sm:p-8"
          data-reveal="up"
          data-reveal-delay="250"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3 className="mb-4 text-2xl text-ink">
            Selected Meals
          </h3>
          <ul className="divide-y divide-dotted divide-ink/30">
            {booking.mealIds.map((meal: any, i: number) => (
              <motion.li
                key={meal._id}
                className="py-4 flex justify-between"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <div>
                  <h4 className="font-display text-lg text-ink">
                    {meal.name}
                  </h4>
                  {meal.description && (
                    <p className="text-sm text-ink-soft">{meal.description}</p>
                  )}
                </div>
                <div className="font-display text-xl text-jam">
                  ${meal.price}
                </div>
              </motion.li>
            ))}
          </ul>
          <div className="mt-4 border-t-2 border-dotted border-ink/40 pt-4 text-right font-display text-2xl text-ink">
            Total: ${booking.total}
          </div>
        </motion.div>
      )}

      {/* Reservation Info */}
      <motion.div
        className="paper p-6 sm:p-8"
          data-reveal="up"
          data-reveal-delay="350"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h3 className="mb-4 text-2xl text-ink">
          Reservation Information
        </h3>
        <div className="grid grid-cols-1 gap-5 text-sm text-ink md:grid-cols-2">
          <div>
            <span className="th-small">Full Name:</span>
            <br />
            {booking.firstName} {booking.lastName}
          </div>
          <div>
            <span className="th-small">Phone:</span>
            <br />
            {booking.phone}
          </div>
          <div>
            <span className="th-small">Email:</span>
            <br />
            {booking.email}
          </div>
          <div>
            <span className="th-small">Guests:</span>
            <br />
            {booking.numberOfGuests}
          </div>
          <div>
            <span className="th-small">Date:</span>
            <br />
            {new Date(booking.reservationDate).toLocaleDateString()}
          </div>
          <div>
            <span className="th-small">Time:</span>
            <br />
            {booking.reservationTime}
          </div>
          <div>
            <span className="th-small">Type:</span>
            <br />
            {booking.type}
          </div>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        className="mt-10 flex flex-col sm:flex-row justify-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <Link
          href="/"
          className="btn btn-primary btn-lg"
        >
          Return to Home
        </Link>
        <Link
          href="/meals"
          className="btn btn-outline btn-lg"
        >
          Check our Meals
        </Link>
      </motion.div>
    </div>
  );
};

export default BookingSuccess;
