import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ayush",
  description:
    "Personal website of Ayush. Exploring AI, financial markets, and technology.",
  icons: {
    icon: "/images/icon.png",
    apple: "/images/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=Geist:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          defer
          src="https://cloud.umami.is/script.js"
          data-website-id="2094ce35-8d11-4d68-9f2f-bfca5ae515f8"
        ></script>
      </head>
      <body className="bg-black text-[#F5F5F4] font-geist antialiased selection:bg-white/15 selection:text-white">
        {children}
      </body>
    </html>
  );
}
