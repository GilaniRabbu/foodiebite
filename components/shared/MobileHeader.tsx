"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useSelector } from "react-redux";
import Logo from "./Logo";
import ContainerWrapper from "../common/ContainerWrapper";
import { selectCurrentUser } from "@/redux/slice/authSlice";
import useLogout from "@/hooks/useLogout";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Meals", href: "/meals" },
  { name: "Booking", href: "/booking" },
  { name: "About us", href: "/about-us" },
  { name: "Contact", href: "/contact" },
];

const MobileHeader = () => {
  const [isOpen, setIsOpen] = useState(false);
  const user = useSelector(selectCurrentUser);
  const handleLogout = useLogout();

  return (
    <ContainerWrapper className="relative z-50 block py-4 lg:hidden">
      <div className="flex items-center justify-between">
        <Logo />
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Open menu"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border-[1.5px] border-ink text-ink"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-ink/50"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-72 transform border-l-[1.5px] border-ink bg-paper transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-crust p-4">
          <Logo />
          <button
            onClick={() => setIsOpen(false)}
            aria-label="Close menu"
            className="cursor-pointer text-ink"
          >
            <X size={24} />
          </button>
        </div>
        <div className="space-y-1 p-4">
          {navLinks.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="block rounded-md px-3 py-2.5 font-display text-xl text-ink hover:bg-butter/30"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <div className="mt-4 flex flex-col gap-2 border-t border-crust pt-5">
            {user ? (
              <>
                <Link
                  href={
                    user.role === "ADMIN" ? "/admin/dashboard" : "/user/dashboard"
                  }
                  onClick={() => setIsOpen(false)}
                  className="btn btn-outline"
                >
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    handleLogout();
                  }}
                  className="btn btn-primary"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/signup"
                  onClick={() => setIsOpen(false)}
                  className="btn btn-outline"
                >
                  Sign Up
                </Link>
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="btn btn-primary"
                >
                  Log In
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </ContainerWrapper>
  );
};

export default MobileHeader;
