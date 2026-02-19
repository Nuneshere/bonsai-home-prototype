import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bonsai",
  description: "Bonsai Home Prototype",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light">
      <head>
        <link rel="stylesheet" href="/styles/application.css" />
      </head>
      <body>
        <div
          id="outer-wrapper"
          className="with-sidebar with-sidebar-expanded"
          style={{ paddingLeft: "275px" }}
        >
          {children}
        </div>
      </body>
    </html>
  );
}
