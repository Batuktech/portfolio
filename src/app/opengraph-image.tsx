import { ImageResponse } from "next/og";
import { promises as fs } from "node:fs";
import path from "node:path";

export const runtime = "nodejs";
export const alt =
  "Batzorig (Batuukka) — Full-Stack Developer @ erxes Inc, Mongolian Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function getProfileImage(): Promise<string | null> {
  // Prefer the small pre-cropped JPEG, fall back to the full uploads.
  const candidates = ["og-profile.jpg", "Profile.png", "profile.jpg"];
  for (const file of candidates) {
    try {
      const p = path.join(process.cwd(), "public", file);
      const buf = await fs.readFile(p);
      if (buf.length < 10_000) continue;
      const mime = file.endsWith(".png") ? "image/png" : "image/jpeg";
      return `data:${mime};base64,${buf.toString("base64")}`;
    } catch {
      continue;
    }
  }
  return null;
}

export default async function Image() {
  const profile = await getProfileImage();

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          alignItems: "center",
          backgroundColor: "#030303",
          color: "#fff",
          fontFamily: "sans-serif",
          padding: "64px 72px",
          position: "relative",
        }}
      >
        {/* glow accents */}
        <div
          style={{
            position: "absolute",
            top: "-140px",
            left: "180px",
            width: "480px",
            height: "480px",
            borderRadius: "9999px",
            backgroundColor: "rgba(0,255,64,0.10)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-180px",
            right: "40px",
            width: "520px",
            height: "520px",
            borderRadius: "9999px",
            backgroundColor: "rgba(0,255,64,0.07)",
          }}
        />

        {/* photo / monogram */}
        <div
          style={{
            display: "flex",
            width: "280px",
            height: "280px",
            borderRadius: "9999px",
            border: "4px solid rgba(0,255,64,0.55)",
            overflow: "hidden",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#0a0f0a",
            flexShrink: 0,
          }}
        >
          {profile ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={profile}
              alt="Batzorig"
              width={280}
              height={280}
              style={{ objectFit: "cover", width: "280px", height: "280px" }}
            />
          ) : (
            <span
              style={{
                fontSize: "150px",
                fontWeight: 800,
                color: "#00ff40",
                fontFamily: "monospace",
              }}
            >
              B
            </span>
          )}
        </div>

        {/* copy */}
        <div style={{ display: "flex", flexDirection: "column", marginLeft: "56px" }}>
          <div
            style={{
              fontSize: "30px",
              letterSpacing: "6px",
              color: "#00ff40",
              fontFamily: "monospace",
            }}
          >
            BATZORIG (BATUUKKA)
          </div>
          <div style={{ fontSize: "62px", fontWeight: 800, lineHeight: 1.05, marginTop: "10px" }}>
            Mongolian Full-Stack
          </div>
          <div style={{ fontSize: "62px", fontWeight: 800, lineHeight: 1.05 }}>
            Developer
          </div>
          <div
            style={{
              marginTop: "18px",
              display: "flex",
              alignItems: "center",
              fontSize: "32px",
              fontWeight: 700,
              color: "#d7ffdf",
            }}
          >
            <span
              style={{
                backgroundColor: "rgba(0,255,64,0.16)",
                border: "1px solid rgba(0,255,64,0.5)",
                borderRadius: "9999px",
                padding: "6px 20px",
                fontSize: "28px",
              }}
            >
              Full-Stack Developer @ erxes Inc
            </span>
          </div>
          <div
            style={{
              marginTop: "16px",
              fontSize: "26px",
              color: "#a7c4a7",
              fontFamily: "monospace",
            }}
          >
            SaaS · AI Agents · Kubernetes · Next.js
          </div>
          <div
            style={{
              marginTop: "10px",
              fontSize: "24px",
              color: "rgba(255,255,255,0.55)",
              fontFamily: "monospace",
            }}
          >
            Mongolia → worldwide · portfolio.batuukka.com
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
