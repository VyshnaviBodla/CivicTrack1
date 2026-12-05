// ======================================
// TRACK COMPLAINT
// ======================================

function TrackComplaint() {
  const [id, setId] = useState("");
  const [complaint, setComplaint] = useState(null);

  const search = (e) => {
    e.preventDefault();

    const found = getComplaints().find(
      c =>
        String(c.id).toLowerCase() ===
        id.trim().toLowerCase()
    );

    setComplaint(found || null);

    if (!found) {
      alert("Complaint not found.");
    }
  };

  return (
    <DashboardLayout title="Track Your Complaint">

      <form className="search-form" onSubmit={search}>

        <input
          value={id}
          onChange={(e) => setId(e.target.value)}
          placeholder="Enter Complaint ID"
          required
        />

        <button className="primary-btn" type="submit">
          Track
        </button>

      </form>

      {complaint && (

        <div className="panel">

          <h2>Complaint ID: {complaint.id}</h2>

          <p>
            <b>Category:</b> {complaint.category}
          </p>

          <p>
            <b>Description:</b> {complaint.description}
          </p>

          <p>
            <b>Location:</b> {complaint.location}
          </p>

          <p>
            <b>Department:</b> {complaint.department || "Not Assigned"}
          </p>

          <p>
            <b>Officer:</b> {complaint.officer || "Not Assigned"}
          </p>

          <p>
            <b>Status:</b>{" "}
            <span className="status">
              {complaint.status}
            </span>
          </p>

          <p>
            <b>Admin Remarks:</b>{" "}
            {complaint.adminRemarks || "No remarks yet"}
          </p>

          <p>
            <b>Resolution:</b>{" "}
            {complaint.resolutionNotes || "Not yet resolved"}
          </p>

          {complaint.photo && (
            <>
              <h3>Reported Photograph</h3>

              <img
                className="preview-image"
                src={complaint.photo}
                alt="Reported issue"
              />
            </>
          )}

          {complaint.resolutionPhoto && (
            <>
              <h3>Resolution Photograph</h3>

              <img
                className="preview-image"
                src={complaint.resolutionPhoto}
                alt="Resolution evidence"
              />
            </>
          )}

          <h3>Complaint History</h3>

          {(complaint.history || []).map((h, i) => (
            <div className="history-item" key={i}>

              <strong>
                {h.previousStatus} → {h.newStatus}
              </strong>

              <p>{h.date}</p>

              <p>{h.remarks}</p>

              <small>
                Responsible: {h.officer}
              </small>

            </div>
          ))}

        </div>

      )}

    </DashboardLayout>
  );
}
