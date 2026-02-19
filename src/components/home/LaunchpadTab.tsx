"use client";

const checklistItems = [
  { title: "Add your first client", description: "Create a client profile to start managing your work", completed: true, icon: "user" },
  { title: "Create a project", description: "Set up your first project and start tracking progress", completed: true, icon: "folder" },
  { title: "Send a proposal", description: "Create and send a professional proposal to a client", completed: false, icon: "doc" },
  { title: "Set up payments", description: "Connect your bank account or payment processor", completed: false, icon: "card" },
  { title: "Track your first hour", description: "Use the time tracker to log billable hours", completed: false, icon: "clock" },
  { title: "Create an invoice", description: "Generate and send your first invoice", completed: false, icon: "invoice" },
  { title: "Set up an automation", description: "Automate repetitive tasks to save time", completed: false, icon: "zap" },
  { title: "Invite a team member", description: "Collaborate with your team on projects", completed: false, icon: "team" },
];

const iconMap: Record<string, React.ReactNode> = {
  user: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="10" cy="7" r="3.5" />
      <path d="M3.5 17.5c0-3.59 2.91-6.5 6.5-6.5s6.5 2.91 6.5 6.5" strokeLinecap="round" />
    </svg>
  ),
  folder: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M2 5.5A1.5 1.5 0 013.5 4h4.586a1.5 1.5 0 011.06.44l.708.706a1.5 1.5 0 001.06.44H16.5A1.5 1.5 0 0118 7.086V14.5a1.5 1.5 0 01-1.5 1.5h-13A1.5 1.5 0 012 14.5V5.5z" />
    </svg>
  ),
  doc: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M5 2h7l4 4v11a1 1 0 01-1 1H5a1 1 0 01-1-1V3a1 1 0 011-1z" />
      <path d="M12 2v4h4" />
    </svg>
  ),
  card: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="4" width="16" height="12" rx="2" />
      <path d="M2 8h16" />
    </svg>
  ),
  clock: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="10" cy="10" r="7.5" />
      <path d="M10 5.5V10l3 3" strokeLinecap="round" />
    </svg>
  ),
  invoice: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M5 2h10a1 1 0 011 1v14l-2.5-1.5L11 17l-2.5-1.5L6 17l-2.5-1.5L4 17V3a1 1 0 011-1z" />
      <path d="M7 6h6M7 9h4" strokeLinecap="round" />
    </svg>
  ),
  zap: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M11 2L4 11h5l-1 7 7-9h-5l1-7z" strokeLinejoin="round" />
    </svg>
  ),
  team: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="14" height="14" rx="2" />
      <path d="M7 3v14M3 10h14" />
    </svg>
  ),
};

export default function LaunchpadTab() {
  const completedCount = checklistItems.filter((item) => item.completed).length;
  const totalCount = checklistItems.length;
  const percent = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="wrapper-full-width pa20 pl0">
      <div className="onboarding-section">
        <div className="onboarding-title">Welcome! Let&apos;s get you set up.</div>
        <div className="onboarding-subtitle">Complete these steps to get the most out of your account.</div>

        <div className="onboarding-progress">
          <div className="onboarding-progress-text">{completedCount} of {totalCount} completed</div>
          <div className="onboarding-progress-percent">{percent}%</div>
        </div>
        <div className="onboarding-progress-bar">
          <div className="onboarding-progress-bar-fill" style={{ width: `${percent}%` }}></div>
        </div>

        {checklistItems.map((item, i) => (
          <div className="checklist-item" key={i}>
            <div className={`checklist-icon ${item.completed ? "completed" : "pending"}`}>
              {item.completed && (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="white" strokeWidth="2">
                  <path d="M2 7l3.5 3.5L12 3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
            <div className="checklist-content">
              <div className={`checklist-item-title ${item.completed ? "completed" : ""}`}>{item.title}</div>
              <div className="checklist-item-description">{item.description}</div>
            </div>
            <div className="checklist-item-icon-right">
              {iconMap[item.icon]}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
