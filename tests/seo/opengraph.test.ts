import { describe, it, expect } from "vitest";

describe("OpenGraph Image", () => {
  it("exports default function, size, and contentType", async () => {
    const og = await import("@/app/[lang]/opengraph-image");
    expect(typeof og.default).toBe("function");
    expect(og.size).toBeDefined();
    expect(og.contentType).toBeDefined();
  });

  it("has correct image dimensions (1200x630)", async () => {
    const og = await import("@/app/[lang]/opengraph-image");
    expect(og.size.width).toBe(1200);
    expect(og.size.height).toBe(630);
  });

  it("has PNG content type", async () => {
    const og = await import("@/app/[lang]/opengraph-image");
    expect(og.contentType).toBe("image/png");
  });
});
