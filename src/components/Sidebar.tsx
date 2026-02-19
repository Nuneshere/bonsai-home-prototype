"use client";

import {
  Home,
  Bell,
  LayoutGrid,
  Users,
  CircleDot,
  FolderOpen,
  Clock,
  FileText,
  FileCheck,
  MoreHorizontal,
  BarChart3,
  Zap,
  HelpCircle,
} from "lucide-react";

const iconStyle: React.CSSProperties = {
  position: "absolute",
  left: "10px",
  top: "50%",
  transform: "translateY(-50%)",
  zIndex: 2,
  opacity: 0.75,
  pointerEvents: "none",
};

const activeIconStyle: React.CSSProperties = {
  ...iconStyle,
  opacity: 1,
};

interface SidebarProps {
  activePage?: string;
}

export default function Sidebar({ activePage = "home" }: SidebarProps) {
  return (
    <div className="sidenav-container theme-default">
      <nav className="sidenav">
        {/* Top Section */}
        <div className="sidenav-top-section">
          {/* Company Switcher */}
          <div className="sidenav-company-section">
            <div className="sidenav-company-menu">
              <div className="sidenav-company-menu-link">
                <div
                  className="sidenav-company-menu-avatar avatar-img avatar-xs"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                    backgroundColor: "transparent",
                  }}
                >
                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0uoYIechnS1LD4SiVuMVHVCjDtCeiOhzzNg&s"
                    alt="Bonsai"
                    style={{ width: "100%", height: "100%", objectFit: "contain" }}
                  />
                </div>
                <div className="sidenav-company-menu-details">
                  <div className="sidenav-navigation-company-name overflow-ellipsis">
                    Bonsai Dev
                  </div>
                </div>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginLeft: "4px", opacity: 0.5 }}>
                  <path d="M2 4l4 4 4-4" />
                </svg>
              </div>
            </div>
          </div>

          {/* Search */}
          <div className="sidenav-top-section-search">
            <div className="form-field cursor-pointer relative input-sm with-icon sidenav-top-section-search-input">
              <svg className="sidenav-top-section-search-icon form-field-icon icon-left" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <span className="sidenav-top-section-search-label">Search</span>
              <div className="sidenav-top-section-search-command-key">&#8984;K</div>
            </div>
          </div>

          {/* Top Links */}
          <div className="sidenav-top-section-links">
            <a className={`sidenav-features-item ${activePage === "home" ? "active" : ""}`} href="#">
              <div className="sidenav-features-item-bg"></div>
              <Home size={15} style={activePage === "home" ? activeIconStyle : iconStyle} strokeWidth={1.8} />
              <span className="sidenav-features-item-label">Home</span>
            </a>

            <a className="sidenav-features-item" href="#">
              <div className="sidenav-features-item-bg"></div>
              <Bell size={15} style={iconStyle} strokeWidth={1.8} />
              <span className="sidenav-features-item-label">Notifications</span>
              <div className="sidenav-notification-badge">2</div>
            </a>

            <a className="sidenav-features-item" href="#">
              <div className="sidenav-features-item-bg"></div>
              <LayoutGrid size={15} style={iconStyle} strokeWidth={1.8} />
              <span className="sidenav-features-item-label">Clients</span>
            </a>

            <a className="sidenav-features-item" href="#">
              <div className="sidenav-features-item-bg"></div>
              <Users size={15} style={iconStyle} strokeWidth={1.8} />
              <span className="sidenav-features-item-label">Contacts</span>
            </a>
          </div>
        </div>

        {/* Workspace Section */}
        <div className="sidenav-link-section">
          <div className="sidenav-link-section-header">
            <span className="sidenav-link-section-header-label">Workspace</span>
          </div>
          <div className="sidenav-draggable-list">
            <a className="sidenav-features-item" href="#">
              <div className="sidenav-features-item-bg"></div>
              <CircleDot size={15} style={iconStyle} strokeWidth={1.8} />
              <span className="sidenav-features-item-label">Deals</span>
            </a>

            <a className="sidenav-features-item" href="#">
              <div className="sidenav-features-item-bg"></div>
              <FolderOpen size={15} style={iconStyle} strokeWidth={1.8} />
              <span className="sidenav-features-item-label">Projects</span>
            </a>

            <a className="sidenav-features-item" href="#">
              <div className="sidenav-features-item-bg"></div>
              <Clock size={15} style={iconStyle} strokeWidth={1.8} />
              <span className="sidenav-features-item-label">Time Tracking</span>
            </a>

            <a className="sidenav-features-item" href="#">
              <div className="sidenav-features-item-bg"></div>
              <FileText size={15} style={iconStyle} strokeWidth={1.8} />
              <span className="sidenav-features-item-label">Invoices</span>
            </a>

            <a className="sidenav-features-item" href="#">
              <div className="sidenav-features-item-bg"></div>
              <FileCheck size={15} style={iconStyle} strokeWidth={1.8} />
              <span className="sidenav-features-item-label">Agreements</span>
              <div className="sidenav-beta-badge">BETA</div>
            </a>

            <a className="sidenav-features-item without-icon" href="#" style={{ paddingLeft: "10px" }}>
              <MoreHorizontal size={15} style={{ opacity: 0.5, marginRight: "6px" }} strokeWidth={1.8} />
              <span className="sidenav-features-item-label">More</span>
            </a>
          </div>
        </div>

        {/* Bottom Links */}
        <div className="sidenav-navigation-bottom-links">
          <a className="sidenav-features-item" href="#">
            <div className="sidenav-features-item-bg"></div>
            <BarChart3 size={15} style={iconStyle} strokeWidth={1.8} />
            <span className="sidenav-features-item-label">Reports</span>
          </a>

          <a className="sidenav-features-item" href="#">
            <div className="sidenav-features-item-bg"></div>
            <Zap size={15} style={iconStyle} strokeWidth={1.8} />
            <span className="sidenav-features-item-label">Automations</span>
          </a>

          <a className="sidenav-features-item" href="#">
            <div className="sidenav-features-item-bg"></div>
            <HelpCircle size={15} style={iconStyle} strokeWidth={1.8} />
            <span className="sidenav-features-item-label">Support</span>
          </a>
        </div>
      </nav>
    </div>
  );
}
