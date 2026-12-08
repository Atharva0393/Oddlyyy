import type { Metadata, Viewport } from "next";
import { Anton, DM_Sans, Bodoni_Moda, Caveat, Yellowtail } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/ui";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { SmoothScroll } from "@/components/motion";
import { SilkMeshSiteBackground } from "@/components/redesign/SilkMeshSiteBackground";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig, getBaseUrl } from "@/lib/siteConfig";
import { generateOrganizationSchema, generateWebSiteSchema } from "@/lib/structuredData";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: siteConfig.themeColor,
};

export const metadata: Metadata = {
  metadataBase: new URL(getBaseUrl()),
  title: {
    default: "Oddlyyy | Independent Creative Digital Studio",
    template: "%s | Oddlyyy",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: siteConfig.authors,
  creator: siteConfig.creator,
  publisher: siteConfig.publisher,
  keywords: [
    "creative digital agency",
    "web development studio",
    "custom web applications",
    "Next.js web development",
    "AI automation agency",
    "business process automation",
    "brand identity design",
    "mobile app development",
    "business systems integration",
    "Oddlyyy studio",
    "Be the exception",
  ],
  alternates: {
    canonical: "./",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: getBaseUrl(),
    siteName: siteConfig.name,
    title: "Oddlyyy | Independent Creative Digital Studio",
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.defaultOgImage,
        width: 1200,
        height: 630,
        alt: "Oddlyyy Creative Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Oddlyyy | Independent Creative Digital Studio",
    description: siteConfig.description,
    images: [siteConfig.defaultOgImage],
    creator: "@oddlyyy",
  },
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
};

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-anton",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-dm-sans",
});

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-bodoni-moda",
});

const caveat = Caveat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-caveat",
});

const yellowtail = Yellowtail({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-yellowtail",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgSchema = generateOrganizationSchema();
  const webSiteSchema = generateWebSiteSchema();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`overflow-x-clip ${anton.variable} ${dmSans.variable} ${bodoniModa.variable} ${caveat.variable} ${yellowtail.variable}`}
    >
      <head>
        <JsonLd data={[orgSchema, webSiteSchema]} />
      </head>
      <body className="bg-[#FFF3DF] text-[#480B20] font-primary antialiased selection:bg-[#D90832] selection:text-[#FFF3DF] min-h-screen flex flex-col justify-between overflow-x-clip">
        <SilkMeshSiteBackground />
        <SmoothScroll />
        <CustomCursor
          color="#D90832"
          className="flex min-h-screen flex-1 flex-col justify-between"
        >
          <Header />
          <main className="relative z-10 flex-1 overflow-x-clip">
            <PageTransition>{children}</PageTransition>
          </main>
          <div className="relative z-10">
            <Footer />
          </div>
        </CustomCursor>
      </body>
    </html>
  );
}
