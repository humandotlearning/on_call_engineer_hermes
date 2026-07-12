import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import Page from "../app/page";

afterEach(() => {
  cleanup();
});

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

  it("keeps an invalid submission connected to clear feedback", async () => {
    const user = userEvent.setup();
    render(<Page />);

    await user.click(screen.getByRole("button", { name: /request early access/i }));

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Enter a valid work email to join the waitlist.",
    );
    expect(screen.getByLabelText(/work email/i)).toHaveFocus();
  });

  it("confirms a valid email locally without submitting it to a service", async () => {
    const user = userEvent.setup();
    render(<Page />);

    await user.type(screen.getByLabelText(/work email/i), "operator@example.com");
    await user.click(screen.getByRole("button", { name: /request early access/i }));

    expect(screen.getByRole("button")).toHaveTextContent("Joining waitlist…");

    expect(await screen.findByRole("status")).toHaveTextContent(
      "You’re on the list. We’ll be in touch before launch.",
    );
  });
});
