import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Database Schema Visualizer Live",
  description: "Real-time database schema visualization and documentation for backend developers and DBAs."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="402c70db-a3ce-4c74-9040-52c886bcd782"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
