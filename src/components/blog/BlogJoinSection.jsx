
"use client";

export default function BlogJoinSection({
  title = "New Posts on WhatsApp",
  description = "Join the Luneblaze quality group and get new guides, templates and practice notes as they are published — alongside coordinators working through the same problems.",
  whatsappHref = "https://wa.me/918810418840?text=Hi%20Luneblaze%2C%20please%20add%20me%20to%20the%20quality%20WhatsApp%20group.",
  whatsappLabel = "Join the WhatsApp Group",
  newsletterHref = "https://www.linkedin.com/newsletters/7125753253224493056/",
  newsletterLabel = "Email newsletter instead",
}) {
  return (
    <section id="join" className="blog-join">
      <style>{`
        .blog-join {
          position: relative;
          padding: clamp(38px, 4.8vw, 72px) clamp(16px, 4vw, 52px);
          background: #FCFDFD;
          overflow: hidden;
          width: 100%;
        }

        .blog-join-inner {
          position: relative;
          max-width: 1000px;
          margin: 0 auto;
          text-align: center;
        }

        .blog-join-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 56px;
          height: 56px;
          border-radius: 10px;
          background: #25936B;
          color: #fff;
          box-shadow: 0 16px 32px -14px rgba(37,147,107,.7);
        }

        .blog-join-title {
          margin: 18px 0 0;
          font-size: clamp(24px, 3vw, 38px);
          line-height: 1.15;
          letter-spacing: -.032em;
          font-weight: 800;
          color: #152A2E;
        }

        .blog-join-description {
          margin: 14px auto 0;
          max-width: 56ch;
          font-size: clamp(14px, 1.08vw, 16.5px);
          line-height: 1.65;
          color: #5F7175;
        }

        .blog-join-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          justify-content: center;
          margin-top: 26px;
        }

        .blog-join-primary,
        .blog-join-secondary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          transition: transform .25s ease, border-color .25s ease;
        }

        .blog-join-primary {
          background: #25936B;
          color: #fff;
          padding: 15px 26px;
          box-shadow: 0 12px 28px -10px rgba(37,147,107,.8);
        }

        .blog-join-secondary {
          background: #fff;
          color: #152A2E;
          border: 1px solid #CFE8EA;
          padding: 14px 24px;
        }

        .blog-join-primary:hover,
        .blog-join-secondary:hover {
          transform: translateY(-3px);
        }

        .blog-join-secondary:hover {
          border-color: #17AEB9;
        }

        @media (max-width: 640px) {
          .blog-join {
            padding: 42px 18px;
          }

          .blog-join-icon {
            width: 50px;
            height: 50px;
          }

          .blog-join-icon svg {
            width: 25px;
            height: 25px;
          }

          .blog-join-title {
            font-size: clamp(23px, 7vw, 30px);
            margin-top: 15px;
          }

          .blog-join-description {
            font-size: 14px;
            line-height: 1.7;
            margin-top: 12px;
          }

          .blog-join-actions {
            flex-direction: column;
            align-items: stretch;
            gap: 11px;
            margin-top: 22px;
          }

          .blog-join-primary,
          .blog-join-secondary {
            width: 100%;
            min-height: 48px;
            padding: 13px 16px;
            font-size: 13px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .blog-join-primary,
          .blog-join-secondary {
            transition: none;
          }
        }
      `}</style>

      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: 0.42,
          backgroundImage:
            "radial-gradient(circle,rgba(23,174,185,.18) 1.1px,transparent 1.1px)",
          backgroundSize: "28px 28px",
          animation: "lbGridPan 42s linear infinite",
        }}
      />

      <div className="blog-join-inner">
        <span className="blog-join-icon" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.04 2.5c-5.2 0-9.42 4.2-9.42 9.4 0 1.65.44 3.27 1.26 4.7L2.5 21.5l5.05-1.32a9.45 9.45 0 0 0 4.49 1.14c5.2 0 9.42-4.22 9.42-9.42 0-5.2-4.22-9.4-9.42-9.4Zm5.5 13.3c-.23.65-1.35 1.25-1.87 1.3-.52.06-1 .1-1.83-.22a13.6 13.6 0 0 1-4.06-2.6 10.6 10.6 0 0 1-2.2-3.1c-.24-.6-.26-1.12-.18-1.5.08-.4.5-.93.68-1.12.19-.2.36-.24.5-.24h.36c.13 0 .3-.03.47.35.17.4.6 1.46.65 1.57.05.1.08.23 0 .37-.07.14-.32.47-.47.63-.09.1-.2.2-.07.42.44.75.98 1.4 1.63 1.94.4.34.8.6 1.34.87.2.1.33.09.46-.05.13-.15.55-.63.7-.85.14-.22.28-.18.47-.11.2.07 1.24.6 1.46.7.21.11.35.17.4.26.05.1.05.55-.18 1.2Z" />
          </svg>
        </span>

        <h2 className="blog-join-title">{title}</h2>

        <p className="blog-join-description">{description}</p>

        <div className="blog-join-actions">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="blog-join-primary"
          >
            {whatsappLabel}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 12h14" />
              <path d="M12 6l6 6-6 6" />
            </svg>
          </a>

          <a
            href={newsletterHref}
            target="_blank"
            rel="noopener noreferrer"
            className="blog-join-secondary"
          >
            {newsletterLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
