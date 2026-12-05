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
// NAVIGATION

function Navbar() {
  const user = getUser();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const logout = () => {
    localStorage.removeItem("civictrack_user");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <Leaf /> CivicTrack
      </Link>

      <button
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        {user ? (
          <>
            <Link to={user.role === "admin" ? "/admin" : "/dashboard"}>
              Dashboard
            </Link>

            <span>{user.name}</span>

            <button onClick={logout}>
              <LogOut size={16} /> Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/">Home</Link>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

