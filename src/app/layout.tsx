import type { Metadata } from "next";
import { inter, poppins } from "@/styles/fonts";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Kisaana - Punjab Smart Agriculture Intelligence Platform",
    template: "%s | Kisaana",
  },
  description:
    "AI-ready Agriculture Intelligence Platform for the Government of Punjab. Digitally monitor wheat cultivation, procurement, storage, distribution, and intelligent analytics.",
  keywords: [
    "agriculture",
    "Punjab",
    "Pakistan",
    "wheat",
    "farming",
    "government",
    "smart agriculture",
    "crop monitoring",
    "procurement",
    "storage",
    "analytics",
    "AI",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${poppins.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider delay={300}>
            {children}
            <Toaster position="top-right" richColors closeButton />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
