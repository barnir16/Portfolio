import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/content/profile";

/**
 * Reads the profile photo from public/ as a data URL, for the generated
 * share image and browser icon. Returns null when no photo is set.
 * PNG and JPG are supported. Cached, so both images are built once.
 */
export async function readProfilePhoto(): Promise<string | null> {
  "use cache";
  if (!profile.photo) return null;

  const file = await readFile(join(process.cwd(), "public", profile.photo.src));
  const extension = profile.photo.src.split(".").pop()?.toLowerCase();
  const type = extension === "jpg" ? "jpeg" : extension;
  return `data:image/${type};base64,${file.toString("base64")}`;
}
