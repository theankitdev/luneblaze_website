
"use client";

import { useEffect, useState } from "react";

import BlogFilters from "./BlogFilters";
import FeaturedBlogCard from "./FeaturedBlogCard";
import BlogCard from "./BlogCard";

import blogService from "@/services/blogService";

const FILTERS = [
  ["all", "All posts"],
  ["sqaaf", "SQAAF"],
  ["nabet", "NABET"],
  ["naac", "NAAC"],
  ["nba", "NBA"],
  ["nirf", "NIRF"],
  ["quality", "Quality"],
];

const PAGE_SIZE = 6;

const IMAGE_BASE_URL =
  process.env.NEXT_PUBLIC_IMAGE_URL || "https://api.luneblaze.com/";

// Convert API response into frontend card structure
const mapBlog = (blog) => {
  const tags = String(blog.tags || "")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

  const category = String(blog.section || tags[0] || "")
    .trim()
    .toLowerCase();

  const plainContent = String(blog.content || "").replace(
    /<[^>]*>/g,
    " "
  );

  const wordCount = plainContent
    .split(/\s+/)
    .filter(Boolean).length;

  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  const slug = String(blog.title || "blog")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return {
    id: blog.id,
    slug: `${slug}-${blog.id}`,

    img: blog.image || "",
    coverImage: blog.cover_image || "",

    title: blog.title || "",
    desc: blog.subtitle || "",

    tag: blog.section || tags[0] || "BLOG",
    cat: category,

    meta: `${readingTime} min read`,

    content: blog.content || "",
    organisation: blog.organisation || "",
    tags,

    date: blog.created_at || "",
    page: blog.page,
    section: blog.section,
  };
};

export default function BlogListSection() {
  const [items, setItems] = useState([]);
  const [host, setHost] = useState(IMAGE_BASE_URL);

  const [filter, setFilter] = useState("all");
  const [limit, setLimit] = useState(PAGE_SIZE);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch blogs from CakePHP API
  useEffect(() => {
    let isMounted = true;

    const fetchBlogs = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await blogService.getBlogs(0, 500);

        if (!isMounted) return;

        if (response.status === "success") {
          const formattedBlogs = (response.data || []).map(mapBlog);

          setItems(formattedBlogs);
          setHost(response.host || IMAGE_BASE_URL);
        } else {
          setItems([]);
        }
      } catch (err) {
        console.error("Blog fetching error:", err);

        if (isMounted) {
          setError(
            err.response?.data?.message ||
              "Unable to load blogs. Please try again."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchBlogs();

    return () => {
      isMounted = false;
    };
  }, []);

  // Filter blogs by category
  const matching =
    filter === "all"
      ? items
      : items.filter((item) => item.cat === filter);

  // Show limited blogs
  const shown = matching.slice(0, limit);

  const moreLeft = matching.length > shown.length;

  const allShown =
    matching.length > 0 && matching.length <= shown.length;

  const isEmpty = matching.length === 0;

  const hasFeatured = filter === "all" || filter === "sqaaf";

  // Dynamic category counts
  const filters = FILTERS.map(([key, label]) => ({
    key,
    label,

    count:
      key === "all"
        ? items.length
        : items.filter((item) => item.cat === key).length,

    on: key === filter,

    pick: () => {
      setFilter(key);
      setLimit(PAGE_SIZE);
    },
  }));

  const activeLabel =
    filter === "all"
      ? null
      : FILTERS.find(([key]) => key === filter)?.[1];

  const resultLabel =
    matching.length === 0
      ? `No posts in ${activeLabel || "this category"}`
      : `${matching.length} ${
          matching.length === 1 ? "post" : "posts"
        }${activeLabel ? ` in ${activeLabel}` : ""}`;

  // Clear category filter
  const clearFilter = () => {
    setFilter("all");
    setLimit(PAGE_SIZE);
  };

  return (
    <>
      <style jsx>{`
        .blog-list-section {
          position: relative;
          padding: clamp(38px, 4.4vw, 64px)
            clamp(16px, 4vw, 52px);
          background: #f9fcfd;
          overflow: hidden;
        }

        .blog-list-container {
          position: relative;
          width: 100%;
          max-width: 1320px;
          margin: 0 auto;
        }

        .blog-cards-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: clamp(11px, 1.3vw, 16px);
          width: 100%;
        }

        .blog-view-more {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 13px;
          margin-top: clamp(26px, 3vw, 38px);
          text-align: center;
        }

        .blog-empty-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
          padding: clamp(38px, 5vw, 64px) 20px;
          background: #fff;
          border: 1px dashed #dceaec;
          border-radius: 10px;
          text-align: center;
        }

        .blog-action-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          max-width: 100%;
          font-family: inherit;
          cursor: pointer;
          transition:
            transform 0.28s cubic-bezier(0.22, 0.8, 0.2, 1),
            box-shadow 0.28s ease;
        }

        .blog-retry-button {
          display: block;
          margin: 15px auto 0;
          padding: 10px 20px;
          background: #17aeb9;
          color: #fff;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-family: inherit;
        }

        .blog-clear-button {
          padding: 12px 20px;
          background: #17aeb9;
          color: #fff;
          border: none;
          border-radius: 10px;
          font-size: 13.5px;
          font-weight: 700;
        }

        .blog-view-button {
          padding: 14px 27px;
          background: #17aeb9;
          color: #fff;
          border: none;
          border-radius: 10px;
          font-size: 14.5px;
          font-weight: 700;
          box-shadow: 0 12px 28px -10px rgba(23, 174, 185, 0.85);
        }

        @keyframes lbGridPan {
          from {
            transform: translateY(0);
          }
          to {
            transform: translateY(28px);
          }
        }

        /* Laptop */
        @media (max-width: 1100px) {
          .blog-cards-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 16px;
          }

          .blog-list-section {
            padding-left: 28px;
            padding-right: 28px;
          }
        }

        /* Tablet */
        @media (max-width: 768px) {
          .blog-list-section {
            padding: 38px 22px;
          }

          .blog-cards-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 15px;
          }

          .blog-view-more {
            margin-top: 28px;
          }
        }

        /* Mobile */
        @media (max-width: 520px) {
          .blog-list-section {
            padding: 32px 15px;
          }

          .blog-list-container {
            width: 100%;
          }

          .blog-cards-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 18px;
          }

          .blog-empty-state {
            padding: 35px 16px;
          }

          .blog-view-more {
            margin-top: 25px;
            gap: 12px;
          }

          .blog-view-button {
            width: 100%;
            max-width: 280px;
            padding: 13px 20px;
            font-size: 14px;
          }

          .blog-clear-button {
            width: 100%;
            max-width: 220px;
          }
        }

        /* Small mobile */
        @media (max-width: 360px) {
          .blog-list-section {
            padding-left: 12px;
            padding-right: 12px;
          }

          .blog-cards-grid {
            gap: 15px;
          }
        }

        /* Avoid hover movement on touch devices */
        @media (hover: hover) and (pointer: fine) {
          .blog-action-button:hover {
            transform: translateY(-3px);
          }

          .blog-view-button:hover {
            box-shadow: 0 20px 40px -14px rgba(23, 174, 185, 0.95);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .blog-action-button {
            transition: none;
          }
        }
      `}</style>

      <section className="blog-list-section">
        {/* Background grid */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: 0.36,
              backgroundImage:
                "radial-gradient(circle,rgba(23,174,185,.18) 1.1px,transparent 1.1px)",
              backgroundSize: "28px 28px",
              animation: "lbGridPan 40s linear infinite",
            }}
          />
        </div>

        <div className="blog-list-container">
          {/* Loading state */}
          {loading && (
            <div
              style={{
                padding: "60px 20px",
                textAlign: "center",
                color: "#5F7175",
                fontSize: 14,
              }}
            >
              Loading blogs...
            </div>
          )}

          {/* Error state */}
          {!loading && error && (
            <div
              style={{
                padding: "40px 20px",
                textAlign: "center",
                color: "#D14343",
                fontSize: 14,
              }}
            >
              {error}

              <button
                onClick={() => window.location.reload()}
                className="blog-retry-button"
              >
                Retry
              </button>
            </div>
          )}

          {!loading && !error && (
            <>
              {/* Category filters */}
              <BlogFilters
                filters={filters}
                resultLabel={resultLabel}
                filtered={filter !== "all"}
                onClear={clearFilter}
              />

              {/* Featured blog */}
              {hasFeatured && items.length > 0 && (
                <FeaturedBlogCard
                  image={items[0].coverImage || items[0].img}
                  title={items[0].title}
                  description={items[0].desc}
                  href={`/blog/${items[0].slug}`}
                />
              )}

              {/* Empty state */}
              {isEmpty && (
                <div className="blog-empty-state">
                  <span
                    aria-hidden="true"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: 52,
                      height: 52,
                      borderRadius: 10,
                      background: "#F2F9FA",
                      color: "#0E8B95",
                    }}
                  >
                    <svg
                      width="25"
                      height="25"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="11" cy="11" r="7" />
                      <path d="M16.5 16.5L21 21" />
                    </svg>
                  </span>

                  <div>
                    <div
                      style={{
                        fontSize: 16,
                        fontWeight: 800,
                        letterSpacing: "-.018em",
                        color: "#152A2E",
                      }}
                    >
                      Nothing here yet
                    </div>

                    <p
                      style={{
                        margin: "7px 0 0",
                        fontSize: 13,
                        lineHeight: 1.6,
                        color: "#5F7175",
                        maxWidth: "38ch",
                      }}
                    >
                      We are still publishing in this category. Clear the
                      filter to see everything available.
                    </p>
                  </div>

                  <button
                    onClick={clearFilter}
                    className="blog-action-button blog-clear-button"
                  >
                    Show everything
                  </button>
                </div>
              )}

              {/* Blog cards */}
              {!isEmpty && (
                <div className="blog-cards-grid">
                  {shown.map((item) => (
                    <BlogCard
                      key={item.id}
                      item={item}
                      host={host}
                    />
                  ))}
                </div>
              )}

              {/* View More */}
              {!isEmpty && (
                <div className="blog-view-more">
                  {moreLeft && (
                    <button
                      onClick={() =>
                        setLimit((current) => current + PAGE_SIZE)
                      }
                      className="blog-action-button blog-view-button"
                    >
                      View More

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
                        <path d="M12 5v14" />
                        <path d="M6 13l6 6 6-6" />
                      </svg>
                    </button>
                  )}

                  {allShown && (
                    <span
                      style={{
                        fontSize: 12.5,
                        fontWeight: 600,
                        color: "#66787C",
                      }}
                    >
                      That is everything published so far — more sessions are
                      on the way.
                    </span>
                  )}

                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: "#66787C",
                    }}
                  >
                    Showing {shown.length} of {matching.length}
                  </span>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
