"use client";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { selectCurrentUser } from "@/redux/slice/authSlice";
import useLogout from "@/hooks/useLogout";

const UserTopNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const handleLogout = useLogout();
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  }
  const menuRef = useRef<HTMLDivElement>(null);
  const user = useSelector(selectCurrentUser);

  const fullName =
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
    user?.email ||
    "Guest";
  const initials =
    `${user?.firstName?.[0] ?? ""}${user?.lastName?.[0] ?? ""}`.toUpperCase() ||
    fullName.charAt(0).toUpperCase();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <header ref={menuRef} className="fixed top-0 right-0 z-40 w-full border-b border-crust bg-flour/95 px-6 py-3.5 backdrop-blur-sm">
      <div className="flex items-center justify-between">
        <div className="flex-1" />

        {/* Right side - Notifications */}
        <div className="flex items-center gap-4">
          {/* User Menu */}
          <div className="flex relative items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-ink">{fullName}</p>
              {user?.email && (
                <p className="text-xs text-ink-soft">{user.email}</p>
              )}
            </div>
            <div onClick={toggleMenu} className="group flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-ink bg-butter">
              <span className="text-sm font-bold text-ink">
                {initials}
              </span>
            </div>
            <div className={`absolute right-0 top-12  ${isOpen ? "block" : "hidden"} transition-all duration-200`}>
              <ul className="w-48 space-y-1 rounded-md border-[1.5px] border-ink bg-paper p-2 shadow-[4px_4px_0_var(--butter)]">
                <li className="cursor-pointer rounded px-3 py-2 text-sm font-medium text-ink hover:bg-butter/30">
                  <Link href="/user/settings/profile">Profile</Link>
                </li>
                <li className="cursor-pointer rounded px-3 py-2 text-sm font-medium text-ink hover:bg-butter/30">
                  <Link href="/user/settings/security">Security</Link>
                </li>
                <li
                  onClick={handleLogout}
                  className="cursor-pointer rounded px-3 py-2 text-sm font-medium text-ink hover:bg-butter/30"
                >
                  Logout
                </li>
              </ul>
            </div>

          </div>
        </div>
      </div>
    </header>
  );
};

export default UserTopNavbar;
