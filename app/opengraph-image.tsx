import { ImageResponse } from "next/og";

export const alt = "FormUp: player development for youth soccer coaches";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const runtime = "edge";

const BARS = [
  { label: "Technical", value: 4.2 },
  { label: "Tactical", value: 3.8 },
  { label: "Physical", value: 3.5 },
  { label: "Mental", value: 4.5 },
];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#121212",
          color: "#fafafa",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 600 }}>
          <div style={{ fontSize: 44, fontWeight: 800, color: "#a3e635" }}>FormUp</div>
          <div style={{ fontSize: 60, fontWeight: 800, lineHeight: 1.1, marginTop: 40 }}>
            Know how every player is developing.
          </div>
          <div style={{ fontSize: 28, color: "#a1a1aa", marginTop: 28 }}>
            Assessments, rosters, schedules and team chat for youth soccer coaches.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginLeft: 56,
            flex: 1,
            justifyContent: "center",
            gap: 30,
            border: "2px solid #27272a",
            borderRadius: 24,
            padding: 40,
            background: "#171717",
          }}
        >
          {BARS.map((bar) => (
            <div key={bar.label} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24 }}>
                <span>{bar.label}</span>
                <span style={{ color: "#a3e635" }}>{bar.value.toFixed(1)}</span>
              </div>
              <div style={{ display: "flex", height: 14, background: "#27272a", borderRadius: 7 }}>
                <div style={{ width: `${(bar.value / 5) * 100}%`, background: "#a3e635", borderRadius: 7 }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
