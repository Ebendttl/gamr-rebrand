import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = "image/png";

const interBlack = readFile(join(process.cwd(), "app/fonts/inter-black.ttf"));
const interBold = readFile(join(process.cwd(), "app/fonts/inter-bold.ttf"));
const wordmarkDataUri = readFile(join(process.cwd(), "public/assets/brand/gamr-wordmark.png")).then(
  (buf) => `data:image/png;base64,${buf.toString("base64")}`,
);

const VERTICAL_LINES = Array.from({ length: Math.floor(OG_SIZE.width / 56) + 1 }, (_, i) => i * 56);
const HORIZONTAL_LINES = Array.from({ length: Math.floor(OG_SIZE.height / 56) + 1 }, (_, i) => i * 56);

type OgProps = {
  eyebrow: string;
  line1: string;
  line2: string;
  fontSize?: number;
};

/** Generates a 1200×630 social sharing card matching Gamr's black/grid/outlined-H1 system. */
export async function renderOgImage({ eyebrow, line1, line2, fontSize = 82 }: OgProps): Promise<ImageResponse> {
  const [blackFont, boldFont, logo] = await Promise.all([interBlack, interBold, wordmarkDataUri]);

  return new ImageResponse(
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: "#000000",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 76px 72px",
        fontFamily: "Inter",
      }}
    >
      <svg
        width={OG_SIZE.width}
        height={OG_SIZE.height}
        viewBox={`0 0 ${OG_SIZE.width} ${OG_SIZE.height}`}
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        {VERTICAL_LINES.map((x) => (
          <line key={`v-${x}`} x1={x} y1={0} x2={x} y2={OG_SIZE.height} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        ))}
        {HORIZONTAL_LINES.map((y) => (
          <line key={`h-${y}`} x1={0} y1={y} x2={OG_SIZE.width} y2={y} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        ))}
      </svg>

      <div style={{ display: "flex", alignItems: "center" }}>
        <img src={logo} width={205} height={56} alt="" />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 32, height: 2, backgroundColor: "#DC2626" }} />
          <div
            style={{
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.18em",
              color: "#3B82F6",
              textTransform: "uppercase",
            }}
          >
            {eyebrow}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize,
            fontWeight: 900,
            lineHeight: 0.94,
            letterSpacing: "-0.045em",
            textTransform: "uppercase",
          }}
        >
          <span style={{ color: "#FFFFFF" }}>{line1}</span>
          <span style={{ color: "#000000", WebkitTextStroke: "2px #FFFFFF" }}>{line2}</span>
        </div>
      </div>
    </div>,
    {
      ...OG_SIZE,
      fonts: [
        { name: "Inter", data: blackFont, style: "normal", weight: 900 },
        { name: "Inter", data: boldFont, style: "normal", weight: 700 },
      ],
    },
  );
}

type ProfileOgProps = { name: string; role: string; image: string };

/** Alumni profile card: the same black/grid system with the graduate's colour portrait on the right. */
export async function renderProfileOgImage({ name, role, image }: ProfileOgProps): Promise<ImageResponse> {
  const [blackFont, boldFont, logo, portrait] = await Promise.all([
    interBlack,
    interBold,
    wordmarkDataUri,
    readFile(join(process.cwd(), "public", image)).then((buf) => `data:image/jpeg;base64,${buf.toString("base64")}`),
  ]);
  const PORTRAIT = 438;

  return new ImageResponse(
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: "#000000",
        display: "flex",
        alignItems: "stretch",
        justifyContent: "space-between",
        padding: "64px 76px 72px",
        fontFamily: "Inter",
      }}
    >
      <svg
        width={OG_SIZE.width}
        height={OG_SIZE.height}
        viewBox={`0 0 ${OG_SIZE.width} ${OG_SIZE.height}`}
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        {VERTICAL_LINES.map((x) => (
          <line key={`v-${x}`} x1={x} y1={0} x2={x} y2={OG_SIZE.height} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        ))}
        {HORIZONTAL_LINES.map((y) => (
          <line key={`h-${y}`} x1={0} y1={y} x2={OG_SIZE.width} y2={y} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        ))}
      </svg>

      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 560 }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          <img src={logo} width={205} height={56} alt="" />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 32, height: 2, backgroundColor: "#DC2626" }} />
            <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: "0.18em", color: "#3B82F6", textTransform: "uppercase" }}>
              Gamr Lab alumni
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 64,
              fontWeight: 900,
              lineHeight: 0.94,
              letterSpacing: "-0.045em",
              textTransform: "uppercase",
              color: "#FFFFFF",
            }}
          >
            {name}
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: "0.16em", color: "#3B82F6", textTransform: "uppercase" }}>{role}</div>
        </div>
      </div>

      <div style={{ display: "flex", alignSelf: "center", border: "1px solid #27272A" }}>
        <img src={portrait} width={PORTRAIT} height={PORTRAIT} alt="" style={{ objectFit: "cover" }} />
      </div>
    </div>,
    {
      ...OG_SIZE,
      fonts: [
        { name: "Inter", data: blackFont, style: "normal", weight: 900 },
        { name: "Inter", data: boldFont, style: "normal", weight: 700 },
      ],
    },
  );
}
