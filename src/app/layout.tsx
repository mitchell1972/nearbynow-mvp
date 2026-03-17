import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NearbyNow - Discover Local Deals in Real Time",
  description: "Location-based platform connecting businesses with nearby customers through time-sensitive posts and deals.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-900 text-white antialiased min-h-screen">{children}</body>
    </html>
  );
}
