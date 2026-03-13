import { Loader2, LogIn, ShieldCheck, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import {
  useDeleteApplication,
  useGetApplications,
  useIsAdmin,
  useSubmitApplication,
} from "./hooks/useQueries";

function useFadeUp() {
  useEffect(() => {
    const els = document.querySelectorAll(".fade-up");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        }
      },
      { threshold: 0.1 },
    );
    for (const el of Array.from(els)) observer.observe(el);
    return () => observer.disconnect();
  }, []);
}

type Page = "home" | "admin";

function Nav({ page, setPage }: { page: Page; setPage: (p: Page) => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: isAdmin } = useIsAdmin();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    if (page !== "home") {
      setPage("home");
      setTimeout(
        () =>
          document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }),
        100,
      );
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
    setMenuOpen(false);
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "background 0.3s ease, border 0.3s ease",
        background: scrolled ? undefined : "transparent",
      }}
      className={scrolled ? "nav-scrolled" : ""}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 28px",
          height: 68,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <button
          type="button"
          onClick={() => {
            setPage("home");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          style={{
            background: "none",
            border: "none",
            fontFamily: "'Playfair Display', serif",
            fontSize: 22,
            fontWeight: 700,
            color: "#f0f0f0",
            cursor: "pointer",
            userSelect: "none",
            padding: 0,
          }}
        >
          Landon<span className="text-gold">.</span>
          <span className="text-gold">X</span>
        </button>

        <div
          style={{ display: "flex", alignItems: "center", gap: 36 }}
          className="desktop-nav"
        >
          <button
            type="button"
            data-ocid="nav.services_link"
            onClick={() => scrollTo("services")}
            className="nav-link"
          >
            Services
          </button>
          <button
            type="button"
            data-ocid="nav.contact_link"
            onClick={() => scrollTo("contact")}
            className="nav-link"
          >
            Contact
          </button>
          {isAdmin && (
            <button
              type="button"
              data-ocid="nav.admin_link"
              onClick={() => setPage("admin")}
              className="nav-link"
              style={{ color: page === "admin" ? "#c9a84c" : undefined }}
            >
              Admin
            </button>
          )}
          <button
            type="button"
            data-ocid="nav.apply_button"
            className="btn-gold"
            onClick={() => scrollTo("contact")}
            style={{ padding: "9px 22px", fontSize: 14 }}
          >
            Apply Now
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="mobile-menu-btn"
          style={{
            display: "none",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 4,
            flexDirection: "column",
            gap: 5,
          }}
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                width: 24,
                height: 2,
                background: "#e5e5e5",
                borderRadius: 1,
                transition: "transform 0.2s, opacity 0.2s",
                opacity: menuOpen && i === 1 ? 0 : 1,
                transform:
                  menuOpen && i === 0
                    ? "rotate(45deg) translate(5px, 5px)"
                    : menuOpen && i === 2
                      ? "rotate(-45deg) translate(5px, -5px)"
                      : "none",
              }}
            />
          ))}
        </button>
      </div>

      {menuOpen && (
        <div
          style={{
            background: "rgba(10,10,10,0.97)",
            borderTop: "1px solid rgba(201,168,76,0.15)",
            padding: "20px 28px 24px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <button
            type="button"
            onClick={() => scrollTo("services")}
            className="mobile-nav-link"
          >
            Services
          </button>
          <button
            type="button"
            onClick={() => scrollTo("contact")}
            className="mobile-nav-link"
          >
            Contact
          </button>
          {isAdmin && (
            <button
              type="button"
              onClick={() => {
                setPage("admin");
                setMenuOpen(false);
              }}
              className="mobile-nav-link"
            >
              Admin
            </button>
          )}
          <button
            type="button"
            className="btn-gold"
            onClick={() => scrollTo("contact")}
          >
            Apply Now
          </button>
        </div>
      )}

      <style>{`
        .nav-link {
          background: none;
          border: none;
          color: rgba(229,229,229,0.75);
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          letter-spacing: 0.02em;
          transition: color 0.2s;
          padding: 4px 0;
        }
        .nav-link:hover { color: #c9a84c; }
        .mobile-nav-link {
          background: none;
          border: none;
          color: #e5e5e5;
          font-family: 'DM Sans', sans-serif;
          font-size: 16px;
          font-weight: 500;
          cursor: pointer;
          text-align: left;
          padding: 8px 0;
        }
        @media (max-width: 700px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}

function Hero(_: { setPage: (p: Page) => void }) {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "120px 28px 80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 80% 60% at 50% 20%, rgba(201,168,76,0.07) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 200,
          background: "linear-gradient(to top, #0a0a0a 0%, transparent 100%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 860, position: "relative", zIndex: 1 }}>
        <div
          className="fade-up"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "rgba(201,168,76,0.08)",
            border: "1px solid rgba(201,168,76,0.25)",
            borderRadius: 999,
            padding: "6px 16px",
            marginBottom: 32,
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "#c9a84c",
              display: "inline-block",
            }}
          />
          <span
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#c9a84c",
            }}
          >
            Performance Paid Ads Agency
          </span>
        </div>

        <h1
          className="fade-up delay-1"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(42px, 7vw, 78px)",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            color: "#f5f5f5",
            marginBottom: 24,
          }}
        >
          The Only Ads Agency That Gets Paid{" "}
          <span className="text-gold">When You Do</span>
        </h1>

        <p
          className="fade-up delay-2"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "clamp(16px, 2.2vw, 20px)",
            fontWeight: 400,
            lineHeight: 1.65,
            color: "rgba(229,229,229,0.7)",
            maxWidth: 580,
            margin: "0 auto 48px",
          }}
        >
          Zero upfront fees. We run Meta &amp; TikTok ads and only charge{" "}
          <strong style={{ color: "#c9a84c", fontWeight: 600 }}>
            10% of the revenue
          </strong>{" "}
          we generate for you.
        </p>

        <div
          className="fade-up delay-3"
          style={{
            display: "flex",
            gap: 16,
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: 48,
          }}
        >
          {[{ value: "10%", label: "Of Profit Only" }].map((stat) => (
            <div
              key={stat.label}
              className="stat-box"
              style={{
                padding: "20px 32px",
                minWidth: 140,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 30,
                  fontWeight: 700,
                  color: "#c9a84c",
                  lineHeight: 1.1,
                  marginBottom: 4,
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 12,
                  fontWeight: 500,
                  color: "rgba(229,229,229,0.6)",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div
          className="fade-up delay-4"
          style={{
            display: "flex",
            gap: 14,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <button
            type="button"
            data-ocid="hero.primary_button"
            className="btn-gold"
            onClick={() => scrollTo("contact")}
          >
            Apply Now
          </button>
          <button
            type="button"
            data-ocid="hero.secondary_button"
            className="btn-ghost"
            onClick={() => scrollTo("services")}
          >
            See How It Works
          </button>
        </div>
      </div>
    </section>
  );
}

const serviceFeatures = [
  "Full Campaign Setup & Strategy",
  "Advanced Audience Targeting",
  "Daily Optimization & Testing",
  "Weekly Performance Reports",
  "Creative Recommendations",
];

function Services() {
  const services = [
    {
      platform: "Meta Ads",
      subtitle: "Facebook & Instagram",
      icon: (
        <svg
          aria-hidden="true"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"
            stroke="#c9a84c"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      platform: "TikTok Ads",
      subtitle: "In-Feed & Spark Ads",
      icon: (
        <svg
          aria-hidden="true"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M9 12a4 4 0 104 4V4a5 5 0 005 5"
            stroke="#c9a84c"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="services"
      style={{
        padding: "100px 28px",
        background: "#0a0a0a",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background:
            "linear-gradient(90deg, transparent, rgba(201,168,76,0.25), transparent)",
        }}
      />
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div
          className="fade-up"
          style={{ textAlign: "center", marginBottom: 60 }}
        >
          <p className="section-label" style={{ marginBottom: 12 }}>
            Our Services
          </p>
          <h2
            className="section-heading"
            style={{ fontSize: "clamp(32px, 4.5vw, 50px)" }}
          >
            What We Do
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 24,
          }}
        >
          {services.map((svc, i) => (
            <div
              key={svc.platform}
              className={`service-card fade-up delay-${i + 1}`}
              style={{
                background: "#111",
                borderRadius: 12,
                padding: "36px 32px 28px",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div style={{ marginBottom: 20 }}>{svc.icon}</div>
              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 24,
                  fontWeight: 700,
                  color: "#f0f0f0",
                  marginBottom: 4,
                }}
              >
                {svc.platform}
              </h3>
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#c9a84c",
                  marginBottom: 28,
                }}
              >
                {svc.subtitle}
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, flex: 1 }}>
                {serviceFeatures.map((feat) => (
                  <li
                    key={feat}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 15,
                      color: "rgba(229,229,229,0.8)",
                      marginBottom: 12,
                    }}
                  >
                    <span
                      style={{
                        width: 5,
                        height: 5,
                        borderRadius: "50%",
                        background: "#c9a84c",
                        flexShrink: 0,
                      }}
                    />
                    {feat}
                  </li>
                ))}
              </ul>
              <div
                style={{
                  marginTop: 28,
                  paddingTop: 20,
                  borderTop: "1px solid rgba(201,168,76,0.15)",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 13,
                  fontWeight: 500,
                  color: "rgba(201,168,76,0.85)",
                  textAlign: "center",
                  letterSpacing: "0.02em",
                }}
              >
                Pricing: 10% of revenue generated — zero upfront
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const cards = [
    {
      title: "Zero Risk",
      body: "No retainer, no setup fee. Pay absolutely nothing to get started. We absorb the risk so you don't have to.",
      icon: "◎",
    },
    {
      title: "Profit-Aligned",
      body: "We only win when you win. Our success is directly tied to yours — so we're obsessed with your growth.",
      icon: "◈",
    },
    {
      title: "Meta & TikTok Experts",
      body: "No upsells, no consulting add-ons. 100% of our focus is on driving ad performance on the platforms that matter.",
      icon: "◆",
    },
  ];

  return (
    <section
      style={{
        padding: "100px 28px",
        background: "#080808",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background:
            "linear-gradient(90deg, transparent, rgba(201,168,76,0.2), transparent)",
        }}
      />
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div
          className="fade-up"
          style={{ textAlign: "center", marginBottom: 60 }}
        >
          <p className="section-label" style={{ marginBottom: 12 }}>
            The Difference
          </p>
          <h2
            className="section-heading"
            style={{ fontSize: "clamp(32px, 4.5vw, 50px)" }}
          >
            Why Landon<span className="text-gold">.X</span>
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 24,
            marginBottom: 56,
          }}
        >
          {cards.map((card, i) => (
            <div
              key={card.title}
              className={`service-card fade-up delay-${i + 1}`}
              style={{
                background: "#0f0f0f",
                borderRadius: 12,
                padding: "32px 28px",
              }}
            >
              <div
                style={{
                  fontSize: 22,
                  color: "#c9a84c",
                  marginBottom: 16,
                  lineHeight: 1,
                }}
              >
                {card.icon}
              </div>
              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 20,
                  fontWeight: 700,
                  color: "#f0f0f0",
                  marginBottom: 12,
                  lineHeight: 1.3,
                }}
              >
                {card.title}
              </h3>
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 15,
                  lineHeight: 1.65,
                  color: "rgba(229,229,229,0.65)",
                }}
              >
                {card.body}
              </p>
            </div>
          ))}
        </div>

        <div
          className="fade-up quote-block"
          style={{
            borderRadius: "0 8px 8px 0",
            padding: "28px 36px",
            maxWidth: 720,
            margin: "0 auto",
          }}
        >
          <p
            style={{
              fontFamily: "'Playfair Display', serif",
              fontStyle: "italic",
              fontSize: "clamp(17px, 2.2vw, 21px)",
              lineHeight: 1.6,
              color: "#e5e5e5",
              marginBottom: 16,
            }}
          >
            &ldquo;We don&apos;t have a wall of case studies — we have an offer
            so good you don&apos;t need them.&rdquo;
          </p>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#c9a84c",
            }}
          >
            — Landon, Founder
          </p>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    brandName: "",
    budget: "",
    platform: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const submitMutation = useSubmitApplication();

  const handleChange = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await submitMutation.mutateAsync({
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        brandName: form.brandName,
        budget: form.budget,
        platform: form.platform,
        message: form.message,
      });
      setSubmitted(true);
    } catch (err) {
      console.error("Submit failed", err);
    }
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 12,
    fontWeight: 600,
    letterSpacing: "0.07em",
    textTransform: "uppercase",
    color: "rgba(229,229,229,0.5)",
    marginBottom: 6,
  };

  return (
    <section
      id="contact"
      style={{
        padding: "100px 28px",
        background: "#0a0a0a",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background:
            "linear-gradient(90deg, transparent, rgba(201,168,76,0.25), transparent)",
        }}
      />
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div
          className="contact-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 64,
            alignItems: "start",
          }}
        >
          {/* Left */}
          <div className="fade-up">
            <p className="section-label" style={{ marginBottom: 12 }}>
              Limited Spots Available
            </p>
            <h2
              className="section-heading"
              style={{
                fontSize: "clamp(28px, 4vw, 44px)",
                marginBottom: 20,
                lineHeight: 1.2,
              }}
            >
              Apply for a <span className="text-gold">Founding Spot</span>
            </h2>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 16,
                lineHeight: 1.7,
                color: "rgba(229,229,229,0.65)",
                marginBottom: 40,
              }}
            >
              We&apos;re selective about who we work with. If you&apos;re
              serious about scaling your brand with paid ads, let&apos;s talk.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 8,
                    background: "rgba(201,168,76,0.1)",
                    border: "1px solid rgba(201,168,76,0.25)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path
                      d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                      stroke="#c9a84c"
                      strokeWidth="1.5"
                    />
                    <polyline
                      points="22,6 12,13 2,6"
                      stroke="#c9a84c"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
                <a
                  href="mailto:hafnerlandon0@gmail.com"
                  className="contact-link"
                >
                  hafnerlandon0@gmail.com
                </a>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 8,
                    background: "rgba(201,168,76,0.1)",
                    border: "1px solid rgba(201,168,76,0.25)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path
                      d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.5 11.5a19.79 19.79 0 01-3.07-8.67A2 2 0 012.41 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"
                      stroke="#c9a84c"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <a href="tel:+15182221945" className="contact-link">
                  (518) 222-1945
                </a>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="fade-up delay-2">
            {submitted ? (
              <div
                data-ocid="contact.success_state"
                style={{
                  background: "rgba(34,197,94,0.08)",
                  border: "1px solid rgba(34,197,94,0.3)",
                  borderRadius: 12,
                  padding: "48px 32px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: "50%",
                    background: "rgba(34,197,94,0.15)",
                    border: "1px solid rgba(34,197,94,0.35)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 20px",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <polyline
                      points="20 6 9 17 4 12"
                      stroke="#22c55e"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 22,
                    fontWeight: 700,
                    color: "#f0f0f0",
                    marginBottom: 10,
                  }}
                >
                  Application Submitted!
                </h3>
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 15,
                    color: "rgba(229,229,229,0.65)",
                    lineHeight: 1.6,
                  }}
                >
                  We&apos;ll be in touch within 24 hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{ display: "flex", flexDirection: "column", gap: 16 }}
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 14,
                  }}
                >
                  <div>
                    <label htmlFor="firstName" style={labelStyle}>
                      First Name
                    </label>
                    <input
                      id="firstName"
                      data-ocid="contact.firstname_input"
                      type="text"
                      className="form-input"
                      placeholder="John"
                      value={form.firstName}
                      onChange={(e) =>
                        handleChange("firstName", e.target.value)
                      }
                      required
                      autoComplete="given-name"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" style={labelStyle}>
                      Last Name
                    </label>
                    <input
                      id="lastName"
                      data-ocid="contact.lastname_input"
                      type="text"
                      className="form-input"
                      placeholder="Smith"
                      value={form.lastName}
                      onChange={(e) => handleChange("lastName", e.target.value)}
                      required
                      autoComplete="family-name"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" style={labelStyle}>
                    Email Address
                  </label>
                  <input
                    id="email"
                    data-ocid="contact.email_input"
                    type="email"
                    className="form-input"
                    placeholder="you@yourbrand.com"
                    value={form.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    required
                    autoComplete="email"
                  />
                </div>

                <div>
                  <label htmlFor="brandName" style={labelStyle}>
                    Brand Name
                  </label>
                  <input
                    id="brandName"
                    data-ocid="contact.brand_input"
                    type="text"
                    className="form-input"
                    placeholder="Your Brand Inc."
                    value={form.brandName}
                    onChange={(e) => handleChange("brandName", e.target.value)}
                    required
                  />
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 14,
                  }}
                >
                  <div>
                    <label htmlFor="budget" style={labelStyle}>
                      Monthly Ad Budget
                    </label>
                    <select
                      id="budget"
                      data-ocid="contact.budget_select"
                      className="form-input"
                      value={form.budget}
                      onChange={(e) => handleChange("budget", e.target.value)}
                      required
                    >
                      <option value="" disabled>
                        Select budget
                      </option>
                      <option value="Under $1K">Under $1K</option>
                      <option value="$1K–$5K">$1K–$5K</option>
                      <option value="$5K–$20K">$5K–$20K</option>
                      <option value="$20K+">$20K+</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="platform" style={labelStyle}>
                      Platform
                    </label>
                    <select
                      id="platform"
                      data-ocid="contact.platform_select"
                      className="form-input"
                      value={form.platform}
                      onChange={(e) => handleChange("platform", e.target.value)}
                      required
                    >
                      <option value="" disabled>
                        Select platform
                      </option>
                      <option value="Meta">Meta (Facebook/Instagram)</option>
                      <option value="TikTok">TikTok</option>
                      <option value="Both">Both</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" style={labelStyle}>
                    Message{" "}
                    <span
                      style={{
                        fontWeight: 400,
                        textTransform: "none",
                        letterSpacing: 0,
                      }}
                    >
                      — optional
                    </span>
                  </label>
                  <textarea
                    id="message"
                    data-ocid="contact.textarea"
                    className="form-input"
                    rows={4}
                    placeholder="Anything else you'd like us to know?"
                    value={form.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    style={{ resize: "vertical", minHeight: 100 }}
                  />
                </div>

                {submitMutation.isError && (
                  <p
                    data-ocid="contact.error_state"
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 14,
                      color: "#f87171",
                      background: "rgba(248,113,113,0.08)",
                      border: "1px solid rgba(248,113,113,0.25)",
                      borderRadius: 6,
                      padding: "10px 14px",
                    }}
                  >
                    Something went wrong. Please try again.
                  </p>
                )}

                <button
                  data-ocid="contact.submit_button"
                  type="submit"
                  className="btn-gold"
                  style={{ width: "100%", marginTop: 4, fontSize: 16 }}
                  disabled={submitMutation.isPending}
                >
                  {submitMutation.isPending ? (
                    <span
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 8,
                      }}
                    >
                      <Loader2 size={16} className="animate-spin" />
                      Submitting...
                    </span>
                  ) : (
                    "Submit Application →"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .contact-link {
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          color: rgba(229,229,229,0.8);
          text-decoration: none;
          transition: color 0.2s;
        }
        .contact-link:hover { color: #c9a84c; }
        @media (max-width: 900px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
      `}</style>
    </section>
  );
}

function AdminSection() {
  const { login, loginStatus, identity, isInitializing } =
    useInternetIdentity();
  const { data: isAdmin, isLoading: adminLoading } = useIsAdmin();
  const { data: applications, isLoading: appsLoading } = useGetApplications();
  const deleteMutation = useDeleteApplication();

  const isLoggedIn = !!identity;
  const isLoggingIn = loginStatus === "logging-in";

  if (isInitializing || adminLoading) {
    return (
      <div
        data-ocid="admin.loading_state"
        style={{
          minHeight: "60vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Loader2
          size={28}
          style={{ color: "#c9a84c" }}
          className="animate-spin"
        />
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div
        style={{
          minHeight: "70vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px 28px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: "50%",
            background: "rgba(201,168,76,0.1)",
            border: "1px solid rgba(201,168,76,0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 24,
          }}
        >
          <ShieldCheck size={28} style={{ color: "#c9a84c" }} />
        </div>
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 28,
            fontWeight: 700,
            color: "#f0f0f0",
            marginBottom: 12,
          }}
        >
          Admin Access Required
        </h2>
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 15,
            color: "rgba(229,229,229,0.6)",
            marginBottom: 32,
            maxWidth: 360,
          }}
        >
          Sign in to view and manage form submissions.
        </p>
        <button
          type="button"
          data-ocid="admin.login_button"
          className="btn-gold"
          onClick={() => login()}
          disabled={isLoggingIn}
          style={{ display: "flex", alignItems: "center", gap: 8 }}
        >
          {isLoggingIn ? (
            <>
              <Loader2 size={16} className="animate-spin" /> Signing in...
            </>
          ) : (
            <>
              <LogIn size={16} /> Sign In
            </>
          )}
        </button>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div
        data-ocid="admin.error_state"
        style={{
          minHeight: "70vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px 28px",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 24,
            fontWeight: 700,
            color: "#f0f0f0",
            marginBottom: 12,
          }}
        >
          Access Denied
        </h2>
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 15,
            color: "rgba(229,229,229,0.6)",
          }}
        >
          Your account does not have admin privileges.
        </p>
      </div>
    );
  }

  const formatDate = (ts: bigint) => {
    const ms = Number(ts / BigInt(1_000_000));
    return new Date(ms).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <section
      style={{
        padding: "100px 28px 80px",
        minHeight: "80vh",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 16,
            marginBottom: 40,
          }}
        >
          <div>
            <p className="section-label" style={{ marginBottom: 8 }}>
              Admin Panel
            </p>
            <h1
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(28px, 4vw, 40px)",
                fontWeight: 700,
                color: "#f0f0f0",
              }}
            >
              Form Submissions
            </h1>
          </div>
          <div
            style={{
              background: "rgba(201,168,76,0.08)",
              border: "1px solid rgba(201,168,76,0.2)",
              borderRadius: 8,
              padding: "8px 16px",
            }}
          >
            <span
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13,
                fontWeight: 600,
                color: "#c9a84c",
              }}
            >
              {applications?.length ?? 0} application
              {applications?.length !== 1 ? "s" : ""}
            </span>
          </div>
        </div>

        {appsLoading ? (
          <div
            data-ocid="admin.loading_state"
            style={{
              display: "flex",
              justifyContent: "center",
              padding: "60px 0",
            }}
          >
            <Loader2
              size={28}
              style={{ color: "#c9a84c" }}
              className="animate-spin"
            />
          </div>
        ) : !applications || applications.length === 0 ? (
          <div
            data-ocid="admin.empty_state"
            style={{
              background: "#111",
              border: "1px solid rgba(201,168,76,0.15)",
              borderRadius: 12,
              padding: "64px 32px",
              textAlign: "center",
            }}
          >
            <p
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 20,
                color: "#f0f0f0",
                marginBottom: 8,
              }}
            >
              No applications yet
            </p>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 14,
                color: "rgba(229,229,229,0.45)",
              }}
            >
              Submissions will appear here once people apply.
            </p>
          </div>
        ) : (
          <div data-ocid="admin.table" style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 14,
              }}
            >
              <thead>
                <tr
                  style={{
                    borderBottom: "1px solid rgba(201,168,76,0.2)",
                  }}
                >
                  {[
                    "Name",
                    "Email",
                    "Brand",
                    "Budget",
                    "Platform",
                    "Date",
                    "",
                  ].map((h) => (
                    <th
                      key={h}
                      style={{
                        textAlign: "left",
                        padding: "12px 16px",
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: 11,
                        fontWeight: 600,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: "rgba(201,168,76,0.7)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {applications.map((app, idx) => (
                  <tr
                    key={String(app.id)}
                    data-ocid={`admin.item.${idx + 1}`}
                    style={{
                      borderBottom: "1px solid rgba(255,255,255,0.04)",
                      transition: "background 0.15s",
                    }}
                    onMouseEnter={(e) => {
                      (
                        e.currentTarget as HTMLTableRowElement
                      ).style.background = "rgba(201,168,76,0.04)";
                    }}
                    onMouseLeave={(e) => {
                      (
                        e.currentTarget as HTMLTableRowElement
                      ).style.background = "transparent";
                    }}
                  >
                    <td
                      style={{
                        padding: "14px 16px",
                        color: "#e5e5e5",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {app.firstName} {app.lastName}
                    </td>
                    <td
                      style={{
                        padding: "14px 16px",
                        color: "rgba(229,229,229,0.7)",
                      }}
                    >
                      {app.email}
                    </td>
                    <td
                      style={{
                        padding: "14px 16px",
                        color: "rgba(229,229,229,0.7)",
                      }}
                    >
                      {app.brandName}
                    </td>
                    <td
                      style={{
                        padding: "14px 16px",
                        color: "rgba(229,229,229,0.7)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {app.monthlyAdBudget}
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <span
                        style={{
                          background: "rgba(201,168,76,0.1)",
                          border: "1px solid rgba(201,168,76,0.25)",
                          borderRadius: 4,
                          padding: "2px 8px",
                          fontSize: 12,
                          fontWeight: 600,
                          color: "#c9a84c",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {app.platform}
                      </span>
                    </td>
                    <td
                      style={{
                        padding: "14px 16px",
                        color: "rgba(229,229,229,0.45)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {formatDate(app.submittedAt)}
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <button
                        type="button"
                        data-ocid="admin.delete_button"
                        onClick={() => deleteMutation.mutate(app.id)}
                        disabled={deleteMutation.isPending}
                        style={{
                          background: "rgba(248,113,113,0.08)",
                          border: "1px solid rgba(248,113,113,0.2)",
                          borderRadius: 6,
                          padding: "6px 10px",
                          cursor: "pointer",
                          color: "#f87171",
                          display: "flex",
                          alignItems: "center",
                          gap: 4,
                          fontSize: 13,
                          transition: "background 0.2s, border-color 0.2s",
                        }}
                        onMouseEnter={(e) => {
                          (
                            e.currentTarget as HTMLButtonElement
                          ).style.background = "rgba(248,113,113,0.15)";
                          (
                            e.currentTarget as HTMLButtonElement
                          ).style.borderColor = "rgba(248,113,113,0.4)";
                        }}
                        onMouseLeave={(e) => {
                          (
                            e.currentTarget as HTMLButtonElement
                          ).style.background = "rgba(248,113,113,0.08)";
                          (
                            e.currentTarget as HTMLButtonElement
                          ).style.borderColor = "rgba(248,113,113,0.2)";
                        }}
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer
      style={{
        background: "#080808",
        borderTop: "1px solid rgba(201,168,76,0.2)",
        padding: "28px",
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 20,
            fontWeight: 700,
            color: "#f0f0f0",
          }}
        >
          Landon<span className="text-gold">.</span>
          <span className="text-gold">X</span>
        </div>
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 13,
            color: "rgba(229,229,229,0.35)",
          }}
        >
          © {new Date().getFullYear()} Landon.X. All rights reserved. ·{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "rgba(201,168,76,0.55)", textDecoration: "none" }}
          >
            Built with caffeine.ai
          </a>
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  const [page, setPage] = useState<Page>("home");
  useFadeUp();

  return (
    <div style={{ background: "#0a0a0a", minHeight: "100vh" }}>
      <Nav page={page} setPage={setPage} />
      <main>
        {page === "home" ? (
          <>
            <Hero setPage={setPage} />
            <Services />
            <WhyUs />
            <Contact />
          </>
        ) : (
          <AdminSection />
        )}
      </main>
      <Footer />
    </div>
  );
}
