import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://dumln.com"),
  title: {
    default: "DUMLN — Engineering What's Next",
    template: "%s | DUMLN",
  },
  description:
    "DUMLN partners with ambitious teams to design, engineer and scale intelligent digital products and enterprise technology.",
  applicationName: "DUMLN",
  openGraph: {
    title: "DUMLN — Engineering What's Next",
    description: "Technology consulting and software engineering for what comes next.",
    url: "https://dumln.com",
    siteName: "DUMLN",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
