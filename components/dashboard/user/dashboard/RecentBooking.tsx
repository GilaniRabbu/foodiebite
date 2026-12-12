"use client";
import { CardContent } from "@/components/ui/card";
import { CardTitle } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { Card } from "@/components/ui/card";

const RecentBooking = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Bookings</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="paper-flat flex items-center justify-between p-4">
            <div>
              <p className="font-display text-lg text-ink">The Garden Bistro</p>
              <p className="text-sm text-ink-soft">
                Tomorrow, 7:30 PM • 4 guests
              </p>
            </div>
            <span className="tag tag-confirmed">
              Confirmed
            </span>
          </div>
          <div className="paper-flat flex items-center justify-between p-4">
            <div>
              <p className="font-display text-lg text-ink">Coastal Kitchen</p>
              <p className="text-sm text-ink-soft">
                Dec 28, 6:00 PM • 2 guests
              </p>
            </div>
            <span className="tag tag-pending">
              Pending
            </span>
          </div>
          <div className="paper-flat flex items-center justify-between p-4">
            <div>
              <p className="font-display text-lg text-ink">Urban Spice</p>
              <p className="text-sm text-ink-soft">
                Dec 30, 8:00 PM • 6 guests
              </p>
            </div>
            <span className="tag tag-confirmed">
              Confirmed
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentBooking;
