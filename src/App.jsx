import "./App.css";

function App() {
  const skills = [
    "Python",
    "Django",
    "Django REST Framework",
    "PostgreSQL",
    "Django ORM",
    "REST API",
    "JWT Authentication",
    "HTML5",
    "CSS3",
    "Bootstrap",
    "JavaScript",
    "React.js (Basics)",
    "Flask",
    "AWS S3",
    "CloudFront",
    "Swagger",
    "Postman",
    "Git",
    "GitHub",
  ];

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark fixed-top portfolio-nav">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#home">
            Sahala<span>.</span>
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <div className="navbar-nav ms-auto">
              <a className="nav-link" href="#about">About</a>
              <a className="nav-link" href="#skills">Skills</a>
              <a className="nav-link" href="#experience">Experience</a>
              <a className="nav-link" href="#projects">Projects</a>
              <a className="nav-link" href="#contact">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section id="home" className="hero">
        <div className="container">
          <div className="row align-items-center min-vh-100">

            <div className="col-lg-8">
              <p className="hero-small">HELLO, I'M</p>

              <h1>
                Sahala V
              </h1>

              <h2>
                Python <span>Full Stack Developer</span>
              </h2>

              <p className="hero-description">
                I build web applications and REST APIs using Python,
                Django, Django REST Framework and PostgreSQL.
              </p>

              <div className="hero-buttons">
                <a href="#projects" className="btn btn-primary-custom">
                  View Projects
                </a>

                <a
                  href="/Sahala_V_Resume.pdf"
                  target="_blank"
                  className="btn btn-outline-custom"
                >
                  Download Resume
                </a>
              </div>

              <div className="social-links">
                <a
                  href="https://github.com/sahalav"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>

                <a
                  href="#contact"
                >
                  Contact Me →
                </a>
              </div>
            </div>

            <div className="col-lg-4 text-center">
              <div className="developer-card">
                <div className="code-icon">&lt;/&gt;</div>

                <h4>Backend Developer</h4>

                <p>
                  Django • DRF • PostgreSQL
                </p>

                <div className="status">
                  <span></span> Currently Interning
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section">
        <div className="container">

          <div className="section-heading">
            <p>ABOUT ME</p>
            <h2>Building practical backend solutions</h2>
          </div>

          <div className="row">
            <div className="col-lg-8">

              <p className="about-text">
                I am a Python Full Stack Developer with hands-on
                experience in Django, Django REST Framework,
                PostgreSQL and REST APIs.
              </p>

              <p className="about-text">
                Currently, I am working as a Python Django Backend
                Developer Intern at <strong>Zecser Business LLP</strong>,
                where I contribute to the ZecPath hiring platform.
              </p>

              <p className="about-text">
                My work includes authentication, candidate and employer
                workflows, ATS-related functionality, REST APIs,
                database integration and API documentation.
              </p>

            </div>

            <div className="col-lg-4">
              <div className="about-box">
                <div>
                  <strong>Location</strong>
                  <span>Bangalore, India</span>
                </div>

                <div>
                  <strong>Role</strong>
                  <span>Python Full Stack Developer</span>
                </div>

                <div>
                  <strong>Internship</strong>
                  <span>April 2026 – Present</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="section skills-section">
        <div className="container">

          <div className="section-heading">
            <p>TECHNICAL SKILLS</p>
            <h2>Technologies I work with</h2>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill}>
                {skill}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="section">
        <div className="container">

          <div className="section-heading">
            <p>EXPERIENCE</p>
            <h2>Professional Experience</h2>
          </div>

          <div className="experience-card">

            <div className="experience-top">
              <div>
                <h3>Python Django Backend Developer Intern</h3>
                <h4>Zecser Business LLP</h4>
              </div>

              <span className="date">
                April 2026 – Present
              </span>
            </div>

            <p>
              Working on ZecPath, an AI-powered hiring platform,
              with a focus on backend development and API implementation.
            </p>

            <ul>
              <li>Developing REST APIs using Django REST Framework.</li>
              <li>Working with PostgreSQL and Django ORM.</li>
              <li>Implementing JWT authentication and authorization.</li>
              <li>Working on candidate and employer workflows.</li>
              <li>Contributing to ATS and recruitment workflows.</li>
              <li>Testing APIs using Swagger and Postman.</li>
              <li>Working with Git and GitHub for version control.</li>
            </ul>

          </div>

        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section projects-section">
        <div className="container">

          <div className="section-heading">
            <p>PROJECTS</p>
            <h2>Featured Work</h2>
          </div>

          <div className="row g-4">

            {/* ZecPath */}
            <div className="col-lg-6">
              <div className="project-card featured-project">

                <div className="project-number">01</div>

                <div className="project-content">
                  <span className="project-label">
                    INTERNSHIP PROJECT
                  </span>

                  <h3>ZecPath</h3>

                  <p>
                    AI-powered hiring platform designed to streamline
                    recruitment workflows, candidate management,
                    ATS functionality, interview scheduling and
                    hiring automation.
                  </p>

                  <div className="project-tech">
                    <span>Django</span>
                    <span>DRF</span>
                    <span>PostgreSQL</span>
                    <span>JWT</span>
                    <span>AWS S3</span>
                    <span>Swagger</span>
                  </div>

                  <a
                    href="https://github.com/sahalav/zecpath"
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    View on GitHub ↗
                  </a>
                </div>

              </div>
            </div>

            {/* Yummy Kids */}
            <div className="col-lg-6">
              <div className="project-card">

                <div className="project-number">02</div>

                <div className="project-content">
                  <span className="project-label">
                    DJANGO PROJECT
                  </span>

                  <h3>Yummy Kids</h3>

                  <p>
                    A Django-based baby food platform with product
                    management, categories, browsing and shopping
                    functionality.
                  </p>

                  <div className="project-tech">
                    <span>Python</span>
                    <span>Django</span>
                    <span>PostgreSQL</span>
                    <span>Bootstrap</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Blooming */}
            <div className="col-lg-6">
              <div className="project-card">

                <div className="project-number">03</div>

                <div className="project-content">
                  <span className="project-label">
                    WEB PROJECT
                  </span>

                  <h3>Blooming</h3>

                  <p>
                    Responsive flower shop website with product
                    categories and a user-friendly interface.
                  </p>

                  <div className="project-tech">
                    <span>HTML</span>
                    <span>CSS</span>
                    <span>JavaScript</span>
                    <span>Bootstrap</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Little Dine */}
            <div className="col-lg-6">
              <div className="project-card">

                <div className="project-number">04</div>

                <div className="project-content">
                  <span className="project-label">
                    WEB PROJECT
                  </span>

                  <h3>Little Dine</h3>

                  <p>
                    Responsive healthy food website designed with
                    a clean and simple user interface.
                  </p>

                  <div className="project-tech">
                    <span>HTML</span>
                    <span>CSS</span>
                    <span>Bootstrap</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="contact-section">
        <div className="container text-center">

          <p className="hero-small">GET IN TOUCH</p>

          <h2>Let's build something together.</h2>

          <p>
            I am open to Python, Django and Full Stack Developer
            opportunities.
          </p>

          <a
            href="mailto:your-email@example.com"
            className="btn btn-primary-custom"
          >
            Email Me
          </a>

          <div className="contact-links">
            <a
              href="https://github.com/sahalav"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <a href="#">
              LinkedIn
            </a>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>
          © 2026 Sahala V. Built with React.
        </p>
      </footer>
    </>
  );
}

export default App;