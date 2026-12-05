// ======================================
// LOGIN PAGE
// ======================================

function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("citizen");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      alert("Please enter email and password.");
      return;
    }

    const user = {
      name:
        role === "admin"
          ? "Administrator"
          : email.split("@")[0],
      email,
      role
    };

    localStorage.setItem(
      "civictrack_user",
      JSON.stringify(user)
    );

    navigate(
      role === "admin"
        ? "/admin"
        : "/dashboard"
    );
  };

  return (
    <div className="login-page">

      <div className="login-brand">

        <Leaf size={55} color="#ffe000" />

        <h1>CIVICTRACK</h1>

        <h2>Together for a Better City</h2>

        <p>Report • Track • Resolve</p>

      </div>

      <form className="login-form" onSubmit={login}>

        <h2>Welcome Back!</h2>

        <p>Sign in to continue</p>

        <div className="role-select">

          <button
            type="button"
            className={role === "citizen" ? "selected" : ""}
            onClick={() => setRole("citizen")}
          >
            <User size={17} />
            Citizen
          </button>

          <button
            type="button"
            className={role === "admin" ? "selected" : ""}
            onClick={() => setRole("admin")}
          >
            <Building2 size={17} />
            Administrator
          </button>

        </div>

        <label>Email Address</label>

        <input
          type="email"
          placeholder="Enter email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="primary-btn" type="submit">
          Login
          <ArrowRight size={18} />
        </button>

        <p className="demo-note">
          Demo login: enter any email and password.
          Role selection determines the demo dashboard.
        </p>

      </form>

    </div>
  );
}
