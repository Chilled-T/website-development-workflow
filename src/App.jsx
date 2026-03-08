import { useState } from "react";

const phases = [
  {
    id: 1,
    icon: "⬡",
    title: "Repository Setup",
    color: "#00FFD1",
    steps: [
      "Initialize Git repository (GitHub / GitLab / Bitbucket)",
      "Define branching strategy (Git Flow, Trunk-based)",
      "Set up .gitignore & README.md",
      "Configure branch protection rules",
      "Add license file (MIT, Apache, etc.)",
      "Set up team access & permissions",
    ],
  },
  {
    id: 2,
    icon: "⬡",
    title: "Architecture & Tech Stack",
    color: "#A78BFA",
    steps: [
      "Choose framework (Next.js, Remix, Nuxt, Astro...)",
      "Define folder structure & naming conventions",
      "Configure TypeScript / ESLint / Prettier",
      "Set up package manager (npm / pnpm / yarn)",
      "Configure environment variables (.env structure)",
      "Design system setup (Tailwind, shadcn, tokens)",
    ],
  },
  {
    id: 3,
    icon: "⬡",
    title: "CI/CD Pipeline",
    color: "#F59E0B",
    steps: [
      "Set up GitHub Actions / GitLab CI / CircleCI",
      "Configure automated build on push/PR",
      "Add code linting & formatting checks",
      "Set up test automation triggers",
      "Configure staging & production environments",
      "Add deployment approval gates",
    ],
  },
  {
    id: 4,
    icon: "⬡",
    title: "Development",
    color: "#34D399",
    steps: [
      "Build core UI components & pages",
      "Implement routing & navigation",
      "Integrate APIs & data fetching",
      "Set up state management",
      "Handle authentication & authorization",
      "Implement error boundaries & fallbacks",
      "Accessibility (a11y) implementation (ARIA, WCAG)",
    ],
  },
  {
    id: 5,
    icon: "⬡",
    title: "Code Quality & Review",
    color: "#60A5FA",
    steps: [
      "Peer code reviews via Pull Requests",
      "Static code analysis (SonarQube, CodeClimate)",
      "Dependency audit (npm audit, Snyk)",
      "Dead code detection & removal",
      "Bundle size analysis (webpack-bundle-analyzer)",
      "Documentation & JSDoc comments",
    ],
  },
  {
    id: 6,
    icon: "⬡",
    title: "Security Scanning",
    color: "#F87171",
    steps: [
      "Dependency vulnerability scanning (OWASP, Snyk)",
      "Secrets detection (GitGuardian, truffleHog)",
      "XSS & CSRF protection audit",
      "Content Security Policy (CSP) setup",
      "HTTPS & SSL/TLS configuration check",
      "Penetration testing basics (OWASP ZAP)",
      "CORS policy review",
    ],
  },
  {
    id: 7,
    icon: "⬡",
    title: "Performance Optimization",
    color: "#FB923C",
    steps: [
      "Image optimization (WebP, lazy loading, srcset)",
      "Code splitting & dynamic imports",
      "Font optimization (preload, subset, swap)",
      "Caching strategies (CDN, browser cache)",
      "Critical CSS & render-blocking removal",
      "Lighthouse performance audit (target 90+)",
      "Web Vitals optimization (LCP, CLS, INP)",
    ],
  },
  {
    id: 8,
    icon: "⬡",
    title: "Testing",
    color: "#E879F9",
    steps: [
      "Unit tests (Jest, Vitest)",
      "Component tests (Testing Library)",
      "Integration tests (API & UI flows)",
      "End-to-end tests (Playwright, Cypress)",
      "Visual regression tests (Percy, Chromatic)",
      "Accessibility testing (Axe, Wave)",
      "Cross-browser & cross-device testing",
      "Load & stress testing (k6, Artillery)",
    ],
  },
  {
    id: 9,
    icon: "⬡",
    title: "SEO Optimization",
    color: "#4ADE80",
    steps: [
      "Meta tags (title, description, Open Graph)",
      "Structured data / JSON-LD schema markup",
      "XML sitemap generation & submission",
      "robots.txt configuration",
      "Canonical URLs & hreflang (i18n)",
      "Core Web Vitals optimization",
      "Internal linking strategy",
      "301 redirect mapping",
    ],
  },
  {
    id: 10,
    icon: "⬡",
    title: "Pre-Deployment Checklist",
    color: "#FCD34D",
    steps: [
      "Environment variable verification (prod keys)",
      "Feature flags review",
      "Database migrations ready",
      "Rollback plan documented",
      "Error monitoring setup (Sentry, Datadog)",
      "Uptime monitoring configured (UptimeRobot)",
      "Stakeholder sign-off obtained",
    ],
  },
  {
    id: 11,
    icon: "⬡",
    title: "Deployment",
    color: "#38BDF8",
    steps: [
      "Deploy to staging → UAT sign-off",
      "Blue-green or canary deployment strategy",
      "CDN configuration & cache purge",
      "DNS configuration & propagation check",
      "SSL certificate verification",
      "Deploy to production",
      "Smoke tests post-deployment",
    ],
  },
  {
    id: 12,
    icon: "⬡",
    title: "Post-Launch & Monitoring",
    color: "#A3E635",
    steps: [
      "Analytics setup (GA4, Plausible, Posthog)",
      "Real User Monitoring (RUM)",
      "Log aggregation (Datadog, Logtail)",
      "Set up alert thresholds & on-call",
      "User feedback collection (Hotjar, surveys)",
      "A/B testing infrastructure",
      "Iterative improvement cycle begins",
    ],
  },
];

export default function WorkflowDiagram() {
  const [activePhase, setActivePhase] = useState(null);

  return (
    <div style={{
      minHeight: "100vh",
      width: "100%",
      background: "#080C14",
      fontFamily: "'Courier New', monospace",
      padding: "48px 32px",
      color: "#E2E8F0",
      boxSizing: "border-box",
    }}>
      <style>{`
        * { box-sizing: border-box; }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        .phase-card:hover .card-inner {
          border-color: var(--phase-color) !important;
          background: var(--phase-bg) !important;
        }
        .phase-card:hover .phase-title {
          color: var(--phase-color) !important;
        }
        .phase-grid {
          grid-template-columns: repeat(3, 1fr);
        }
        @media (max-width: 1024px) {
          .phase-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 640px) {
          .phase-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "56px" }}>
        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "10px",
          fontSize: "10px",
          letterSpacing: "6px",
          color: "#00FFD1",
          textTransform: "uppercase",
          marginBottom: "16px",
          opacity: 0.8,
        }}>
          <span style={{ animation: "pulse 2s infinite" }}>◈</span>
          STANDARD OPERATING PROCEDURE
          <span style={{ animation: "pulse 2s infinite" }}>◈</span>
        </div>
        <h1 style={{
          fontSize: "clamp(32px, 4vw, 56px)",
          fontFamily: "'Georgia', serif",
          fontWeight: "normal",
          letterSpacing: "3px",
          margin: "0 0 12px 0",
          lineHeight: 1.1,
          color: "#F8FAFC",
        }}>
          Website Development{" "}
          <span style={{ color: "#00FFD1", fontStyle: "italic" }}>Workflow</span>
        </h1>
        <p style={{
          fontSize: "13px",
          color: "#ffffffff",
          letterSpacing: "2px",
          margin: 0,
          textTransform: "uppercase",
        }}>
          12 Phases · Click any card to expand
        </p>

        {/* Decorative line */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "12px",
          marginTop: "24px",
        }}>
          <div style={{ height: "1px", width: "80px", background: "linear-gradient(to right, transparent, #ffffffff)" }} />
          <div style={{ width: "4px", height: "4px", background: "#00FFD1", borderRadius: "50%" }} />
          <div style={{ height: "1px", width: "200px", background: "#ffffffff" }} />
          <div style={{ width: "4px", height: "4px", background: "#00FFD1", borderRadius: "50%" }} />
          <div style={{ height: "1px", width: "80px", background: "linear-gradient(to left, transparent, #ffffffff)" }} />
        </div>
      </div>

      {/* 3-Column Grid */}
      <div className="phase-grid" style={{
        display: "grid",
        gap: "16px",
        maxWidth: "1400px",
        margin: "0 auto",
      }}>
        {phases.map((phase) => {
          const isActive = activePhase === phase.id;
          return (
            <div
              key={phase.id}
              className="phase-card"
              style={{
                "--phase-color": phase.color,
                "--phase-bg": `${phase.color}08`,
                cursor: "pointer",
                transition: "transform 0.2s ease",
                transform: isActive ? "scale(1.02)" : "scale(1)",
              }}
              onClick={() => setActivePhase(isActive ? null : phase.id)}
            >
              <div
                className="card-inner"
                style={{
                  background: isActive ? `${phase.color}10` : "#0D1520",
                  border: `1px solid ${isActive ? phase.color : "#1E293B"}`,
                  borderRadius: "6px",
                  padding: "20px",
                  height: "100%",
                  transition: "all 0.25s ease",
                  boxShadow: isActive ? `0 0 32px ${phase.color}20, inset 0 0 24px ${phase.color}05` : "none",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Top accent line */}
                <div style={{
                  position: "absolute",
                  top: 0, left: 0, right: 0,
                  height: "2px",
                  background: isActive ? phase.color : "transparent",
                  transition: "background 0.3s ease",
                }} />

                {/* Phase number + title row */}
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: isActive ? "16px" : "0",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    {/* Number badge */}
                    <div style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "4px",
                      background: `${phase.color}18`,
                      border: `1px solid ${phase.color}40`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "11px",
                      fontWeight: "bold",
                      color: phase.color,
                      letterSpacing: "1px",
                      flexShrink: 0,
                    }}>
                      {String(phase.id).padStart(2, "0")}
                    </div>
                    <span
                      className="phase-title"
                      style={{
                        fontSize: "12px",
                        fontWeight: "bold",
                        letterSpacing: "1.5px",
                        textTransform: "uppercase",
                        color: isActive ? phase.color : "#94A3B8",
                        transition: "color 0.25s ease",
                        lineHeight: 1.3,
                      }}
                    >
                      {phase.title}
                    </span>
                  </div>

                  {/* Expand chevron */}
                  <div style={{
                    color: phase.color,
                    fontSize: "14px",
                    opacity: 0.5,
                    transition: "transform 0.3s ease, opacity 0.3s",
                    transform: isActive ? "rotate(180deg)" : "rotate(0deg)",
                    flexShrink: 0,
                  }}>▾</div>
                </div>

                {/* Step count badge (collapsed) */}
                {!isActive && (
                  <div style={{
                    marginTop: "10px",
                    fontSize: "11px",
                    color: "#ffffffff",
                    letterSpacing: "1px",
                  }}>
                    {phase.steps.length} tasks
                  </div>
                )}

                {/* Expanded steps */}
                {isActive && (
                  <div style={{
                    borderTop: `1px solid ${phase.color}25`,
                    paddingTop: "14px",
                  }}>
                    {phase.steps.map((step, i) => (
                      <div
                        key={i}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "8px",
                          marginBottom: "9px",
                          fontSize: "12.5px",
                          lineHeight: "1.55",
                          color: "#ffffffff",
                          animation: "fadeIn 0.3s ease forwards",
                          animationDelay: `${i * 35}ms`,
                          opacity: 0,
                        }}
                      >
                        <span style={{
                          color: phase.color,
                          marginTop: "3px",
                          flexShrink: 0,
                          fontSize: "7px",
                        }}>◆</span>
                        {step}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "12px",
        marginTop: "56px",
      }}>
        <div style={{ height: "1px", width: "80px", background: "linear-gradient(to right, transparent, #1E293B)" }} />
        <div style={{ width: "4px", height: "4px", background: "#ffffffff", borderRadius: "50%" }} />
        <span style={{
          fontSize: "10px",
          letterSpacing: "4px",
          color: "#ffffffff",
          textTransform: "uppercase",
        }}>2026 <a href="https://tumelotsie.online" style={{ color: "#00FFD1", textDecoration: "none" }}>Tumelo Tsie</a></span>
        <div style={{ width: "4px", height: "4px", background: "#ffffffff", borderRadius: "50%" }} />
        <div style={{ height: "1px", width: "80px", background: "linear-gradient(to left, transparent, #1E293B)" }} />
      </div>
    </div>
  );
}