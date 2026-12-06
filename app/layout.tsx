import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BreedLink — Verified Cat Breeding Matchmaking",
  description:
    "Find a vaccination-verified, breed-compatible mate for your cat. Built during ILMUcode: Jom Bina Build Week.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
