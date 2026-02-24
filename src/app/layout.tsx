import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "next-themes";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Uzair Fayyaz | Software Engineer | Full Stack",
  description: "Portfolio of Uzair Fayyaz - Software Engineer with 5+ years of frontend expertise building scalable full-stack applications using React and Node.js.",
  keywords: ["Software Engineer", "Full Stack", "React", "Node.js", "TypeScript", "Web Development"],
  authors: [{ name: "Uzair Fayyaz" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Uzair Fayyaz | Software Engineer | Full Stack",
    description: "Building scalable, AI-powered applications with clean architecture and secure design",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Uzair Fayyaz | Software Engineer | Full Stack",
    description: "Building scalable, AI-powered applications with clean architecture and secure design",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
