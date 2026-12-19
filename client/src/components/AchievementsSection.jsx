import { useState, useEffect, useCallback, useRef } from "react";
import { X, Award, ScrollText, ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";
import { awardsItems, certificatesItems } from "../data/portfolioData.js";
import { SectionTitle } from "./Visuals.jsx";
import ScrollReveal from "./ScrollReveal.jsx";

/* ─── helpers ────────────────────────────────────────────────────────────── */
// Normalise: support both `images[]` and legacy `image` string
const getImages = (item) =>
  item.images?.length ? item.images : item.image ? [item.image] : item.file ? [item.file] : [];

const FALLBACK = (title) =>
  `https://placehold.co/900x540/1a1a1a/444?text=${encodeURIComponent(title)}`;

/* ─── CardCarousel ───────────────────────────────────────────────────────── */
function CardCarousel({ item }) {
  const images = getImages(item);
  const [idx, setIdx] = useState(0);
  const [hovered, setHovered] = useState(false);
  const timerRef = useRef(null);

  // Auto-advance only while hovered (and multiple images exist)
  useEffect(() => {
    if (!hovered || images.length <= 1) return;
    timerRef.current = setInterval(
      () => setIdx((p) => (p + 1) % images.length),
      2200
    );
    return () => clearInterval(timerRef.current);
  }, [hovered, images.length]);

  const go = (e, dir) => {
    e.stopPropagation(); // don't open lightbox when clicking arrows
    setIdx((p) => (p + dir + images.length) % images.length);
  };

  if (images.length === 0) return null;

  return (
    <div
      className="relative aspect-[16/9] w-full overflow-hidden bg-black/30"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Slides */}
      {images.map((src, i) => (
        <img
          key={i}
          src={src}
          alt={`${item.title} — image ${i + 1}`}
          loading="lazy"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            i === idx ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
          onError={(e) => { e.target.src = FALLBACK(item.title); }}
        />
      ))}

      {/* Zoom icon (single image) */}
      {images.length === 1 && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/0 transition-all duration-300 group-hover:bg-black/50">
          <ZoomIn
            size={28}
            className="scale-75 text-white opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"
          />
        </div>
      )}

      {/* Prev / Next arrows — multi-image only */}
      {images.length > 1 && (
        <>
          <button
            onClick={(e) => go(e, -1)}
            aria-label="Previous image"
            className="absolute left-2 top-1/2 z-30 -translate-y-1/2 grid h-7 w-7 place-items-center rounded-full bg-black/50 text-white/90 opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:opacity-100 hover:bg-black/70"
          >
            <ChevronLeft size={15} />
          </button>
          <button
            onClick={(e) => go(e, 1)}
            aria-label="Next image"
            className="absolute right-2 top-1/2 z-30 -translate-y-1/2 grid h-7 w-7 place-items-center rounded-full bg-black/50 text-white/90 opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:opacity-100 hover:bg-black/70"
          >
            <ChevronRight size={15} />
          </button>

          {/* Dot indicators */}
          <div className="absolute bottom-2.5 left-0 right-0 z-30 flex justify-center gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); setIdx(i); }}
                aria-label={`Go to image ${i + 1}`}
                className={`rounded-full transition-all duration-300 ${
                  i === idx ? "w-5 h-1.5 bg-white" : "w-1.5 h-1.5 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>

          {/* Image counter badge */}
          <span className="absolute left-2.5 top-2.5 z-30 rounded-full bg-black/60 px-2 py-0.5 font-mono text-[.6rem] text-white/80 backdrop-blur-sm">
            {idx + 1} / {images.length}
          </span>
        </>
      )}

      {/* Year pill */}
      <span
        className="absolute right-3 top-3 z-30 rounded-full px-2.5 py-1 font-mono text-[.62rem] font-medium text-[#0D0D0F]"
        style={{ backgroundColor: item.color }}
      >
        {item.year}
      </span>
    </div>
  );
}

/* ─── LightboxCarousel ───────────────────────────────────────────────────── */
function LightboxCarousel({ item }) {
  const images = getImages(item);
  const [idx, setIdx] = useState(0);

  const prev = useCallback(() => setIdx((p) => (p - 1 + images.length) % images.length), [images.length]);
  const next = useCallback(() => setIdx((p) => (p + 1) % images.length), [images.length]);

  // Left / right arrow keys inside the lightbox
  useEffect(() => {
    if (images.length <= 1) return;
    const onKey = (e) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next, images.length]);

  if (images.length === 0) return null;

  return (
    <div className="relative h-[55vh] w-full overflow-hidden bg-black/40">
      {/* Slides */}
      {images.map((src, i) => (
        <img
          key={i}
          src={src}
          alt={`${item.title} — image ${i + 1}`}
          className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${
            i === idx ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
          onError={(e) => { e.target.src = FALLBACK(item.title); }}
        />
      ))}

      {/* Controls — multi only */}
      {images.length > 1 && (
        <>
          <button
            onClick={prev}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 z-20 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white/80 backdrop-blur-sm transition hover:bg-white/20 hover:text-white"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={next}
            aria-label="Next image"
            className="absolute right-3 top-1/2 z-20 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white/80 backdrop-blur-sm transition hover:bg-white/20 hover:text-white"
          >
            <ChevronRight size={18} />
          </button>

          {/* Dots */}
          <div className="absolute bottom-3 left-0 right-0 z-20 flex justify-center gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                aria-label={`Go to image ${i + 1}`}
                className={`rounded-full transition-all duration-300 ${
                  i === idx ? "w-6 h-1.5 bg-white" : "w-1.5 h-1.5 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>

          {/* Counter */}
          <span className="absolute left-3 top-3 z-20 rounded-full bg-black/60 px-2.5 py-1 font-mono text-[.65rem] text-white/70 backdrop-blur-sm">
            {idx + 1} / {images.length}
          </span>
        </>
      )}
    </div>
  );
}

/* ─── Lightbox ───────────────────────────────────────────────────────────── */
function Lightbox({ item, onClose }) {
  useEffect(() => {
    const handleKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <div
        className="relative mx-4 flex max-h-[90vh] max-w-4xl w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D0F] shadow-[0_40px_120px_rgba(0,0,0,.9)]"
        onClick={(e) => e.stopPropagation()}
        style={{ animation: "lbIn .22s cubic-bezier(.34,1.56,.64,1) both" }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute right-3 top-3 z-30 grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white/80 backdrop-blur-sm transition hover:bg-white/20 hover:text-white"
        >
          <X size={16} />
        </button>

        {/* Image carousel */}
        <LightboxCarousel item={item} />

        {/* Info */}
        <div className="flex-shrink-0 p-5 sm:p-6">
          <p
            className="mb-0.5 font-mono text-[.65rem] uppercase tracking-[.16em]"
            style={{ color: item.color }}
          >
            {item.issuer || item.organization} · {item.year}
          </p>
          <h3 className="font-serif text-xl leading-snug text-white">
            {item.title}
          </h3>
          {item.description && (
            <p className="mt-2 max-w-[60ch] text-[.88rem] leading-relaxed text-white/60 whitespace-pre-line line-clamp-4">
              {item.description}
            </p>
          )}
          {item.credentialId && (
            <p className="mt-2 font-mono text-[.68rem] text-white/40">
              ID: {item.credentialId}
            </p>
          )}
        </div>
      </div>

      <style>{`
        @keyframes lbIn {
          from { opacity: 0; transform: scale(.94) translateY(12px); }
          to   { opacity: 1; transform: scale(1)  translateY(0);     }
        }
      `}</style>
    </div>
  );
}

/* ─── Card ───────────────────────────────────────────────────────────────── */
function AchievementCard({ item, onClick }) {
  return (
    <button
      onClick={() => onClick(item)}
      className="group relative flex w-full flex-col overflow-hidden rounded-xl border border-line bg-surface text-left transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_20px_60px_rgba(0,0,0,.4)] sm:rounded-2xl"
      aria-label={`View ${item.title}`}
    >
      {/* Carousel thumbnail */}
      <CardCarousel item={item} />

      {/* Content */}
      <div className="flex flex-1 flex-col p-3.5 sm:p-5">
        <p
          className="mb-1 font-mono text-[.6rem] uppercase tracking-[.14em] sm:text-[.63rem]"
          style={{ color: item.color }}
        >
          {item.issuer || item.organization}
        </p>
        <h3 className="flex-1 font-serif text-[.98rem] leading-snug text-ink sm:text-[1.05rem]">
          {item.title}
        </h3>
        {item.description && (
          <p className="mt-1.5 line-clamp-2 text-[.8rem] leading-relaxed text-muted sm:mt-2 sm:text-[.82rem]">
            {item.description}
          </p>
        )}
        {item.credentialId && (
          <p className="mt-3 font-mono text-[.65rem] text-muted/60">
            ID: {item.credentialId}
          </p>
        )}
      </div>
    </button>
  );
}

/* ─── Certificate Card ───────────────────────────────────────────────────── */
function CertificateCard({ item, onClick }) {
  const images = getImages(item);
  const cover = images[0] || FALLBACK(item.title);
  return (
    <button
      onClick={() => onClick(item)}
      className="group relative flex w-full flex-col overflow-hidden rounded-xl border border-line bg-surface text-left transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_15px_40px_rgba(0,0,0,.3)]"
      aria-label={`View ${item.title}`}
    >
      <div className="relative aspect-[3/2] w-full overflow-hidden bg-black/30">
        <img
          src={cover}
          alt={item.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => { e.target.src = FALLBACK(item.title); }}
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-300 group-hover:bg-black/50">
          <ZoomIn
            size={24}
            className="scale-75 text-white opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"
          />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-2.5 sm:p-4">
        <p
          className="mb-1 font-mono text-[.54rem] uppercase tracking-[.12em] sm:mb-1.5 sm:text-[.55rem] sm:tracking-[.14em]"
          style={{ color: item.color }}
        >
          {item.issuer}
        </p>
        <h3 className="font-serif text-[.85rem] leading-snug text-ink line-clamp-2 sm:text-[.95rem]">
          {item.title}
        </h3>
        <p className="mt-auto pt-2 font-mono text-[.58rem] text-muted sm:pt-3 sm:text-[.6rem]">
          {item.year}
        </p>
      </div>
    </button>
  );
}

/* ─── Main Section ───────────────────────────────────────────────────────── */
export default function AchievementsSection() {
  const [lightbox, setLightbox] = useState(null);

  const openLightbox = useCallback((item) => setLightbox(item), []);
  const closeLightbox = useCallback(() => setLightbox(null), []);

  return (
    <section
      id="achievements"
      className="border-t border-line py-12 sm:py-[clamp(72px,9vw,120px)]"
    >
      <div className="mx-auto w-[min(100%-24px,1180px)] sm:w-[min(100%-40px,1180px)]">
        <SectionTitle eyebrow="Wins">
          Proof of{" "}
          <span className="bg-accent bg-clip-text font-serif italic text-transparent">
            work
          </span>
        </SectionTitle>

        {/* Awards Section */}
        {awardsItems.length > 0 && (
          <div className="mb-12 sm:mb-20">
            <div className="mb-5 flex items-center justify-center gap-2 text-ink sm:mb-8">
              <Award size={18} className="text-muted" />
              <h3 className="font-serif text-xl sm:text-2xl">Awards &amp; Recognitions</h3>
            </div>
            {/* Flex grid — centers items if fewer than 3 */}
            <div className="flex flex-wrap justify-center gap-3.5 sm:gap-5">
              {awardsItems.map((item, i) => (
                <div key={`award-${i}`} className="w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]">
                  <ScrollReveal delay={i * 80}>
                    <AchievementCard item={item} onClick={openLightbox} />
                  </ScrollReveal>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certificates Section */}
        {certificatesItems.length > 0 && (
          <div>
            <div className="mb-5 flex items-center justify-center gap-2 text-ink sm:mb-8">
              <ScrollText size={18} className="text-muted" />
              <h3 className="font-serif text-xl sm:text-2xl">Certifications</h3>
            </div>
            {/* Flex grid — cols-4, centers items if not enough to fill a row */}
            <div className="flex flex-wrap justify-center gap-2.5 sm:gap-4">
              {certificatesItems.map((item, i) => (
                <div key={`cert-${i}`} className="w-full min-[360px]:w-[calc(50%-5px)] sm:w-[calc(50%-8px)] md:w-[calc(33.333%-11px)] lg:w-[calc(25%-12px)]">
                  <ScrollReveal delay={i * 60}>
                    <CertificateCard item={item} onClick={openLightbox} />
                  </ScrollReveal>
                </div>
              ))}
            </div>
          </div>
        )}

        {awardsItems.length === 0 && certificatesItems.length === 0 && (
          <p className="py-16 text-center text-sm text-muted">
            Nothing to display yet.
          </p>
        )}
      </div>

      {lightbox && <Lightbox item={lightbox} onClose={closeLightbox} />}
    </section>
  );
}

