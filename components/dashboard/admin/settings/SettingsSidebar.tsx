"use client";

import React from "react";
import { User, Shield } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const SettingsSidebar = () => {
  const pathname = usePathname();

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "security", label: "Security", icon: Shield },
  ];

  return (
    <div className="w-full">
      <div className="paper-flat inline-block p-1.5">
        <nav className="flex gap-1.5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = pathname?.includes(tab.id);

            return (
              <Link
                href={`/admin/settings/${tab.id}`}
                key={tab.id}
                className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-colors ${isActive
                  ? "bg-ink text-butter"
                  : "text-ink-soft hover:bg-crust-soft hover:text-ink"
                  }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default SettingsSidebar;
