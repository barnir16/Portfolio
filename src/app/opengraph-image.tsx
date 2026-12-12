import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { readProfilePhoto } from "@/lib/profile-photo";
import { getSiteUrl } from "@/lib/site-url";

/**
 * The preview image shown when the site's link is shared (WhatsApp,
 * LinkedIn, etc.). Generated once at build time, in the site's dark theme.
 * Everything is centered, because some apps (like WhatsApp) show only a
 * square crop from the middle.
 */
export const alt = `${profile.name} - ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const photo = await readProfilePhoto();

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#0a0a0a",
        color: "#ededed",
      }}
    >
      {photo && (
        <img
          src={photo}
          alt=""
          width={240}
          height={240}
          style={{
            borderRadius: "50%",
            border: "6px solid #a78bfa",
            objectFit: "cover",
          }}
        />
      )}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginTop: 28,
        }}
      >
        <div style={{ fontSize: 64, letterSpacing: -1 }}>{profile.name}</div>
        <div style={{ fontSize: 34, color: "#a78bfa", marginTop: 8 }}>
          {profile.title}
        </div>
        <div style={{ fontSize: 26, color: "#a1a1aa", marginTop: 20 }}>
          {getSiteUrl().host}
        </div>
      </div>
    </div>,
    size,
  );
}
