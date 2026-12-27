
import React from "react";

const phone = "919630859304";

const services = [
  "2D House Planning",
  "3D Exterior Visualization",
  "Interior Design",
  "Modern Front Elevation",
  "Electrical & Plumbing Layout",
  "Construction With Material"
];

const projects = [
  ["Modern Villa", "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900"],
  ["Luxury Interior", "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900"],
  ["Modern Residence", "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=900"],
  ["Premium Living", "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900"],
  ["House Design", "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900"],
  ["Luxury Exterior", "https://images.unsplash.com/photo-1600594158919-1a7f6c3f1c5a?w=900"]
];

function App() {
  const whatsapp = (message) =>
    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <div>
      <header className="navbar">
        <div className="logo">AK <span>INFRA PROJECTS</span></div>
        <nav>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="gold">DESIGN • PLAN • BUILD</p>
          <h1>Design Beyond<br/><span>Limits.</span></h1>
          <p>
            Transforming ideas into beautiful spaces.
            Premium 2D Planning, 3D Visualization,
            Interior and Exterior Solutions.
          </p>
          <a className="btn" href="#contact">START YOUR PROJECT ↗</a>
        </div>
      </section>

      <section className="section" id="about">
        <p className="gold">ABOUT OUR STUDIO</p>
        <h2>We Create <span>Extraordinary Spaces</span></h2>
        <p>
          AK Infra Projects delivers modern planning,
          architectural design services, interior concepts,
          exterior visualization and construction solutions.
        </p>
      </section>

      <section className="section" id="services">
        <p className="gold">WHAT WE DO</p>
        <h2>Our Services</h2>
        <div className="service-grid">
          {services.map((service, index) => (
            <div className="service" key={service}>
              <small>0{index + 1}</small>
              <h3>{service}</h3>
              <a href="#contact">Explore ↗</a>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="projects">
        <p className="gold">OUR PORTFOLIO</p>
        <h2>Selected Projects</h2>
        <div className="project-grid">
          {projects.map(([name, image]) => (
            <article className="project" key={name}>
              <img src={image} alt={name}/>
              <h3>{name}</h3>
            </article>
          ))}
        </div>
        <p className="note">
          Illustrative sample images. Replace with verified
          AK Infra project photographs before publishing.
        </p>
      </section>

      <section className="section contact" id="contact">
        <p className="gold">LET'S WORK TOGETHER</p>
        <h2>Build Your Dream With AK Infra</h2>
        <p>Contact us for your next project.</p>

        <a className="btn"
          href={whatsapp("Hello AK Infra Projects, I want to discuss a project.")}>
          CHAT ON WHATSAPP
        </a>
        <p>Call: +91 96308 59304</p>
      </section>

      <footer>
        <h2>AK <span>INFRA PROJECTS</span></h2>
        <p>Design Beyond Limits.</p>
        <p>© {new Date().getFullYear()} AK Infra Projects</p>
      </footer>

      <a className="whatsapp"
        href={whatsapp("Hello AK Infra Projects")}>
        WhatsApp
      </a>
    </div>
  );
}

export default App;
