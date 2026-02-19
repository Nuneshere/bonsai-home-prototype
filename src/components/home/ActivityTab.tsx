"use client";

import { useState } from "react";

const filters = ["All", "Proposals", "Contracts", "Deals", "Projects", "Tasks"];

const activities = [
  { user: "Tyze Whorton", action: 'marked "Task Example" as complete.', time: "Feb 17, 2026 8:11AM", color: "green" },
  { user: "Tyze Whorton", action: 'marked "Task A" as complete.', time: "Feb 17, 2026 8:11AM", color: "green" },
  { user: "Laura Albany", action: 'marked "Cut-Down Variants (6\u20138 formats)" as complete.', time: "Feb 17, 2026 6:30AM", color: "green" },
  { user: "Laura Albany", action: 'marked "Cut-Down Variants (6\u20138 formats)" as complete.', time: "Feb 17, 2026 6:30AM", color: "green" },
  { user: "Bonsai Dev", action: "created a new proposal.", time: "Feb 15, 2026 8:49AM", color: "orange" },
  { user: "Tyze Whorton", action: "created a contract for SmartWave Inc.", time: "Feb 15, 2026 8:38AM", color: "orange" },
  { user: "Tyze Whorton", action: 'moved "Website redesign" (DL-1012) to "Very Close".', time: "Feb 14, 2026 9:08AM", color: "grey" },
  { user: "Tyze Whorton", action: 'moved "Display Campaign" (DL-1010) to "Proposal Sent".', time: "Feb 14, 2026 9:08AM", color: "grey" },
  { user: "Tyze Whorton", action: 'moved "Display Campaign" (DL-1010) to "Negotiating".', time: "Feb 14, 2026 9:08AM", color: "grey" },
  { user: "Tyze Whorton", action: 'moved "Brand Refresh" (DL-1001) to "Negotiating".', time: "Feb 14, 2026 9:08AM", color: "grey" },
];

export default function ActivityTab() {
  const [activeFilter, setActiveFilter] = useState("All");

  return (
    <div className="wrapper-full-width pa20 pl0">
      <div className="activity-filters">
        {filters.map((f) => (
          <button
            key={f}
            className={`activity-filter-chip ${activeFilter === f ? "active" : ""}`}
            onClick={() => setActiveFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div>
        {activities.map((item, i) => (
          <div className="activity-feed-item" key={i}>
            <div className={`activity-dot ${item.color}`}></div>
            <div>
              <div className="activity-feed-text">
                <strong>{item.user}</strong> {item.action}
              </div>
              <div className="activity-feed-time">{item.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
