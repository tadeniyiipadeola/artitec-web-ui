import type { Metadata } from "next";
import { Inter, Libre_Franklin } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/contexts/customer/AuthContext";
import { DeveloperAuthProvider } from "@/contexts/developer/DeveloperAuthContext";
import { QueryProvider } from "@/contexts/customer/QueryProvider";
import { ThemeProvider } from "@/contexts/customer/ThemeContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const libreFranklin = Libre_Franklin({
  subsets: ["latin"],
  variable: "--font-franklin",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Artitec - Premier Real Estate Platform",
  description: "Connect with verified builders, explore exclusive communities, and find your dream home with Artitec.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('artitec-theme') || 'light';
                document.documentElement.classList.remove('light', 'dark');
                document.documentElement.classList.add(theme);
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className={`${inter.variable} ${libreFranklin.variable} font-sans antialiased bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100`}>
        <ThemeProvider>
          <QueryProvider>
            <AuthProvider>
              <DeveloperAuthProvider>
                {children}
              </DeveloperAuthProvider>
            </AuthProvider>
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
