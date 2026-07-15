import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://vishal.dev"),
  title: { default: "Vishal Vishwakarma — Software Engineer", template: "%s | Vishal Vishwakarma" },
  description: "Software Engineer building resilient full-stack products and exploring generative and agentic AI.",
  openGraph: { type: "website", url: "https://vishal.dev", title: "Vishal Vishwakarma — Software Engineer", description: "Full-stack developer building thoughtful, high-performance web products." },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body>{children}</body></html>;
}
