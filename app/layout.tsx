import Admin from "@/components/admin/admin";
import AuthzProvider from "@/providers/authz.provider";
import "@/styles/globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Authorization",
  description: "RBAC, ABAC, ACL, ReBAC",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased h-full`}>
        <div className="max-w-4xl mx-auto h-full md:p-5 relative">
          <AuthzProvider>
            <Admin />
            {children}
          </AuthzProvider>
        </div>
      </body>
    </html>
  );
}
