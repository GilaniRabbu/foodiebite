"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ContainerWrapper from "@/components/common/ContainerWrapper";

const Footer = () => {
  const pathname = usePathname();
  const hideHeader =
    pathname.startsWith("/user") || pathname.startsWith("/admin");

  if (hideHeader) return null;
  return (
    <footer className="bg-ink text-flour">
      <div className="gingham-ink h-2" aria-hidden="true" />
      <ContainerWrapper className="py-12 lg:py-16">
        <div className="container mx-auto">
          <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Logo and Contact Info */}
            <div
              className="lg:col-span-1 lg:w-4/5"
              data-reveal="up"
              data-reveal-delay="0"
            >
              <h2 className="mb-4 font-display text-3xl text-butter">
                FoodieBite
              </h2>
              <p className="text-sm leading-relaxed text-flour/80">
                When you walk into FoodieBite, you can&apos;t help but sense the
                familiar charm of dinners at grandma&apos;s.
              </p>
            </div>

            {/* Pages */}
            <div data-reveal="up" data-reveal-delay="100">
              <h3 className="mb-4 font-display text-lg text-flour">Pages</h3>
              <ul className="space-y-2.5">
                <li>
                  <Link
                    href="#"
                    className="text-sm text-flour/80 underline-offset-4 transition-colors hover:text-butter hover:underline"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-sm text-flour/80 underline-offset-4 transition-colors hover:text-butter hover:underline"
                  >
                    Menu
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-sm text-flour/80 underline-offset-4 transition-colors hover:text-butter hover:underline"
                  >
                    Review
                  </Link>
                </li>
              </ul>
            </div>

            {/* Utility */}
            <div data-reveal="up" data-reveal-delay="200">
              <h3 className="mb-4 font-display text-lg text-flour">Utility</h3>
              <ul className="space-y-2.5">
                <li>
                  <Link
                    href="#"
                    className="text-sm text-flour/80 underline-offset-4 transition-colors hover:text-butter hover:underline"
                  >
                    License
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-sm text-flour/80 underline-offset-4 transition-colors hover:text-butter hover:underline"
                  >
                    Reservation Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-sm text-flour/80 underline-offset-4 transition-colors hover:text-butter hover:underline"
                  >
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div data-reveal="up" data-reveal-delay="300">
              <h3 className="mb-4 font-display text-lg text-flour">Contact</h3>
              <ul className="space-y-2.5">
                <li>
                  <Link
                    href="#"
                    className="text-sm text-flour/80 underline-offset-4 transition-colors hover:text-butter hover:underline"
                  >
                    123 Main Street, Downtown
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-sm text-flour/80 underline-offset-4 transition-colors hover:text-butter hover:underline"
                  >
                    +880 123-4567
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-sm text-flour/80 underline-offset-4 transition-colors hover:text-butter hover:underline"
                  >
                    foodiebite@gmail.com
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-flour/15 pt-8" data-reveal="fade">
            <p className="text-center text-sm text-flour/70">
              © 2025 GilaniRabbu. All Rights Reserved.
            </p>
          </div>
        </div>
      </ContainerWrapper>
    </footer>
  );
};

export default Footer;
