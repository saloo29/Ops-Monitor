import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

test("renders a trivial element", () => {
  render(<p>ops monitor</p>);
  expect(screen.getByText("ops monitor")).toBeInTheDocument();
});
