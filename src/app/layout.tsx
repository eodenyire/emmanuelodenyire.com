import type { Metadata } from "next";
import { Inter, Fira_Code } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Emmanuel Odenyire Anyira | Data Engineer & Analytics Leader",
  description:
    "Advanced Risk Data Analytics and Model Risks Manager at Equity Group Holdings PLC. MSc Data Science candidate. Expert in Big Data, Apache Spark, Kafka, and financial technology.",
  keywords: [
    "Emmanuel Odenyire Anyira",
    "Data Engineer",
    "Data Science",
    "Risk Analytics",
    "Equity Group Holdings",
    "Apache Spark",
    "Kafka",
    "Nairobi",
    "Kenya",
  ],
  authors: [{ name: "Emmanuel Odenyire Anyira" }],
  openGraph: {
    title: "Emmanuel Odenyire Anyira | Data Engineer & Analytics Leader",
    description:
      "Advanced Risk Data Analytics and Model Risks Manager at Equity Group Holdings PLC.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${firaCode.variable} antialiased bg-slate-950 text-slate-100`}
      >
        {children}
      </body>
    </html>
  );
}
