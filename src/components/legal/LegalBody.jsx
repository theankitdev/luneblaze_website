
"use client";

import { useState } from "react";

export default function LegalBody({
  sections = [],
  contactEmail = "contact@luneblaze.com",
}) {
  const [contentsOpen, setContentsOpen] = useState(false);

  return (
    <section id="body" className="legal-body">
      <style>{`
        .legal-body {
          position: relative;
          padding: clamp(24px, 2.8vw, 40px)
                   clamp(16px, 4vw, 52px)
                   clamp(40px, 4.6vw, 68px);
          background: #FCFDFD;
          width: 100%;
        }

        .legal-container {
          position: relative;
          width: 100%;
          max-width: 1100px;
          margin: 0 auto;
        }

        .legal-grid {
          display: grid;
          grid-template-columns: minmax(0, 244px) minmax(0, 1fr);
          gap: clamp(20px, 2.6vw, 44px);
          align-items: start;
        }

        .legal-nav {
          position: sticky;
          top: 96px;
          align-self: start;
          background: #fff;
          border: 1px solid #E4EEEF;
          border-radius: 10px;
          padding: 18px 14px;
          max-height: calc(100vh - 130px);
          overflow-y: auto;
          overscroll-behavior: contain;
          scrollbar-width: none;
        }

        .legal-nav::-webkit-scrollbar {
          width: 0;
          height: 0;
        }

        .legal-nav-heading {
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .16em;
          text-transform: uppercase;
          color: #8A9B9E;
          padding: 0 10px 12px;
        }

        .legal-nav-list {
          display: grid;
          gap: 2px;
        }

        .legal-nav-link {
          display: flex;
          gap: 10px;
          align-items: flex-start;
          padding: 10px;
          border-radius: 5px;
          font-size: 13px;
          font-weight: 600;
          line-height: 1.45;
          color: #5F7175;
          text-decoration: none;
          transition: background .22s ease, color .22s ease;
        }

        .legal-nav-link:hover {
          background: #F1F7F8;
          color: #0E8B95;
        }

        .legal-nav-number {
          flex: none;
          font-weight: 800;
          color: #9BABAE;
        }

        .legal-mobile-toggle {
          display: none;
        }

        .legal-content {
          display: grid;
          min-width: 0;
          overflow-wrap: anywhere;
        }

        .legal-section {
          scroll-margin-top: 104px;
          padding-top: clamp(28px, 3.2vw, 44px);
          min-width: 0;
        }

        .legal-section-heading {
          display: flex;
          align-items: baseline;
          gap: 12px;
        }

        .legal-section-number {
          flex: none;
          font-size: clamp(17px, 1.7vw, 21px);
          font-weight: 800;
          letter-spacing: -.02em;
          color: #17AEB9;
        }

        .legal-section-title {
          margin: 0;
          font-size: clamp(20px, 2.1vw, 27px);
          line-height: 1.22;
          letter-spacing: -.028em;
          font-weight: 800;
          color: #152A2E;
        }

        .legal-lede {
          margin: 13px 0 0;
          font-size: clamp(14.5px, 1.15vw, 16px);
          line-height: 1.62;
          font-weight: 700;
          color: #0E7A83;
        }

        .legal-paragraph {
          margin: 14px 0 0;
          font-size: clamp(15px, 1.2vw, 17px);
          line-height: 1.78;
          color: #3E5257;
        }

        .legal-paragraph strong {
          color: #152A2E;
        }

        .legal-list {
          margin: 14px 0 0;
          padding: 0;
          list-style: none;
          display: grid;
          gap: 11px;
        }

        .legal-list-item {
          display: flex;
          align-items: flex-start;
          gap: 11px;
          font-size: clamp(15px, 1.2vw, 17px);
          line-height: 1.74;
          color: #3E5257;
        }

        .legal-list-dot {
          flex: none;
          width: 5px;
          height: 5px;
          margin-top: 11px;
          border-radius: 50%;
          background: #17AEB9;
        }

        .legal-contact {
          margin-top: clamp(32px, 3.6vw, 48px);
          padding: 20px 22px;
          background: #F7FCFC;
          border: 1px solid #E4EEEF;
          border-radius: 10px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 14px;
        }

        .legal-contact-text {
          flex: 1;
          min-width: 0;
          font-size: 14px;
          line-height: 1.62;
          font-weight: 600;
          color: #3E5257;
        }

        .legal-contact-link {
          flex: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: #17AEB9;
          color: #fff;
          border-radius: 10px;
          padding: 12px 20px;
          font-size: 13px;
          font-weight: 700;
          text-decoration: none;
          transition: transform .28s ease, background .2s ease;
        }

        .legal-contact-link:hover {
          transform: translateY(-2px);
          background: #0E929C;
        }

        /* Tablet */
        @media (max-width: 900px) {
          .legal-grid {
            grid-template-columns: minmax(0, 200px) minmax(0, 1fr);
            gap: 22px;
          }

          .legal-nav {
            top: 85px;
            padding: 14px 10px;
          }

          .legal-nav-link {
            font-size: 12px;
            padding: 9px 8px;
          }

          .legal-section-title {
            font-size: clamp(19px, 2.5vw, 24px);
          }
        }

        /* Mobile */
        @media (max-width: 640px) {
          .legal-body {
            padding: 22px 16px 42px;
          }

          .legal-grid {
            display: flex;
            flex-direction: column;
            gap: 12px;
          }

          .legal-nav {
            position: relative;
            top: auto;
            width: 100%;
            max-height: none;
            padding: 0;
            overflow: visible;
            border-radius: 9px;
          }

          .legal-mobile-toggle {
            display: flex;
            width: 100%;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            padding: 15px 16px;
            border: none;
            background: transparent;
            cursor: pointer;
            color: #152A2E;
            font-size: 13px;
            font-weight: 800;
            text-align: left;
          }

          .legal-mobile-toggle-label {
            display: flex;
            align-items: center;
            gap: 10px;
          }

          .legal-mobile-toggle-label span {
            font-size: 10px;
            letter-spacing: .14em;
            color: #0E7A83;
            text-transform: uppercase;
          }

          .legal-toggle-icon {
            font-size: 18px;
            color: #0E8B95;
            transition: transform .2s ease;
          }

          .legal-mobile-toggle[aria-expanded="true"] .legal-toggle-icon {
            transform: rotate(180deg);
          }

          .legal-nav-heading {
            display: none;
          }

          .legal-nav-list {
            display: none;
            padding: 0 10px 12px;
          }

          .legal-nav-list.is-open {
            display: grid;
          }

          .legal-nav-link {
            padding: 11px 10px;
            font-size: 13px;
            border-radius: 6px;
          }

          .legal-content {
            width: 100%;
          }

          .legal-section {
            padding-top: 28px;
            scroll-margin-top: 75px;
          }

          .legal-section-heading {
            gap: 9px;
            align-items: flex-start;
          }

          .legal-section-number {
            font-size: 18px;
            line-height: 1.3;
          }

          .legal-section-title {
            font-size: clamp(19px, 5.2vw, 23px);
            line-height: 1.3;
          }

          .legal-lede {
            margin-top: 10px;
            font-size: 14px;
            line-height: 1.6;
          }

          .legal-paragraph {
            margin-top: 13px;
            font-size: 14px;
            line-height: 1.75;
          }

          .legal-list {
            gap: 12px;
          }

          .legal-list-item {
            gap: 10px;
            font-size: 14px;
            line-height: 1.7;
          }

          .legal-list-dot {
            margin-top: 9px;
          }

          .legal-contact {
            margin-top: 32px;
            padding: 18px;
            flex-direction: column;
            align-items: stretch;
            gap: 14px;
          }

          .legal-contact-text {
            font-size: 13px;
          }

          .legal-contact-link {
            width: 100%;
            padding: 13px 16px;
            font-size: 13px;
            overflow-wrap: anywhere;
          }
        }

        /* Small mobile */
        @media (max-width: 380px) {
          .legal-body {
            padding-left: 13px;
            padding-right: 13px;
          }

          .legal-section-title {
            font-size: 19px;
          }

          .legal-section-number {
            font-size: 16px;
          }

          .legal-paragraph,
          .legal-list-item {
            font-size: 13.5px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .legal-nav-link,
          .legal-contact-link,
          .legal-toggle-icon {
            transition: none;
          }
        }
      `}</style>

      <div className="legal-container">
        <div className="legal-grid">

          {/* Contents navigation */}
          <aside className="legal-nav">
            <button
              type="button"
              className="legal-mobile-toggle"
              onClick={() => setContentsOpen((prev) => !prev)}
              aria-expanded={contentsOpen}
              aria-label="Toggle table of contents"
            >
              <span className="legal-mobile-toggle-label">
                <span>Contents</span>
                <span>{sections.length} Sections</span>
              </span>

              <span className="legal-toggle-icon" aria-hidden="true">
                ⌄
              </span>
            </button>

            <div className="legal-nav-heading">
              Contents
            </div>

            <nav
              className={`legal-nav-list ${
                contentsOpen ? "is-open" : ""
              }`}
              aria-label="Page contents"
            >
              {sections.map((s, i) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="legal-nav-link"
                  onClick={() => setContentsOpen(false)}
                >
                  <span className="legal-nav-number">
                    {i + 1}
                  </span>
                  {s.title}
                </a>
              ))}
            </nav>
          </aside>

          {/* Legal article */}
          <div className="legal-content">
            {sections.map((s) => (
              <div
                key={s.id}
                id={s.id}
                className="legal-section"
              >
                <div className="legal-section-heading">
                  <span
                    aria-hidden="true"
                    className="legal-section-number"
                  >
                    {s.num}
                  </span>

                  <h2 className="legal-section-title">
                    {s.title}
                  </h2>
                </div>

                {s.lede && (
                  <p className="legal-lede">
                    {s.lede}
                  </p>
                )}

                {s.blocks?.map((b, bi) => {
                  if (b.type === "para") {
                    return (
                      <p key={bi} className="legal-paragraph">
                        {b.lead && (
                          <strong>{b.lead} </strong>
                        )}
                        {b.text}
                      </p>
                    );
                  }

                  if (b.type === "list") {
                    return (
                      <ul key={bi} className="legal-list">
                        {b.items.map((li, li_i) => (
                          <li
                            key={li_i}
                            className="legal-list-item"
                          >
                            <span
                              aria-hidden="true"
                              className="legal-list-dot"
                            />
                            {li}
                          </li>
                        ))}
                      </ul>
                    );
                  }

                  return null;
                })}
              </div>
            ))}

            {/* Contact CTA */}
            <div className="legal-contact">
              <span className="legal-contact-text">
                Questions about this document? Write to us and we will respond.
              </span>

              <a
                href={`mailto:${contactEmail}`}
                className="legal-contact-link"
              >
                {contactEmail}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
