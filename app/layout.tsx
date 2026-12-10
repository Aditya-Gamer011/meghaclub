import "./tokens.css";
import "./base.css";

import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { augie, readex } from "./fonts";

export const metadata: Metadata = {
  metadataBase: new URL("https://meghaclub.agm.quest"),
  robots: { index: false, follow: false },
  title: {
    default: "meghaclub",
    template: "%s · meghaclub",
  },
  description: "Build, ship, and earn $5/hr toward your trip to ice cream with Meghana and Mihi in Bangalore on 23 December. A Hack Club YSWS.",
  icons: {
    icon: "/assets/cone.svg",
  },
  openGraph: {
    title: "meghaclub",
    description: "Build, ship, and earn $5/hr toward your trip to ice cream with Meghana and Mihi in Bangalore on 23 December. A Hack Club YSWS.",
    siteName: "meghaclub",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#e6f2fb",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${readex.variable} ${augie.variable}`}>
      <body>{children}</body>
    </html>
  );
}
