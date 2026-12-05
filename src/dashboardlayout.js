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
