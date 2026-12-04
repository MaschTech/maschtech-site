import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(145deg, #151519 0%, #050507 100%)",
          borderRadius: 42,
        }}
      >
        <svg width="136" height="136" viewBox="0 0 64 64" fill="none">
          <defs>
            <linearGradient
              id="brand"
              x1="14"
              y1="16"
              x2="50"
              y2="48"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="52%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          <path
            d="M15.5 46V21.2C15.5 19.4 17.6 18.4 19 19.6L32 30.8L45 19.6C46.4 18.4 48.5 19.4 48.5 21.2V46"
            stroke="url(#brand)"
            strokeWidth="6.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="43.5" r="3.6" fill="#10B981" />
          <circle cx="32" cy="43.5" r="1.4" fill="#ECFDF5" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
