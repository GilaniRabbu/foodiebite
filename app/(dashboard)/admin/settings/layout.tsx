import SettingsSidebar from "@/components/dashboard/admin/settings/SettingsSidebar";
import React from "react";

export default function SettingsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="page-title" data-reveal="up">Settings</h1>
          <p className="page-sub" data-reveal="up" data-reveal-delay="80">
            Manage your account settings and preferences
          </p>
        </div>
        <div className="flex flex-col gap-5">
          <SettingsSidebar />
          <div>{children}</div>
        </div>
      </div>
    </div>
  );
}
