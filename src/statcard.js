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
