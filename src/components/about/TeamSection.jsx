"use client";

import { useEffect, useState } from "react";
import { getAllTeachers, getTeacherById } from "../../services/teacherService";

function TeamSection() {
  const [teachers, setTeachers] = useState([]);
  const [host, setHost] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [openIdx, setOpenIdx] = useState(null);
  const [profileLoading, setProfileLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const fetchTeachers = async () => {
      try {
        const response = await getAllTeachers(1, 100);
        if (!isMounted) return;

        if (response?.status === "success") {
          setTeachers(Array.isArray(response.data) ? response.data : []);
          setHost(response.host || "");
        } else {
          setTeachers([]);
        }
      } catch (error) {
        console.error("Failed to fetch team members:", error);
        if (isMounted) setTeachers([]);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchTeachers();
    return () => { isMounted = false; };
  }, []);

  const getTeacherImageUrl = (image) => {
    if (!image) return "/assets/advisor-placeholder.png";
    if (image.startsWith("http")) return image;
    return `${host.replace(/\/+$/, "")}/${image.replace(/^\/+/, "")}`;
  };

  const getDisplayText = (value) => {
    if (!value) return "";
    if (typeof value === "string") {
      try {
        const parsed = JSON.parse(value);
        if (parsed && typeof parsed === "object") return getDisplayText(parsed);
        return value;
      } catch {
        return value;
      }
    }
    if (Array.isArray(value)) return value.map(getDisplayText).filter(Boolean).join(", ");
    if (typeof value === "object") {
      if (value.value) return String(value.value);
      return Object.entries(value).map(([key, val]) => `${key}: ${getDisplayText(val)}`).join(", ");
    }
    return String(value);
  };

  const openProfile = async (teacher, index) => {
    setOpenIdx(index);
    setSelectedTeacher(teacher);
    try {
      setProfileLoading(true);
      const result = await getTeacherById(teacher.teacher_id);
      if (result.status === "success" && result.data) {
        setSelectedTeacher(result.data);
        if (result.host) setHost(result.host);
      }
    } catch (error) {
      console.error("Team member profile error:", error);
    } finally {
      setProfileLoading(false);
    }
  };

  const closeProfile = () => {
    setSelectedTeacher(null);
    setOpenIdx(null);
  };

  const prevProfile = () => {
    if (openIdx === null || teachers.length === 0) return;
    const index = (openIdx - 1 + teachers.length) % teachers.length;
    openProfile(teachers[index], index);
  };

  const nextProfile = () => {
    if (openIdx === null || teachers.length === 0) return;
    const index = (openIdx + 1) % teachers.length;
    openProfile(teachers[index], index);
  };

  useEffect(() => {
    if (!selectedTeacher) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeProfile();
      if (event.key === "ArrowLeft") prevProfile();
      if (event.key === "ArrowRight") nextProfile();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedTeacher, openIdx]);

  const introduction = getDisplayText(selectedTeacher?.teacher_personal_introduction);
  const experience = getDisplayText(selectedTeacher?.teacher_personal_experience);

  return (
    <>
      <section
        id="team"
        style={{
          position: "relative",
          padding: "clamp(44px,5vw,74px) clamp(20px,4vw,52px)",
          background: "#FCFDFD",
          overflow: "hidden",
        }}
      >
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
          <div style={{
            position: "absolute", inset: 0, opacity: 0.3,
            backgroundImage: "radial-gradient(circle,rgba(23,174,185,.18) 1.1px,transparent 1.1px)",
            backgroundSize: "28px 28px", animation: "lbGridPan 44s linear infinite reverse",
          }} />
        </div>

        <div style={{ position: "relative", maxWidth: 1320, margin: "0 auto" }}>
          <div data-reveal="" style={{ textAlign: "center", maxWidth: 680, margin: "0 auto" }}>
            <h2 style={{
              margin: 0, fontSize: "clamp(24px,3.08vw,40px)", lineHeight: 1.09,
              letterSpacing: "-.032em", fontWeight: 800, color: "#152A2E",
            }}>
              The Team
            </h2>
            <p style={{ margin: "14px auto 0", fontSize: "clamp(14px,2vw,16px)", lineHeight: 1.66, color: "#5F7175" }}>
              A small team working directly with institutions on the quality work itself.
            </p>
          </div>

          {loading ? (
            <div style={{ padding: "64px 0", textAlign: "center", color: "#5F7175" }}>
              <div style={{
                width: 40, height: 40, margin: "0 auto", borderRadius: "50%",
                border: "4px solid #DCEAEC", borderTopColor: "#17AEB9",
                animation: "teamSpin 1s linear infinite",
              }} />
              <p style={{ marginTop: 16, fontSize: 14, fontWeight: 600 }}>Loading team members...</p>
            </div>
          ) : teachers.length === 0 ? (
            <p style={{ textAlign: "center", color: "#5F7175", marginTop: 36 }}>No team members found.</p>
          ) : (
            <div
              className="team-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4,minmax(0,1fr))",
                gap: "clamp(13px,1.5vw,20px)",
                marginTop: "clamp(24px,2.8vw,36px)",
              }}
            >
              {teachers.map((teacher, index) => (
                <article
                  key={teacher.teacher_id}
                  role="button"
                  tabIndex={0}
                  aria-label={`View ${teacher.teacher_name || "team member"} profile`}
                  onClick={() => openProfile(teacher, index)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      openProfile(teacher, index);
                    }
                  }}
                  onMouseEnter={(event) => {
                    event.currentTarget.style.transform = "translateY(-6px)";
                    event.currentTarget.style.borderColor = "#17AEB9";
                    event.currentTarget.style.boxShadow = "0 28px 54px -28px rgba(15,60,66,.55)";
                  }}
                  onMouseLeave={(event) => {
                    event.currentTarget.style.transform = "none";
                    event.currentTarget.style.borderColor = "#DCEAEC";
                    event.currentTarget.style.boxShadow = "none";
                  }}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    minWidth: 0,
                    overflow: "hidden",
                    cursor: "pointer",
                    background: "#fff",
                    border: "1px solid #DCEAEC",
                    borderRadius: 14,
                    transition: "transform .3s ease,border-color .3s ease,box-shadow .3s ease",
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      width: "100%",
                      aspectRatio: "1 / 1",
                      overflow: "hidden",
                      background: "#EDF7F8",
                    }}
                  >
                    <img
                      src={getTeacherImageUrl(teacher.teacher_profile_picture)}
                      alt={teacher.teacher_name || "Team member"}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = "/assets/advisor-placeholder.png";
                      }}
                      style={{
                        display: "block",
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "top center",
                        transition: "transform .5s ease",
                      }}
                    />
                    <div
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        inset: "45% 0 0",
                        pointerEvents: "none",
                        background: "linear-gradient(to bottom, transparent 0%, rgba(11,32,35,.35) 35%, rgba(11,32,35,.88) 100%)",
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        left: 0,
                        right: 0,
                        bottom: 0,
                        zIndex: 1,
                        padding: "18px 20px 18px",
                        textAlign: "left",
                      }}
                    >
                      <h3
                        style={{
                          margin: 0,
                          color: "#fff",
                          fontSize: 19,
                          fontWeight: 800,
                          lineHeight: 1.25,
                          letterSpacing: "-.02em",
                          overflowWrap: "anywhere",
                        }}
                      >
                        {teacher.teacher_name || "Team Member"}
                      </h3>
                      {teacher.teacher_designation && (
                        <p
                          style={{
                            margin: "4px 0 0",
                            color: "#D7F0F2",
                            fontSize: 13,
                            fontWeight: 500,
                            lineHeight: 1.3,
                            display: "-webkit-box",
                            WebkitBoxOrient: "vertical",
                            WebkitLineClamp: 2,
                            overflow: "hidden",
                          }}
                        >
                          {teacher.teacher_designation}
                        </p>
                      )}
                    </div>
                  </div>
                  <div
                    style={{
                      minHeight: 56,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 12,
                      padding: "8px 20px",
                    }}
                  >
                    <span style={{ color: "#0E8B95", fontSize: 14, fontWeight: 800 }}>
                      View profile
                    </span>
                    <span
                      aria-hidden="true"
                      style={{
                        display: "inline-flex",
                        flex: "none",
                        alignItems: "center",
                        justifyContent: "center",
                        width: 32,
                        height: 32,
                        borderRadius: "50%",
                        background: "#EDF7F8",
                        color: "#0E8B95",
                        fontSize: 19,
                        transition: "background .25s ease,color .25s ease",
                      }}
                    >
                      ↗
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {selectedTeacher && (
        <div
          role="presentation"
          onClick={closeProfile}
          style={{
            position: "fixed", inset: 0, zIndex: 130, display: "flex",
            alignItems: "center", justifyContent: "center", padding: 20,
            background: "rgba(11,32,35,.55)",
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedTeacher.teacher_name || "Team member profile"}
            onClick={(event) => event.stopPropagation()}
            style={{
              position: "relative", width: "min(920px,100%)",
              maxHeight: "calc(100vh - 40px)", overflow: "auto",
              transform: "translateY(18px)",
              background: "#fff", border: "1px solid #DCEAEC",
              borderRadius: 20, boxShadow: "0 40px 80px -30px rgba(11,32,35,.6)",
            }}
          >
            <button
              type="button"
              onClick={closeProfile}
              aria-label="Close profile"
              style={{
                position: "absolute", top: 14, right: 14, zIndex: 3,
                display: "inline-flex", alignItems: "center", justifyContent: "center",
                width: 44, height: 44, borderRadius: "50%", background: "#fff",
                border: "1px solid #DCEAEC", color: "#152A2E", cursor: "pointer",
                boxShadow: "0 8px 20px -10px rgba(11,32,35,.5)",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12" />
                <path d="M18 6L6 18" />
              </svg>
            </button>

            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch" }}>
              <div style={{ flex: "1 1 340px", position: "relative", minHeight: 420, background: "#EDF7F8" }}>
                <img
                  src={getTeacherImageUrl(selectedTeacher.teacher_profile_picture)}
                  alt={selectedTeacher.teacher_name || "Team member"}
                  style={{
                    position: "absolute", inset: 0, width: "100%", height: "100%",
                    objectFit: "cover", objectPosition: "top",
                  }}
                />
                <div aria-hidden="true" style={{
                  position: "absolute", inset: "auto 0 0 0", height: "35%",
                  background: "linear-gradient(to top, rgba(11,32,35,.75), transparent)",
                  pointerEvents: "none",
                }} />
                <span style={{
                  position: "absolute", left: 16, bottom: 16, padding: "6px 12px",
                  borderRadius: 999, background: "rgba(255,255,255,.92)",
                  fontSize: 11, fontWeight: 800, letterSpacing: ".12em",
                  textTransform: "uppercase", color: "#0E7A83",
                }}>
                  Team member {openIdx + 1} of {teachers.length}
                </span>
              </div>

              <div style={{
                flex: "1 1 400px", minWidth: 0, padding: "36px 30px 30px",
                display: "flex", flexDirection: "column", gap: 14,
              }}>
                <h2 style={{
                  margin: 0, paddingRight: 44, fontSize: "clamp(22px,2.4vw,30px)",
                  lineHeight: 1.15, letterSpacing: "-.03em", fontWeight: 800, color: "#152A2E",
                }}>
                  {selectedTeacher.teacher_name}
                </h2>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, fontWeight: 700, color: "#0E8B95" }}>
                  {selectedTeacher.teacher_designation}
                </p>
                {selectedTeacher.role && (
                  <span style={{
                    display: "inline-block", width: "fit-content", padding: "5px 10px",
                    background: "#EDF7F8", border: "1px solid #DBEDEF", borderRadius: 999,
                    fontSize: 12, fontWeight: 700, color: "#0E7A83",
                  }}>
                    {selectedTeacher.role}
                  </span>
                )}

                {profileLoading ? (
                  <p style={{ padding: "24px 0", fontSize: 14, color: "#5F7175" }}>Loading profile details...</p>
                ) : (
                  <>
                    {introduction && (
                      <div style={{ paddingTop: 14, borderTop: "1px solid #E4EEEF" }}>
                        <span style={{
                          display: "block", fontSize: 11, fontWeight: 800,
                          letterSpacing: ".14em", textTransform: "uppercase", color: "#4C6165",
                        }}>
                          Personal Introduction
                        </span>
                        <p style={{
                          margin: "8px 0 0", fontSize: 14, lineHeight: 1.66,
                          color: "#5F7175", whiteSpace: "pre-line",
                        }}>
                          {introduction}
                        </p>
                      </div>
                    )}
                    {experience && (
                      <div style={{ paddingTop: 14, borderTop: "1px solid #E4EEEF" }}>
                        <span style={{
                          display: "block", fontSize: 11, fontWeight: 800,
                          letterSpacing: ".14em", textTransform: "uppercase", color: "#4C6165",
                        }}>
                          Experience
                        </span>
                        <p style={{
                          margin: "8px 0 0", fontSize: 14, lineHeight: 1.66,
                          color: "#5F7175", whiteSpace: "pre-line",
                        }}>
                          {experience}
                        </p>
                      </div>
                    )}
                  </>
                )}

                <div style={{
                  display: "flex", flexWrap: "wrap", alignItems: "center",
                  justifyContent: "flex-end", gap: 12, marginTop: 6,
                }}>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button type="button" onClick={prevProfile} aria-label="Previous team member" style={{
                      width: 44, height: 44, borderRadius: 10, background: "#fff",
                      border: "1px solid #B2D6DB", fontSize: 17, fontWeight: 800,
                      color: "#152A2E", cursor: "pointer",
                    }}>←</button>
                    <button type="button" onClick={nextProfile} aria-label="Next team member" style={{
                      width: 44, height: 44, borderRadius: 10, background: "#fff",
                      border: "1px solid #B2D6DB", fontSize: 17, fontWeight: 800,
                      color: "#152A2E", cursor: "pointer",
                    }}>→</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes teamSpin { to { transform: rotate(360deg); } }

        @media (max-width: 900px) {
          .team-grid { grid-template-columns: repeat(2,minmax(0,1fr)) !important; }
        }
        @media (max-width: 560px) {
          .team-grid { grid-template-columns: minmax(0,1fr) !important; }
        }
      `}</style>
    </>
  );
}

export default TeamSection;
