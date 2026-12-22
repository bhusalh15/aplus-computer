import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A+ Computer",
  description: "Welcome to A+ Computer — computers and technology, made simple.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
