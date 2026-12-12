"use client";
import BookingSummary from "@/components/dashboard/user/booking/BookingSummary";
import BookingTable from "@/components/dashboard/user/booking/BookingTable";
import { useSelector } from "react-redux";
import { selectCurrentUser } from "@/redux/slice/authSlice";
import React from "react";

const Page = () => {
  // Bookings are always looked up for the logged in user.
  const user = useSelector(selectCurrentUser);
  const userId = user?._id;

  return (
    <div className="space-y-4">
      <div>
        <h1 className="page-title" data-reveal="up">Bookings</h1>
        <p className="page-sub" data-reveal="up" data-reveal-delay="80">
          Manage your reservations
          {user?.email ? ` for ${user.email}` : ""}
        </p>
      </div>
      {userId ? (
        <>
          <BookingSummary userId={userId} />
          <BookingTable userId={userId} />
        </>
      ) : null}
    </div>
  );
};

export default Page;
