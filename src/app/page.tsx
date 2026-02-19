"use client";

import Sidebar from "@/components/Sidebar";
import TopNav from "@/components/TopNav";
import HomeTabs from "@/components/home/HomeTabs";

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

function getFormattedDate(): string {
  const now = new Date();
  const options: Intl.DateTimeFormatOptions = {
    weekday: "long",
    month: "long",
    day: "numeric",
  };
  const formatted = now.toLocaleDateString("en-US", options);
  // Add ordinal suffix
  const day = now.getDate();
  const suffix = day === 1 || day === 21 || day === 31 ? "st" : day === 2 || day === 22 ? "nd" : day === 3 || day === 23 ? "rd" : "th";
  return formatted.replace(String(day), `${day}${suffix}`);
}

export default function Home() {
  return (
    <>
      <Sidebar activePage="home" />

      <div className="page-content page-content-with-header">
        <TopNav />

        <main className="wrapper-full-width app-page">
          <div className="page-header with-nav">
            <div>
              <div className="home-greeting-date">{getFormattedDate()}</div>
              <h1 className="home-greeting-title">{getGreeting()}, yourname.</h1>
            </div>
            <HomeTabs />
          </div>
        </main>
      </div>
    </>
  );
}
