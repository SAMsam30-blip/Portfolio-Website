import { db } from './firebase';
import emailjs from '@emailjs/browser';
import React, { useState, useEffect } from 'react';
import './App.css';
import profilePic from './Profile picture.png'; 

// --- 1. FIREBASE IMPORTS ---
import { collection, addDoc, onSnapshot, query, orderBy, serverTimestamp } from "firebase/firestore";

function App() {
  // --- 2. STATES ---
  const [repos] = useState([
    { id: 1, name: "Viboy's Food Enterprise", description: "A collaborative web project focusing on UI/UX design and responsive layouts.", tech: ["PHP", "MySQL", "Bootstrap"], link: "#" },
    { id: 2, name: "Student Management Portal", description: "A secure dashboard for managing student records, attendance, and grades.", tech: ["React", "Node.js", "CSS3"], link: "#" },
    { id: 3, name: "Portfolio Prototype", description: "A high-fidelity personal portfolio featuring glassmorphism and smooth animations.", tech: ["JavaScript", "HTML5", "Animate.css"], link: "#" }
  ]);

  const [statusMessage, setStatusMessage] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [activeSection, setActiveSection] = useState('home');
  
  // New States for Firebase
  const [reviews, setReviews] = useState([]);
  const [reviewerName, setReviewerName] = useState("");
  const [reviewText, setReviewText] = useState("");

  // --- 3. EFFECTS ---
  
  // Real-time Firebase Listener
  useEffect(() => {
    const q = query(collection(db, "reviews"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setReviews(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, []);

  // Scroll Spy Logic
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const scrollPos = window.scrollY + 200;
      sections.forEach(id => {
        const element = document.getElementById(id);
        if (element && scrollPos >= element.offsetTop && scrollPos < element.offsetTop + element.offsetHeight) {
          setActiveSection(id);
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- 4. HANDLERS ---
  const handleInquirySubmit = (e) => {
    e.preventDefault();
    setStatusMessage("Sending to Samantha's Gmail...");
    const serviceID = 'service_yesxfll'; 
    const templateID = 'template_fxbj9zz';
    const publicKey = 'Sz6lmrauKi9emAEG6';

    emailjs.sendForm(serviceID, templateID, e.target, publicKey)
      .then(() => {
        setStatusMessage("Inquiry sent!");
        e.target.reset(); 
        setTimeout(() => setStatusMessage(''), 4000);
      })
      .catch(() => setStatusMessage("Oops! Try again."));
  };

  const handlePostReview = async (e) => {
    e.preventDefault();
    if (!reviewerName || !reviewText) return;

    try {
      await addDoc(collection(db, "reviews"), {
        name: reviewerName,
        text: reviewText,
        rating: rating,
        createdAt: serverTimestamp()
      });
      setReviewerName("");
      setReviewText("");
      setRating(5);
      setStatusMessage("Feedback posted successfully!");
      setTimeout(() => setStatusMessage(''), 3000);
    } catch (err) {
      console.error(err);
    }
  };

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="portfolio-wrapper">
      {/* NAVIGATION */}
      <nav className="glass-nav sticky-top">
        <div className="container d-flex justify-content-between align-items-center py-3">
          <h2 className="brand-logo text-pink fw-bold m-0">SAMANTHA</h2>
          
          <button className="menu-toggle d-lg-none" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <span className={`hamburger ${isMenuOpen ? 'open' : ''}`}></span>
          </button>

          <div className={`nav-links ${isMenuOpen ? 'mobile-show' : ''}`}>
            {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
              <a 
                key={item}
                href={`#${item}`} 
                onClick={() => { setActiveSection(item); closeMenu(); }} 
                className={`mx-2 text-decoration-none fw-bold ${activeSection === item ? 'active' : ''}`}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* SECTION 1: Home */}
      <header id="home" className="hero-section py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-7 text-start">
              <h1 className="display-3 fw-bold text-dark mb-2">Samantha B. Frondozo</h1>
              <p className="h4 text-pink fw-bold mb-4">Bachelor of Science in Information Technology</p>
              
              <div className="hero-bio mb-4">
                <p className="justify-text text-muted">
                I am currently pursuing my degree at <strong>Camarines Norte State College</strong> under the 
                <strong> Department of Computing and Multimedia Studies</strong>. My passion lies in 
                <strong> UI and UX design</strong>, where I focus on crafting user-centered, 
                visually engaging digital experiences that solve real-world problems.
                </p>
                <p className="justify-text text-muted">
                As I refine my technical and creative toolkit, I am committed to meeting the 
                evolving demands of the tech industry. Through dedication and adaptability, 
                I strive to grow into a competent professional capable of making a meaningful impact.
                </p>
                <p className="justify-text text-muted mb-4">
                Looking ahead, I intend to maintain a mindset of continuous growth—ensuring 
                that even as I establish my career, I remain a lifelong learner in this 
                ever-changing field.
                </p>
              </div>

              <a href="#contact" className="btn-glow text-decoration-none">Get In Touch</a>
            </div>
            
            <div className="col-lg-5 mt-5 mt-lg-0">
              <div className="photo-frame-container">
                <div className="outer-pink-border">
                  <div className="inner-photo-box">
                    <img src={profilePic} alt="Samantha Frondozo" className="formal-img" />
                    <div className="initials-badge">SF</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      
      {/* SECTION 2: About */}
      <section id="about" className="container py-5">
        <div className="glass-panel p-5">
          <div className="row g-5">
            {/* --- Column 1: Description --- */}
            <div className="col-lg-4">
              <h3 className="text-pink mb-4 fw-bold text-uppercase" style={{ letterSpacing: '2px' }}>About Me</h3>
              <p className="justify-text text-muted mb-4">
                Today, I carry that same drive into my IT studies, especially in <strong>UI/UX design and development</strong>, where I strive to craft interfaces that feel effortless yet impactful. For me, a great design is like a well-earned merit; it reflects hard work behind the scenes and delivers excellence on the surface.
              </p>
              
              <h5 className="h6 fw-bold mb-3">IT Areas of Interest:</h5>
              <div className="d-flex flex-wrap gap-2">
                <span className="badge-outline-pink">UI/UX Design</span>
                <span className="badge-outline-pink">Web Development</span>
                <span className="badge-outline-pink">Database Management</span>
              </div>
            </div>

            {/* --- Column 2: Academic Background --- */}
            <div className="col-lg-4">
              <div className="custom-card p-4 h-100 shadow-sm">
                <h4 className="h6 fw-bold mb-4">
                  <i className="bi bi-mortarboard me-2 text-pink"></i> Academic Background
                </h4>
                
                <div className="timeline-item pb-4">
                  <h5 className="h6 fw-bold mb-0">BS Information Technology</h5>
                  <p className="text-pink small mb-1">CNSC • 2nd Year</p>
                  <p className="text-muted smaller">
                    
                  </p>
                </div>

                <div className="timeline-item">
                  <h5 className="h6 fw-bold mb-0">Secondary Education Graduate</h5>
                  <p className="text-pink small mb-1">TVL- CSS Student at Batobalani National High School</p>
                  <p className="text-muted smaller">
                    Finished secondary education with a focus on academics and building discipline.
                  </p>
                </div>
              </div>
            </div>

            {/* --- Column 3: Experiences --- */}
            <div className="col-lg-4">
              <div className="custom-card p-4 h-100 shadow-sm">
                <h4 className="h6 fw-bold mb-4">
                  <i className="bi bi-award me-2 text-pink"></i> Experiences
                </h4>

                <div className="timeline-item pb-4">
                  <div className="d-flex justify-content-between align-items-center">
                    <h5 className="h6 fw-bold mb-0">Design Expo</h5>
                    <span className="text-muted smaller fw-bold">2025</span> 
                  </div>
                  <p className="text-pink small mb-1">HCI Innovation Showcase</p>
                  <p className="text-muted smaller">
                    Being part of the stage design committee and listening to presentations made me realize how creative CCMS students are and sparked my interest in innovation.
                  </p>
                </div>

                <div className="timeline-item pb-4">
                  <div className="d-flex justify-content-between align-items-center">
                    <h5 className="h6 fw-bold mb-0">Dynamic Website</h5>
                    <span className="text-muted smaller fw-bold">2024</span> 
                  </div>
                  <p className="text-pink small mb-1">My first time creating a website.</p>
                  <p className="text-muted smaller">
                    It was a group task for a local food business. It was overwhelming at first, but with teamwork and exploring resources, we finished it. It made me more interested in learning design and database systems.
                  </p>
                </div>

                <div className="timeline-item pb-4">
                  <div className="d-flex justify-content-between align-items-center">
                    <h5 className="h6 fw-bold mb-0">My First Hello World</h5>
                    <span className="text-muted smaller fw-bold">2024</span> 
                  </div>
                  <p className="text-pink small mb-1">My first task in Java Programming.</p>
                  <p className="text-muted smaller">
                    Made me realized that IT is not just about simple encoding. It made me doubt if I was meant for this field.
                  </p>
                </div>

                
              </div>
            </div>
          </div>
        </div>
      </section>

     
      {/* SECTION 3: Skills */}
<section id="skills" className="container py-5">
  <h3 className="text-pink mb-5 fw-bold text-center text-uppercase" style={{ letterSpacing: '3px' }}>Technical Skills</h3>
  <div className="row g-4">
    
    {/* Software & App Development */}
    <div className="col-lg-6">
      <div className="glass-panel p-4 h-100 border-pink shadow-sm">
        <div className="d-flex align-items-center mb-4">
          <div className="icon-box-pink me-3">
          <i className="bi bi-window-stack"></i>
          </div>
          <h4 className="h5 fw-bold m-0 text-dark">Software & App Development</h4>
        </div>
        <div className="skills-grid">
          {[
            { name: 'PHP', icon: 'bi-filetype-php' },
            { name: 'MySQL', icon: 'bi-database' },
            { name: 'Java', icon: 'bi-filetype-java' },
            { name: 'Javascript', icon: 'bi-filetype-js' },
            { name: 'Android Studio', icon: 'bi-android2' },
            { name: 'VS Code', icon: 'bi-terminal' }
          ].map(skill => (
            <div key={skill.name} className="skill-item">
              <i className={`${skill.icon} text-pink me-2`}></i>
              <span>{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Web & UI/UX Design */}
    <div className="col-lg-6">
      <div className="glass-panel p-4 h-100 border-pink shadow-sm">
        <div className="d-flex align-items-center mb-4">
          <div className="icon-box-pink me-3">
          <i className="bi bi-bezier2"></i>
          </div>
          <h4 className="h5 fw-bold m-0 text-dark">Web & UI/UX Design</h4>
        </div>
        <div className="skills-grid">
          {[
            { name: 'React', icon: 'bi-boxes' },
            { name: 'Bootstrap', icon: 'bi-bootstrap-fill' },
            { name: 'HTML', icon: 'bi-filetype-html' },
            { name: 'CSS', icon: 'bi-filetype-css' },
            { name: 'Figma', icon: 'bi-layers-half' },
            { name: 'Canva', icon: 'bi-brush' }
          ].map(skill => (
            <div key={skill.name} className="skill-item">
              <i className={`${skill.icon} text-pink me-2`}></i>
              <span>{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>

  </div>
</section>

      {/* SECTION 4: Projects */}
      <section id="projects" className="container py-5">
        <h3 className="text-dark mb-4 fw-bold">Featured Projects</h3>
        <div className="row g-4">
          {repos.map(repo => (
            <div className="col-md-4" key={repo.id}>
              <div className="glass-panel p-4 h-100 shadow-sm border-pink project-card">
                <h4 className="h5 text-pink fw-bold">{repo.name}</h4>
                <p className="small text-muted mb-3">{repo.description}</p>
                <div className="mb-3">
                  {repo.tech.map(t => (
                    <span key={t} className="badge bg-light text-dark border me-1 small">{t}</span>
                  ))}
                </div>
                <a href={repo.link} className="text-pink small fw-bold text-decoration-none">View Details →</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 5: Contact */}
      <section id="contact" className="container py-5">
        <div className="row g-4 justify-content-center">
          <div className="col-lg-5">
            <div className="glass-panel p-4 h-100 shadow-lg text-center">
              <h3 className="text-pink mb-4 fw-bold">Contact Me</h3>
              <form onSubmit={handleInquirySubmit} className="px-2">
                <input name="from_name" className="glass-input mb-3" placeholder="Name" required />
                <input name="reply_to" type="email" className="glass-input mb-3" placeholder="Email" required />
                <textarea name="message" className="glass-input mb-3" placeholder="Your Message" rows="4" required></textarea>
                <button type="submit" className="btn-pink-pill w-100 py-2">Send Inquiry</button>
                {statusMessage && <p className="mt-3 text-pink small fw-bold">{statusMessage}</p>}

              </form>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="glass-panel p-4 h-100 shadow-lg d-flex flex-column">
              <div className="map-description mb-3">
                <h4 className="h6 fw-bold text-dark mb-2">Location Details</h4>
                <p className="smaller text-muted mb-1">
                  <i className="bi bi-geo-alt-fill text-pink me-2"></i>
                  Paracale, Camarines Norte, Bicol Region
                </p>
              </div>
              <div className="flex-grow-1 overflow-hidden" style={{ borderRadius: '15px' }}>
                <iframe title="map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d61933.20456108112!2d122.7533333333333!3d14.28333333333333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3398af6a8a5f5f5f%3A0x1c0b1f1f1f1f1f1f!2sParacale%2C%20Camarines%20Norte!5e0!3m2!1sen!2sph!4v1234567890" width="100%" height="100%" style={{ border: 0, minHeight: '250px' }} allowFullScreen loading="lazy"></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: Testimonials (Side-by-Side Layout) */}
{/* SECTION 6: Testimonials (Formal & Balanced Layout) */}
<section id="testimonials" className="container py-5 mb-5">
  <div className="row g-4 justify-content-center">
    
    {/* Left Box: Post Feedback */}
    <div className="col-lg-5">
      <div className="glass-panel p-4 shadow-lg text-center d-flex flex-column" style={{ minHeight: '500px' }}>
        <h3 className="text-pink mb-1 fw-bold">Post Feedback</h3>
        <p className="smaller text-muted mb-3">Share your experience with me</p>
        
        <div className="mb-3">
          {[1, 2, 3, 4, 5].map((star) => (
            <span 
              key={star} 
              onClick={() => setRating(star)} 
              className="star-rating"
              style={{ cursor: 'pointer', fontSize: '1.5rem', color: star <= rating ? '#FF0080' : '#ccc' }}
            >
              {star <= rating ? '★' : '☆'}
            </span>
          ))}
        </div>

        <form onSubmit={handlePostReview} className="px-2">
          <input 
            className="glass-input mb-3" 
            placeholder="Reviewer Name" 
            value={reviewerName} 
            onChange={(e) => setReviewerName(e.target.value)} 
            required 
          />
          <textarea 
            className="glass-input mb-3" 
            placeholder="Share your experience..." 
            rows="5" 
            value={reviewText} 
            onChange={(e) => setReviewText(e.target.value)} 
            required
          ></textarea>
          <button type="submit" className="btn-pink-pill w-100 py-2">Post Review</button>
        </form>
        {statusMessage && <p className="mt-3 text-pink small fw-bold">{statusMessage}</p>}
      </div>
    </div>

    {/* Right Box: Client Reviews */}
    <div className="col-lg-5">
      <div className="glass-panel p-4 shadow-lg d-flex flex-column" style={{ minHeight: '500px' }}>
        <h3 className="text-pink mb-4 fw-bold text-center">Client Reviews</h3>
        
        {/* Scrollable area that fills the remaining space */}
        <div className="flex-grow-1 overflow-auto px-2 reviews-list">
          {reviews.length === 0 ? (
            <div className="h-100 d-flex align-items-center justify-content-center">
              <p className="text-muted italic">No reviews yet. Be the first!</p>
            </div>
          ) : (
            reviews.map(rev => (
              <div key={rev.id} className="review-bubble p-3 mb-3">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <span className="fw-bold text-dark small">{rev.name}</span>
                  <span className="text-pink small" style={{ fontSize: '0.8rem' }}>
                    {"★".repeat(rev.rating)}
                  </span>
                </div>
                <p className="smaller text-muted m-0" style={{ lineHeight: '1.4' }}>{rev.text}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>

  </div>
</section>

      <footer className="text-center py-5 text-muted border-top bg-white">
        <small>© 2026 Samantha Frondozo | All Rights Reserved.</small>
      </footer>
    </div>
  );
}

export default App;