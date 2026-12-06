import type { Metadata } from "next";
import "./globals.css";
import { LangProvider } from "../components/i18n";

export const metadata: Metadata = {
  title: "Artique Wear | Personalized Tees",
  description: "Personalized tees with COD and DHD delivery across Algeria.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr">
      <body>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
