import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

export const alt = "meghaclub, a Hack Club YSWS";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const body = await readFile(join(process.cwd(), "app/fonts/ReadexPro-Bold.ttf"));

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        background: "#e6f2fb",
        backgroundImage:
          "radial-gradient(900px 520px at 80% -10%, rgba(255,198,109,0.55), transparent 60%), radial-gradient(700px 420px at 5% 0%, rgba(244,143,177,0.35), transparent 60%)",
      }}
    >
      <div style={{ display: "flex", fontFamily: "Readex", fontSize: 170, color: "#e8618c" }}>
        meghaclub
      </div>
      <div
        style={{
          display: "flex",
          fontFamily: "Readex",
          fontSize: 44,
          color: "#2b2d52",
          marginTop: 12,
        }}
      >
        build, ship, earn your way to ice cream in Bangalore
      </div>
      <div
        style={{
          display: "flex",
          fontFamily: "Readex",
          fontSize: 28,
          color: "#4a4d73",
          marginTop: 28,
        }}
      >
        a Hack Club YSWS · 23 December 2026
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Readex", data: body, weight: 700, style: "normal" },
      ],
    },
  );
}
