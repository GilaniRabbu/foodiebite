import Link from "next/link";
import { UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-5 pt-20 pb-16">
      <div className="max-w-lg space-y-7 text-center">
        <div className="relative mx-auto h-24 w-24">
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-full bg-ink"
          />
          <div className="relative flex h-full w-full items-center justify-center rounded-full border-[1.5px] border-ink bg-butter">
            <UtensilsCrossed className="h-10 w-10 text-ink" />
          </div>
        </div>

        <div className="space-y-4">
          <p className="eyebrow">Error 404</p>
          <h1 className="text-5xl uppercase leading-none tracking-wide text-ink">
            Page not found
          </h1>
          <p className="text-ink-soft">
            Sorry, we couldn&apos;t find the page you&apos;re looking for. It
            may have been moved or no longer exists.
          </p>
        </div>

        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href="/">Back to Home</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/meals">Browse Meals</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
