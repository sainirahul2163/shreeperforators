import { ImageResponse } from "next/og";

export const alt = "Shree Perforators — metal sheet perforators and perforated sheet manufacturer in Pune";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  const holes = [];
  for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) holes.push({ x: 40 + c * 54 + (r % 2 ? 27 : 0), y: 40 + r * 47, hl: r === 4 && c === 4 });
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f4f2ed", color: "#0e1a2b", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, width: 680 }}>
          <div style={{ fontSize: 22, letterSpacing: 4, color: "#6b7685" }}>JAI SHREE GROUP · PUNE · SINCE 1970</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1 }}>Metal sheet</div>
            <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, color: "#1f3fd6" }}>perforators</div>
            <div style={{ fontSize: 30, marginTop: 20, color: "#3a4657" }}>Perforated sheets up to 12 mm · Laser cutting up to 14 mm</div>
          </div>
          <div style={{ fontSize: 30, fontWeight: 800 }}>SHREE PERFORATORS</div>
        </div>
        <div style={{ display: "flex", position: "relative", width: 520, height: 630, background: "#c7ced8" }}>
          {holes.map((h, i) => (
            <div key={i} style={{ position: "absolute", left: h.x, top: h.y, width: 34, height: 34, borderRadius: 34, background: h.hl ? "#f5c518" : "#0e1a2b" }} />
          ))}
        </div>
      </div>
    ),
    size
  );
}
