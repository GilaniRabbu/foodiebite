/* eslint-disable */
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Calendar,
  Settings,
  LogOut,
  Menu,
  X,
  Users,
  ForkKnife,
} from "lucide-react";
import Logo from "@/components/shared/Logo";
import useLogout from "@/hooks/useLogout";

export default function AdminSidebar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
      href: "/admin/dashboard",
    },
    {
      id: "customers",
      label: "Customers",
      icon: Users,
      href: "/admin/customers",
    },
    {
      id: "bookings",
      label: "Bookings",
      icon: Calendar,
      href: "/admin/booking",
    },
    { id: "meals", label: "Meals", icon: ForkKnife, href: "/admin/meals" },
    {
      id: "settings",
      label: "Settings",
      icon: Settings,
      href: "/admin/settings",
    },
  ];

  const handleLogout = useLogout();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
          className="rounded-md border-[1.5px] border-ink bg-paper p-2 text-ink"
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-ink/50 z-40"
          onClick={toggleMobileMenu}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed lg:sticky lg:top-0 inset-y-0 min-h-screen left-0 z-50 w-48 bg-ink text-flour transform transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex flex-col min-h-screen justify-between">
          {/* Header */}
          <div className="px-5 py-5">
            <Logo tone="dark" compact />
          </div>

          {/* Navigation */}
          <nav className="h-full flex-1 px-3 py-4">
            <ul className="space-y-1.5">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = Boolean(pathname?.startsWith(item.href));

                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                      }}
                      className={`flex w-full items-center gap-3 rounded-md border-l-4 px-3 py-2 text-left transition-colors duration-150 ${
                        isActive
                          ? "border-butter bg-sidebar-accent text-butter"
                          : "border-transparent text-flour/80 hover:bg-sidebar-accent hover:text-flour"
                      }`}
                    >
                      <Icon size={16} />
                      <span className="text-[0.8125rem] font-semibold">
                        {item.label}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Logout */}
          <div className="border-t border-sidebar-border p-3">
            <button
              onClick={handleLogout}
              className="flex w-full cursor-pointer items-center gap-3 rounded-md border-l-4 border-transparent px-3 py-2 text-flour/80 transition-colors duration-150 hover:bg-sidebar-accent hover:text-butter"
            >
              <LogOut size={16} />
              <span className="text-[0.8125rem] font-semibold">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
