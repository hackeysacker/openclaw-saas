import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OpenClaw Academy - Learn to Deploy AI Agents Safely",
  description:
    "Master OpenClaw through interactive lessons, hands-on practice in a safe sandbox, and guided production deployment. Security-first AI agent education.",
  keywords: [
    "OpenClaw",
    "AI agent",
    "tutorial",
    "security",
    "deployment",
    "automation",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
