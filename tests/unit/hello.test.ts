import { describe, it, expect } from "vitest";

describe("test infrastructure", () => {
  it("should have working jsdom environment", () => {
    const div = document.createElement("div");
    div.textContent = "vitest ready";
    expect(div.textContent).toBe("vitest ready");
    expect(document.body).toBeDefined();
  });
});
