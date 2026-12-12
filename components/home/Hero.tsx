import Image from "next/image";

/** Arched "pantry doorway" frame with an offset butter block behind it. */
function ArchFrame({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`} data-reveal="zoom" data-reveal-delay="150">
      {/* washi tape of tablecloth */}
      <div
        aria-hidden="true"
        className="gingham absolute -top-2 left-1/2 z-10 h-6 w-24 -translate-x-1/2 -rotate-3 border border-crust"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-3 translate-y-3 rounded-t-[999px] rounded-b-md bg-ink"
      />
      <div className="relative flex h-full w-full items-end justify-center overflow-hidden rounded-t-[999px] rounded-b-md border-[1.5px] border-ink bg-butter p-8 pb-10">
        <Image
          src="/hero-img.png"
          alt="Hero Image"
          width={320}
          height={320}
          priority
          className="float-slow h-auto w-full object-contain drop-shadow-[0_14px_14px_rgba(29,43,68,0.35)]"
        />
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <div className="py-10 lg:py-16">
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        {/* SMALL SCREEN IMAGE */}
        <ArchFrame className="mx-auto block h-[300px] w-[240px] sm:h-[360px] sm:w-[290px] lg:hidden" />
        {/* LEFT CONTENT */}
        <div className="space-y-7">
          <div className="space-y-4">
            <p className="eyebrow" data-reveal="up" data-reveal-delay="0">Welcome to</p>
            <h1 className="text-4xl leading-[1.08] text-ink sm:text-5xl xl:text-[3.25rem]" data-reveal="up" data-reveal-delay="120">
              FoodieBite Restaurant
              <br />
              and Enjoy{" "}
              <span className="marker whitespace-nowrap" data-reveal="marker" data-reveal-delay="900">The Food</span>
            </h1>
          </div>
          <p className="max-w-xl text-lg leading-relaxed text-ink-soft" data-reveal="up" data-reveal-delay="260">
            Discover delicious meals crafted with care and passion. From hearty
            breakfasts to gourmet dinners, FoodieBite offers a flavorful
            experience for every craving.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row" data-reveal="up" data-reveal-delay="400">
            <button className="btn btn-primary btn-lg">Reserve a Table</button>
            <button className="btn btn-outline btn-lg">About us</button>
          </div>
        </div>
        {/* RIGHT CONTENT */}
        <ArchFrame className="mx-auto hidden h-[500px] w-[400px] lg:block" />
      </div>
    </div>
  );
}
