import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { SITE_NAME } from "@/lib/site";

export const alt = `${SITE_NAME}: Ultimate Frisbee club`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "app/icon.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 56,
          background: "linear-gradient(135deg, #0b0b0f 0%, #1c1c24 100%)",
          color: "#ffffff",
          padding: 80,
        }}
      >
        <img src={logoSrc} width={280} height={280} alt="" />
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 660 }}>
          <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.05 }}>Goosebumps Ultimate</div>
          <div style={{ fontSize: 40, marginTop: 16, opacity: 0.85 }}>Ultimate Disc Club</div>
          <div style={{ fontSize: 28, marginTop: 32, opacity: 0.7 }}>
            Play Ultimate. Live the Spirit of the Game.
          </div>
        </div>
      </div>
    ),
    size
  );
}
