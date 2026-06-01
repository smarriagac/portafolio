import { describe, it, expect } from "vitest";
import { cn } from "@/lib/utils";

describe("cn()", () => {
  it("should merge class strings", () => {
    const result = cn("text-red-500", "bg-blue-100");
    expect(result).toContain("text-red-500");
    expect(result).toContain("bg-blue-100");
  });

  it("should resolve Tailwind conflicts (last wins)", () => {
    const result = cn("px-4", "px-6");
    expect(result).toBe("px-6");
  });

  it("should handle conditional classes via clsx", () => {
    const result = cn("base", false && "hidden", true && "visible");
    expect(result).toContain("base");
    expect(result).toContain("visible");
    expect(result).not.toContain("hidden");
  });

  it("should handle class arrays", () => {
    const result = cn(["a", "b"], "c");
    expect(result).toContain("a");
    expect(result).toContain("b");
    expect(result).toContain("c");
  });

  it("should handle undefined and null gracefully", () => {
    const result = cn("base", undefined, null, "end");
    expect(result).toBe("base end");
  });
});
