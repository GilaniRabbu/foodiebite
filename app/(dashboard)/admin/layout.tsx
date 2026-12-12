import AdminSidebar from "@/components/dashboard/shared/AdminSidebar";
import AdminTopNavbar from "@/components/dashboard/shared/AdminTopNavbar";
import DashboardGuard from "@/components/dashboard/shared/DashboardGuard";
import React from "react";

export default function AdminDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <DashboardGuard area="admin">
      <div>
        {/* Sidebar: fixed only on large screens */}
        <div className="lg:fixed lg:z-50">
          <AdminSidebar />
        </div>

        {/* Main content: pushed right on lg screens */}
        <div className="lg:pl-48 flex flex-col min-h-screen">
          <AdminTopNavbar />
          <main className="flex-1 px-5 pt-24 pb-8 sm:px-8">{children}</main>
        </div>
      </div>
    </DashboardGuard>
  );
}
