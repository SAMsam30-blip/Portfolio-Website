import { db } from './firebase';
import emailjs from '@emailjs/browser';
import React, { useState, useEffect } from 'react';
import './App.css';
import profilePic from './Profile picture.png'; 
import orgTrackLogin from './orgtrack-login.png';
import pastilsaDaet from './Pastil sa Daet.png';

// --- 1. FIREBASE IMPORTS ---
import { collection, addDoc, onSnapshot, query, orderBy, serverTimestamp } from "firebase/firestore";

function App() {
  // --- 2. STATES ---
  const [selectedProject, setSelectedProject] = useState(null);

  const [repos] = useState([
    { 
      id: 1, 
      name: "Safe Spaces Act Hub", 
      description: "An educational platform for RA 11313 (Bawal Bastos Law), providing resources on victim rights, prevention, and legal penalties.", 
      tech: ["HTML", "CSS", "JavaScript"], 
      link: "https://samsam30-blip.github.io/Safe-Spaces-Act-Hub/",
      image: "https://raw.githubusercontent.com/SAMsam30-blip/Safe-Spaces-Act-Hub/main/images/logo.png" 
    },
    {
      id: 2, 
  name: "OrgTrack", 
  description: "A Java-based system for CBPA student organizations featuring secure login, event management, and automated financial reporting. It uses a structured CSV database to ensure efficient data tracking and a user-friendly interface for managing organizational funds and activities.", 
  tech: ["Java", "Swing", "CSV Database"], 
  link: null, 
  image: orgTrackLogin, 
  docs: [
    orgTrackLogin 
  ]
    },
    { 
      id: 3, 
  name: "Pastil sa Daet Website UI", 
  description: "A dynamic website for a local food business in Daet, featuring an engaging UI and a managed database system for products and inquiries.", 
  tech: ["Java", "HTML","CSS", "MySQL Database, MyPHP"], 
  link: null, 
  image: pastilsaDaet, 
  docs: [
    pastilsaDaet 
  ]
    }
  ]);

  const [statusMessage, setStatusMessage] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [activeSection, setActiveSection] = useState('home');
  
  const [reviews, setReviews] = useState([]);
  const [reviewerName, setReviewerName] = useState("");
  const [reviewText, setReviewText] = useState("");

  // --- 3. EFFECTS ---
  useEffect(() => {
    const q = query(collection(db, "reviews"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setReviews(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, []);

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
     {/* --- Column 1: Description --- */}
     {/* SECTION 2: About */}
     <section id="about" className="container py-5">
        <div className="glass-panel p-5">
          <div className="row g-5">
            {/* --- Column 1: Description --- */}
            <div className="col-lg-4">
              <h3 className="text-pink mb-4 fw-bold text-uppercase" style={{ letterSpacing: '2px' }}>About Me</h3>
              
              <p className="justify-text text-muted mb-4">
              I am a student at Camarines Norte State College with a strong interest in technology and digital systems.
              I am passionate about UI and UX design, especially in creating user-friendly and visually engaging interfaces. 
              At the same time, I am also exploring databases and how data is structured and managed behind applications.
              </p>
              
              <p className="justify-text text-muted mb-4">
              Recently, I have developed an interest in cybersecurity, particularly in system maintenance and protection. 
              I am curious about how systems are secured, monitored, and maintained to ensure reliability and safety. 
              Although I am still learning in these areas, I am committed to continuously improving my skills and expanding my knowledge.
              </p>

              <p className="justify-text text-muted mb-4">
              My personal motto is: “Try and try until you succeed.” 
              It reminds me to stay persistent and patient as I grow in this ever-evolving field.
              </p>

              {/* LinkedIn Link */}
              <div className="mb-4">
                <a 
                  href="https://www.linkedin.com/in/samantha-frondozo-9177053b2/" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-decoration-none d-flex align-items-center text-pink fw-bold"
                >
                  <i className="bi bi-linkedin fs-4 me-2"></i>
                  <span>Connect with me on LinkedIn</span>
                </a>
              </div>

              {/* Interests & Expertise */}
              <h5 className="h6 fw-bold mb-3 text-dark text-uppercase" style={{ letterSpacing: '1px' }}>Interests & Expertise:</h5>
              <div className="d-flex flex-wrap gap-2">
                <span className="badge-outline-pink">UI/UX Design</span>
                <span className="badge-outline-pink">Web Development</span>
                <span className="badge-outline-pink">Database Management</span>
                <span className="badge-outline-pink">Cybersecurity</span>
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
                    Exploring various IT disciplines with a focus on software development, API Integration, and UI/UX design.
                    Exploring more about our own skills and interests to find the right path in the IT field.
                  </p>
                </div>

                <div className="timeline-item">
                  <h5 className="h6 fw-bold mb-0">Secondary Education Graduate</h5>
                  <p className="text-pink small mb-1">TVL- CSS Student at Batobalani National High School</p>
                  <p className="text-muted smaller">
                    Getting a strong foundation in computer systems servicing, learning about hardware, software, and focusing on practical skills in It support and maintenance.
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
                  <p className="text-pink small mb-1">Local Food Business Website</p>
                  <p className="text-muted smaller">
                    It was a group task for a local food business. It was overwhelming at first, but with teamwork and exploring resources, we finished it.
                  </p>
                </div>

                <div className="timeline-item pb-4">
                  <div className="d-flex justify-content-between align-items-center">
                    <h5 className="h6 fw-bold mb-0">My First Hello World</h5>
                    <span className="text-muted smaller fw-bold">2024</span> 
                  </div>
                  <p className="text-pink small mb-1">Java Programming Task</p>
                  <p className="text-muted smaller">
                    Made me realized that IT is not just about simple encoding. It made me doubt if I was meant for this field, but it taught me persistence.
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

      
      {/* SECTION 4: Projects (UPDATED FOR MODAL) */}
      <section id="projects" className="py-5">
        <div className="container">
          <h2 className="sub-title mb-5 text-center text-pink fw-bold">My Projects</h2>
          <div className="row g-4">
          {repos.map((project) => (
  <div className="col-md-6 col-lg-4" key={project.id}>
    <div 
      className="project-card-formal h-100 shadow-sm border-0 rounded-4 overflow-hidden bg-white"
      
      onClick={() => setSelectedProject(project)} 
      style={{ cursor: 'pointer' }}
    >
                  <div className="project-image-container border-bottom" style={{ height: '200px', overflow: 'hidden' }}>
                    <img src={project.image} alt={project.name} className="w-100 h-100 object-fit-cover transition-hover"
                         onError={(e) => { e.target.src = 'https://via.placeholder.com/400x200?text=Project+Preview'; }} />
                  </div>
                  <div className="p-4 d-flex flex-column h-100">
                    <div className="d-flex justify-content-between mb-3">
                      <i className="bi bi-folder2-open fs-2 text-pink"></i>
                      <i className="bi bi-eye fs-5 text-pink"></i>
                    </div>
                    <h3 className="fw-bold h5 text-pink">{project.name}</h3>
                    <p className="small text-dark mb-4">{project.description}</p>
                    <div className="mt-auto pt-2">
                      <div className="d-flex flex-wrap gap-2 mb-3">
                        {project.tech.map((tag, index) => (
                          <span key={index} className="badge rounded-pill bg-light-pink text-pink px-3 border border-pink-subtle">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <button className="btn btn-pink w-100 fw-bold">View Details</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT MODAL (NEW COMPONENT) */}
      {selectedProject && (
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProject(null)}>&times;</button>
            <img src={selectedProject.image} alt="UI Documentation" className="modal-img-docs" />
            <div className="p-4">
              <h2 className="text-pink fw-bold">{selectedProject.name}</h2>
              <p className="text-dark mb-3">{selectedProject.description}</p>
              <h5 className="fw-bold small text-dark text-uppercase">Technologies:</h5>
              <div className="d-flex flex-wrap gap-2 mb-4">
                {selectedProject.tech.map((t, i) => (
                  <span key={i} className="badge bg-light text-pink border border-pink-subtle">{t}</span>
                ))}
              </div>
              {selectedProject.link ? (
                <a href={selectedProject.link} target="_blank" rel="noreferrer" className="btn btn-pink w-100">View Live Project</a>
              ) : (
                <div className="alert alert-secondary text-center small py-2">
                  <i className="bi bi-camera me-2"></i> System UI: Photo Documentation Only
                </div>
              )}
            </div>
          </div>
        </div>
      )}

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