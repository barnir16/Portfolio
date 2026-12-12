import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { readProfilePhoto } from "@/lib/profile-photo";

/**
 * Browser tab icon: a round crop of the profile photo, or the initials
 * when no photo is set. Generated at build time.
 */
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default async function Icon() {
  const photo = await readProfilePhoto();
  const initials = profile.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2);

  return new ImageResponse(
    photo ? (
      <img
        src={photo}
        alt=""
        width={64}
        height={64}
        style={{ borderRadius: "50%", objectFit: "cover" }}
      />
    ) : (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          background: "#7c3aed",
          color: "white",
          fontSize: 30,
        }}
      >
        {initials}
      </div>
    ),
    size,
  );
}
