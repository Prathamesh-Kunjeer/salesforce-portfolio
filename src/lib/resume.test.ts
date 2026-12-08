import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  RESUME_FILE_NAME,
  RESUME_HREF,
} from "../components/portfolio/ResumeDownloadButton";

test("resume filename and href match the attached resume file name", () => {
  assert.equal(RESUME_FILE_NAME, "Prathamesh_Kunjeer__Resume.pdf");
  assert.equal(RESUME_HREF, "/Prathamesh_Kunjeer__Resume.pdf");
});

test("public resume PDF files are identical to the attached resume PDF", () => {
  const attachedPath = path.resolve(
    process.cwd(),
    "public/assets/aistudio/Prathamesh_Kunjeer__Resume_51cc3b9d.pdf",
  );
  const namedResumePath = path.resolve(
    process.cwd(),
    `public/${RESUME_FILE_NAME}`,
  );
  const legacyResumePath = path.resolve(process.cwd(), "public/resume.pdf");

  const attachedBuf = fs.readFileSync(attachedPath);
  const namedBuf = fs.readFileSync(namedResumePath);
  const legacyBuf = fs.readFileSync(legacyResumePath);

  assert.equal(namedBuf.equals(attachedBuf), true);
  assert.equal(legacyBuf.equals(attachedBuf), true);
  assert.ok(namedBuf.length > 100000);
});

test("globals.css configures Tailwind v4 dark variant and safe scroll-reveal range", () => {
  const cssPath = path.resolve(process.cwd(), "app/globals.css");
  const css = fs.readFileSync(cssPath, "utf8");

  assert.equal(
    css.includes("@custom-variant dark (&:where(.dark, .dark *));"),
    true,
  );
  assert.equal(css.includes("scroll-margin-top: 4.5rem;"), true);
  assert.equal(css.includes("animation-range: entry 0% entry 25%;"), true);
  assert.equal(css.includes("animation-range: entry 0% cover 28%;"), false);
});

test("information hierarchy removes duplicate hero KPIs, portrait sub-card, and duplicate Agentforce project cards", () => {
  const heroSource = fs.readFileSync(
    path.resolve(process.cwd(), "src/components/sections/HeroSection.tsx"),
    "utf8",
  );
  const profileSource = fs.readFileSync(
    path.resolve(process.cwd(), "src/components/portfolio/ProfileSummary.tsx"),
    "utf8",
  );
  const agentforceSource = fs.readFileSync(
    path.resolve(
      process.cwd(),
      "src/components/sections/AgentforceSection.tsx",
    ),
    "utf8",
  );

  assert.equal(heroSource.includes("animate-hero-kpis"), false);
  assert.equal(heroSource.includes("animate-hero-credibility"), false);
  assert.equal(
    profileSource.includes(
      "Specialized in SOMA Architecture, Service Cloud & OmniStudio",
    ),
    false,
  );
  assert.equal(agentforceSource.includes("<ProjectCard"), false);
});

test("visual polish reduces pill overload, removes kpi-callout left border stripe, and syncs portfolio copy with resume", () => {
  const projectCardSource = fs.readFileSync(
    path.resolve(process.cwd(), "src/components/portfolio/ProjectCard.tsx"),
    "utf8",
  );
  const cssSource = fs.readFileSync(
    path.resolve(process.cwd(), "app/globals.css"),
    "utf8",
  );
  const portfolioSource = fs.readFileSync(
    path.resolve(process.cwd(), "src/data/portfolio.json"),
    "utf8",
  );

  assert.equal(projectCardSource.includes("Salesforce Metric"), false);
  assert.equal(projectCardSource.includes("Client / Domain"), false);
  assert.equal(projectCardSource.includes("tabular-nums"), true);
  assert.equal(cssSource.includes("border-left: 3px solid var(--accent)"), false);
  assert.equal(
    portfolioSource.includes(
      "Delivered order management (OM+) solutions across Mobile, Broadband, Fixed Line, and Energy services in Salesforce Service Cloud.",
    ),
    true,
  );
});
