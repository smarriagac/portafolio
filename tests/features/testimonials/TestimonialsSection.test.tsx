import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { TestimonialsSection } from "@/features/testimonials/TestimonialsSection";

describe("TestimonialsSection", () => {
  it("renders nothing when there are no testimonials", () => {
    const { container } = render(<TestimonialsSection />);
    expect(container).toBeEmptyDOMElement();
  });

  it("does not render the section heading", () => {
    render(<TestimonialsSection />);
    expect(
      screen.queryByRole("heading", { name: "Testimonios" }),
    ).not.toBeInTheDocument();
  });

  it("does not render any testimonial text", () => {
    const { container } = render(<TestimonialsSection />);
    expect(container.firstChild).toBeNull();
  });
});
