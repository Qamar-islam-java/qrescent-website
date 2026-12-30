import ContactForm from "./ContactForm";
import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const services = [
  ["⌘", "Custom Software Development", "Tailored solutions designed around your business needs."],
  ["▤", "Enterprise Applications", "Scalable systems that simplify complex workflows."],
  ["▣", "Web Application Development", "Responsive, reliable web experiences."],
  ["▯", "Mobile Application Development", "Mobile-first tools for teams and customers."],
  ["☁", "Cloud-Based Solutions", "Flexible deployment and scalable architecture."]
];

const features = [
  "Patient registration and records",
  "Appointment management",
  "Receptionist, nurse and doctor workflows",
  "Role-based administration",
  "Staff mobile application",
  "Multi-tenant architecture"
];

const hmsSlides = [
  {
    image: "/images/hms/1.jpg",
    title: "HMS Web Application",
    description: "Secure access to the Hospital Management System."
  },
  {
    image: "/images/hms/2.jpg",
    title: "Web & Mobile Experience",
    description: "Connected hospital management across devices."
  },
  {
    image: "/images/hms/3.jpg",
    title: "HMS Staff Mobile App",
    description: "Dedicated mobile access for hospital staff."
  },
  {
    image: "/images/hms/33.jpg",
    title: "HMS Web Application",
    description: "Secure access to the Hospital Management System."
  },
  {
    image: "/images/hms/4.jpg",
    title: "Web & Mobile Experience",
    description: "Connected hospital management across devices."
  },
  {
    image: "/images/hms/44.jpg",
    title: "HMS Staff Mobile App",
    description: "Dedicated mobile access for hospital staff."
  },
  {
    image: "/images/hms/5.jpg",
    title: "HMS Web Application",
    description: "Secure access to the Hospital Management System."
  },
  {
    image: "/images/hms/66.jpg",
    title: "HMS Web & Mobile Experience",
    description: "Connected hospital management across devices."
  },
  {
    image: "/images/hms/6.jpg",
    title: "HMS Web & Mobile Experience",
    description: "Dedicated mobile access for hospital staff."
  },
  {
    image: "/images/hms/7.jpg",
    title: "HMS Web & Mobile Experience",
    description: "Secure access to the Hospital Management System."
  },
  {
    image: "/images/hms/77.jpg",
    title: "HMS Web & Mobile Experience",
    description: "Connected hospital management across devices."
  },
  {
    image: "/images/hms/8.jpg",
    title: "HMS Web & Mobile PatientToken Experience",
    description: "Dedicated mobile access for hospital staff."
  },
  {
    image: "/images/hms/88.jpg",
    title: "HMS Web & Mobile Experience",
    description: "Secure access to the Hospital Management System."
  },
  {
    image: "/images/hms/10.jpg",
    title: "HMS Web & Mobile Experience",
    description: "Connected hospital management across devices."
  },
  {
    image: "/images/hms/9.jpg",
    title: "HMS Web & Mobile Experience",
    description: "Dedicated mobile access for hospital staff."
  },
  {
    image: "/images/hms/99.jpg",
    title: "HMS Web Dignosis Report Experience",
    description: "Dedicated mobile access for hospital staff."
  }
];

function App() {
  const [menu, setMenu] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slidePaused, setSlidePaused] = useState(false);

  useEffect(() => {
    if (slidePaused) return;

    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % hmsSlides.length);
    }, 1500);

    return () => clearInterval(timer);
  }, [slidePaused]);

  const changeSlide = direction => {
    setCurrentSlide(prev =>
      (prev + direction + hmsSlides.length) % hmsSlides.length
    );
  };

  const go = id => {
    setMenu(false);
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth"
    });
  };

  return (
    <>
      <header className="header">
        <div className="wrap headrow">
          <button
            className="brand"
            onClick={() => go("home")}
            aria-label="Go to homepage"
          >
            <img
              src="/qrescent-logo.png"
              alt="Qrescent Software Solutions logo"
            />
          </button>

          <button
            className="mobile-menu"
            aria-label="Toggle navigation"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            ☰
          </button>

          <nav
            className={menu ? "nav open" : "nav"}
            aria-label="Main navigation"
          >
            {[
              ["Home", "home"],
              ["About Us", "about"],
              ["Services", "services"],
              ["Products", "products"],
              ["Contact Us", "contact"]
            ].map(([label, id]) => (
              <button key={id} onClick={() => go(id)}>
                {label}
              </button>
            ))}

            <button
              className="btn gold small"
              onClick={() => go("contact")}
            >
              Request a Demo ↗
            </button>
          </nav>
        </div>
      </header>

      <main>
        {/* HOME */}
        <section id="home" className="hero">
          <div className="hero-glow" />

          <div className="wrap hero-grid">
            <div className="hero-copy">
              <div className="eyebrow">
                QRESCENT SOFTWARE SOLUTIONS
              </div>

              <h1>
                Innovative Software.
                <br />
                <span>Smarter Businesses.</span>
              </h1>

              <p>
                We develop modern, scalable, and reliable software
                solutions that help businesses streamline operations
                and improve efficiency.
              </p>

              <div className="actions">
                <button
                  className="btn gold"
                  onClick={() => go("services")}
                >
                  Our Services <b>→</b>
                </button>

                <button
                  className="btn outline"
                  onClick={() => go("products")}
                >
                  Explore HMS
                </button>
              </div>
            </div>

            <div
              className="device-area"
              aria-label="Illustrative HMS dashboard preview"
            >
              <div className="screen">
                <div className="screen-side">
                  <strong>◔ HMS</strong>
                  <span className="active">▦ Dashboard</span>
                  <span>♙ Patients</span>
                  <span>▢ Appointments</span>
                  <span>▤ Consultations</span>
                  <span>▥ Reports</span>
                </div>

                <div className="screen-main">
                  <div className="screen-title">
                    Hospital Management System
                  </div>

                  <div className="metrics">
                    <div>
                      Appointments
                      <strong>42</strong>
                    </div>
                    <div>
                      Patients
                      <strong>8,350</strong>
                    </div>
                    <div>
                      Doctors
                      <strong>18</strong>
                    </div>
                  </div>

                  <div className="chart">
                    <span>Patient visits</span>
                    <div className="bars">
                      {[32, 48, 39, 62, 56, 75, 65, 89, 96].map(
                        (v, i) => (
                          <i
                            key={i}
                            style={{ height: v + "%" }}
                          />
                        )
                      )}
                    </div>
                  </div>

                  <div className="screen-footer">
                    Dashboard preview · illustrative data
                  </div>
                </div>
              </div>

              <div className="phone">
                <div className="phone-top">◔ HMS</div>

                <div className="phone-grid">
                  <span>
                    ♙<small>Patients</small>
                  </span>
                  <span>
                    ▢<small>Visits</small>
                  </span>
                  <span>
                    ▤<small>Clinical</small>
                  </span>
                  <span>
                    ▥<small>Reports</small>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section about">
          <div className="wrap narrow center">
            <div className="section-label">
              ABOUT QRESCENT
            </div>

            <h2>Technology built around your goals</h2>

            <p>
              Qrescent Software Solutions focuses on practical,
              thoughtfully engineered applications. From business
              platforms to specialized products, our goal is to make
              everyday work simpler, more connected, and more efficient.
            </p>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="section services">
          <div className="wrap">
            <div className="center">
              <div className="section-label">
                OUR EXPERTISE
              </div>

              <h2>What We Do</h2>

              <p>
                End-to-end software solutions tailored to your business needs.
              </p>
            </div>

            <div className="cards">
              {services.map(([icon, title, desc]) => (
                <article className="card" key={title}>
                  <div className="icon">{icon}</div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED HMS PRODUCT */}
        <section id="products" className="section product">
          <div className="wrap product-grid">
            <div>
              <div className="section-label">
                OUR FEATURED PRODUCT
              </div>

              <h2>
                Hospital Management System <em>(HMS)</em>
              </h2>

              <p>
                A multi-tenant hospital management platform designed
                to simplify daily clinical and administrative workflows.
              </p>

              <ul className="checklist">
                {features.map(feature => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>

              <div className="actions">
                <button
                  className="btn gold"
                  onClick={() => go("hms-details")}
                >
                  Explore HMS →
                </button>

                <button
                  className="btn light-outline"
                  onClick={() => go("contact")}
                >
                  Request a Demo
                </button>
              </div>
            </div>

            {/* HMS SLIDESHOW */}
            <div
              className="product-art hms-slideshow"
              onMouseEnter={() => setSlidePaused(true)}
              onMouseLeave={() => setSlidePaused(false)}
              onFocusCapture={() => setSlidePaused(true)}
              onBlurCapture={e => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                  setSlidePaused(false);
                }
              }}
            >
              <div className="art-badge">
                QRESCENT <span>HMS</span>
              </div>

              <div className="hms-slide-container">
                {hmsSlides.map((slide, index) => (
                  <img
                    key={slide.image}
                    src={slide.image}
                    alt={slide.title}
                    className={`hms-slide ${index === currentSlide ? "active" : ""
                      }`}
                    aria-hidden={index !== currentSlide}
                  />
                ))}
              </div>

              <div
                className="hms-slide-caption"
                aria-live="polite"
              >
                <strong>
                  {hmsSlides[currentSlide].title}
                </strong>

                <p>
                  {hmsSlides[currentSlide].description}
                </p>
              </div>

              <div className="hms-slide-controls">
                <button
                  type="button"
                  className="hms-arrow"
                  onClick={() => changeSlide(-1)}
                  aria-label="Previous screenshot"
                >
                  ❮
                </button>

                <div className="hms-slide-dots">
                  {hmsSlides.map((slide, index) => (
                    <button
                      type="button"
                      key={slide.image}
                      className={`hms-dot ${index === currentSlide ? "active" : ""
                        }`}
                      onClick={() => setCurrentSlide(index)}
                      aria-label={`Show ${slide.title}`}
                      aria-current={
                        index === currentSlide ? "true" : undefined
                      }
                    />
                  ))}
                </div>

                <button
                  type="button"
                  className="hms-arrow"
                  onClick={() => changeSlide(1)}
                  aria-label="Next screenshot"
                >
                  ❯
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* HMS DETAILS */}
        <section
          id="hms-details"
          className="section hms-detail"
        >
          <div className="wrap narrow center">
            <div className="section-label">
              EXPLORE HMS
            </div>

            <h2>Designed for hospital teams</h2>

            <p>
              Support receptionists, nurses, doctors and administrators
              with role-specific workflows. Built with a modern
              microservices architecture and a dedicated staff
              mobile application.
            </p>

            <button
              className="btn gold"
              onClick={() => go("contact")}
            >
              Discuss an HMS Demo →
            </button>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section contact">
          <div className="wrap contact-grid">
            <div>
              <div className="section-label">
                GET IN TOUCH
              </div>

              <h2>Let's build something useful.</h2>

              <p>
                Interested in HMS or a custom software solution?
                Tell us what you have in mind.
              </p>
            </div>

            <ContactForm />
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer>
        <div className="wrap footer-row">
          <img
            src="/qrescent-logo.png"
            alt="Qrescent Software Solutions"
          />

          <span>
            © {new Date().getFullYear()} Qrescent Software Solutions.
            All rights reserved.
          </span>

          <button onClick={() => go("home")}>
            Back to top ↑
          </button>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);