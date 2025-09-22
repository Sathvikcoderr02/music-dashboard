import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import AuthNav from "./auth-nav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LabelLift Music Dashboard",
  description: "Mini music distribution dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-black text-slate-200`}> 
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <header className="sticky top-0 z-20 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-black/40 bg-white/80 dark:bg-black/30 border-b border-slate-200 dark:border-slate-800">
            <div className="flex h-20 items-center justify-between">
              <Link href="/" className="flex items-center gap-3">
                <img src="/logo.svg" alt="LabelLift logo" className="h-10 w-10" />
                <div className="leading-tight">
                  <div className="text-xl font-semibold tracking-tight">LabelLift</div>
                  <div className="text-xs text-slate-400">Music Distribution</div>
                </div>
              </Link>
              <nav className="flex items-center gap-2">
                <Link className="btn-ghost" href="/dashboard">Dashboard</Link>
                <Link className="btn-ghost" href="/upload">Upload</Link>
                <AuthNav />
              </nav>
            </div>
          </header>
          <main className="py-6">{children}</main>
        </div>
      </body>
    </html>
  );
}
