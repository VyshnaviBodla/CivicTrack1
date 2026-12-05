import React, { useState } from "react";

import {
  Routes,
  Route,
  Link,
  Navigate,
  useNavigate
} from "react-router-dom";

import {
  Leaf,
  FileText,
  Search,
  ClipboardList,
  CheckCircle,
  Clock,
  AlertTriangle,
  MapPin,
  LogOut,
  Menu,
  X,
  Trash2,
  Droplets,
  Lightbulb,
  Construction,
  Camera,
  Building2,
  User,
  ArrowRight
} from "lucide-react";

import {
  getComplaints,
  addComplaint,
  updateComplaint
} from "./services/complaintService";

// ======================================
// AUTHENTICATION
// ======================================

const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem("civictrack_user")) || null;
  } catch {
    return null;
  }
};

const departments = [
  "Roads Department",
  "Sanitation Department",
  "Water Supply Department",
  "Electricity Department",
  "Parks and Public Spaces Department",
  "General Civic Services"
];

const statuses = [
  "Pending",
  "Under Review",
  "Assigned",
  "In Progress",
  "Resolved",
  "Rejected"
];

// ======================================
// PROTECTED ROUTE
// ======================================

function ProtectedRoute({ children, role }) {
  const user = getUser();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== role) {
    return (
      <Navigate
        to={user.role === "admin" ? "/admin" : "/dashboard"}
        replace
      />
    );
  }

  return children;
}

// ======================================
// NAVBAR
// ======================================

function Navbar() {
  const user = getUser();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const logout = () => {
    localStorage.removeItem("civictrack_user");
    setOpen(false);
    navigate("/login");
  };

  return (
    <nav className="navbar">

      <Link to="/" className="brand">
        <Leaf size={30} color="#ffe000" />
        CivicTrack
      </Link>

      <button
        className="mobile-menu"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
      >
        {open ? <X /> : <Menu />}
      </button>

      <div className={"nav-links " + (open ? "show" : "")}>

        <Link to="/" onClick={() => setOpen(false)}>
          Home
        </Link>

        <Link to="/about" onClick={() => setOpen(false)}>
          About
        </Link>

        {user?.role === "citizen" && (
          <>
            <Link to="/dashboard" onClick={() => setOpen(false)}>
              Dashboard
            </Link>

            <Link to="/report" onClick={() => setOpen(false)}>
              Report Issue
            </Link>

            <Link to="/track" onClick={() => setOpen(false)}>
              Track Complaint
            </Link>
          </>
        )}

        {user?.role === "admin" && (
          <Link to="/admin" onClick={() => setOpen(false)}>
            Admin Dashboard
          </Link>
        )}

        {!user ? (
          <Link to="/login" className="nav-login">
            Login
          </Link>
        ) : (
          <button className="logout-btn" onClick={logout}>
            <LogOut size={17} />
            Logout
          </button>
        )}

      </div>
    </nav>
  );
}

// ======================================
// HOME PAGE
// ======================================

function Home() {
  return (
    <>
      <section className="hero">

        <div className="hero-content">

          <span className="tag">
            Smart City. Better Tomorrow.
          </span>

          <h1>
            Fix Your City,
            <br />
            <span>One Click</span> at a Time.
          </h1>

          <p>
            Report civic issues like potholes, garbage,
            broken lights and help build a cleaner,
            safer and smarter city.
          </p>

          <div className="hero-buttons">

            <Link to="/login" className="btn-yellow">
              Report an Issue
              <ArrowRight />
            </Link>

            <Link to="/login" className="btn-outline">
              <Search size={18} />
              Track Complaint
            </Link>

          </div>

          <div className="hero-stats">

            <div>
              <h2>50K+</h2>
              <p>Issues Reported</p>
            </div>

            <div>
              <h2>4.8/5</h2>
              <p>Citizen Rating</p>
            </div>

            <div>
              <h2>24h</h2>
              <p>Avg Response</p>
            </div>

          </div>

        </div>
      </section>

      <section className="public-stats">

        <div className="stat-card">
          <AlertTriangle color="#1685e8" />
          <h2>248</h2>
          <p>Total Issues</p>
        </div>

        <div className="stat-card">
          <CheckCircle color="#078a53" />
          <h2>182</h2>
          <p>Resolved</p>
        </div>

        <div className="stat-card">
          <Clock color="#ed9c00" />
          <h2>48</h2>
          <p>In Progress</p>
        </div>

        <div className="stat-card">
          <ClipboardList color="#8146d8" />
          <h2>18</h2>
          <p>Pending</p>
        </div>

      </section>

      <section className="content-section">

        <h2>Browse by Category</h2>

        <div className="category-grid">

          <Category
            icon={<Construction />}
            title="Roads"
          />

          <Category
            icon={<Trash2 />}
            title="Garbage"
          />

          <Category
            icon={<Droplets />}
            title="Water"
          />

          <Category
            icon={<Lightbulb />}
            title="Streetlights"
          />

          <Category
            icon={<Building2 />}
            title="Others"
          />

        </div>

      </section>

      <section className="content-section map-section">

        <h2>
          <MapPin />
          Live Issues Map
        </h2>

        <p>
          Explore reported civic issues across your city.
        </p>

        <div className="map-placeholder">

          <MapPin size={45} />

          <h3>Hyderabad Civic Issues Map</h3>

          <p>
            Map integration can be connected using
            Leaflet and OpenStreetMap.
          </p>

        </div>

      </section>

      <Footer />
    </>
  );
}

// ======================================
// CATEGORY COMPONENT
// ======================================

function Category({ icon, title }) {
  return (
    <div className="category-card">
      {icon}
      <h3>{title}</h3>
    </div>
  );
}

// ======================================
// FOOTER
// ======================================

function Footer() {
  return (
    <footer>

      <h2>
        <Leaf color="#ffe000" />
        CivicTrack
      </h2>

      <p>Together for a Better City.</p>

      <p>© 2026 CivicTrack. All rights reserved.</p>

    </footer>
  );
}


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

