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
