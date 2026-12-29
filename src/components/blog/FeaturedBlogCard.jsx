
"use client";

import { useEffect, useState } from "react";

const IMAGE_BASE_URL = (process.env.NEXT_PUBLIC_IMAGE_URL || "").replace(
  /\/+$/,
  ""
);

const getImageUrl = (path) => {
  if (!path) return "/assets/blog-1.webp";

  const imagePath = String(path).trim();

  // Keep absolute URLs and data URLs unchanged.
  if (/^(https?:)?\/\//i.test(imagePath) || imagePath.startsWith("data:")) {
    return imagePath;
  }

  // API returns paths such as "blog/images/example.webp".
  const cleanPath = imagePath.replace(/^\/+/, "");

  return IMAGE_BASE_URL
    ? `${IMAGE_BASE_URL}/${cleanPath}`
    : `/${cleanPath}`;
};

export default function FeaturedBlogCard({
  image = "/assets/blog-1.webp",
  title = "Understanding the Seven SQAAF Domains",
  description = "The framework looks daunting until you see how the seven domains actually fit together. This is the piece we send every new coordinator — domains, sub-domains, the 84 standards beneath them, and where the real work sits.",
  href = "/blog-domains.html",
  onShare,
}) {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

  const imageUrl = getImageUrl(image);

  // Scroll lock + Escape to close
  useEffect(() => {
    if (!open) return;

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") closeModal();
    };

    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Auto-dismiss toast
  useEffect(() => {
    if (!toast) return;

    const t = setTimeout(() => setToast(null), 2400);

    return () => clearTimeout(t);
  }, [toast]);

  const openModal = () => {
    setSent(false);
    setOpen(true);
  };

  const closeModal = () => {
    setOpen(false);
    setSent(false);
  };

  const submit = async (e) => {
    e.preventDefault();

    setSubmitting(true);

    // TODO: POST to your real endpoint
    await new Promise((r) => setTimeout(r, 400));

    setSubmitting(false);
    setSent(true);
  };

  /**
   * Share the featured guide.
   * Order of preference:
   * 1. Native Web Share API
   * 2. WhatsApp share URL
   * 3. Clipboard copy
   */
  const handleShare = async () => {
    const url =
      typeof window !== "undefined"
        ? `${window.location.origin}${href}`
        : `https://www.luneblaze.com${href}`;

    // 1. Native share sheet
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title,
          text: description,
          url,
        });

        setToast("Shared");
        onShare?.({ title, url });

        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }

    // 2. WhatsApp share
    try {
      const waUrl = `https://wa.me/?text=${encodeURIComponent(
        `${title} — ${url}`
      )}`;

      const w = window.open(waUrl, "_blank", "noopener,noreferrer");

      if (!w) throw new Error("popup blocked");

      setToast("Opening WhatsApp…");
      onShare?.({ title, url });

      return;
    } catch {
      // Fall through to clipboard.
    }

    // 3. Clipboard
    try {
      await navigator.clipboard.writeText(url);

      setToast("Link copied");
      onShare?.({ title, url });
    } catch {
      setToast(`Copy this link: ${url}`);
    }
  };

  return (
    <>
      <style jsx>{`
        .featured-blog-card {
          display: grid;
          grid-template-columns: minmax(0, 1.16fr) minmax(0, 0.84fr);
          gap: clamp(18px, 2.2vw, 32px);
          align-items: center;
          background: #fff;
          border: 1px solid #dceaec;
          border-radius: 10px;
          padding: clamp(16px, 1.8vw, 22px);
          margin-bottom: clamp(20px, 2.4vw, 30px);
          box-shadow:
            0 2px 4px rgba(23, 35, 38, 0.03),
            0 34px 68px -44px rgba(15, 60, 66, 0.45);
        }

        .featured-blog-image {
          position: relative;
          width: 100%;
          min-width: 0;
          aspect-ratio: 1.5 / 1;
          border-radius: 8px;
          overflow: hidden;
          background: #edf4f5;
        }

        .featured-blog-image img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: contain;
          background: #edf7f8;
          display: block;
        }

        .featured-blog-content {
          min-width: 0;
        }

        .featured-blog-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          margin-top: 18px;
        }

        .featured-blog-meta-item {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 12.5px;
          font-weight: 600;
          color: #3e5257;
        }

        .featured-blog-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 22px;
        }

        .featured-primary-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          background: #17aeb9;
          color: #fff;
          border: none;
          border-radius: 10px;
          padding: 13px 22px;
          font-family: inherit;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 12px 26px -12px rgba(23, 174, 185, 0.85);
          transition: transform 0.28s ease;
        }

        .featured-share-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: #fff;
          color: #25936b;
          border: 1px solid #c7e7d9;
          border-radius: 10px;
          padding: 12px 18px;
          font-size: 13.5px;
          font-weight: 700;
          cursor: pointer;
          transition:
            background 0.28s ease,
            color 0.28s ease,
            border-color 0.28s ease;
        }

        .featured-modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 120;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding: clamp(16px, 4vh, 48px) 16px;
          overflow-y: auto;
          background: rgba(11, 32, 35, 0.44);
          backdrop-filter: blur(7px);
        }

        .featured-modal {
          position: relative;
          width: 100%;
          max-width: 520px;
          margin: auto;
          background: #fff;
          border: 1px solid #dceaec;
          border-radius: 26px;
          box-shadow: 0 44px 96px -32px rgba(11, 32, 35, 0.6);
          overflow: hidden;
        }

        .featured-modal-header {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          padding: 24px clamp(20px, 3vw, 30px) 0;
        }

        .featured-modal-form {
          padding: 22px clamp(20px, 3vw, 30px)
            clamp(22px, 3vw, 30px);
          display: grid;
          gap: 13px;
        }

        .featured-form-input {
          width: 100%;
          box-sizing: border-box;
          padding: 12px 14px;
          font-size: 14px;
          color: #152a2e;
          background: #fcfefe;
          border: 1px solid #dceaec;
          border-radius: 12px;
          outline: none;
          transition:
            border-color 0.2s ease,
            box-shadow 0.2s ease;
        }

        .featured-toast {
          position: fixed;
          left: 50%;
          bottom: clamp(88px, 11vh, 110px);
          transform: translateX(-50%);
          z-index: 118;
          display: inline-flex;
          align-items: center;
          gap: 9px;
          max-width: calc(100vw - 32px);
          background: #152a2e;
          color: #fff;
          border-radius: 999px;
          padding: 11px 19px;
          font-size: 12.5px;
          font-weight: 700;
          box-shadow: 0 20px 40px -18px rgba(11, 32, 35, 0.6);
          overflow-wrap: anywhere;
        }

        /* Laptop */
        @media (max-width: 1024px) {
          .featured-blog-card {
            grid-template-columns: minmax(0, 1fr) minmax(0, 0.9fr);
            gap: 20px;
          }

          .featured-blog-meta {
            gap: 12px;
          }
        }

        /* Tablet */
        @media (max-width: 768px) {
          .featured-blog-card {
            grid-template-columns: 1fr;
            gap: 20px;
            padding: 16px;
          }

          .featured-blog-image {
            aspect-ratio: 16 / 9;
          }

          .featured-blog-meta {
            gap: 12px 18px;
          }

          .featured-blog-actions {
            margin-top: 20px;
          }
        }

        /* Mobile */
        @media (max-width: 520px) {
          .featured-blog-card {
            grid-template-columns: minmax(0, 1fr);
            gap: 17px;
            padding: 12px;
            margin-bottom: 22px;
            border-radius: 10px;
          }

          .featured-blog-image {
            aspect-ratio: 16 / 10;
            min-height: 0;
          }

          .featured-blog-meta {
            display: grid;
            grid-template-columns: 1fr;
            gap: 10px;
            margin-top: 15px;
          }

          .featured-blog-meta-item {
            font-size: 12px;
          }

          .featured-blog-actions {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 9px;
            margin-top: 19px;
          }

          .featured-primary-button,
          .featured-share-button {
            width: 100%;
            padding: 12px 10px;
            font-size: 12.5px;
          }

          .featured-modal-overlay {
            padding: 12px;
          }

          .featured-modal {
            border-radius: 19px;
          }

          .featured-modal-header {
            padding: 20px 17px 0;
          }

          .featured-modal-form {
            padding: 20px 17px 22px;
          }

          .featured-toast {
            bottom: 25px;
            width: max-content;
            max-width: calc(100vw - 30px);
            text-align: center;
          }
        }

        /* Very small mobile */
        @media (max-width: 360px) {
          .featured-blog-card {
            padding: 10px;
          }

          .featured-blog-actions {
            grid-template-columns: 1fr;
          }

          .featured-primary-button,
          .featured-share-button {
            width: 100%;
          }

          .featured-modal-header {
            gap: 8px;
          }
        }

        @media (hover: hover) and (pointer: fine) {
          .featured-primary-button:hover {
            transform: translateY(-3px);
          }

          .featured-share-button:hover {
            background: #25936b;
            color: #fff;
            border-color: #25936b;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .featured-primary-button,
          .featured-share-button {
            transition: none;
          }
        }
      `}</style>

      {/* Featured blog card */}
      <div className="featured-blog-card">
        {/* Image */}
        <div className="featured-blog-image">
          <img
            src={imageUrl}
            alt={title || "Featured blog"}
            loading="lazy"
            onError={(e) => {
              // Avoid an infinite fallback loop.
              if (e.currentTarget.src.endsWith("/assets/blog-1.webp")) return;

              e.currentTarget.src = "/assets/blog-1.webp";
            }}
          />

          <span
            style={{
              position: "absolute",
              top: 13,
              left: 13,
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              padding: "6px 12px",
              background: "rgba(196,55,60,.96)",
              borderRadius: 4,
              fontSize: 9.5,
              fontWeight: 800,
              letterSpacing: ".1em",
              color: "#fff",
            }}
          >
            GUIDE
          </span>
        </div>

        {/* Content */}
        <div className="featured-blog-content">
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              padding: "5px 12px",
              background: "#E4F5F6",
              borderRadius: 4,
              fontSize: 9.5,
              fontWeight: 800,
              letterSpacing: ".12em",
              color: "#0E7A83",
            }}
          >
            EDITOR&apos;S PICK
          </span>

          <h2
            style={{
              margin: "14px 0 0",
              fontSize: "clamp(20px, 2.2vw, 29px)",
              lineHeight: 1.16,
              letterSpacing: "-.028em",
              fontWeight: 800,
              color: "#152A2E",
              overflowWrap: "anywhere",
            }}
          >
            {title}
          </h2>

          <p
            style={{
              margin: "12px 0 0",
              fontSize: "clamp(13.5px, 1.05vw, 15.5px)",
              lineHeight: 1.64,
              color: "#5F7175",
            }}
          >
            {description}
          </p>

          {/* Meta information */}
          <div className="featured-blog-meta">
            {[
              { label: "8 min read", icon: "cal" },
              { label: "Beginner friendly", icon: "clock" },
              { label: "Updated for this cycle", icon: "user" },
            ].map((m) => (
              <span key={m.label} className="featured-blog-meta-item">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#0E8B95"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {m.icon === "cal" && (
                    <>
                      <rect x="4" y="5" width="16" height="15" rx="2.5" />
                      <path d="M8 3.5v3M16 3.5v3M4 10h16" />
                    </>
                  )}

                  {m.icon === "clock" && (
                    <>
                      <circle cx="12" cy="12" r="8.5" />
                      <path d="M12 7.5V12l3 2" />
                    </>
                  )}

                  {m.icon === "user" && (
                    <>
                      <circle cx="9" cy="8.5" r="3.2" />
                      <path d="M3 20c0-3.3 2.7-5 6-5s6 1.7 6 5" />
                      <path d="M16 6.8a3 3 0 0 1 0 5.9" />
                    </>
                  )}
                </svg>

                {m.label}
              </span>
            ))}
          </div>

          {/* Action buttons */}
          <div className="featured-blog-actions">
            <button
              type="button"
              onClick={openModal}
              className="featured-primary-button"
            >
              Read the guide

              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 12h14" />
                <path d="M12 6l6 6-6 6" />
              </svg>
            </button>

            <button
              type="button"
              onClick={handleShare}
              aria-label="Share this guide"
              className="featured-share-button"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12.04 2.5c-5.2 0-9.42 4.2-9.42 9.4 0 1.65.44 3.27 1.26 4.7L2.5 21.5l5.05-1.32a9.45 9.45 0 0 0 4.49 1.14c5.2 0 9.42-4.22 9.42-9.42 0-5.2-4.22-9.4-9.42-9.4Zm5.5 13.3c-.23.65-1.35 1.25-1.87 1.3-.52.06-1 .1-1.83-.22a13.6 13.6 0 0 1-4.06-2.6 10.6 10.6 0 0 1-2.2-3.1c-.24-.6-.26-1.12-.18-1.5.08-.4.5-.93.68-1.12.19-.2.36-.24.5-.24h.36c.13 0 .3-.03.47.35.17.4.6 1.46.65 1.57.05.1.08.23 0 .37-.07.14-.32.47-.47.63-.09.1-.2.2-.07.42.44.75.98 1.4 1.63 1.94.4.34.8.6 1.34.87.2.1.33.09.46-.05.13-.15.55-.63.7-.85.14-.22.28-.18.47-.11.2.07 1.24.6 1.46.7.21.11.35.17.4.26.05.1.05.55-.18 1.2Z" />
              </svg>

              Share
            </button>
          </div>
        </div>
      </div>

      {/* Share toast */}
      {toast && (
        <div role="status" className="featured-toast">
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#6EE7B7"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>

          {toast}
        </div>
      )}

      {/* Get new posts modal */}
      {open && (
        <div
          role="presentation"
          onClick={closeModal}
          className="featured-modal-overlay"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Get new posts"
            onClick={(e) => e.stopPropagation()}
            className="featured-modal"
          >
            {/* Modal header */}
            <div className="featured-modal-header">
              <div style={{ flex: 1, minWidth: 0 }}>
                <h2
                  style={{
                    margin: 0,
                    fontSize: "clamp(20px, 2.1vw, 25px)",
                    fontWeight: 800,
                    letterSpacing: "-.028em",
                    color: "#152A2E",
                    lineHeight: 1.18,
                  }}
                >
                  Get new posts
                </h2>

                <p
                  style={{
                    margin: "9px 0 0",
                    fontSize: 14,
                    lineHeight: 1.6,
                    color: "#5F7175",
                  }}
                >
                  Tell us where to send new writing.
                </p>
              </div>

              <button
                onClick={closeModal}
                aria-label="Close"
                style={{
                  flex: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 36,
                  height: 36,
                  background: "#F4F9FA",
                  border: "1px solid #E4EEEF",
                  borderRadius: "50%",
                  cursor: "pointer",
                  color: "#3E5257",
                }}
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                >
                  <path d="M6 6l12 12" />
                  <path d="M18 6L6 18" />
                </svg>
              </button>
            </div>

            {/* Subscription form */}
            {!sent && (
              <form onSubmit={submit} className="featured-modal-form">
                {[
                  {
                    name: "name",
                    label: "Full name",
                    placeholder: "Your name",
                    type: "text",
                  },
                  {
                    name: "institution",
                    label: "Institution",
                    placeholder: "School or college name",
                    type: "text",
                  },
                  {
                    name: "email",
                    label: "Work email",
                    placeholder: "name@institution.edu",
                    type: "email",
                  },
                ].map((f) => (
                  <label
                    key={f.name}
                    style={{
                      display: "grid",
                      gap: 7,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: "#3E5257",
                      }}
                    >
                      {f.label}
                    </span>

                    <input
                      required
                      name={f.name}
                      type={f.type}
                      placeholder={f.placeholder}
                      className="featured-form-input"
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = "#17AEB9";
                        e.currentTarget.style.boxShadow =
                          "0 0 0 3px rgba(23,174,185,.14)";
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = "#DCEAEC";
                        e.currentTarget.style.boxShadow = "none";
                      }}
                    />
                  </label>
                ))}

                <button
                  type="submit"
                  disabled={submitting}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 9,
                    width: "100%",
                    marginTop: 4,
                    background: "#17AEB9",
                    color: "#fff",
                    border: "none",
                    borderRadius: 10,
                    padding: "15px 24px",
                    fontSize: 15,
                    fontWeight: 700,
                    cursor: submitting ? "not-allowed" : "pointer",
                    opacity: submitting ? 0.7 : 1,
                    boxShadow: "0 12px 26px -12px rgba(23,174,185,.85)",
                  }}
                >
                  {submitting ? "Subscribing…" : "Subscribe"}

                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 12h14" />
                    <path d="M12 6l6 6-6 6" />
                  </svg>
                </button>
              </form>
            )}

            {/* Success state */}
            {sent && (
              <div
                style={{
                  padding: "26px clamp(20px, 3vw, 30px) 30px",
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    background: "#E8F7EF",
                    color: "#0E9F6E",
                    marginTop: 8,
                  }}
                >
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>

                <h3
                  style={{
                    margin: "18px 0 0",
                    fontSize: 21,
                    fontWeight: 800,
                    letterSpacing: "-.025em",
                    color: "#152A2E",
                  }}
                >
                  You are subscribed
                </h3>

                <p
                  style={{
                    margin: "9px 0 0",
                    fontSize: 14.5,
                    lineHeight: 1.62,
                    color: "#5F7175",
                    maxWidth: "40ch",
                  }}
                >
                  New guides and practice notes will land in your inbox.
                </p>

                <button
                  onClick={closeModal}
                  style={{
                    marginTop: 22,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 9,
                    background: "#fff",
                    color: "#152A2E",
                    border: "1px solid #CFE8EA",
                    borderRadius: 10,
                    padding: "13px 24px",
                    fontSize: 14.5,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Back to blogs
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
