import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MeetBot — Schedule & Manage Meetings in Discord",
  description: "Discord bot that schedules meetings, sends reminders, creates temporary voice channels, and generates meeting summaries with attendance tracking."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="590a8f19-0193-4404-b903-603ae8c5919d"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
