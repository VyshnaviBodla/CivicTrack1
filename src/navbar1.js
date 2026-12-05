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
