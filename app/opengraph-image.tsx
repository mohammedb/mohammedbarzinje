import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { BrandMark } from "@/components/ui/brand-mark";
import { profile, SITE_URL } from "@/lib/profile";
import { shareCard } from "@/lib/seo";

export const alt = shareCard.alt;
export const size = { width: shareCard.width, height: shareCard.height };
export const contentType = "image/png";

const subline = [`${profile.role} in Norway.`, "Open to PM, Product Lead and AI roles."];
const domain = new URL(SITE_URL).hostname.replace(/^www\./, "");
const accent = "#ccfa50";
const canvas = "#101110";

// ImageResponse needs TTF or OTF. Request just the glyphs used on the card.
// The default next/og face still works on a build without a font connection.
async function loadFont(family: string, text: string) {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=${family}&text=${encodeURIComponent(text)}`
    ).then((response) => response.text());
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    const response = await fetch(url);
    return response.ok ? await response.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  // The cover's original photograph, masked and printed once at display size.
  const [portrait, regular, bold, italic] = await Promise.all([
    readFile(join(process.cwd(), "public", "art", "social-print.png")),
    loadFont("Geist:wght@400", `Available now / ${profile.location}${subline.join(" ")}${domain}`),
    loadFont("Geist:wght@600", `${profile.name}Built to`),
    loadFont("Instrument+Serif:ital@1", "ship."),
  ]);
  const fonts = regular && bold && italic
    ? [
        { name: "Geist", data: regular, weight: 400 as const, style: "normal" as const },
        { name: "Geist", data: bold, weight: 600 as const, style: "normal" as const },
        { name: "Instrument", data: italic, weight: 400 as const, style: "italic" as const },
      ]
    : undefined;

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative", display: "flex", width: "100%", height: "100%",
          background: canvas, color: "#f6f6ef", fontFamily: fonts ? "Geist" : "sans-serif",
        }}
      >
        <img
          alt=""
          src={`data:image/png;base64,${portrait.toString("base64")}`}
          width={692}
          height={692}
          style={{ position: "absolute", top: 39, left: 510 }}
        />
        <div style={{ position: "absolute", display: "flex", top: 32, left: 53, alignItems: "center", gap: 15 }}>
          <BrandMark size={54} color={accent} />
          <span style={{ fontSize: 44, fontWeight: 600, letterSpacing: "-.05em" }}>{profile.name}</span>
        </div>
        <div style={{ position: "absolute", display: "flex", top: 98, left: 43, fontSize: fonts ? 161 : 171, fontWeight: 600, letterSpacing: "-.069em", lineHeight: 1 }}>
          Built to
        </div>
        {/* The period sits on the nine o'clock index at y=385 in both faces. */}
        <div
          style={{
            position: "absolute", display: "flex", top: fonts ? 220 : 249, left: fonts ? 265 : 239, lineHeight: 1.2, color: accent,
            fontFamily: fonts ? "Instrument" : "sans-serif", fontStyle: "italic", letterSpacing: "-.035em", fontSize: fonts ? 184 : 146,
          }}
        >
          ship.
        </div>
        <div style={{ display: "flex", flexDirection: "column", position: "absolute", left: 55, top: 460, fontSize: 27, letterSpacing: "-.026em", lineHeight: 1.26, color: "#d4d5ce" }}>
          {subline.map((line) => <span key={line}>{line}</span>)}
        </div>
        <div style={{ display: "flex", position: "absolute", left: 55, bottom: 39, fontSize: 22, letterSpacing: "-.018em", alignItems: "center", gap: 12 }}>
          <div style={{ backgroundColor: accent, width: 11, height: 11, borderRadius: "50%" }} />
          <span>Available now</span>
          <span style={{ color: "#a7aaa0" }}>/ {profile.location}</span>
        </div>
        <span style={{ position: "absolute", bottom: 39, right: 47, fontSize: 22 }}>{domain}</span>
      </div>
    ),
    { ...size, fonts }
  );
}
