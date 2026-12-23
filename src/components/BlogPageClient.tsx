"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, BookOpen, Plus } from "lucide-react";
import { BLOG_POSTS, type BlogArticle } from "@/data/scorpio-pages";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { SmoothMotionController } from "./SmoothMotionController";
import { SplitText } from "./reactbits/SplitText";
import "@/app/regional-landing.css";
import "@/app/subpages.css";

type BlogCategory = "All" | BlogArticle["category"];
const CATEGORIES: BlogCategory[] = [
  "All",
  "SEO",
  "Web Design & Brand",
  "Social & Video",
];

export function BlogPageClient() {
  const [category, setCategory] = useState<BlogCategory>("All");
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();
  const filteredPosts = BLOG_POSTS.filter((post) => {
    const catMatch = category === "All" || post.category === category;
    if (!catMatch) return false;
    if (!normalizedQuery) return true;
    return (
      post.title.toLowerCase().includes(normalizedQuery) ||
      post.summary.toLowerCase().includes(normalizedQuery) ||
      post.category.toLowerCase().includes(normalizedQuery)
    );
  });

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
  };

  return (
    <>
      <SmoothMotionController />
      <a href="#main-content" className="visually-hidden skip-link">
        Skip to main content
      </a>

      <SiteHeader />

      <main id="main-content" tabIndex={-1}>
        <section className="subpage-hero" aria-labelledby="blog-hero-heading">
          <div className="atlas-container">
            <h1 id="blog-hero-heading" className="atlas-hero-h1">
              <SplitText text="Scorpio News &" />{" "}
              <span className="atlas-hero-highlight">Insights.</span>
            </h1>
            <p className="subpage-lead">
              <strong>Practical guides from Chennai.</strong> Field notes on search
              engine optimization, Google Discover, mobile web development, brand
              identity, and social growth from over two decades of delivery.
            </p>

            <div className="blog-controls-bar">
              <div
                className="filter-bar"
                style={{ marginTop: 0 }}
                role="group"
                aria-label="Filter articles by topic"
              >
                {CATEGORIES.map((cat) => {
                  const selected = category === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setCategory(cat)}
                      className={`filter-tab-btn ${selected ? "is-selected" : ""}`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <search className="blog-search-region">
                <form onSubmit={handleSearchSubmit} className="blog-search-form">
                  <label htmlFor="blog-search-input" className="visually-hidden">
                    Search blog articles
                  </label>
                  <input
                    id="blog-search-input"
                    name="q"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search SEO, Web, Social guides..."
                    className="blog-search-input"
                  />
                </form>
              </search>
            </div>
          </div>
        </section>

        <section
          className="section-shell section-mist"
          aria-labelledby="blog-list-heading"
        >
          <div className="atlas-container">
            <h2 id="blog-list-heading" className="visually-hidden">
              Published digital marketing and web articles
            </h2>

            {filteredPosts.length === 0 ? (
              <div className="marino-white-card" style={{ textAlign: "center" }}>
                <p className="marino-body-copy" style={{ marginTop: 0 }}>
                  No articles matched your current filter. Clear the search query to
                  view all 11 published guides.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCategory("All");
                    setQuery("");
                  }}
                  className="marino-dark-pill"
                >
                  Show all 11 articles
                </button>
              </div>
            ) : (
              <div className="blog-grid">
                {filteredPosts.map((post, idx) => {
                  const isFeatured =
                    filteredPosts.length % 2 === 1 && idx === 0;
                  return (
                    <article
                      key={post.id}
                      id={post.id}
                      className={`blog-card ${isFeatured ? "blog-card--featured" : ""}`}
                      data-reveal
                    >
                      <div className="blog-card-top">
                        <span>{post.category}</span>
                        <span>
                          {post.date} · {post.readTime}
                        </span>
                      </div>

                      <h3 className="blog-card-title">{post.title}</h3>
                      <p className="blog-card-summary">{post.summary}</p>

                      <details name="blog-reader" className="blog-reader-details">
                        <summary className="blog-reader-summary">
                          <BookOpen size={15} aria-hidden="true" />
                          <span>Read full summary &amp; takeaways</span>
                          <Plus size={14} aria-hidden="true" />
                        </summary>
                        <div className="blog-reader-body">
                          {post.body.map((para, bIdx) => (
                            <p key={bIdx} style={{ margin: 0 }}>
                              {para}
                            </p>
                          ))}
                          <ul className="blog-reader-takeaways">
                            {post.takeaways.map((tip) => (
                              <li key={tip}>{tip}</li>
                            ))}
                          </ul>
                          <a
                            href={post.relatedHref}
                            className="atlas-inline-link"
                            style={{ minHeight: "36px", fontSize: "0.9rem" }}
                          >
                            <span>Related service: {post.relatedLabel}</span>
                            <ArrowRight size={15} aria-hidden="true" />
                          </a>
                        </div>
                      </details>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        <section className="marino-kinetic-band" aria-label="Start a project">
          <div className="marino-mid-cta" style={{ marginTop: 0 }}>
            <p className="marino-mid-cta-text">
              Want practical advice tailored to your current site or search rankings?
            </p>
            <a href="/contact" className="submit-lime-btn">
              <span>Talk with our Chennai team</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <SiteFooter variant="subpage" />
    </>
  );
}
