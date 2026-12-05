// ======================================
// ADMIN DASHBOARD
// ======================================

function AdminDashboard() {
  const [complaints, setComplaints] = useState(getComplaints());
  const [selected, setSelected] = useState(null);

  const refresh = () => {
    setComplaints(getComplaints());
  };

  const count = (status) => {
    return complaints.filter(
      c => c.status === status
    ).length;
  };

  return (
    <DashboardLayout title="Administrator Dashboard">

      <p>
        Manage and resolve citizen complaints across the city.
      </p>

      <div className="stats-grid">

        <Stat
          title="Total Complaints"
          value={complaints.length}
          icon={<FileText />}
        />

        <Stat
          title="Pending"
          value={count("Pending")}
          icon={<Clock />}
        />

        <Stat
          title="In Progress"
          value={count("In Progress")}
          icon={<AlertTriangle />}
        />

        <Stat
          title="Resolved"
          value={count("Resolved")}
          icon={<CheckCircle />}
        />

        <Stat
          title="High Priority"
          value={complaints.filter(
            c => ["High", "Critical"].includes(c.priority)
          ).length}
          icon={<AlertTriangle />}
        />

      </div>

      <div className="panel">

        <div className="panel-heading">

          <h2>Complaint Management</h2>

          <button
            className="secondary-btn"
            onClick={refresh}
            type="button"
          >
            Refresh
          </button>

        </div>

        <ComplaintTable complaints={complaints} />

        <div className="admin-list">

          {complaints.map((c) => (

            <button
              key={c.id}
              type="button"
              className={
                "complaint-row " +
                (selected?.id === c.id ? "active" : "")
              }
              onClick={() => setSelected(c)}
            >

              <div>

                <strong>
                  {c.id} – {c.category}
                </strong>

                <p>
                  {c.citizenName} • {c.location}
                </p>

              </div>

              <span className="status">
                {c.status}
              </span>

            </button>

          ))}

        </div>

      </div>

      {selected && (

        <AdminComplaintEditor
          key={selected.id}
          complaint={selected}
          onSave={() => {
            refresh();
            setSelected(null);
          }}
        />

      )}

    </DashboardLayout>
  );
}
