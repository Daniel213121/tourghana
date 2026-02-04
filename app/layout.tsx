import type { Metadata } from "next";
//import localFont from "next/font/local";
import {Poppins} from 'next/font/google';
import "./globals.css";
import ResponsiveNav from "./components/Navbar/ResponsiveNav";
import LoadingProvider from "./components/LoadingProvider";
import AnimationProvider from "./components/AnimationProvider";
import ScrollToTopButton from "./components/ScrollToTopButton";

const font = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

// Setup task
// Customize your font { watch the video }
// Customize your meta data

// const geistSans = localFont({
//   src: "./fonts/GeistVF.woff",
//   variable: "--font-geist-sans",
//   weight: "100 900",
// });
// const geistMono = localFont({
//   src: "./fonts/GeistMonoVF.woff",
//   variable: "--font-geist-mono",
//   weight: "100 900",
// });

export const metadata: Metadata = {
  title: "tour Ghana",
  description: "A tour of Ghana",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body
        className={` ${font.className} antialiased`}>
        <LoadingProvider>
          <AnimationProvider>
            <ResponsiveNav />
            {children}
            <ScrollToTopButton />
          </AnimationProvider>
        </LoadingProvider>
      </body>
    </html>
  );
}
