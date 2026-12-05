// ======================================
// COMPLAINT TABLE
// ======================================

function ComplaintTable({ complaints }) {
  if (!complaints || complaints.length === 0) {
    return (
      <p className="empty">
        No complaints found. Report your first issue!
      </p>
    );
  }

  return (
    <div className="table-wrap">

      <table>

        <thead>
          <tr>
            <th>ID</th>
            <th>Category</th>
            <th>Location</th>
            <th>Department</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>

          {complaints.map((c) => (
            <tr key={c.id}>

              <td>{c.id}</td>

              <td>{c.category}</td>

              <td>{c.location}</td>

              <td>{c.department || "Not Assigned"}</td>

              <td>
                <span className="status">
                  {c.status}
                </span>
              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}
