import "./globals.css";
import type { Metadata } from "next";
import { Sora } from "next/font/google";
import { AppShell } from "@/components/AppShell";

const sora = Sora({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"]
});

export const metadata: Metadata = {
  title: "CRHMS",
  description: "Centralized Regional Hospital Management System"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={sora.className}>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
