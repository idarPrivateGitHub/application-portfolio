import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Application Portfolio",
  description: "A multilingual application portfolio.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
