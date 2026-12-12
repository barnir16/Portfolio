import { expect, test } from "vitest";
import { getSiteUrl } from "@/lib/site-url";

test("uses SITE_URL when it is set", () => {
  const url = getSiteUrl({
    SITE_URL: "https://example.com",
    VERCEL_PROJECT_PRODUCTION_URL: "other.vercel.app",
  });
  expect(url.href).toBe("https://example.com/");
});

test("falls back to Vercel's production domain", () => {
  const url = getSiteUrl({
    VERCEL_PROJECT_PRODUCTION_URL: "my-site.vercel.app",
  });
  expect(url.href).toBe("https://my-site.vercel.app/");
});

test("falls back to localhost when nothing is set", () => {
  expect(getSiteUrl({}).href).toBe("http://localhost:3000/");
});
