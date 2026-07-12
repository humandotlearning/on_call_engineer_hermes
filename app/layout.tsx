import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "On Call Engineer | Agent-backed incident response",
  description:
    "Multi-agent incident response that investigates and resolves production issues before human escalation.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
