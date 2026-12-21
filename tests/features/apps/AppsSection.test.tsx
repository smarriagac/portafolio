import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { AppsSection } from "@/features/apps/AppsSection";
import { playStoreUrl, publishedApps } from "@/config/apps";

describe("AppsSection", () => {
  it("renders the section heading and one article per published app", () => {
    render(<AppsSection />);
    expect(
      screen.getByRole("heading", { level: 2, name: /apps y plataformas/i }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(publishedApps.length);
  });

  it("links every app to its Google Play listing by package id", () => {
    render(<AppsSection />);
    for (const app of publishedApps.filter((a) => a.packageId)) {
      const link = screen.getByRole("link", {
        name: `${app.name} — ver en Google Play`,
      });
      expect(link).toHaveAttribute("href", playStoreUrl(app.packageId!));
      expect(link.getAttribute("href")).toContain(`id=${app.packageId}`);
    }
  });

  it("does not link projects that have no public URL", () => {
    render(<AppsSection />);
    expect(screen.getByText("Repositorio privado")).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /ubikte/i }),
    ).not.toBeInTheDocument();
  });

  it("shows every screenshot with alt text inside a labelled region", () => {
    render(<AppsSection />);
    for (const app of publishedApps) {
      const region = screen.getByRole("region", {
        name: `Capturas de ${app.name}`,
      });
      const images = within(region).getAllByRole("img");
      expect(images).toHaveLength(app.screenshots.length);
      for (const img of images) expect(img).toHaveAttribute("alt");
    }
  });
});
