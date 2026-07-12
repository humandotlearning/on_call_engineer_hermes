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
      <p role="status">You’re on the list. We’ll be in touch before launch.</p>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit}>
      <label htmlFor="waitlist-email">Work email</label>
      <input
        ref={inputRef}
        aria-describedby={error ? "waitlist-error" : undefined}
        aria-invalid={Boolean(error)}
        disabled={isSubmitting}
        id="waitlist-email"
        name="email"
        onChange={(event) => setEmail(event.target.value)}
        required
        type="email"
        value={email}
      />
      {error ? (
        <p id="waitlist-error" role="alert">
          {error}
        </p>
      ) : null}
      <button disabled={isSubmitting} type="submit">
        {isSubmitting ? "Joining waitlist…" : "Request early access"}
      </button>
    </form>
  );
}
