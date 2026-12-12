/* eslint-disable */
"use client";
import React, { useState } from "react";
import {
  useGetPaginatedBookingsQuery,
  useUpdateBookingStatusMutation,
} from "@/redux/api/bookingApi";
import { Clock3, Trash, Calendar } from "lucide-react";
import Loader from "@/components/shared/Loader";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

type BookingStatus = "PENDING" | "CONFIRMED" | "CANCELLED";

const statusStyles: Record<BookingStatus, string> = {
  PENDING: "bg-[#fbe9b8] text-[#6b4a00] border-[#efd488]",
  CONFIRMED: "bg-[#dde9dc] text-[#2c5139] border-[#b9d0bb]",
  CANCELLED: "bg-[#f6d9dd] text-[#8f1b32] border-[#e9b4bc]",
};

const BookingTable = () => {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const limit = 4;

  const [updateBookingStatus] = useUpdateBookingStatusMutation();

  const { data, isLoading, isError } = useGetPaginatedBookingsQuery({
    page,
    limit,
    ...(status && { status }), // Only add status if it's selected
  });

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setPage(1); // reset to page 1 on filter change
    setStatus(e.target.value);
  };

  const handleStatusUpdate = async (id: string, newStatus: BookingStatus) => {
    setUpdatingId(id);
    try {
      await updateBookingStatus({ id, status: newStatus }).unwrap();
      toast.success(`Booking marked as ${newStatus.toLowerCase()}`);
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to update booking status");
    } finally {
      setUpdatingId(null);
    }
  };

  if (isLoading) return <Loader />;
  if (isError || !data?.data)
    return <p className="text-jam-deep">Failed to load bookings.</p>;

  const { data: bookings, meta } = data;

  return (
    <div className="space-y-6">
      <Card className="gap-0 py-3">
        <CardContent className="px-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl text-ink">All Bookings</h2>
            <select
              value={status}
              onChange={handleStatusChange}
              className="field !w-auto !py-2 text-sm"
            >
              <option value="">All Statuses</option>
              <option value="PENDING">Pending</option>
              <option value="CONFIRMED">Confirmed</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>
        </CardContent>
      </Card>

      <Card className="py-2">
        <CardContent className="px-3">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date & Time</TableHead>
                  <TableHead>Guests</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {bookings.map((booking: any) => (
                  <TableRow key={booking._id}>
                    <TableCell>
                      <p className="flex items-center gap-1.5 text-sm font-semibold text-ink">
                        <Calendar className="w-4 h-4" />
                        {new Date(booking.reservationDate).toLocaleDateString()}
                      </p>
                      <p className="flex items-center gap-1.5 text-sm text-ink-soft">
                        <Clock3 className="w-4 h-4" />
                        {booking.reservationTime}
                      </p>
                    </TableCell>
                    <TableCell>
                      <span className="text-ink">
                        {booking.numberOfGuests}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="font-display text-lg text-ink">
                        ${booking.total}
                      </span>
                    </TableCell>
                    <TableCell>
                      <select
                        value={booking.status}
                        onChange={(e) =>
                          handleStatusUpdate(
                            booking._id,
                            e.target.value as BookingStatus
                          )
                        }
                        disabled={updatingId === booking._id}
                        aria-label="Booking status"
                        className={`cursor-pointer rounded-[4px] border px-2 py-1 text-[0.6875rem] font-bold tracking-[0.08em] disabled:cursor-wait disabled:opacity-60 ${
                          statusStyles[booking.status as BookingStatus] ??
                          "bg-crust-soft text-ink border-crust"
                        }`}
                      >
                        <option value="PENDING">PENDING</option>
                        <option value="CONFIRMED">CONFIRMED</option>
                        <option value="CANCELLED">CANCELLED</option>
                      </select>
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          console.log("Delete booking", booking._id)
                        }
                        className="cursor-pointer text-jam-deep hover:bg-[#f6d9dd] hover:text-jam-deep"
                      >
                        <Trash size={16} />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Pagination Controls */}
      <div className="mt-8 flex items-center justify-center gap-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setPage((prev) => prev - 1)}
          disabled={page <= 1}
          className=""
        >
          Previous
        </Button>
        <span className="text-sm font-medium text-ink-soft">
          Page {meta?.page} of {Math.ceil(meta.total / limit)}
        </span>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setPage((prev) => prev + 1)}
          disabled={page >= Math.ceil(meta.total / limit)}
          className=""
        >
          Next
        </Button>
      </div>
    </div>
  );
};

export default BookingTable;
