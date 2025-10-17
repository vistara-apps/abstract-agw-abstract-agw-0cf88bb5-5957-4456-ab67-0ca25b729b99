import type { Metadata } from "next";
import { Providers } from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Froggy Runner - Web3 Endless Runner Game",
  description: "Leap, collect, and multiply your winnings in this addictive Web3 endless runner on Abstract L2!",
  keywords: ["Web3", "Gaming", "Abstract", "Blockchain", "Endless Runner", "AGW"],
  openGraph: {
    title: "Froggy Runner",
    description: "Leap, collect, and multiply your winnings in this addictive Web3 endless runner!",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-black text-white antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
