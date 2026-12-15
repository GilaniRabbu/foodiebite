import Image from "next/image";
import ContainerWrapper from "@/components/common/ContainerWrapper";

export default function About() {
  return (
    <section className="py-20 lg:py-24">
      <ContainerWrapper>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image Section */}
          <div className="relative mx-auto w-full max-w-md" data-reveal="left">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-t-[999px] rounded-b-md bg-butter"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-md border-[1.5px] border-ink bg-paper">
              <Image
                src="/menu-img-3.jpg"
                alt="Healthy fresh dish"
                className="object-cover"
                fill
                sizes="(min-width: 768px) 28rem, 100vw"
                priority
              />
            </div>
          </div>

          {/* Content Section */}
          <div className="space-y-6" data-reveal="right" data-reveal-delay="150">
            {/* About Us Label */}
            <p className="eyebrow">About Us</p>
            {/* Main Heading */}
            <h2 className="text-4xl leading-[1.1] text-ink lg:text-5xl">
              We always provide quality food for you
            </h2>
            {/* Description Paragraphs */}
            <div className="space-y-4">
              <p className="max-w-xl text-lg leading-relaxed text-ink-soft">
                Lorem ipsum dolor sit amet consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <p className="max-w-xl text-lg leading-relaxed text-ink-soft">
                Lorem ipsum dolor sit amet consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>
            {/* View Menu Button */}
            <div className="pt-4">
              <button className="btn btn-primary btn-lg">
                View Menu
              </button>
            </div>
          </div>
        </div>
      </ContainerWrapper>
    </section>
  );
}
