"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getAllTeachers } from "@/services/teacherService";

const EXPERTISE = [
  "Accreditation & quality assurance",
  "Teacher training & capacity building",
  "School leadership & governance",
  "SQAAF, NAAC & CBSE practice",
];

const STATS = [
  {
    value: "50+",
    label: "Education leaders & quality experts",
    color: "#0E8B95",
  },
  {
    value: "5",
    label: "Frameworks supported",
    color: "#152A2E",
  },
  {
    value: "India",
    label: "and institutions abroad",
    color: "#152A2E",
  },
];

export default function AdvisorsSection() {
  const [advisors, setAdvisors] = useState([]);
  const [host, setHost] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdvisors = async () => {
      try {
        const response = await getAllTeachers(1, 100);

        if (response.status === "success") {
          setAdvisors(response.data || []);
          setHost(response.host || "");
        }
      } catch (error) {
        console.error("Failed to fetch advisors:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAdvisors();
  }, []);

  const getImageUrl = (image) => {
    if (!image) return "/assets/advisor-placeholder.png";

    if (image.startsWith("http")) {
      return image;
    }

    return `${host.replace(/\/+$/, "")}/${image.replace(/^\/+/, "")}`;
  };

  const displayedAdvisors = advisors.slice(0, 7);
  const remainingAdvisors = Math.max(advisors.length - 7, 0);

  return (
    <section
      id="advisors"
      style={{
        position: "relative",
        background: "#FCFDFD",
        overflow: "hidden",
      }}
    >
      <style>{`
        @media (max-width: 860px) {
          /* Stack columns, right side on top */
          .advisors-wrap {
            flex-direction: column-reverse !important;
          }

          /* CRITICAL FIX: reset flex-basis so columns size to content
             instead of forcing 420px/460px HEIGHT when stacked */
          .advisors-left,
          .advisors-right {
            flex: 0 0 auto !important;
            width: 100% !important;
            min-width: 0 !important;
          }

          .advisors-left {
            border-right: none !important;
            border-top: 1px solid #DBEDEF !important;
            gap: 22px !important;
          }

          .advisors-right {
            align-items: center !important;
            text-align: center;
          }
          .advisors-right h2 {
            text-align: center;
          }
          .advisors-right p {
            text-align: center;
            margin-left: auto;
            margin-right: auto;
          }
          .advisors-expertise {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            max-width: 560px !important;
            margin-left: auto !important;
            margin-right: auto !important;
            text-align: left;
          }
          .advisors-ctas {
            justify-content: center !important;
            width: 100%;
          }
          .advisors-photo-grid,
          .advisors-stats {
            margin-left: auto !important;
            margin-right: auto !important;
            width: 100%;
          }
        }

        @media (max-width: 560px) {
          .advisors-photo-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
            gap: 8px !important;
          }
          .advisors-expertise {
            grid-template-columns: minmax(0, 1fr) !important;
            gap: 8px !important;
          }
          .advisors-expertise li {
            font-size: 13.5px !important;
          }
          .advisors-stats {
            flex-direction: column !important;
          }
          .advisors-stats > div {
            padding: 13px 14px !important;
            flex: 0 0 auto !important;
            width: 100% !important;
            border-right: none !important;
            border-bottom: 1px solid #DBEDEF;
          }
          .advisors-stats > div:last-child {
            border-bottom: none;
          }
          .advisors-ctas {
            flex-direction: column !important;
            align-items: stretch !important;
          }
          .advisors-ctas a {
            justify-content: center !important;
          }
        }
      `}</style>

      <div
        className="advisors-wrap"
        style={{ position: "relative", display: "flex", flexWrap: "wrap" }}
      >
        {/* Left: photos + stats */}
        <div
          className="advisors-left"
          style={{
            position: "relative",
            flex: "1 1 420px",
            minWidth: 0,
            padding: "clamp(40px,4.6vw,68px) clamp(22px,4vw,56px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 28,
            background: "#EDF7F8",
            borderRight: "1px solid #DBEDEF",
            overflow: "hidden",
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              opacity: 0.42,
              backgroundImage:
                "radial-gradient(circle,rgba(23,174,185,.2) 1.1px,transparent 1.1px)",
              backgroundSize: "28px 28px",
            }}
          />

          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              bottom: "-38%",
              left: "-18%",
              width: 440,
              height: 440,
              pointerEvents: "none",
              animation: "lbSpin 130s linear infinite",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                border: "1px solid rgba(23,174,185,.16)",
                borderRadius: "50%",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: "16%",
                border: "1px dashed rgba(23,174,185,.16)",
                borderRadius: "50%",
              }}
            />
          </div>

          {/* Dynamic advisor images */}
          <div
            data-reveal=""
            className="advisors-photo-grid"
            style={{
              position: "relative",
              display: "grid",
              gridTemplateColumns: "repeat(4,minmax(0,1fr))",
              gap: "clamp(10px,1.2vw,16px)",
              maxWidth: 440,
            }}
          >
            {loading
              ? Array.from({ length: 7 }).map((_, index) => (
                  <div
                    key={index}
                    style={{
                      width: "100%",
                      aspectRatio: "1 / 1",
                      borderRadius: "50%",
                      background: "#D5E8EA",
                      animation: "lbPulse 2.4s ease-in-out infinite",
                    }}
                  />
                ))
              : displayedAdvisors.map((advisor) => (
                  <img
                    key={advisor.teacher_id}
                    src={getImageUrl(advisor.teacher_profile_picture)}
                    alt={advisor.teacher_name || "Advisor"}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src =
                        "/assets/advisor-placeholder.png";
                    }}
                    style={{
                      width: "100%",
                      aspectRatio: "1 / 1",
                      objectFit: "cover",
                      borderRadius: "50%",
                      border: "3px solid #fff",
                      boxShadow: "0 14px 28px -16px rgba(15,60,66,.55)",
                    }}
                  />
                ))}

            {!loading && remainingAdvisors > 0 && (
              <Link
                href="/advisors"
                aria-label={`See ${remainingAdvisors} more advisors`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "100%",
                  aspectRatio: "1 / 1",
                  borderRadius: "50%",
                  background: "#0E7A83",
                  border: "3px solid #fff",
                  color: "#fff",
                  fontSize: "clamp(14px,1.4vw,18px)",
                  fontWeight: 800,
                  letterSpacing: "-.02em",
                  textDecoration: "none",
                  boxShadow: "0 14px 28px -16px rgba(15,60,66,.55)",
                }}
              >
                +{remainingAdvisors}
              </Link>
            )}
          </div>

          {/* Stats */}
          <div
            data-reveal=""
            className="advisors-stats"
            style={{
              position: "relative",
              display: "flex",
              flexWrap: "wrap",
              gap: 0,
              border: "1px solid #BEE2E6",
              background: "#fff",
              maxWidth: 440,
            }}
          >
            {STATS.map((s, i) => (
              <div
                key={s.label}
                style={{
                  flex: "1 1 120px",
                  padding: "16px 18px",
                  borderRight:
                    i < STATS.length - 1
                      ? "1px solid #DBEDEF"
                      : "none",
                }}
              >
                <span
                  style={{
                    display: "block",
                    fontSize: "clamp(28px,3vw,40px)",
                    lineHeight: 1,
                    fontWeight: 800,
                    letterSpacing: "-.04em",
                    color: s.color,
                  }}
                >
                  {s.value}
                </span>

                <span
                  style={{
                    display: "block",
                    marginTop: 6,
                    fontSize: 12,
                    lineHeight: 1.45,
                    fontWeight: 700,
                    color: "#4C6165",
                  }}
                >
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: copy + expertise + CTAs */}
        <div
          data-reveal=""
          className="advisors-right"
          style={{
            position: "relative",
            flex: "1 1 460px",
            minWidth: 0,
            padding: "clamp(40px,4.6vw,68px) clamp(22px,4vw,56px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "flex-start",
            gap: 18,
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 14px",
              background: "#fff",
              border: "1px solid #BEE2E6",
              borderRadius: 999,
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: ".16em",
              textTransform: "uppercase",
              color: "#0E7A83",
              whiteSpace: "nowrap",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#17AEB9",
                animation: "lbPulse 2.4s ease-in-out infinite",
              }}
            />
            Our advisors
          </span>

          <h2
            style={{
              margin: 0,
              fontSize: "clamp(26px,3.2vw,44px)",
              lineHeight: 1.08,
              letterSpacing: "-.032em",
              fontWeight: 800,
              color: "#152A2E",
            }}
          >
            Guided by experience.{" "}
            <span style={{ display: "block", color: "#17AEB9" }}>
              Strengthened by expertise.
            </span>
          </h2>

          <p
            style={{
              margin: 0,
              maxWidth: "56ch",
              fontSize: "clamp(14px,1.1vw,16.5px)",
              lineHeight: 1.68,
              color: "#5F7175",
            }}
          >
            Behind the platform is a network of principals, CBSE resource
            persons, master trainers and accreditation specialists. They
            work alongside your team on implementation, training and
            quality reviews.
          </p>

          <ul
            className="advisors-expertise"
            style={{
              listStyle: "none",
              margin: "4px 0 0",
              padding: 0,
              display: "grid",
              gridTemplateColumns: "repeat(2,minmax(0,1fr))",
              gap: "10px 22px",
              width: "100%",
              maxWidth: 540,
            }}
          >
            {EXPERTISE.map((x) => (
              <li
                key={x}
                style={{
                  display: "flex",
                  gap: 10,
                  alignItems: "flex-start",
                  fontSize: 14,
                  lineHeight: 1.5,
                  fontWeight: 700,
                  color: "#152A2E",
                }}
              >
                <span aria-hidden="true" style={{ color: "#17AEB9" }}>
                  ✓
                </span>
                {x}
              </li>
            ))}
          </ul>

          {/* CTAs */}
          <div
            className="advisors-ctas"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 12,
              marginTop: 10,
            }}
          >
            <Link
              href="/advisors"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#17AEB9",
                color: "#fff",
                padding: "15px 24px",
                borderRadius: 10,
                fontWeight: 700,
                fontSize: 15,
                textDecoration: "none",
                boxShadow: "0 16px 32px -14px rgba(23,174,185,.85)",
              }}
            >
              Meet our advisors <span>↗</span>
            </Link>

            <Link
              href="/advisor-apply"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#fff",
                color: "#152A2E",
                border: "1px solid #B2D6DB",
                padding: "14px 22px",
                borderRadius: 10,
                fontWeight: 700,
                fontSize: 15,
                textDecoration: "none",
              }}
            >
              Join the advisory network
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}