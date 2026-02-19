"use client";

const tasks = [
  { name: "Finalize website redesign mockups", project: "Brand Campaign", priority: "High", due: "Today", overdue: false },
  { name: "Review contract for SmartWave Inc.", project: "SmartWave Inc.", priority: "High", due: "Today", overdue: false },
  { name: "Update project timeline", project: "Interior Furniture", priority: "Medium", due: "Tomorrow", overdue: false },
  { name: "Send weekly progress report", project: "Allocation Demo", priority: "Medium", due: "Tomorrow", overdue: false },
  { name: "Prepare Q1 financial summary", project: "Internal", priority: "Low", due: "Feb 20", overdue: false },
  { name: "Client onboarding call preparation", project: "New Client", priority: "Medium", due: "Feb 21", overdue: false },
  { name: "Cut-Down Variants design review", project: "Brand Campaign", priority: "High", due: "Overdue", overdue: true },
  { name: "Invoice follow-up with client", project: "Sample Project", priority: "Low", due: "Overdue", overdue: true },
  { name: "Update branding guidelines", project: "Brand Refresh", priority: "Medium", due: "Overdue", overdue: true },
];

const recentProjects = [
  { name: "Brand Campaign", client: "Acme Corp" },
  { name: "SmartWave Inc.", client: "SmartWave Inc." },
  { name: "Interior Furniture", client: "HomeStyle Ltd" },
  { name: "Allocation Demo", client: "Internal" },
  { name: "Brand Refresh", client: "Vertex Media" },
  { name: "Sample Project", client: "Demo Client" },
  { name: "New Client", client: "Onboarding" },
];

export default function MyWorkTab() {
  return (
    <div className="wrapper-full-width pa20 pl0">
      {/* Stat Cards */}
      <div className="stat-cards-grid mb20">
        <div className="stat-card">
          <div className="stat-card-header">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="8" cy="8" r="6" />
              <path d="M8 4v4l2.5 2.5" strokeLinecap="round" />
            </svg>
            Tracked Last Week
          </div>
          <div className="stat-card-value">32h 15m</div>
        </div>

        <div className="stat-card highlighted">
          <div className="stat-card-header">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="var(--color-primary)" strokeWidth="1.5">
              <circle cx="8" cy="8" r="6" />
              <path d="M8 4v4l2.5 2.5" strokeLinecap="round" />
            </svg>
            Tracked This Week
          </div>
          <div className="stat-card-value">9h 11m</div>
        </div>

        <div className="stat-card warning">
          <div className="stat-card-header">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#f0a030" strokeWidth="1.5">
              <path d="M8 2l6 11H2L8 2z" strokeLinejoin="round" />
              <line x1="8" y1="6" x2="8" y2="9" strokeLinecap="round" />
              <circle cx="8" cy="11" r="0.5" fill="#f0a030" stroke="none" />
            </svg>
            Overdue Tasks
          </div>
          <div className="stat-card-value danger">3</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-header">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="var(--color-primary)" strokeWidth="1.5">
              <circle cx="8" cy="8" r="6" />
              <path d="M5 8l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Completed This Week
          </div>
          <div className="stat-card-value">12</div>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="my-work-layout">
        {/* Tasks Table */}
        <div className="my-work-tasks-section">
          <div className="section-header-with-link">
            <h3>My Tasks</h3>
            <a className="view-all-link">
              View all
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 2l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          <table className="tasks-table">
            <thead>
              <tr>
                <th>Task</th>
                <th>Project</th>
                <th>Priority</th>
                <th>Due</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task, i) => (
                <tr key={i}>
                  <td>
                    <div className="task-name">
                      <div className="task-checkbox"></div>
                      {task.name}
                    </div>
                  </td>
                  <td style={{ color: "var(--text-muted)" }}>{task.project}</td>
                  <td>
                    <span className={`priority-badge ${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>
                  </td>
                  <td>
                    <span className={`due-date ${task.overdue ? "overdue" : ""}`}>
                      {task.due}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Recent Projects */}
        <div className="my-work-sidebar">
          <div className="section-header-with-link">
            <h3>Recent Projects</h3>
            <a className="view-all-link">
              View all
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 2l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          {recentProjects.map((project, i) => (
            <div className="recent-project-item" key={i}>
              <div className="recent-project-name">{project.name}</div>
              <div className="recent-project-client">{project.client}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
