"use client";

export function WaitlistForm() {
  return (
    <form>
      <label htmlFor="waitlist-email">Work email</label>
      <input id="waitlist-email" name="email" required type="email" />
      <button type="submit">Request early access</button>
    </form>
  );
}
