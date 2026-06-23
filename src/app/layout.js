import { Navbar, Footer, ErrorBoundary } from '@/components';
import "./globals.css";

export const metadata = {
  title: "Escorbit — Escape the Orbit",
  description: "Scale Your Digital Footprint & Optimize Operations",
  icons: {
    icon: '../public/icon.webp',
    apple: '../public/icon.webp',
  },
};  

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className="antialiased min-h-[100dvh] flex flex-col font-sans bg-brand-black text-brand-white">
        <ErrorBoundary>
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </ErrorBoundary>
      </body>
    </html>
  );
}
