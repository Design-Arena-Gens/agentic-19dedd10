import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "الحلقة التكرارية Do...Until",
  description: "شرح تفاعلي للحلقة التكرارية Do...Until (افعل...حتى)"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <main className="page">{children}</main>
      </body>
    </html>
  );
}
