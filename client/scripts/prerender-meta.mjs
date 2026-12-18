import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { projects } from "../src/data/portfolioData.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientDir = path.resolve(__dirname, "..");
const distDir = path.join(clientDir, "dist");
const templatePath = path.join(distDir, "index.html");

const SITE_URL = "https://www.yashtupkar.online";
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-card.jpg`;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function replaceMeta(html, { title, description, canonicalUrl, ogType = "website", ogImage = DEFAULT_OG_IMAGE, ogImageAlt, extraJsonLd }) {
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(description);
  const safeUrl = escapeHtml(canonicalUrl);
  const safeImg = escapeHtml(ogImage);
  const safeImgAlt = escapeHtml(ogImageAlt || title);

  let out = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(/<meta name="description"\s+content="[^"]*"\s*\/>/, `<meta name="description" content="${safeDesc}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${safeUrl}" />`)
    .replace(/<meta property="og:type" content="[^"]*"\s*\/>/, `<meta property="og:type" content="${escapeHtml(ogType)}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${safeUrl}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${safeTitle}" />`)
    .replace(/<meta property="og:description"\s+content="[^"]*"\s*\/>/, `<meta property="og:description" content="${safeDesc}" />`)
    .replace(/<meta property="og:image" content="[^"]*"\s*\/>/, `<meta property="og:image" content="${safeImg}" />`)
    .replace(/<meta property="og:image:secure_url" content="[^"]*"\s*\/>/, `<meta property="og:image:secure_url" content="${safeImg}" />`)
    .replace(/<meta property="og:image:alt"\s+content="[^"]*"\s*\/>/, `<meta property="og:image:alt" content="${safeImgAlt}" />`)
    .replace(/<meta name="twitter:url" content="[^"]*"\s*\/>/, `<meta name="twitter:url" content="${safeUrl}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${safeTitle}" />`)
    .replace(/<meta name="twitter:description"\s+content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${safeDesc}" />`)
    .replace(/<meta name="twitter:image" content="[^"]*"\s*\/>/, `<meta name="twitter:image" content="${safeImg}" />`)
    .replace(/<meta name="twitter:image:alt"\s+content="[^"]*"\s*\/>/, `<meta name="twitter:image:alt" content="${safeImgAlt}" />`);

  if (extraJsonLd) {
    const scriptTag = `\n    <script type="application/ld+json">\n${JSON.stringify(extraJsonLd, null, 2)}\n    </script>\n</head>`;
    out = out.replace("</head>", scriptTag);
  }

  return out;
}

if (!fs.existsSync(templatePath)) {
  throw new Error(`Missing built index.html at ${templatePath}`);
}

const template = fs.readFileSync(templatePath, "utf8");

const staticRoutes = [
  {
    route: "/about",
    title: "About Yash Tupkar — Experience, Skills & Achievements",
    description:
      "Learn about Yash Tupkar's journey as a Full Stack Engineer, experience at Devplex Technologies, open-source contributions, awards, and core tech stack.",
  },
  {
    route: "/projects",
    title: "Projects — Yash Tupkar",
    description:
      "Explore full-stack and AI products built by Yash Tupkar, including Callify, Devplex AI, PlaceMate AI, Learnexa, EVSync, and Sequential AI.",
  },
  {
    route: "/contact",
    title: "Contact Yash Tupkar — Full Stack Engineer",
    description:
      "Get in touch with Yash Tupkar for remote full-stack engineering roles, freelance projects, or product collaborations.",
  },
  {
    route: "/privacy",
    title: "Privacy Policy — Yash Tupkar",
    description: "Privacy policy for yashtupkar.online, portfolio of Full Stack Engineer Yash Tupkar.",
  },
  {
    route: "/terms",
    title: "Terms of Service — Yash Tupkar",
    description: "Terms of service for yashtupkar.online, portfolio of Full Stack Engineer Yash Tupkar.",
  },
];

const routesToWrite = staticRoutes.map((entry) => ({
  ...entry,
  canonicalUrl: `${SITE_URL}${entry.route}`,
}));

for (const project of projects) {
  const canonicalPath = `/project/${project.slug}`;
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;
  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.name,
    description: project.description,
    url: project.liveLink || canonicalUrl,
    applicationCategory: "WebApplication",
    operatingSystem: "Web",
    author: {
      "@type": "Person",
      name: "Yash Tupkar",
      url: SITE_URL,
    },
    keywords: Array.isArray(project.tags) ? project.tags.join(", ") : undefined,
    codeRepository: project.githubLink || undefined,
  };

  const meta = {
    title: `${project.name} — Case Study | Yash Tupkar`,
    description: project.description,
    canonicalUrl,
    ogType: "article",
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: `${project.name} — Built by Yash Tupkar`,
    extraJsonLd: projectJsonLd,
  };

  routesToWrite.push({ route: canonicalPath, ...meta });
  routesToWrite.push({ route: `/projects/${project.slug}`, ...meta });
}

for (const entry of routesToWrite) {
  const targetDir = path.join(distDir, entry.route.replace(/^\//, ""));
  fs.mkdirSync(targetDir, { recursive: true });
  const html = replaceMeta(template, entry);
  fs.writeFileSync(path.join(targetDir, "index.html"), html, "utf8");
}

console.log(`Prerendered SEO/OG/Twitter meta for ${routesToWrite.length} routes.`);
