import { act } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import Page from "../app/page";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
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

  it("keeps a malformed email submission connected to clear feedback", async () => {
    const user = userEvent.setup();
    render(<Page />);

    const email = screen.getByLabelText(/work email/i);
    await user.type(email, "not-an-email");
    await user.click(screen.getByRole("button", { name: /request early access/i }));

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Enter a valid work email to join the waitlist.",
    );
    expect(email).toHaveFocus();
  });

  it.each([
    "operator@.example.com",
    "operator@example..com",
    "operator@-example.com",
  ])("rejects the browser-invalid domain email %s", async (invalidEmail) => {
    const user = userEvent.setup();
    render(<Page />);

    const email = screen.getByLabelText(/work email/i);
    await user.type(email, invalidEmail);
    await user.click(screen.getByRole("button", { name: /request early access/i }));

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Enter a valid work email to join the waitlist.",
    );
    expect(email).toHaveFocus();
  });

  it("confirms a valid email locally without submitting it to a service", async () => {
    const user = userEvent.setup();
    render(<Page />);

    const email = screen.getByLabelText(/work email/i);
    const button = screen.getByRole("button", { name: /request early access/i });
    await user.type(email, "operator@example.com");
    await user.click(button);

    expect(button).toHaveTextContent("Joining waitlist…");
    expect(button).toBeDisabled();
    expect(email).toBeDisabled();

    const confirmation = await screen.findByRole("status");
    expect(confirmation).toHaveTextContent("You’re on the list.");
    expect(confirmation).toHaveTextContent("We’ll be in touch before launch.");
  });

  it("replaces disabled controls with local confirmation after 450 milliseconds", () => {
    vi.useFakeTimers();
    render(<Page />);

    const email = screen.getByLabelText(/work email/i);
    const form = email.closest("form");

    if (!form) {
      throw new Error("Waitlist email must belong to a form.");
    }

    fireEvent.change(email, { target: { value: "operator@example.com" } });
    fireEvent.submit(form);

    const button = screen.getByRole("button", { name: "Joining waitlist…" });
    expect(button).toBeDisabled();
    expect(email).toBeDisabled();

    act(() => {
      vi.advanceTimersByTime(449);
    });

    expect(screen.queryByRole("status")).not.toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1);
    });

    const confirmation = screen.getByRole("status");
    expect(confirmation).toHaveTextContent("You’re on the list.");
    expect(confirmation).toHaveTextContent("We’ll be in touch before launch.");
    expect(screen.queryByLabelText(/work email/i)).not.toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("shows how agents investigate, remediate, and escalate an incident", () => {
    render(<Page />);

    expect(screen.getByText("Live triage / 04:26 UTC")).toBeInTheDocument();
    expect(screen.getByText("Investigating signal")).toBeInTheDocument();
    expect(screen.getByText("Validating safe remediation")).toBeInTheDocument();
    expect(screen.getByText("Human escalation threshold")).toBeInTheDocument();
  });
});
