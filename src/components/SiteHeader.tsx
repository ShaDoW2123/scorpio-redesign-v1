"use client";

import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type FormEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Code2,
  Menu,
  MessageSquare,
  Network,
  Search,
  Server,
  TrendingUp,
  X,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/scorpio";
import {
  LIVE_REGIONAL_SERVICES,
  NAV_SERVICE_CATEGORIES,
  type NavCategoryId,
} from "@/data/regional/nav";

interface NavItem {
  id: string;
  label: string;
  href: string;
}

const POST_SERVICES_NAV_ITEMS: NavItem[] = [
  { id: "work", label: "Work", href: "/work" },
  { id: "blog", label: "Blog", href: "/blog" },
  { id: "contact", label: "Contact", href: "/contact" },
];

const REGIONAL_SLUG_SET = new Set(LIVE_REGIONAL_SERVICES.map((s) => s.slug));

function getCategoryForPath(path: string): NavCategoryId {
  for (const cat of NAV_SERVICE_CATEGORIES) {
    if (cat.items.some((item) => item.slug === path)) {
      return cat.id;
    }
  }
  return "web-design";
}

function CategoryIcon({ id }: { id: NavCategoryId }) {
  const props = { size: 16, strokeWidth: 2, "aria-hidden": true as const };
  switch (id) {
    case "web-design":
      return <Code2 {...props} />;
    case "seo":
      return <Search {...props} />;
    case "digital-marketing":
      return <TrendingUp {...props} />;
    case "hosting-domains":
      return <Server {...props} />;
    case "infra-staffing":
      return <Network {...props} />;
  }
}

type CityFilter = "All" | "Chennai" | "Bhubaneswar";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isRegionalRoute = !isHome && REGIONAL_SLUG_SET.has(pathname);
  const hasInlineQuote =
    isHome || pathname === "/work" || pathname === "/contact" || isRegionalRoute;
  const quoteHref = hasInlineQuote ? "#quote" : "/contact#quote";

  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<NavCategoryId>(() =>
    getCategoryForPath(pathname)
  );
  const [cityFilter, setCityFilter] = useState<CityFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const [supportsPopover, setSupportsPopover] = useState(false);
  const [dockVisible, setDockVisible] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const navListRef = useRef<HTMLUListElement>(null);
  const servicesLiRef = useRef<HTMLLIElement>(null);
  const servicesTriggerRef = useRef<HTMLButtonElement>(null);
  const servicesMenuRef = useRef<HTMLDivElement>(null);
  const hoverPreviewRef = useRef(false);
  const hoverCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setActiveCategory(getCategoryForPath(pathname));
  }, [pathname]);

  // ReactBits PillNav: dynamic circle-fill sizing + crisp intro pill expansion on desktop
  useEffect(() => {
    const header = headerRef.current;
    const list = navListRef.current;
    if (!header || !list) return;

    const updateFillGeometry = () => {
      const links = list.querySelectorAll<HTMLElement>(".hero-nav-link");
      links.forEach((link) => {
        const w = link.offsetWidth;
        const h = link.offsetHeight;
        if (w > 0 && h > 0) {
          const reach = Math.ceil(2 * Math.sqrt((w / 2) ** 2 + h ** 2)) + 4;
          link.style.setProperty("--pn-fill", `${reach}px`);
        }
      });
    };

    updateFillGeometry();
    let fillRaf = 0;
    const ro = new ResizeObserver(() => {
      if (!fillRaf) {
        fillRaf = window.requestAnimationFrame(() => {
          fillRaf = 0;
          updateFillGeometry();
        });
      }
    });
    ro.observe(list);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let onSplashEnd: (() => void) | null = null;
    const playHeaderIntro = () => {
      if (reduce || window.innerWidth < 960 || header.offsetWidth <= 0) return;
      const w = header.offsetWidth;
      const h = header.offsetHeight;
      header.animate(
        [
          {
            clipPath: `inset(0px ${Math.max(0, (w - h) / 2)}px round 9999px)`,
            opacity: 0,
          },
          { clipPath: "inset(0px 0px round 9999px)", opacity: 1 },
        ],
        {
          duration: 620,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "backwards",
        }
      );
    };

    if (document.documentElement.classList.contains("splash-active")) {
      onSplashEnd = () => playHeaderIntro();
      window.addEventListener("scorpio:splash-end", onSplashEnd, { once: true });
    } else {
      playHeaderIntro();
    }

    return () => {
      if (fillRaf) window.cancelAnimationFrame(fillRaf);
      if (onSplashEnd) window.removeEventListener("scorpio:splash-end", onSplashEnd);
      ro.disconnect();
    };
  }, []);

  const clearHoverCloseTimer = () => {
    if (hoverCloseTimerRef.current) {
      clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
  };

  const pinMenuOpen = () => {
    clearHoverCloseTimer();
    hoverPreviewRef.current = false;
  };

  const hideServicesPopover = () => {
    clearHoverCloseTimer();
    const el = servicesMenuRef.current as
      | (HTMLDivElement & { hidePopover?: () => void })
      | null;
    hoverPreviewRef.current = false;
    if (el?.hidePopover) {
      try {
        if (el.matches(":popover-open")) {
          el.hidePopover();
        }
      } catch {
        // Ignore if popover already dismissed
      }
    }
    setServicesOpen(false);
    setSearchQuery("");
  };

  const showServicesPopover = () => {
    const el = servicesMenuRef.current as
      | (HTMLDivElement & {
          showPopover?: (opts?: { source?: HTMLElement }) => void;
        })
      | null;
    const trigger = servicesTriggerRef.current;
    if (!el?.showPopover) {
      setServicesOpen(true);
      return;
    }
    try {
      el.showPopover(trigger ? { source: trigger } : undefined);
    } catch {
      try {
        el.showPopover();
      } catch {
        setServicesOpen(true);
      }
    }
  };

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 959px)");
    const hasPopover = Object.hasOwn(HTMLElement.prototype, "popover");
    setSupportsPopover(hasPopover);

    const syncViewport = () => {
      const mobile = mq.matches;
      setIsMobileViewport(mobile);

      const primaryEl = document.getElementById("primary-nav-menu") as
        | (HTMLElement & { hidePopover?: () => void })
        | null;
      const servicesEl = servicesMenuRef.current as
        | (HTMLDivElement & { hidePopover?: () => void })
        | null;

      hoverPreviewRef.current = false;
      setServicesOpen(false);
      setMenuOpen(false);
      setSearchQuery("");

      if (primaryEl && hasPopover) {
        try {
          if (primaryEl.matches(":popover-open")) primaryEl.hidePopover?.();
        } catch {
          // Ignore sync close failure
        }
        if (mobile) {
          primaryEl.setAttribute("popover", "auto");
        } else {
          primaryEl.removeAttribute("popover");
        }
      }

      if (servicesEl) {
        try {
          if (hasPopover && servicesEl.matches(":popover-open")) {
            servicesEl.hidePopover?.();
          }
        } catch {
          // Ignore sync close failure
        }
        if (!mobile && hasPopover) {
          servicesEl.setAttribute("popover", "auto");
        } else {
          servicesEl.removeAttribute("popover");
        }
      }
    };

    syncViewport();

    const onScroll = () => {
      setDockVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    mq.addEventListener("change", syncViewport);

    const menuEl = document.getElementById("primary-nav-menu");
    const onMenuToggle = (e: Event) => {
      const te = e as ToggleEvent;
      const open = te.newState === "open";
      setMenuOpen(open);
      if (!open) {
        setServicesOpen(false);
        setSearchQuery("");
      }
    };
    if (menuEl && hasPopover) {
      menuEl.addEventListener("toggle", onMenuToggle);
    }

    const servicesEl = servicesMenuRef.current;
    const onServicesToggle = (e: Event) => {
      const te = e as ToggleEvent;
      const open = te.newState === "open";
      setServicesOpen(open);
      if (!open) {
        hoverPreviewRef.current = false;
        setSearchQuery("");
      }
    };
    if (servicesEl && hasPopover) {
      servicesEl.addEventListener("toggle", onServicesToggle);
    }

    return () => {
      clearHoverCloseTimer();
      window.removeEventListener("scroll", onScroll);
      mq.removeEventListener("change", syncViewport);
      if (menuEl && hasPopover) {
        menuEl.removeEventListener("toggle", onMenuToggle);
      }
      if (servicesEl && hasPopover) {
        servicesEl.removeEventListener("toggle", onServicesToggle);
      }
    };
  }, []);

  const useNativePrimaryPopover = isMobileViewport && supportsPopover;

  const closeAllMenus = () => {
    hideServicesPopover();
    const menuEl = document.getElementById("primary-nav-menu") as
      | (HTMLElement & { hidePopover?: () => void })
      | null;
    if (useNativePrimaryPopover && menuEl?.hidePopover) {
      try {
        if (menuEl.matches(":popover-open")) {
          menuEl.hidePopover();
        }
      } catch {
        setMenuOpen(false);
      }
    } else {
      setMenuOpen(false);
    }
  };

  const handleServicesTriggerClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (isMobileViewport || !supportsPopover) {
      setServicesOpen((prev) => !prev);
      return;
    }
    if (hoverPreviewRef.current) {
      e.preventDefault();
      hoverPreviewRef.current = false;
    }
  };

  const handleServicesPointerEnter = (e: PointerEvent<HTMLElement>) => {
    if (
      isMobileViewport ||
      !supportsPopover ||
      e.pointerType === "touch" ||
      !window.matchMedia("(hover: hover)").matches
    ) {
      return;
    }
    clearHoverCloseTimer();
    const el = servicesMenuRef.current;
    if (el && !el.matches(":popover-open")) {
      hoverPreviewRef.current = true;
      showServicesPopover();
    }
  };

  const handleServicesPointerLeave = () => {
    if (!isMobileViewport && hoverPreviewRef.current) {
      clearHoverCloseTimer();
      hoverCloseTimerRef.current = setTimeout(() => {
        if (hoverPreviewRef.current) {
          hideServicesPopover();
        }
      }, 160);
    }
  };

  const handleServicesBlur = (e: FocusEvent<HTMLLIElement>) => {
    if (
      !isMobileViewport &&
      e.relatedTarget &&
      !servicesLiRef.current?.contains(e.relatedTarget as Node)
    ) {
      hideServicesPopover();
    }
  };

  const handleSearchFormSubmit = (e: FormEvent) => {
    e.preventDefault();
  };

  const activeCategoryGroup =
    NAV_SERVICE_CATEGORIES.find((c) => c.id === activeCategory) ??
    NAV_SERVICE_CATEGORIES[0];

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const isSearching = trimmedQuery.length > 0;

  const allItemsWithCategory = NAV_SERVICE_CATEGORIES.flatMap((cat) =>
    cat.items.map((item) => ({ ...item, categoryTitle: cat.title }))
  );

  const searchMatches = isSearching
    ? allItemsWithCategory.filter((item) => {
        if (cityFilter !== "All" && item.city !== cityFilter) return false;
        return (
          item.label.toLowerCase().includes(trimmedQuery) ||
          item.hint.toLowerCase().includes(trimmedQuery) ||
          item.city.toLowerCase().includes(trimmedQuery) ||
          item.categoryTitle.toLowerCase().includes(trimmedQuery) ||
          item.keywords.toLowerCase().includes(trimmedQuery)
        );
      })
    : [];

  const categoryItemsFiltered = activeCategoryGroup.items.filter(
    (item) => cityFilter === "All" || item.city === cityFilter
  );

  const chennaiItems = categoryItemsFiltered.filter(
    (i) => i.city === "Chennai"
  );
  const bhubaneswarItems = categoryItemsFiltered.filter(
    (i) => i.city === "Bhubaneswar"
  );

  const countForCategory = (catId: NavCategoryId) => {
    const group = NAV_SERVICE_CATEGORIES.find((c) => c.id === catId);
    if (!group) return 0;
    return cityFilter === "All"
      ? group.items.length
      : group.items.filter((i) => i.city === cityFilter).length;
  };

  return (
    <>
      <header ref={headerRef} className="site-header">
        <a
          href="/"
          className="hero-nav-logo"
          aria-label="Scorpio Technologies — Home"
        >
          <span>Scorpio</span>
        </a>

        <nav aria-label="Primary" className="primary-nav">
          <button
            type="button"
            className="mobile-menu-btn"
            aria-controls="primary-nav-menu"
            aria-expanded={menuOpen}
            onClick={
              !useNativePrimaryPopover
                ? () => setMenuOpen((prev) => !prev)
                : undefined
            }
            {...(useNativePrimaryPopover
              ? ({
                  popovertarget: "primary-nav-menu",
                  popovertargetaction: "toggle",
                } as Record<string, string>)
              : {})}
          >
            {menuOpen ? (
              <X size={16} aria-hidden="true" />
            ) : (
              <Menu size={16} aria-hidden="true" />
            )}
            <span>Menu</span>
          </button>

          <ul
            ref={navListRef}
            id="primary-nav-menu"
            className={`hero-nav-links ${
              isMobileViewport && !supportsPopover && menuOpen
                ? "is-fallback-open"
                : ""
            }`}
            {...(useNativePrimaryPopover
              ? ({ popover: "auto" } as Record<string, string>)
              : {})}
          >
            <li>
              <a
                href="/"
                className="hero-nav-link"
                aria-current={isHome ? "page" : undefined}
                onClick={closeAllMenus}
              >
                <span className="pill-nav__fill" aria-hidden="true" />
                <span className="pill-nav__face">Home</span>
                <span className="pill-nav__face-alt" aria-hidden="true">
                  Home
                </span>
              </a>
            </li>

            <li>
              <a
                href="/about"
                className="hero-nav-link"
                aria-current={pathname === "/about" ? "page" : undefined}
                onClick={closeAllMenus}
              >
                <span className="pill-nav__fill" aria-hidden="true" />
                <span className="pill-nav__face">About</span>
                <span className="pill-nav__face-alt" aria-hidden="true">
                  About
                </span>
              </a>
            </li>

            <li
              ref={servicesLiRef}
              className="nav-services-item"
              onPointerEnter={handleServicesPointerEnter}
              onPointerLeave={handleServicesPointerLeave}
              onBlur={handleServicesBlur}
            >
              <button
                ref={servicesTriggerRef}
                type="button"
                className={`hero-nav-link nav-services-trigger ${
                  isRegionalRoute ? "is-active" : ""
                }`}
                aria-expanded={servicesOpen}
                aria-controls="services-nav-menu"
                onClick={handleServicesTriggerClick}
                {...(!isMobileViewport && supportsPopover
                  ? ({ popovertarget: "services-nav-menu" } as Record<
                      string,
                      string
                    >)
                  : {})}
              >
                <span className="pill-nav__fill" aria-hidden="true" />
                <span className="pill-nav__face">
                  <span>Services</span>
                  <ChevronDown
                    size={13}
                    strokeWidth={2.2}
                    aria-hidden="true"
                    className="nav-services-chevron"
                  />
                </span>
                <span className="pill-nav__face-alt" aria-hidden="true">
                  <span>Services</span>
                  <ChevronDown
                    size={13}
                    strokeWidth={2.2}
                    aria-hidden="true"
                    className="nav-services-chevron"
                  />
                </span>
              </button>

              <div
                ref={servicesMenuRef}
                id="services-nav-menu"
                hidden={isMobileViewport ? !servicesOpen : false}
                onPointerEnter={handleServicesPointerEnter}
                onPointerLeave={handleServicesPointerLeave}
                className={`nav-services-menu ${
                  servicesOpen && isMobileViewport ? "is-mobile-open" : ""
                } ${servicesOpen && !supportsPopover && !isMobileViewport ? "is-desktop-open" : ""}`}
              >
                <div className="svc-explorer">
                  {/* Top Bar: Quick Search + City Segmented Pills */}
                  <div className="svc-explorer-top">
                    <search className="svc-search-region">
                      <form
                        onSubmit={handleSearchFormSubmit}
                        className="svc-search-form"
                      >
                        <label
                          htmlFor="nav-service-search"
                          className="visually-hidden"
                        >
                          Search regional services by keyword or city
                        </label>
                        <Search
                          size={15}
                          className="svc-search-icon"
                          aria-hidden="true"
                        />
                        <input
                          id="nav-service-search"
                          type="search"
                          value={searchQuery}
                          onFocus={pinMenuOpen}
                          onChange={(e) => {
                            pinMenuOpen();
                            setSearchQuery(e.target.value);
                          }}
                          placeholder="Find a service or city..."
                          className="svc-search-input"
                        />
                        {searchQuery && (
                          <button
                            type="button"
                            onClick={() => {
                              pinMenuOpen();
                              setSearchQuery("");
                            }}
                            aria-label="Clear search"
                            className="svc-search-clear"
                          >
                            <X size={14} aria-hidden="true" />
                          </button>
                        )}
                      </form>
                    </search>

                    <div
                      className="svc-city-tabs"
                      role="group"
                      aria-label="Filter services by city"
                    >
                      {(["All", "Chennai", "Bhubaneswar"] as const).map(
                        (city) => {
                          const selected = cityFilter === city;
                          return (
                            <button
                              key={city}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => {
                                pinMenuOpen();
                                setCityFilter(city);
                              }}
                              className={`svc-city-btn ${
                                selected ? "is-selected" : ""
                              }`}
                            >
                              {city === "All" ? "All Cities" : city}
                            </button>
                          );
                        }
                      )}
                    </div>
                  </div>

                  {/* Body: Progressive Split-Pane OR Live Filtered Results */}
                  <div className="svc-explorer-body">
                    {isSearching ? (
                      <div className="svc-search-panel">
                        <p className="svc-pane-status" role="status" aria-live="polite">
                          {searchMatches.length}{" "}
                          {searchMatches.length === 1 ? "service" : "services"}{" "}
                          matching “{searchQuery.trim()}”
                        </p>

                        {searchMatches.length === 0 ? (
                          <div className="svc-empty-state">
                            <p>
                              No matching services found. Try “SEO”, “Web Design”,
                              “Hosting”, or “Chennai”.
                            </p>
                            <button
                              type="button"
                              onClick={() => {
                                setCityFilter("All");
                                setSearchQuery("");
                              }}
                              className="svc-reset-btn"
                            >
                              Show all services
                            </button>
                          </div>
                        ) : (
                          <ul className="svc-results-grid">
                            {searchMatches.map((item) => {
                              const isCurrent = pathname === item.slug;
                              return (
                                <li key={item.slug}>
                                  <a
                                    href={item.slug}
                                    className="svc-item-card"
                                    aria-current={isCurrent ? "page" : undefined}
                                    onClick={closeAllMenus}
                                  >
                                    <div className="svc-item-main">
                                      <span className="svc-item-head">
                                        <span className="svc-item-title">
                                          {item.label}
                                        </span>
                                        <span className="svc-city-tag">
                                          {item.city}
                                        </span>
                                      </span>
                                      <span className="svc-item-hint">
                                        {item.hint}
                                      </span>
                                    </div>
                                    <ArrowRight
                                      size={14}
                                      className="svc-item-arrow"
                                      aria-hidden="true"
                                    />
                                  </a>
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      </div>
                    ) : (
                      <div className="svc-split-layout">
                        {/* Left Rail: 5 Clear Disciplines */}
                        <div
                          className="svc-cat-rail"
                          role="group"
                          aria-label="Service disciplines"
                        >
                          {NAV_SERVICE_CATEGORIES.map((cat) => {
                            const selected = cat.id === activeCategory;
                            const count = countForCategory(cat.id);
                            return (
                              <button
                                key={cat.id}
                                type="button"
                                aria-pressed={selected}
                                onMouseEnter={() => {
                                  if (
                                    !isMobileViewport &&
                                    window.matchMedia("(hover: hover)").matches
                                  ) {
                                    setActiveCategory(cat.id);
                                  }
                                }}
                                onClick={() => {
                                  pinMenuOpen();
                                  setActiveCategory(cat.id);
                                }}
                                className={`svc-cat-btn ${
                                  selected ? "is-selected" : ""
                                }`}
                              >
                                <span className="svc-cat-icon">
                                  <CategoryIcon id={cat.id} />
                                </span>
                                <span className="svc-cat-text">
                                  <span className="svc-cat-name">
                                    {cat.title}
                                  </span>
                                  <span className="svc-cat-meta">
                                    {count} {count === 1 ? "page" : "pages"}
                                  </span>
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        {/* Right Pane: Focused City Columns */}
                        <div className="svc-pane" aria-live="polite">
                          <div className="svc-pane-header">
                            <p className="svc-pane-title">
                              {activeCategoryGroup.title}
                            </p>
                            <p className="svc-pane-sub">
                              {activeCategoryGroup.subtitle}
                            </p>
                          </div>

                          <div
                            className={`svc-city-columns ${
                              chennaiItems.length > 0 &&
                              bhubaneswarItems.length > 0
                                ? "has-two-cities"
                                : ""
                            }`}
                          >
                            {chennaiItems.length > 0 && (
                              <div className="svc-city-col">
                                <p className="svc-city-heading">
                                  <span
                                    className="svc-city-dot is-chennai"
                                    aria-hidden="true"
                                  />
                                  <span>Chennai &amp; India</span>
                                </p>
                                <ul className="svc-city-list">
                                  {chennaiItems.map((item) => {
                                    const isCurrent = pathname === item.slug;
                                    return (
                                      <li key={item.slug}>
                                        <a
                                          href={item.slug}
                                          className="svc-item-card"
                                          aria-current={
                                            isCurrent ? "page" : undefined
                                          }
                                          onClick={closeAllMenus}
                                        >
                                          <div className="svc-item-main">
                                            <span className="svc-item-title">
                                              {item.label}
                                            </span>
                                            <span className="svc-item-hint">
                                              {item.hint}
                                            </span>
                                          </div>
                                          <ArrowRight
                                            size={14}
                                            className="svc-item-arrow"
                                            aria-hidden="true"
                                          />
                                        </a>
                                      </li>
                                    );
                                  })}
                                </ul>
                              </div>
                            )}

                            {bhubaneswarItems.length > 0 && (
                              <div className="svc-city-col">
                                <p className="svc-city-heading">
                                  <span
                                    className="svc-city-dot is-bhubaneswar"
                                    aria-hidden="true"
                                  />
                                  <span>Bhubaneswar</span>
                                </p>
                                <ul className="svc-city-list">
                                  {bhubaneswarItems.map((item) => {
                                    const isCurrent = pathname === item.slug;
                                    return (
                                      <li key={item.slug}>
                                        <a
                                          href={item.slug}
                                          className="svc-item-card"
                                          aria-current={
                                            isCurrent ? "page" : undefined
                                          }
                                          onClick={closeAllMenus}
                                        >
                                          <div className="svc-item-main">
                                            <span className="svc-item-title">
                                              {item.label}
                                            </span>
                                            <span className="svc-item-hint">
                                              {item.hint}
                                            </span>
                                          </div>
                                          <ArrowRight
                                            size={14}
                                            className="svc-item-arrow"
                                            aria-hidden="true"
                                          />
                                        </a>
                                      </li>
                                    );
                                  })}
                                </ul>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Clean Footer Link Strip */}
                  <div className="svc-explorer-footer">
                    <span className="svc-footer-note">
                      24 regional service pages across Chennai &amp; Bhubaneswar
                    </span>
                    <a
                      href={isHome ? "#services" : "/#services"}
                      className="svc-overview-link"
                      onClick={closeAllMenus}
                    >
                      <span>Core Services Overview</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </li>

            {POST_SERVICES_NAV_ITEMS.map((item) => {
              const isActiveRoute = pathname === item.href;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="hero-nav-link"
                    aria-current={isActiveRoute ? "page" : undefined}
                    onClick={closeAllMenus}
                  >
                    <span className="pill-nav__fill" aria-hidden="true" />
                    <span className="pill-nav__face">{item.label}</span>
                    <span className="pill-nav__face-alt" aria-hidden="true">
                      {item.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <a
          href={quoteHref}
          className="hero-nav-cta"
          aria-label="Get a Quote"
          onClick={closeAllMenus}
        >
          <span className="pill-cta-label">Get a Quote</span>
          <span className="pill-cta-arrow" aria-hidden="true">
            <ArrowRight size={15} strokeWidth={2.2} />
          </span>
        </a>
      </header>

      <div
        className="mobile-bottom-dock"
        data-visible={dockVisible ? "true" : "false"}
        aria-label="Quick contact actions"
      >
        <a href={quoteHref} className="mobile-dock-quote">
          <span>Get a Quote</span>
          <span className="mobile-dock-arrow" aria-hidden="true">
            <ArrowRight size={15} strokeWidth={2.2} />
          </span>
        </a>
        <a
          href={COMPANY_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-dock-wa"
          aria-label="Chat on WhatsApp +91 97104 45243"
        >
          <MessageSquare size={18} aria-hidden="true" />
        </a>
      </div>
    </>
  );
}
