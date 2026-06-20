"use client";

import { usePathname } from "next/navigation";
import CustomThemeProvider from "@/context/ThemeContext";
import StoreProvider from "@/context/StoreContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isStudio = pathname?.startsWith("/studio");

  if (isStudio) {
    return <>{children}</>;
  }

  return (
    <StoreProvider>
      <CustomThemeProvider>
        <Header />
        <main style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          {children}
        </main>
        <Footer />
        <Chatbot />
      </CustomThemeProvider>
    </StoreProvider>
  );
}
