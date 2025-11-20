import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import { ClerkProvider } from "@clerk/nextjs";

// Enhanced font configuration with fallbacks
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"], // Specify required weights
  adjustFontFallback: true,
  fallback: ["system-ui", "sans-serif"] // System fallbacks
});

export const metadata: Metadata = {
  title: {
    default: "Welth",
    template: "%s | Welth"
  },
  description: "One stop Finance Platform",
  metadataBase: new URL("https://yourdomain.com"), // Replace with your domain
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      appearance={{
        variables: {
          colorPrimary: "#2563eb", // Match your brand color
        }
      }}
    >
      <html lang="en" suppressHydrationWarning>
        <body className={`${inter.className} antialiased bg-gray-50`}>
          {/* Header with proper semantic structure */}
          <header>
            <Header />
          </header>
          
          <main className="min-h-screen container mx-auto px-4">
            {children}
          </main>
          
          {/* Footer with improved accessibility */}
          <footer 
            className="bg-blue-50 py-12" 
            aria-label="Site footer"
          >
            <div className="container mx-auto px-4 text-center text-gray-600">
              <p>Made with <span aria-label="love">🔥</span> by Bhagat</p>
            </div>
          </footer>
        </body>
      </html>
    </ClerkProvider>
  );
} 