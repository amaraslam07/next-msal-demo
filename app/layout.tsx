import type { Metadata } from "next";
import "./globals.css";
import { MsalProvider } from "@/components/MsalProvider";

export const metadata: Metadata = {
  title: "Next.js MSAL Demo",
  description: "SSO with Entra ID",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <MsalProvider>{children}</MsalProvider>
      </body>
    </html>
  );
}
