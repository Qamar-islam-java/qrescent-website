import ContactForm from "./ContactForm";
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';
const services = [
  ['⌘', 'Custom Software Development', 'Tailored solutions designed around your business needs.'],
  ['▤', 'Enterprise Applications', 'Scalable systems that simplify complex workflows.'],
  ['▣', 'Web Application Development', 'Responsive, reliable web experiences.'],
  ['▯', 'Mobile Application Development', 'Mobile-first tools for teams and customers.'],
  ['☁', 'Cloud-Based Solutions', 'Flexible deployment and scalable architecture.']
];
const features = ['Patient registration and records', 'Appointment management', 'Receptionist, nurse and doctor workflows', 'Role-based administration', 'Staff mobile application', 'Multi-tenant architecture'];
function App() {
  const [menu, setMenu] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const go = (id) => { setMenu(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };
  const submit = (e) => { e.preventDefault(); setSubmitted(true); };
  return <>
    <header className="header"><div className="wrap headrow"><button className="brand" onClick={() => go('home')} aria-label="Go to homepage"><img src="/qrescent-logo.png" alt="Qrescent Software Solutions logo" /></button><button className="mobile-menu" aria-label="Toggle navigation" aria-expanded={menu} onClick={() => setMenu(!menu)}>☰</button><nav className={menu ? 'nav open' : 'nav'} aria-label="Main navigation">{[['Home', 'home'], ['About Us', 'about'], ['Services', 'services'], ['Products', 'products'], ['Contact Us', 'contact']].map(([label, id]) => <button key={id} onClick={() => go(id)}>{label}</button>)}<button className="btn gold small" onClick={() => go('contact')}>Request a Demo ↗</button></nav></div></header>
    <main>
      <section id="home" className="hero"><div className="hero-glow" /><div className="wrap hero-grid"><div className="hero-copy"><div className="eyebrow">QRESCENT SOFTWARE SOLUTIONS</div><h1>Innovative Software.<br /><span>Smarter Businesses.</span></h1><p>We develop modern, scalable, and reliable software solutions that help businesses streamline operations and improve efficiency.</p><div className="actions"><button className="btn gold" onClick={() => go('services')}>Our Services <b>→</b></button><button className="btn outline" onClick={() => go('products')}>Explore HMS</button></div></div><div className="device-area" aria-label="Illustrative HMS dashboard preview"><div className="screen"><div className="screen-side"><strong>◔ HMS</strong><span className="active">▦ Dashboard</span><span>♙ Patients</span><span>▢ Appointments</span><span>▤ Consultations</span><span>▥ Reports</span></div><div className="screen-main"><div className="screen-title">Hospital Management System</div><div className="metrics"><div>Appointments<strong>42</strong></div><div>Patients<strong>8,350</strong></div><div>Doctors<strong>18</strong></div></div><div className="chart"><span>Patient visits</span><div className="bars">{[32, 48, 39, 62, 56, 75, 65, 89, 96].map((v, i) => <i key={i} style={{ height: v + '%' }} />)}</div></div><div className="screen-footer">Dashboard preview · illustrative data</div></div></div><div className="phone"><div className="phone-top">◔ HMS</div><div className="phone-grid"><span>♙<small>Patients</small></span><span>▢<small>Visits</small></span><span>▤<small>Clinical</small></span><span>▥<small>Reports</small></span></div></div></div></div></section>
      <section id="about" className="section about"><div className="wrap narrow center"><div className="section-label">ABOUT QRESCENT</div><h2>Technology built around your goals</h2><p>Qrescent Software Solutions focuses on practical, thoughtfully engineered applications. From business platforms to specialized products, our goal is to make everyday work simpler, more connected, and more efficient.</p></div></section>
      <section id="services" className="section services"><div className="wrap"><div className="center"><div className="section-label">OUR EXPERTISE</div><h2>What We Do</h2><p>End-to-end software solutions tailored to your business needs.</p></div><div className="cards">{services.map(([icon, title, desc]) => <article className="card" key={title}><div className="icon">{icon}</div><h3>{title}</h3><p>{desc}</p></article>)}</div></div></section>
      <section id="products" className="section product"><div className="wrap product-grid"><div><div className="section-label">OUR FEATURED PRODUCT</div><h2>Hospital Management System <em>(HMS)</em></h2><p>A multi-tenant hospital management platform designed to simplify daily clinical and administrative workflows.</p><ul className="checklist">{features.map(f => <li key={f}>{f}</li>)}</ul><div className="actions"><button className="btn gold" onClick={() => go('hms-details')}>Explore HMS →</button><button className="btn light-outline" onClick={() => go('contact')}>Request a Demo</button><a className="btn light-outline" href="/Qrescent%20HMS%20End-User%20Guide.pdf" target="_blank" rel="noopener noreferrer">End-User Guide ↗</a></div></div><div className="product-art"><div className="art-badge">QRESCENT <span>HMS</span></div><div className="art-window"><div className="art-top">Hospital operations, connected</div><div className="art-tiles"><div>Patients <b>01</b></div><div>Appointments <b>02</b></div><div>Clinical workflows <b>03</b></div><div>Administration <b>04</b></div></div></div><div className="art-note">A connected experience for hospital teams</div></div></div></section>
      <section id="hms-details" className="section hms-detail"><div className="wrap narrow center"><div className="section-label">EXPLORE HMS</div><h2>Designed for hospital teams</h2><p>Support receptionists, nurses, doctors and administrators with role-specific workflows. Built with a modern microservices architecture and a dedicated staff mobile application.</p><div className="actions center-actions"><button className="btn gold" onClick={() => go('contact')}>Discuss an HMS Demo →</button><a className="btn outline" href="/Qrescent%20HMS%20End-User%20Guide.pdf" target="_blank" rel="noopener noreferrer">Open End-User Guide ↗</a></div></div></section>
      <section id="contact" className="section contact"><div className="wrap contact-grid"><div><div className="section-label">GET IN TOUCH</div><h2>Let's build something useful.</h2><p>Interested in HMS or a custom software solution? Tell us what you have in mind.</p>
        {/* <p className="contact-note">This starter site does not yet have a connected contact service. The form below is a visual prototype; submissions are not sent or stored.</p> */}
      </div>

        {/* <form onSubmit={submit}>
  <label>Name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your name"/></label>
  <label>Email<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/>
  </label>
  <label>Message<textarea required rows="4" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Tell us about your project"/>
    </label><button className="btn gold" type="submit">Preview Request →</button>
    {submitted&&<p role="status" className="form-note">Form preview complete. No message was sent. Connect a form service before publishing.</p>}
    </form> */}
        <ContactForm />
      </div></section>

    </main><footer><div className="wrap footer-row"><img src="/qrescent-logo.png" alt="Qrescent Software Solutions" /><span>© {new Date().getFullYear()} Qrescent Software Solutions. All rights reserved.</span><button onClick={() => go('home')}>Back to top ↑</button></div></footer>
  </>;
}
createRoot(document.getElementById('root')).render(<App />);
