import type { Metadata, Viewport } from "next";
import { DM_Serif_Display, Manrope } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const dmSerif = DM_Serif_Display({
  variable: "--font-heading",
  weight: ["400"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-body",
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F3EADB",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Mamidala Adarsh | Data Analytics, Data Engineering & Applied AI | Berlin",
  description:
    "Explore Mamidala Adarsh's portfolio of data engineering, business intelligence, machine learning and predictive analytics projects.",
  keywords: [
    "Mamidala Adarsh",
    "Adarsh Mamidala",
    "Data Analyst Berlin",
    "Data Engineer Berlin",
    "Data Science Germany",
    "Applied AI",
    "Power BI",
    "PostgreSQL",
    "Apache Airflow",
    "dbt",
    "LightGBM",
    "MLflow",
    "LangGraph",
    "FastAPI",
  ],
  authors: [{ name: "Mamidala Adarsh" }],
  metadataBase: new URL("https://adarsh-portfolio-eight-gamma.vercel.app"),
  openGraph: {
    title: "Mamidala Adarsh | Data Analytics, Data Engineering & Applied AI | Berlin",
    description:
      "Explore Mamidala Adarsh's portfolio of data engineering, business intelligence, machine learning and predictive analytics projects.",
    url: "https://adarsh-portfolio-eight-gamma.vercel.app",
    siteName: "Mamidala Adarsh Portfolio",
    type: "website",
    locale: "en_US",
    alternateLocale: ["de_DE"],
    images: [
      {
        url: "/images/projects/edh/powerbi-overview.webp",
        width: 1354,
        height: 730,
        alt: "Mamidala Adarsh — Data Analytics, Data Engineering & Applied AI Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mamidala Adarsh | Data Analytics, Data Engineering & Applied AI | Berlin",
    description:
      "Explore Mamidala Adarsh's portfolio of data engineering, business intelligence, machine learning and predictive analytics projects.",
    images: ["/images/projects/edh/powerbi-overview.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSerif.variable} ${manrope.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="bg-grain min-h-screen bg-[#F3EADB] text-[#202823] font-sans antialiased selection:bg-[#2D493B] selection:text-[#F3EADB]">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
