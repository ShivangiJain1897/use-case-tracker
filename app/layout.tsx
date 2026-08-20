import type { Metadata } from "next";
import "./globals.css";
import Shell from "./components/Shell";

export const metadata: Metadata = {
  title: "Use-Case Tracker — intake with AI triage",
  description:
    "A team tracker for use cases: capture stakeholders, data, and platform; detect duplicates; compare; and get a provisional RICE-A triage from an AI copilot while humans own the decision.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
