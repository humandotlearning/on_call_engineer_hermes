"use client";

import { FormEvent, useRef, useState } from "react";

const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!validEmail.test(email.trim())) {
      setError("Enter a valid work email to join the waitlist.");
      inputRef.current?.focus();
      return;
    }

    setError(null);
    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 450);
  }

  if (isSubmitted) {
    return (
      <div className="waitlist-success" role="status">
        <span aria-hidden="true">✓</span>
        <div><strong>You’re on the list.</strong><p>We’ll be in touch before launch.</p></div>
      </div>
    );
  }

  return (
    <form className="waitlist-form" noValidate onSubmit={handleSubmit}>
      <label className="form-label" htmlFor="waitlist-email">Work email</label>
      <div className="form-row">
        <input
          ref={inputRef}
          aria-describedby={error ? "waitlist-error" : undefined}
          aria-invalid={Boolean(error)}
          disabled={isSubmitting}
          id="waitlist-email"
          name="email"
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@company.com"
          required
          type="email"
          value={email}
        />
        <button disabled={isSubmitting} type="submit">
          {isSubmitting ? "Joining waitlist…" : "Request early access"}
        </button>
      </div>
      {error ? (
        <p className="form-error" id="waitlist-error" role="alert">{error}</p>
      ) : (
        <p className="form-note">Early access for teams carrying production.</p>
      )}
    </form>
  );
}
