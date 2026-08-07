"use client";

import { useLenis } from "@/hooks/useLenis";
import CustomCursor from "@/components/common/CustomCursor";
import ScrollProgress from "@/components/common/ScrollProgress";
import NoiseOverlay from "@/components/common/NoiseOverlay";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function ArticlesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useLenis();

  return (
    <>
      <CustomCursor />
      <ScrollProgress />
      <NoiseOverlay />
      <Header />
      <main className="pt-32">{children}</main>
      <Footer />
    </>
  );
}
