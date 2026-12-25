import { ImageResponse } from "next/og";

// 1200x630 social share-card image (WhatsApp / Facebook / LinkedIn / X).
// Generated at request time so no binary asset is needed in the repo.
export const alt =
  "Marketing Potter - Digital Tech Agency in Greater Noida, Delhi NCR";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#011120",
          backgroundImage:
            "linear-gradient(135deg, #011120 0%, #0a2440 60%, #2a1030 100%)",
          color: "#F7F9F2",
          fontFamily: "sans-serif",
          padding: "60px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 34,
            letterSpacing: 8,
            color: "#fa9756",
            fontWeight: 700,
            marginBottom: 28,
          }}
        >
          DIGITAL TECH AGENCY
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 104,
            fontWeight: 800,
            lineHeight: 1.05,
            marginBottom: 30,
          }}
        >
          Marketing Potter
        </div>
        <div
          style={{
            display: "flex",
            width: 220,
            height: 8,
            borderRadius: 9999,
            backgroundImage: "linear-gradient(90deg, #ad459e, #fa9756)",
            marginBottom: 34,
          }}
        />
        <div style={{ display: "flex", fontSize: 40, color: "#d8ff85" }}>
          SEO • Google Ads • Meta Ads • Web • Apps • AI
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 34,
            color: "#c9d6e3",
            marginTop: 26,
          }}
        >
          Greater Noida, Delhi NCR — more calls, WhatsApp chats & enquiries
        </div>
      </div>
    ),
    { ...size }
  );
}
