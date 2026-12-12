import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { readProfilePhoto } from "@/lib/profile-photo";
import { getSiteUrl } from "@/lib/site-url";

/**
 * The preview image shown when the site's link is shared (WhatsApp,
 * LinkedIn, etc.). Generated once at build time, in the site's dark theme.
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
        alignItems: "center",
        gap: 64,
        padding: 96,
        background: "#0a0a0a",
        color: "#ededed",
      }}
    >
      {photo && (
        <img
          src={photo}
          alt=""
          width={300}
          height={300}
          style={{
            borderRadius: "50%",
            border: "6px solid #a78bfa",
            objectFit: "cover",
          }}
        />
      )}
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 76, letterSpacing: -2 }}>{profile.name}</div>
        <div style={{ fontSize: 40, color: "#a78bfa", marginTop: 12 }}>
          {profile.title}
        </div>
        <div style={{ fontSize: 30, color: "#a1a1aa", marginTop: 48 }}>
          {getSiteUrl().host}
        </div>
      </div>
    </div>,
    size,
  );
}
