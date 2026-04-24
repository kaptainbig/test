import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { theme } from "../components/theme";
import { fadeOut } from "../components/animations";

type Project = {
  title: string;
  desc: string;
  palette: [string, string];
  pattern: "curves" | "stripes" | "grid" | "stack";
};

// Stand-ins for the real project thumbnails in the Collection page.
const projects: Project[] = [
  {
    title: "Boutique Hotel",
    desc: "1920s warehouse, 28 rooms.",
    palette: ["#1D4ED8", "#60A5FA"],
    pattern: "curves",
  },
  {
    title: "Waterfront Center",
    desc: "Community hub & shelter.",
    palette: ["#0F766E", "#5EEAD4"],
    pattern: "stripes",
  },
  {
    title: "Innovation Library",
    desc: "Maker spaces & media labs.",
    palette: ["#92400E", "#FDBA74"],
    pattern: "grid",
  },
  {
    title: "Retreat House",
    desc: "Hillside, natural materials.",
    palette: ["#334155", "#94A3B8"],
    pattern: "stack",
  },
];

export const ProductMockScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const headProgress = spring({
    frame,
    fps,
    config: { damping: 16, mass: 0.8, stiffness: 120 },
  });
  const headY = interpolate(headProgress, [0, 1], [28, 0]);

  const mockProgress = spring({
    frame: frame - 10,
    fps,
    config: { damping: 14, mass: 0.9, stiffness: 110 },
  });
  const mockY = interpolate(mockProgress, [0, 1], [70, 0]);
  const mockScale = interpolate(mockProgress, [0, 1], [0.94, 1]);

  const sceneOpacity = fadeOut(frame, durationInFrames, 18);

  return (
    <AbsoluteFill
      style={{
        padding: "110px 50px",
        opacity: sceneOpacity,
        alignItems: "center",
      }}
    >
      <div
        style={{
          fontSize: 72,
          fontWeight: 800,
          color: theme.ink,
          letterSpacing: -2,
          textAlign: "center",
          marginBottom: 40,
          lineHeight: 1.02,
          opacity: headProgress,
          transform: `translateY(${headY}px)`,
        }}
      >
        Upload. <span style={{ color: theme.brand }}>Discover.</span> Share.
      </div>

      {/* Mock browser / app window */}
      <div
        style={{
          width: "100%",
          borderRadius: 32,
          background: theme.bg,
          border: `1px solid ${theme.border}`,
          boxShadow: "0 40px 90px rgba(26, 26, 26, 0.18)",
          overflow: "hidden",
          opacity: mockProgress,
          transform: `translateY(${mockY}px) scale(${mockScale})`,
        }}
      >
        <AppChrome frame={frame} />

        <div style={{ display: "flex" }}>
          <Sidebar />

          <div style={{ flex: 1, padding: "30px 30px 40px" }}>
            <div
              style={{
                fontSize: 20,
                fontWeight: 600,
                color: theme.ink,
                marginBottom: 18,
                letterSpacing: -0.3,
              }}
            >
              New Projects
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16,
              }}
            >
              {projects.map((p, i) => {
                const delay = 26 + i * 9;
                const prog = spring({
                  frame: frame - delay,
                  fps,
                  config: { damping: 15, mass: 0.7, stiffness: 130 },
                });
                return (
                  <ProjectCard
                    key={p.title}
                    project={p}
                    progress={prog}
                    index={i}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const AppChrome: React.FC<{ frame: number }> = ({ frame }) => {
  const typed = Math.min(
    Math.floor(Math.max(0, frame - 24) / 2),
    "Waterfront".length
  );
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "18px 22px",
        borderBottom: `1px solid ${theme.border}`,
      }}
    >
      <div
        style={{
          fontSize: 20,
          fontWeight: 800,
          color: theme.ink,
          letterSpacing: -0.5,
        }}
      >
        <span>Plan</span>
        <span style={{ color: theme.brand }}>b</span>
        <span>ase</span>
      </div>
      <div style={{ fontSize: 16, color: theme.inkMuted, marginLeft: 4 }}>
        Collection
      </div>

      <div
        style={{
          flex: 1,
          marginLeft: 24,
          height: 40,
          borderRadius: 999,
          border: `1px solid ${theme.border}`,
          display: "flex",
          alignItems: "center",
          padding: "0 18px",
          gap: 10,
          color: theme.inkFaint,
          fontSize: 16,
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
          <path d="M16 16 L21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span style={{ color: theme.ink }}>
          {"Waterfront".slice(0, typed)}
        </span>
        <span
          style={{
            display: "inline-block",
            width: 2,
            height: 18,
            background: theme.brand,
            opacity: Math.floor(frame / 10) % 2 === 0 ? 1 : 0,
          }}
        />
      </div>

      <div
        style={{
          padding: "8px 16px",
          borderRadius: 10,
          background: theme.brand,
          color: "white",
          fontSize: 15,
          fontWeight: 700,
        }}
      >
        Upload
      </div>
    </div>
  );
};

const Sidebar: React.FC = () => {
  const items = [
    { label: "Discover", active: false },
    { label: "Portfolio", active: false },
    { label: "Orbi AI", active: false },
    { label: "Collection", active: true },
  ];
  return (
    <div
      style={{
        width: 150,
        padding: "26px 14px",
        borderRight: `1px solid ${theme.border}`,
        display: "flex",
        flexDirection: "column",
        gap: 18,
      }}
    >
      {items.map((it) => (
        <div
          key={it.label}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 6,
            color: it.active ? theme.brand : theme.inkMuted,
            fontSize: 15,
            fontWeight: it.active ? 700 : 500,
          }}
        >
          <div
            style={{
              width: 30,
              height: 30,
              borderRadius: 8,
              background: it.active ? theme.brandSoft : "transparent",
            }}
          />
          {it.label}
        </div>
      ))}
    </div>
  );
};

const ProjectCard: React.FC<{
  project: Project;
  progress: number;
  index: number;
}> = ({ project, progress, index }) => {
  const translateY = interpolate(progress, [0, 1], [30, 0]);
  return (
    <div
      style={{
        opacity: progress,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <div
        style={{
          position: "relative",
          borderRadius: 16,
          overflow: "hidden",
          aspectRatio: "4 / 3",
          background: `linear-gradient(135deg, ${project.palette[0]}, ${project.palette[1]})`,
        }}
      >
        <ArchPattern kind={project.pattern} index={index} />
        <div
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            width: 28,
            height: 32,
            background: "rgba(255,255,255,0.85)",
            borderRadius: 6,
            clipPath:
              "polygon(0 0, 100% 0, 100% 100%, 50% 82%, 0 100%)",
          }}
        />
      </div>
      <div
        style={{
          fontSize: 20,
          fontWeight: 800,
          color: theme.ink,
          marginTop: 12,
          letterSpacing: -0.2,
        }}
      >
        {project.title}
      </div>
      <div
        style={{
          fontSize: 15,
          color: theme.inkMuted,
          marginTop: 4,
          lineHeight: 1.35,
        }}
      >
        {project.desc}
      </div>
    </div>
  );
};

const ArchPattern: React.FC<{
  kind: Project["pattern"];
  index: number;
}> = ({ kind, index }) => {
  if (kind === "curves") {
    return (
      <svg viewBox="0 0 100 75" preserveAspectRatio="none" width="100%" height="100%">
        {Array.from({ length: 18 }).map((_, i) => (
          <path
            key={i}
            d={`M0 ${10 + i * 4} Q 50 ${-10 + i * 5} 100 ${5 + i * 4}`}
            fill="none"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="0.6"
          />
        ))}
      </svg>
    );
  }
  if (kind === "stripes") {
    return (
      <svg viewBox="0 0 100 75" preserveAspectRatio="none" width="100%" height="100%">
        {Array.from({ length: 24 }).map((_, i) => (
          <rect
            key={i}
            x={i * 4.2}
            y="0"
            width="1.2"
            height="75"
            fill="rgba(255,255,255,0.3)"
          />
        ))}
        <path
          d="M0 45 Q 25 10 50 35 T 100 30 V75 H0 Z"
          fill="rgba(255,255,255,0.12)"
        />
      </svg>
    );
  }
  if (kind === "grid") {
    return (
      <svg viewBox="0 0 100 75" preserveAspectRatio="none" width="100%" height="100%">
        {Array.from({ length: 10 }).map((_, i) => (
          <rect
            key={`h-${i}`}
            x="0"
            y={i * 8}
            width="100"
            height="0.5"
            fill="rgba(255,255,255,0.35)"
          />
        ))}
        {Array.from({ length: 14 }).map((_, i) => (
          <rect
            key={`v-${i}`}
            x={i * 7.5}
            y="0"
            width="0.5"
            height="75"
            fill="rgba(255,255,255,0.35)"
          />
        ))}
        <rect x="20" y="18" width="60" height="40" fill="rgba(255,255,255,0.18)" />
      </svg>
    );
  }
  // stack
  return (
    <svg viewBox="0 0 100 75" preserveAspectRatio="none" width="100%" height="100%">
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x={10 + i * 2}
          y={55 - i * 9}
          width={80 - i * 4}
          height={8}
          fill="rgba(255,255,255,0.28)"
        />
      ))}
    </svg>
  );
};
