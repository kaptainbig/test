import { theme } from "./theme";

type Props = {
  size?: number;
};

export const Logo: React.FC<Props> = ({ size = 160 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      style={{ display: "block" }}
    >
      <defs>
        <linearGradient id="pb-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={theme.brandBright} />
          <stop offset="100%" stopColor={theme.brandDeep} />
        </linearGradient>
      </defs>
      <rect
        x="6"
        y="6"
        width="88"
        height="88"
        rx="22"
        fill="url(#pb-grad)"
      />
      {/* stylized "P" */}
      <path
        d="M34 26 H60 Q74 26 74 40 Q74 54 60 54 H44 V74 H34 Z M44 36 V44 H58 Q64 44 64 40 Q64 36 58 36 Z"
        fill="#ffffff"
      />
      {/* accent dot */}
      <circle cx="72" cy="70" r="5" fill={theme.accent} />
    </svg>
  );
};
