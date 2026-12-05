// ======================================
// CITIZEN DASHBOARD
// ======================================

function CitizenDashboard() {
  const user = getUser();

  const complaints = getComplaints().filter(
    (c) => c.citizenEmail === user.email
  );

  return (
    <DashboardLayout title="Citizen Dashboard">

      <h2>Welcome, {user.name}!</h2>

      <p>
        Track your issues and help build a better city.
      </p>

      <div className="stats-grid">

        <Stat
          title="Total Complaints"
          value={complaints.length}
          icon={<FileText />}
        />

        <Stat
          title="Pending"
          value={complaints.filter(
            c => c.status === "Pending"
          ).length}
          icon={<Clock />}
        />

        <Stat
          title="In Progress"
          value={complaints.filter(
            c => c.status === "In Progress"
          ).length}
          icon={<AlertTriangle />}
        />

        <Stat
          title="Resolved"
          value={complaints.filter(
            c => c.status === "Resolved"
          ).length}
          icon={<CheckCircle />}
        />

      </div>

      <div className="panel">

        <div className="panel-heading">

          <h2>My Complaints</h2>

          <Link to="/report" className="primary-btn small">
            + Report Issue
          </Link>

        </div>

        <ComplaintTable complaints={complaints} />

      </div>

    </DashboardLayout>
  );
}

// ======================================
// STAT CARD
// ======================================

function Stat({ title, value, icon }) {
  return (
    <div className="stat-card">

      {icon}

      <h2>{value}</h2>

      <p>{title}</p>

    </div>
  );
}

// ======================================
// DASHBOARD LAYOUT
// ======================================

function DashboardLayout({ title, children }) {
  return (
    <main className="dashboard">

      <div className="dashboard-heading">
        <h1>{title}</h1>
      </div>

      {children}

    </main>
  );
}
