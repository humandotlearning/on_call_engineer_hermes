import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Page from "../app/page";

describe("On Call Engineer waitlist page", () => {
  it("introduces the agent-first promise and offers a labelled email entry point", () => {
    render(<Page />);

    expect(
      screen.getByRole("heading", {
        name: /when prod breaks, send in the agents first/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/work email/i)).toBeRequired();
    expect(
      screen.getByRole("button", { name: /request early access/i }),
    ).toBeInTheDocument();
  });
});
