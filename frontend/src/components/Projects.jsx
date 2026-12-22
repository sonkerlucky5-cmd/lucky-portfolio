import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";

const PROJECTS_DATA = [
  {
    id: "shivshakti-healings",
    title: "Shiv Shakti Healings",
    subtitle: "Astrology Platform",
    type: "Client website",
    preview: "shivshaktihealings",
    image: "/projects/shivshakti-healings.png",
    accent: "#d4af37",
    description:
      "A celestial Vedic astrology and spiritual healing platform with consultation booking, multi-currency products and WhatsApp-first enquiries.",
    points: [
      "Multi-page React + Vite SPA with Services, Astrologers & Booking",
      "INR/USD currency toggle and interactive zodiac insights",
      "Spiritual product catalog with floating WhatsApp consultation",
    ],
    live: "https://shivshaktihealings.com/",
  },
  {
    id: "arys-graphix",
    title: "Arys Graphix",
    subtitle: "Designer Portfolio",
    type: "Client website",
    preview: "arys-graphix",
    image: "/projects/arys-graphix.png",
    accent: "#94a3b8",
    description:
      "A dark-themed graphic design portfolio showcasing Social Media Posts, YouTube Thumbnails, Posters, Print Media and AI Designs.",
    points: [
      "24+ clickable design works across 5 showcase galleries",
      "Marquee strip, Tools section and anchor-linked navigation",
      "Direct WhatsApp, Email, Instagram and LinkedIn actions",
    ],
    live: "https://splendid-beignet-6c83b7.netlify.app/",
  },
  {
    id: "neurohealth-ai",
    title: "NeuroHealth AI",
    subtitle: "Health Risk App",
    type: "AI / ML app",
    preview: "neurohealth-ai",
    image: "/projects/neurohealth-ai.png",
    accent: "#4a8fe7",
    description:
      "A Streamlit health-screening demo with Diabetes, Heart and Liver prediction modules plus Gemini Vision report auto-fill.",
    points: [
      "Three interactive diagnostic modules with glassmorphic UI",
      "Gemini Vision (2.5 Flash) extracts vitals from report images",
      "Demo Scikit-learn LogisticRegression models on Streamlit Cloud",
    ],
    live: "https://healthapp-uhxfdu7rhu58wcjtgdbwrg.streamlit.app/",
  },
  {
    id: "atlas-journal",
    title: "Atlas Journal",
    subtitle: "Blogging Platform",
    type: "Full-stack build",
    preview: "atlas-journal",
    image: "/projects/atlas-journal.png",
    accent: "#f59e0b",
    description:
      "A full-stack publishing platform with JWT authentication, blog CRUD, image uploads and an AI writing assistant deployed on Vercel.",
    points: [
      "Secure JWT auth with Express + MongoDB post workflows",
      "Paginated feeds, image uploads and responsive light/dark UI",
      "OpenAI drafting assistant with local fallback mode",
    ],
    live: "https://blogging-website-nine-lime.vercel.app",
  },
  {
    id: "finance-dashboard",
    title: "Finance Dashboard",
    subtitle: "Analytics Web App",
    type: "React dashboard",
    preview: "finance-dashboard",
    image: "/projects/finance-dashboard.png",
    accent: "#38bdf8",
    description:
      "A responsive finance dashboard for tracking transactions, income and spending with interactive charts and role-based views.",
    points: [
      "Balance, income & expense cards with Recharts visualizations",
      "Searchable, filterable and sortable transactions table",
      "Viewer/Admin role-based UI powered by React Context API",
    ],
    live: "https://deshboard-two.vercel.app",
  },
  {
    id: "ram-interior",
    title: "Ram Interior",
    subtitle: "Business Website",
    type: "Client website",
    preview: "ram-interior",
    image: "/projects/ram-interior.png",
    accent: "#c08457",
    description:
      "The official site for a Lucknow furniture and interior studio, with product galleries, service pages and WhatsApp lead capture.",
    points: [
      "Responsive pages built with TypeScript & TanStack Start",
      "Showcases 480+ delivered projects with curated galleries",
      "WhatsApp enquiries, Google Maps block & SEO sitemap",
    ],
    live: "https://6a4a5401dfc4fa8b3db1fcf8--unique-faun-1931fc.netlify.app/",
  },
];

// Fan geometry for 6 cards sharing a single bottom-center pivot
const FAN_POSITIONS = [
  { rotate: -25, x: -290, y: 58 },
  { rotate: -15, x: -175, y: 20 },
  { rotate: -5, x: -58, y: 0 },
  { rotate: 5, x: 58, y: 0 },
  { rotate: 15, x: 175, y: 20 },
  { rotate: 25, x: 290, y: 58 },
];

const CARD_EASE = [0.22, 1, 0.36, 1];

const ProjectCardContent = ({ project }) => (
  <>
    {/* Browser Window Header */}
    <div className="flex items-center justify-between gap-2 px-3 py-2.5 border-b border-white/10 bg-[#0d1526]/90">
      <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
      </div>

      <div className="flex items-center gap-1 min-w-0 px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] text-slate-300/80 font-mono truncate">
        <Lock size={9} className="shrink-0 opacity-70" />
        <span className="truncate">https://{project.preview}.dev</span>
      </div>

      <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/25 text-[9px] font-semibold tracking-wider text-emerald-400 shrink-0">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        LIVE
      </div>
    </div>

    {/* Screenshot Preview */}
    <div className="relative h-36 w-full overflow-hidden bg-[#0b1220]">
      {project.image ? (
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          className="w-full h-full object-cover object-top"
        />
      ) : (
        <div
          className="w-full h-full flex items-center justify-center text-3xl font-bold text-white/80"
          style={{
            background: `radial-gradient(circle at 30% 20%, ${project.accent}33, transparent 70%)`,
          }}
        >
          {project.title.charAt(0)}
        </div>
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#111a2e] to-transparent" />
    </div>

    {/* Body */}
    <div className="flex flex-col flex-1 p-4 gap-2.5">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-[16px] font-bold leading-tight text-white truncate">
            {project.title}
          </h3>
          {project.subtitle && (
            <p className="text-[11px] text-slate-400 mt-0.5 truncate">
              {project.subtitle}
            </p>
          )}
        </div>
        <span
          className="shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full border whitespace-nowrap"
          style={{
            color: project.accent,
            backgroundColor: `${project.accent}1a`,
            borderColor: `${project.accent}44`,
          }}
        >
          {project.type}
        </span>
      </div>

      <p className="text-[12px] leading-relaxed text-slate-300/85 line-clamp-2">
        {project.description}
      </p>

      <ul className="space-y-1.5 mt-auto pt-1">
        {(project.points || []).slice(0, 3).map((point, idx) => (
          <li
            key={idx}
            className="flex items-start gap-2 text-[11px] leading-snug text-slate-300/90"
          >
            <span
              className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
              style={{
                backgroundColor: project.accent,
                boxShadow: `0 0 8px ${project.accent}`,
              }}
            />
            <span className="line-clamp-1">{point}</span>
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-end pt-2 border-t border-white/5">
        <span
          className="inline-flex items-center gap-1 text-[11px] font-semibold"
          style={{ color: project.accent }}
        >
          Live Site <ArrowUpRight size={13} />
        </span>
      </div>
    </div>
  </>
);

const Projects = ({ projects, motionEase = CARD_EASE }) => {
  const displayProjects = (projects && projects.length > 0 ? projects : PROJECTS_DATA).slice(
    0,
    6
  );

  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [activeSlide, setActiveSlide] = useState(Math.min(2, displayProjects.length - 1));
  const carouselRef = useRef(null);

  const handleOpenLive = (url) => {
    if (!url) return;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  // Track active centered card on mobile swipe carousel
  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;

    const onScroll = () => {
      const center = el.scrollLeft + el.clientWidth / 2;
      let closestIdx = 0;
      let minDist = Infinity;

      Array.from(el.children).forEach((child, idx) => {
        const childCenter = child.offsetLeft + child.offsetWidth / 2;
        const dist = Math.abs(center - childCenter);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });
      setActiveSlide(closestIdx);
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="projects"
      className="relative w-full overflow-hidden py-24 px-4 sm:px-6"
      style={{ backgroundColor: "#0b1220" }}
    >
      {/* Soft Radial Center Glow */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 58%, rgba(74, 143, 231, 0.18), rgba(11, 18, 32, 0) 72%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-2xl mx-auto mb-12 lg:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: motionEase }}
          viewport={{ once: true, amount: 0.35 }}
        >
          <p className="text-[11px] font-bold tracking-[0.22em] text-sky-400 uppercase mb-3">
            SELECTED WORK
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Projects built end to end.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400">
            Hover any card to inspect it, or click to launch the live site.
          </p>
        </motion.div>

        {/* Desktop Fanned Playing-Card Hand */}
        <motion.div
          className="hidden lg:flex relative items-end justify-center mx-auto h-[500px] w-full max-w-[1160px] pt-10 pb-8"
          initial={{ opacity: 1 }}
          whileInView={{ opacity: 1 }}
          onViewportEnter={() => setHasEntered(true)}
          viewport={{ once: true, amount: 0.25 }}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {displayProjects.map((project, index) => {
            const pose = FAN_POSITIONS[index] || FAN_POSITIONS[FAN_POSITIONS.length - 1];
            const isHovered = hoveredIndex === index;
            const target = !hasEntered
              ? { x: 0, y: 50, rotate: 0, scale: 0.94, opacity: 0 }
              : isHovered
              ? { x: pose.x, y: -60, rotate: 0, scale: 1.08, opacity: 1 }
              : { x: pose.x, y: pose.y, rotate: pose.rotate, scale: 1, opacity: 1 };

            return (
              <motion.article
                key={project.id || project.title}
                role="link"
                tabIndex={0}
                aria-label={`Open live site for ${project.title}`}
                onClick={() => handleOpenLive(project.live)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleOpenLive(project.live);
                  }
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onFocus={() => setHoveredIndex(index)}
                onBlur={() => setHoveredIndex(null)}
                initial={{ x: 0, y: 50, rotate: 0, scale: 0.94, opacity: 0 }}
                animate={target}
                transition={{
                  duration: 0.4,
                  ease: CARD_EASE,
                  delay: hasEntered && hoveredIndex === null ? index * 0.08 : 0,
                }}
                style={{
                  position: "absolute",
                  bottom: "24px",
                  width: "320px",
                  transformOrigin: "bottom center",
                  zIndex: isHovered ? 50 : index + 1,
                  backgroundColor: "rgba(17, 26, 46, 0.85)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  boxShadow: isHovered
                    ? `0 28px 60px -12px rgba(0, 0, 0, 0.75), 0 0 38px ${project.accent}55`
                    : "0 18px 40px -12px rgba(0, 0, 0, 0.6)",
                }}
                className="flex flex-col rounded-[20px] overflow-hidden backdrop-blur-md cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <ProjectCardContent project={project} />
              </motion.article>
            );
          })}
        </motion.div>

        {/* Mobile / Tablet Horizontal Swipe Carousel */}
        <div className="lg:hidden">
          <div
            ref={carouselRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-[calc(50%-150px)] py-8 -mx-4 sm:mx-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {displayProjects.map((project, index) => {
              const offset = index - activeSlide;
              const isCenter = offset === 0;
              const tilt = isCenter ? 0 : offset < 0 ? -8 : 8;

              return (
                <motion.article
                  key={project.id || project.title}
                  role="link"
                  tabIndex={0}
                  aria-label={`Open live site for ${project.title}`}
                  onClick={() => handleOpenLive(project.live)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleOpenLive(project.live);
                    }
                  }}
                  animate={{
                    rotate: tilt,
                    scale: isCenter ? 1 : 0.9,
                    y: isCenter ? -6 : 12,
                  }}
                  transition={{ duration: 0.4, ease: CARD_EASE }}
                  style={{
                    width: "300px",
                    minWidth: "300px",
                    transformOrigin: "bottom center",
                    backgroundColor: "rgba(17, 26, 46, 0.85)",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    boxShadow: isCenter
                      ? `0 22px 48px -12px rgba(0, 0, 0, 0.72), 0 0 28px ${project.accent}44`
                      : "0 14px 30px -12px rgba(0, 0, 0, 0.5)",
                  }}
                  className="snap-center shrink-0 flex flex-col rounded-[20px] overflow-hidden backdrop-blur-md cursor-pointer"
                >
                  <ProjectCardContent project={project} />
                </motion.article>
              );
            })}
          </div>

          {/* Mobile Pagination Dots */}
          <div className="flex items-center justify-center gap-2 mt-2">
            {displayProjects.map((project, idx) => (
              <button
                key={project.id || project.title}
                type="button"
                aria-label={`Go to ${project.title}`}
                onClick={() => {
                  const child = carouselRef.current?.children?.[idx];
                  if (child) {
                    child.scrollIntoView({
                      behavior: "smooth",
                      inline: "center",
                      block: "nearest",
                    });
                  }
                }}
                className="h-1.5 rounded-full transition-all duration-300"
                style={{
                  width: activeSlide === idx ? "22px" : "6px",
                  backgroundColor:
                    activeSlide === idx ? project.accent : "rgba(255,255,255,0.22)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
