"use client";
import React from "react";
import Link from "next/link";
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

const DesktopHeader = () => {
    const user = useSelector(selectCurrentUser);
    const handleLogout = useLogout();

    return (
        <ContainerWrapper className="hidden py-4 lg:block">
            <div className="flex items-center justify-between">
                <Logo />
                <nav className="flex items-center gap-9">
                    {navLinks.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="relative py-1 font-semibold text-ink-soft transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-[3px] after:w-0 after:bg-butter after:transition-all hover:text-ink hover:after:w-full"
                        >
                            {item.name}
                        </Link>
                    ))}
                </nav>
                <div className="flex items-center gap-3">
                    {user ? (
                        <>
                            <Link
                                href={
                                    user.role === "ADMIN"
                                        ? "/admin/dashboard"
                                        : "/user/dashboard"
                                }
                                className="btn btn-outline btn-sm"
                            >
                                Dashboard
                            </Link>
                            <button
                                type="button"
                                onClick={handleLogout}
                                className="btn btn-primary btn-sm"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                href="/signup"
                                className="btn btn-outline btn-sm"
                            >
                                Sign Up
                            </Link>
                            <Link
                                href="/login"
                                className="btn btn-primary btn-sm"
                            >
                                Log In
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </ContainerWrapper>
    );
};

export default DesktopHeader;
