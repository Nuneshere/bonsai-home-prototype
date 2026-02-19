"use client";

import { useState } from "react";
import LaunchpadTab from "./LaunchpadTab";
import PulseTab from "./PulseTab";
import ActivityTab from "./ActivityTab";
import MyWorkTab from "./MyWorkTab";

const tabs = [
  "Launchpad",
  "Pulse",
  "Activity",
  "My Work",
  "Sales Overview",
  "Team Performance",
  "Custom View",
];

export default function HomeTabs() {
  const [activeTab, setActiveTab] = useState("Pulse");

  return (
    <>
      <div className="page-header-nav" style={{ display: "flex", alignItems: "center" }}>
        {tabs.map((tab) => (
          <a
            key={tab}
            className={`page-header-nav-item ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
            style={{ cursor: "pointer" }}
          >
            {tab}
          </a>
        ))}
        <div className="tab-actions">
          <div className="tab-action-btn">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="8" y1="2" x2="8" y2="14" />
              <line x1="2" y1="8" x2="14" y2="8" />
            </svg>
          </div>
          <div className="tab-action-btn">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="2" y1="4" x2="14" y2="4" />
              <line x1="4" y1="8" x2="12" y2="8" />
              <line x1="6" y1="12" x2="10" y2="12" />
            </svg>
          </div>
        </div>
      </div>

      {activeTab === "Launchpad" && <LaunchpadTab />}
      {activeTab === "Pulse" && <PulseTab />}
      {activeTab === "Activity" && <ActivityTab />}
      {activeTab === "My Work" && <MyWorkTab />}
      {(activeTab === "Sales Overview" || activeTab === "Team Performance" || activeTab === "Custom View") && (
        <div className="wrapper-full-width pa20 pl0">
          <div className="table-list-empty">
            <div className="table-list-empty-in">
              {activeTab} view coming soon.
            </div>
          </div>
        </div>
      )}
    </>
  );
}
