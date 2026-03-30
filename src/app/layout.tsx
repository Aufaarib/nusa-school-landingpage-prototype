import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Nusa School - Platform Aplikasi Pendidikan",
  description:
    "Platform aplikasi pendidikan yang mempermudah sekolah, guru, siswa, wali murid dan staff dalam monitoring kegiatan sehari-hari.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${poppins.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
