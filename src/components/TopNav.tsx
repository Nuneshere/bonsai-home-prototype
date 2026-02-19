"use client";

export default function TopNav() {
  return (
    <nav id="navigation" style={{ left: "275px" }}>
      <div className="navigation-breadcumb">
        <div className="navigation-breadcumb-item navigation-breadcumb-item--dashboard-title">
          <span className="overflow-ellipsis">Home</span>
        </div>
      </div>
      <div className="navigation-right clearfix">
        <div className="top-nav-icons">
          {/* Play / video icon */}
          <div className="top-nav-icon-btn">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="11" cy="11" r="9" />
              <path d="M9 7.5l6 3.5-6 3.5V7.5z" fill="currentColor" stroke="none" />
            </svg>
          </div>
          {/* Create/add icon (rounded square with plus) */}
          <div className="top-nav-icon-btn">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="3" width="16" height="16" rx="3" />
              <line x1="11" y1="7.5" x2="11" y2="14.5" />
              <line x1="7.5" y1="11" x2="14.5" y2="11" />
            </svg>
          </div>
          {/* User avatar with image */}
          <div
            className="avatar-img avatar-sm"
            style={{
              backgroundImage: "url('https://i.pravatar.cc/32?img=12')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              borderRadius: "50%",
              cursor: "pointer",
            }}
          />
        </div>
      </div>
    </nav>
  );
}
