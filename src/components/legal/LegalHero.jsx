
"use client";

export default function LegalHero({
  eyebrow = "Privacy",
  title = "Privacy Policy",
  intro = "Luneblaze's mission is to connect people through the network and allow them to organise sessions in real time, helping themselves and others leave a better world behind. Central to this mission is our commitment to be transparent with you about the data we collect and how it is used and shared. By using our Services, you consent to our use of your data under this Privacy Policy.",
  updated = "Last updated: August 2026 · Avadna Services Pvt Ltd, Faridabad, Haryana 121006, India",
}) {
  return (
    <section className="legal-hero" id="hero">
      <style>{`
        .legal-hero {
          position: relative;
          width: 100%;
          padding:
            clamp(55px, 5vw, 110px)
            clamp(16px, 4vw, 52px)
            clamp(28px, 2.8vw, 38px);
          overflow: hidden;
          background: #fff;
          border-bottom: 1px solid #D6E3E5;
        }

        .legal-hero-pattern {
          position: absolute;
          inset: 0;
          pointer-events: none;
          opacity: .24;
          background-image:
            radial-gradient(
              circle,
              rgba(23,174,185,.22) 1.1px,
              transparent 1.1px
            );
          background-size: 30px 30px;
          animation: lbGridPan 44s linear infinite;
        }

        .legal-hero-container {
          position: relative;
          width: 100%;
          max-width: 1100px;
          margin: 0 auto;
        }

        .legal-hero-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 7px 14px;
          background: #DFF1F3;
          border: 1px solid #BEE2E6;
          border-radius: 999px;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .16em;
          text-transform: uppercase;
          color: #0E7A83;
          white-space: nowrap;
        }

        .legal-hero-title {
          margin: 18px 0 0;
          font-size: clamp(29px, 3.6vw, 46px);
          line-height: 1.12;
          letter-spacing: -.034em;
          font-weight: 800;
          color: #152A2E;
          overflow-wrap: anywhere;
        }

        .legal-hero-intro {
          margin: 16px 0 0;
          max-width: 70ch;
          font-size: clamp(14.5px, 1.15vw, 17px);
          line-height: 1.7;
          color: #4C6165;
        }

        .legal-hero-updated {
          margin: 14px 0 0;
          font-size: 12px;
          line-height: 1.6;
          font-weight: 700;
          color: #8A9B9E;
        }

        @media (max-width: 640px) {
          .legal-hero {
            padding: 55px 18px 28px;
          }

          .legal-hero-eyebrow {
            font-size: 9px;
            padding: 6px 12px;
          }

          .legal-hero-title {
            margin-top: 15px;
            font-size: clamp(28px, 8vw, 36px);
            line-height: 1.15;
          }

          .legal-hero-intro {
            margin-top: 13px;
            font-size: 14px;
            line-height: 1.7;
          }

          .legal-hero-updated {
            margin-top: 12px;
            font-size: 11px;
            line-height: 1.6;
          }
        }

        @media (max-width: 380px) {
          .legal-hero {
            padding-left: 15px;
            padding-right: 15px;
          }

          .legal-hero-title {
            font-size: 28px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .legal-hero-pattern {
            animation: none;
          }
        }
      `}</style>

      <div
        aria-hidden="true"
        className="legal-hero-pattern"
      />

      <div className="legal-hero-container">
        <span className="legal-hero-eyebrow">
          {eyebrow}
        </span>

        <h1 className="legal-hero-title">
          {title}
        </h1>

        <p className="legal-hero-intro">
          {intro}
        </p>

        <p className="legal-hero-updated">
          {updated}
        </p>
      </div>
    </section>
  );
}
