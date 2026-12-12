import { Utensils } from "lucide-react";
import Link from "next/link";
import React from "react";

type LogoProps = {
  /** "dark" is for use on Enamel Ink backgrounds (sidebar, contact panel). */
  tone?: "light" | "dark";
  /** Smaller mark + wordmark, for the narrow dashboard sidebar. */
  compact?: boolean;
};

const Logo = ({ tone = "light", compact = false }: LogoProps) => {
  return (
    <Link
      href="/"
      className={`group flex items-center ${compact ? "gap-2" : "gap-2.5"}`}
    >
      <span
        className={`flex shrink-0 -rotate-6 ${compact ? "h-8 w-8" : "h-9 w-9"} items-center justify-center rounded-md border-[1.5px] border-jam-deep bg-jam shadow-[0_2px_0_var(--jam-deep)] transition-transform group-hover:rotate-0`}
      >
        <Utensils
          size={compact ? 16 : 18}
          strokeWidth={2}
          absoluteStrokeWidth={true}
          className="text-paper"
        />
      </span>
      <span
        className={`font-display leading-none ${compact ? "text-xl" : "text-2xl"} ${
          tone === "dark" ? "text-flour" : "text-ink"
        }`}
      >
        FoodieBite
      </span>
    </Link>
  );
};

export default Logo;
