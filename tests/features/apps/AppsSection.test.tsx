import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { AppsSection } from "@/features/apps/AppsSection";
import { getApps, playStoreUrl } from "@/config/apps";
import { fmt, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

describe.each(locales)("AppsSection (%s)", (locale) => {
  const t = getDictionary(locale).apps;
  const apps = getApps(locale);

  it("renders the localized heading and one article per app", () => {
    render(<AppsSection locale={locale} />);
    expect(screen.getByRole("heading", { level: 2, name: t.title })).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(apps.length);
  });

  it("links every store app to its Google Play listing by package id", () => {
    render(<AppsSection locale={locale} />);
    for (const app of apps.filter((a) => a.packageId)) {
      const link = screen.getByRole("link", {
        name: fmt(t.viewOnPlayAria, { name: app.name }),
      });
      expect(link).toHaveAttribute("href", playStoreUrl(app.packageId!));
      expect(link.getAttribute("href")).toContain(`id=${app.packageId}`);
    }
  });

  it("lists Nimbo with its Play Store package id", () => {
    render(<AppsSection locale={locale} />);
    const link = screen.getByRole("link", { name: fmt(t.viewOnPlayAria, { name: "Nimbo" }) });
    expect(link).toHaveAttribute(
      "href",
      "https://play.google.com/store/apps/details?id=app.nimbo",
    );
  });

  it("does not link projects that have no public URL", () => {
    render(<AppsSection locale={locale} />);
    const ubikte = apps.find((a) => a.slug === "ubikte")!;
    expect(screen.getByText(ubikte.availability!)).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /ubikte/i })).not.toBeInTheDocument();
  });

  it("shows every localized screenshot with alt text inside a labelled region", () => {
    render(<AppsSection locale={locale} />);
    for (const app of apps) {
      const region = screen.getByRole("region", {
        name: fmt(t.screenshotsLabel, { name: app.name }),
      });
      const images = within(region).getAllByRole("img");
      expect(images).toHaveLength(app.screenshots.length);
      app.screenshots.forEach((s, i) => expect(images[i]).toHaveAttribute("alt", s.alt));
    }
  });
});
