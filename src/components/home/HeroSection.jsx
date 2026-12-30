import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[#D6E3E5] bg-white">
      {/* Background image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "url('/assets/lb-acchome.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Horizontal fade */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg,#fff 0,#fff 42%,rgba(255,255,255,.7) 62%,rgba(255,255,255,.2))",
        }}
      />

      {/* Decorative layers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg,rgba(248,253,253,.6) 0%,rgba(241,250,251,.75) 46%,rgba(233,246,248,.9) 100%)",
          }}
        />

        <div
          className="absolute inset-0 opacity-[0.26]"
          style={{
            backgroundImage:
              "radial-gradient(circle,rgba(23,174,185,.22) 1.1px,transparent 1.1px)",
            backgroundSize: "30px 30px",
            animation: "lbGridPan 44s linear infinite",
          }}
        />

        <div
          className="absolute"
          style={{
            top: "-30%",
            right: "-10%",
            width: "min(940px,96vw)",
            height: "min(940px,96vw)",
            animation: "lbSpin 150s linear infinite",
          }}
        >
          <div className="absolute inset-0 rounded-full border border-[rgba(23,174,185,.13)]" />

          <div
            className="absolute rounded-full border border-dashed border-[rgba(23,174,185,.12)]"
            style={{ inset: "18%" }}
          />

          <div
            className="absolute rounded-full border border-[rgba(91,91,214,.09)]"
            style={{ inset: "36%" }}
          />
        </div>
      </div>

      {/* Main hero content */}
      <div
        className="
          relative mx-auto grid max-w-[1440px]
          grid-cols-1 items-center lg:items-start
          gap-5 sm:gap-7 md:gap-9 lg:grid-cols-2 lg:gap-10 xl:gap-14
          px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12
          pt-3 sm:pt-4 md:pt-5 lg:pt-8
          pb-10 sm:pb-12 md:pb-14 lg:pb-16
        "
      >
        {/* RIGHT VIDEO — First on mobile */}
        <div className="relative order-1 flex w-full items-start justify-center lg:order-2">
          <div className="w-full max-w-[650px] lg:max-w-none">
            <video
              src="/assets/Luneblaze-Ecosystem-loop.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-label="Luneblaze Education Quality Ecosystem animation"
              className="block h-auto w-full object-contain"
              style={{
                border: "none",
                outline: "none",
                boxShadow: "none",
                background: "transparent",
                mixBlendMode: "multiply",
              }}
            />
          </div>
        </div>

        {/* LEFT CONTENT — Below video on mobile */}
        <div className="order-2 min-w-0 lg:order-1 lg:pt-4">
          {/* Badge */}
          <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#BEE2E6] bg-[rgba(223,241,243,.9)] px-3 py-[6px] text-[9px] sm:text-[10px] md:text-[10.5px] font-extrabold uppercase tracking-[.12em] sm:tracking-[.16em] text-[#0E7A83]">
            <span
              className="block h-[6px] w-[6px] shrink-0 rounded-full bg-[#17AEB9]"
              style={{
                animation: "lbPulse 2.4s ease-in-out infinite",
              }}
            />
            AI-powered quality systems for education
          </span>

          {/* Heading */}
          <h1
            className="
              mt-4 sm:mt-5
              font-extrabold
              leading-[1.06]
              tracking-[-.035em]
              text-[#152A2E]
              text-[clamp(36px,5.2vw,68px)]
            "
          >
            Drive institutional <span className="text-[#17AEB9]">quality.</span>
            <br className="hidden sm:block" />
            <span className="block mt-1 sm:mt-0">
              Inspire <span className="text-[#17AEB9]">excellence.</span>
            </span>
          </h1>

          {/* Description */}
          <p className="mt-4 sm:mt-[22px] max-w-[560px] text-pretty text-[15px] sm:text-[16px] lg:text-[17px] xl:text-[18px] leading-[1.65] sm:leading-[1.7] text-[#4C6165]">
            Build your institution’s Quality Muscle with an AI-powered,
            end-to-end Education Quality Ecosystem. Bring together an
            intelligent platform, empowered quality teams, hands-on
            implementation and continuous performance monitoring to build strong
            Quality Systems, drive Continuous Excellence and strengthen
            Governance.
          </p>

          {/* CTA Buttons */}
          <div className="mt-6 sm:mt-8 flex flex-row flex-wrap gap-3">
            <Link
              href="/book-a-demo"
              className="
                inline-flex items-center justify-center gap-[10px]
                rounded-[10px]
                bg-[#17AEB9]
                px-4 sm:px-[26px]
                py-3.5 sm:py-4
                text-[12px] sm:text-[15px] lg:text-[16px]
                font-bold text-white
                shadow-[0_10px_24px_-14px_rgba(23,174,185,.9)]
                transition-colors hover:bg-[#0E8B95]
                whitespace-nowrap
              "
            >
              Book a Demo <span>↗</span>
            </Link>

            <Link
              href="#ecosystem"
              className="
                inline-flex items-center justify-center
                rounded-[10px]
                border border-[#C9D9DC]
                bg-white
                px-3 sm:px-[22px] lg:px-[26px]
                py-3.5 sm:py-4
                text-center
                text-[11px] sm:text-[15px] lg:text-[16px]
                font-bold text-[#152A2E]
                transition-colors hover:border-[#17AEB9]
                whitespace-nowrap
              "
            >
              Explore Our Quality Ecosystem
            </Link>
          </div>

          {/* Audience */}
          <div className="mt-5 sm:mt-[22px] text-[12px] sm:text-[13px] md:text-[14px] font-semibold leading-relaxed text-[#6A7C80]">
            For schools, colleges, universities &amp; groups of institutions
          </div>
        </div>
      </div>
    </section>
  );
}