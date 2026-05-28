import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ATS Keyword Matcher – Beat the Bots, Land the Interview",
  description: "Instantly match your resume keywords to any job description. Find missing ATS keywords and boost your chances of getting past automated screening."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="463831f5-68a6-4bdc-a8b2-322cb51f4d58"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  );
}
