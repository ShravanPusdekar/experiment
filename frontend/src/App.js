import { useState, useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Building2, TrendingUp, Users, MapPin, Phone, Mail, ChevronRight, CheckCircle, Shield, Clock, Award, Send } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Home Page Component
const Home = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get(`${API}/stats`);
        setStats(response.data);
      } catch (e) {
        console.error('Error fetching stats:', e);
      }
    };
    fetchStats();

    // Add scroll-triggered animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    try {
      // You can add a contact endpoint later
      console.log('Contact form submitted:', contactForm);
      setContactSubmitted(true);
      setTimeout(() => {
        setContactSubmitted(false);
        setContactForm({ name: '', email: '', phone: '', message: '' });
      }, 3000);
    } catch (error) {
      console.error('Error submitting contact form:', error);
    }
  };

  const handleContactChange = (e) => {
    setContactForm({ ...contactForm, [e.target.name]: e.target.value });
  };

  const bankLogos = [
    { name: 'HDFC Bank', color: '#004C8F' },
    { name: 'SBI', color: '#1C4A93' },
    { name: 'ICICI Bank', color: '#F37021' },
    { name: 'Axis Bank', color: '#97144D' },
    { name: 'Kotak', color: '#ED232A' },
    { name: 'Bank of Baroda', color: '#F15A29' }
  ];

  return (
    <div className="homepage">
      {/* Animated Background */}
      <div className="animated-background">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
        <div className="floating-shape shape-4"></div>
      </div>

      {/* Header */}
      <header className="header glass-header" data-testid="main-header">
        <div className="container header-content">
          <Link to="/" className="logo" data-testid="logo-link">
            <Building2 className="logo-icon" />
            <span className="logo-text">BHPL</span>
          </Link>
          <nav className="nav" data-testid="main-navigation">
            <Link to="/loans" className="nav-link" data-testid="nav-loan-seeker">LOAN SEEKER</Link>
            <Link to="/partners" className="nav-link" data-testid="nav-partnership">PARTNERSHIP</Link>
          </nav>
          <div className="utility-links">
            <a 
              href="http://franchise.bhplloan.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="utility-link utility-link-primary" 
              data-testid="franchise-join-btn"
            >
              🏢 Join as Franchise
            </a>
            <a 
              href="https://play.google.com/store/apps/details?id=com.bhpl.app" 
              target="_blank" 
              rel="noopener noreferrer"
              className="utility-link utility-link-secondary" 
              data-testid="connector-join-btn"
            >
              📱 Join as Connector
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section - Dual CTA */}
      <section className="hero-section" data-testid="hero-section">
        <div className="hero-content">
          <div className="hero-text-center animate-on-scroll">
            <h1 className="hero-headline" data-testid="hero-headline">Your Partner in Finance and Business Growth.</h1>
            <p className="hero-subheadline" data-testid="hero-subheadline">Find the right loan or build your financial franchise with BHPL.</p>
          </div>
          
          <div className="dual-cta-container">
            {/* CTA 1 - Loan Seeker */}
            <div className="cta-card glass-card cta-loan animate-on-scroll" data-testid="cta-loan-seeker" style={{ animationDelay: '0.1s' }}>
              <div className="card-glow"></div>
              <div className="cta-icon-wrapper">
                <TrendingUp className="cta-icon" />
              </div>
              <h3 className="cta-title">For Loan Seekers</h3>
              <p className="cta-description" data-testid="cta-loan-description">
                Quick, Digital, and Trusted loan consultation for Home, Business, and MSME needs.
              </p>
              <div className="cta-features">
                <div className="feature-item">
                  <CheckCircle className="feature-icon" />
                  <span>Quick Approval</span>
                </div>
                <div className="feature-item">
                  <Shield className="feature-icon" />
                  <span>100% Secure</span>
                </div>
                <div className="feature-item">
                  <Clock className="feature-icon" />
                  <span>24/7 Support</span>
                </div>
              </div>
              <button 
                className="cta-button cta-button-primary" 
                onClick={() => navigate('/loans')}
                data-testid="get-loan-now-btn"
              >
                Get Your Loan Now
                <ChevronRight className="button-icon" />
              </button>
            </div>

            {/* CTA 2 - Partner Network */}
            <div className="cta-card glass-card cta-partner animate-on-scroll" data-testid="cta-partner-network" style={{ animationDelay: '0.2s' }}>
              <div className="card-glow"></div>
              <div className="cta-icon-wrapper">
                <Users className="cta-icon" />
              </div>
              <h3 className="cta-title">For Partners</h3>
              <p className="cta-description" data-testid="cta-partner-description">
                Start your high-growth franchise or connector business with our powerful digital platform.
              </p>
              <div className="cta-features">
                <div className="feature-item">
                  <Award className="feature-icon" />
                  <span>High Margins</span>
                </div>
                <div className="feature-item">
                  <Building2 className="feature-icon" />
                  <span>Digital Platform</span>
                </div>
                <div className="feature-item">
                  <TrendingUp className="feature-icon" />
                  <span>Growth Support</span>
                </div>
              </div>
              <button 
                className="cta-button cta-button-secondary" 
                onClick={() => navigate('/partners')}
                data-testid="join-network-btn"
              >
                Join the BHPL Network
                <ChevronRight className="button-icon" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Signals - Bank Logos */}
      <section className="trust-section animate-on-scroll" data-testid="trust-section">
        <div className="container">
          <p className="trust-slogan" data-testid="trust-slogan">Elevating Loan Finance through Digital Partnership.</p>
          <h2 className="section-title">Our Banking Partners</h2>
          <div className="bank-logos-grid">
            {bankLogos.map((bank, index) => (
              <div key={index} className="bank-logo-card glass-card" data-testid={`bank-logo-${index}`} style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="bank-logo-placeholder" style={{ backgroundColor: bank.color }}>
                  <span className="bank-name">{bank.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      {stats && (
        <section className="stats-section animate-on-scroll" data-testid="stats-section">
          <div className="container">
            <div className="stats-grid">
              <div className="stat-card glass-card-dark" data-testid="stat-loans-disbursed">
                <div className="stat-number">{stats.loans_disbursed}</div>
                <div className="stat-label">Loans Disbursed</div>
              </div>
              <div className="stat-card glass-card-dark" data-testid="stat-franchisees">
                <div className="stat-number">{stats.franchisees}</div>
                <div className="stat-label">Active Franchisees</div>
              </div>
              <div className="stat-card glass-card-dark" data-testid="stat-customers">
                <div className="stat-number">{stats.customers_served}</div>
                <div className="stat-label">Customers Served</div>
              </div>
              <div className="stat-card glass-card-dark" data-testid="stat-cities">
                <div className="stat-number">{stats.cities}</div>
                <div className="stat-label">Cities Covered</div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Contact Form Section */}
      <section className="contact-section animate-on-scroll" data-testid="contact-section">
        <div className="container">
          <div className="contact-content">
            <div className="contact-info">
              <h2 className="section-title text-left">Get in Touch</h2>
              <p className="contact-description">
                Have questions? We're here to help you find the perfect financial solution.
              </p>
              <div className="contact-details">
                <div className="contact-detail-item">
                  <div className="contact-detail-icon">
                    <Phone className="icon" />
                  </div>
                  <div>
                    <div className="contact-detail-label">Call Us</div>
                    <div className="contact-detail-value">+91 1800-XXX-XXXX</div>
                  </div>
                </div>
                <div className="contact-detail-item">
                  <div className="contact-detail-icon">
                    <Mail className="icon" />
                  </div>
                  <div>
                    <div className="contact-detail-label">Email Us</div>
                    <div className="contact-detail-value">info@bhpl.com</div>
                  </div>
                </div>
                <div className="contact-detail-item">
                  <div className="contact-detail-icon">
                    <MapPin className="icon" />
                  </div>
                  <div>
                    <div className="contact-detail-label">Visit Us</div>
                    <div className="contact-detail-value">Mumbai, India</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-form-wrapper glass-card" data-testid="contact-form-wrapper">
              {!contactSubmitted ? (
                <form onSubmit={handleContactSubmit} className="contact-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="contact-name" className="form-label">Name *</label>
                      <input
                        type="text"
                        id="contact-name"
                        name="name"
                        value={contactForm.name}
                        onChange={handleContactChange}
                        className="form-input"
                        required
                        data-testid="contact-form-name-input"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact-email" className="form-label">Email *</label>
                      <input
                        type="email"
                        id="contact-email"
                        name="email"
                        value={contactForm.email}
                        onChange={handleContactChange}
                        className="form-input"
                        required
                        data-testid="contact-form-email-input"
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-phone" className="form-label">Phone *</label>
                    <input
                      type="tel"
                      id="contact-phone"
                      name="phone"
                      value={contactForm.phone}
                      onChange={handleContactChange}
                      className="form-input"
                      required
                      data-testid="contact-form-phone-input"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-message" className="form-label">Message *</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={contactForm.message}
                      onChange={handleContactChange}
                      className="form-textarea"
                      rows="4"
                      required
                      data-testid="contact-form-message-input"
                    ></textarea>
                  </div>
                  <button type="submit" className="form-submit-button" data-testid="contact-form-submit-btn">
                    Send Message
                    <Send className="button-icon" />
                  </button>
                </form>
              ) : (
                <div className="contact-success" data-testid="contact-form-success">
                  <CheckCircle className="success-icon" />
                  <h3>Message Sent!</h3>
                  <p>Thank you for reaching out. We'll get back to you soon.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer glass-footer" data-testid="main-footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <div className="footer-logo">
                <Building2 className="footer-logo-icon" />
                <span className="footer-logo-text">BHPL</span>
              </div>
              <p className="footer-tagline">Your Partner in Finance and Business Growth</p>
            </div>
            <div className="footer-section">
              <h4 className="footer-heading">Quick Links</h4>
              <Link to="/loans" className="footer-link" data-testid="footer-loan-link">Loan Seeker</Link>
              <Link to="/partners" className="footer-link" data-testid="footer-partner-link">Partnership</Link>
            </div>
            <div className="footer-section">
              <h4 className="footer-heading">Legal</h4>
              <a href="#" className="footer-link" data-testid="footer-privacy-link">Privacy Policy</a>
              <a href="#" className="footer-link" data-testid="footer-terms-link">Terms of Use</a>
              <a href="#" className="footer-link" data-testid="footer-disclaimer-link">Disclaimer</a>
            </div>
            <div className="footer-section">
              <h4 className="footer-heading">Contact</h4>
              <div className="footer-contact">
                <Phone className="contact-icon" />
                <span>+91 1800-XXX-XXXX</span>
              </div>
              <div className="footer-contact">
                <Mail className="contact-icon" />
                <span>info@bhpl.com</span>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 BHPL Loan Consultancy Services. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Loans Page
const LoansPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    loan_type: 'home',
    amount: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/loan-inquiry`, formData);
      setSubmitted(true);
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="page-container">
      <div className="animated-background">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
      </div>

      <header className="header glass-header" data-testid="loans-header">
        <div className="container header-content">
          <Link to="/" className="logo" data-testid="loans-logo-link">
            <Building2 className="logo-icon" />
            <span className="logo-text">BHPL</span>
          </Link>
          <nav className="nav">
            <Link to="/" className="nav-link" data-testid="loans-home-link">Home</Link>
            <Link to="/partners" className="nav-link" data-testid="loans-partner-link">Partnership</Link>
          </nav>
        </div>
      </header>

      <div className="page-content">
        <div className="container">
          <div className="page-hero">
            <h1 className="page-title" data-testid="loans-page-title">Get Your Loan Today</h1>
            <p className="page-subtitle" data-testid="loans-page-subtitle">
              Quick, Digital, and Trusted loan consultation for Home, Business, and MSME needs.
            </p>
          </div>

          {!submitted ? (
            <div className="form-container glass-card" data-testid="loan-form-container">
              <form onSubmit={handleSubmit} className="inquiry-form">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-input"
                    required
                    data-testid="loan-form-name-input"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                    required
                    data-testid="loan-form-email-input"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone" className="form-label">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-input"
                    required
                    data-testid="loan-form-phone-input"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="loan_type" className="form-label">Loan Type *</label>
                  <select
                    id="loan_type"
                    name="loan_type"
                    value={formData.loan_type}
                    onChange={handleChange}
                    className="form-input"
                    required
                    data-testid="loan-form-type-select"
                  >
                    <option value="home">Home Loan</option>
                    <option value="business">Business Loan</option>
                    <option value="msme">MSME Loan</option>
                    <option value="personal">Personal Loan</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="amount" className="form-label">Loan Amount (₹) *</label>
                  <input
                    type="text"
                    id="amount"
                    name="amount"
                    value={formData.amount}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="e.g., 50,00,000"
                    required
                    data-testid="loan-form-amount-input"
                  />
                </div>
                <button type="submit" className="form-submit-button" data-testid="loan-form-submit-btn">
                  Submit Inquiry
                </button>
              </form>
            </div>
          ) : (
            <div className="success-message glass-card" data-testid="loan-form-success">
              <CheckCircle className="success-icon" />
              <h2>Thank You!</h2>
              <p>Your loan inquiry has been submitted successfully. Our team will contact you shortly.</p>
              <button onClick={() => navigate('/')} className="back-button" data-testid="loan-success-back-btn">
                Back to Home
              </button>
            </div>
          )}
        </div>
      </div>

      <footer className="footer glass-footer" data-testid="loans-footer">
        <div className="container">
          <div className="footer-bottom">
            <p>&copy; 2025 BHPL Loan Consultancy Services. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Partners Page
const PartnersPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    business_type: 'franchise',
    location: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/partner-inquiry`, formData);
      setSubmitted(true);
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="page-container">
      <div className="animated-background">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
      </div>

      <header className="header glass-header" data-testid="partners-header">
        <div className="container header-content">
          <Link to="/" className="logo" data-testid="partners-logo-link">
            <Building2 className="logo-icon" />
            <span className="logo-text">BHPL</span>
          </Link>
          <nav className="nav">
            <Link to="/" className="nav-link" data-testid="partners-home-link">Home</Link>
            <Link to="/loans" className="nav-link" data-testid="partners-loan-link">Loan Seeker</Link>
          </nav>
        </div>
      </header>

      <div className="page-content">
        <div className="container">
          <div className="page-hero">
            <h1 className="page-title" data-testid="partners-page-title">Join the BHPL Network</h1>
            <p className="page-subtitle" data-testid="partners-page-subtitle">
              Start your high-growth franchise or connector business with our powerful digital platform.
            </p>
          </div>

          {!submitted ? (
            <div className="form-container glass-card" data-testid="partner-form-container">
              <form onSubmit={handleSubmit} className="inquiry-form">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-input"
                    required
                    data-testid="partner-form-name-input"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                    required
                    data-testid="partner-form-email-input"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone" className="form-label">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-input"
                    required
                    data-testid="partner-form-phone-input"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="business_type" className="form-label">Business Type *</label>
                  <select
                    id="business_type"
                    name="business_type"
                    value={formData.business_type}
                    onChange={handleChange}
                    className="form-input"
                    required
                    data-testid="partner-form-type-select"
                  >
                    <option value="franchise">Franchise</option>
                    <option value="connector">Connector</option>
                    <option value="agent">Agent</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="location" className="form-label">Location/City *</label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="form-input"
                    required
                    data-testid="partner-form-location-input"
                  />
                </div>
                <button type="submit" className="form-submit-button" data-testid="partner-form-submit-btn">
                  Submit Inquiry
                </button>
              </form>
            </div>
          ) : (
            <div className="success-message glass-card" data-testid="partner-form-success">
              <CheckCircle className="success-icon" />
              <h2>Welcome to BHPL!</h2>
              <p>Your partnership inquiry has been submitted successfully. Our team will contact you shortly.</p>
              <button onClick={() => navigate('/')} className="back-button" data-testid="partner-success-back-btn">
                Back to Home
              </button>
            </div>
          )}
        </div>
      </div>

      <footer className="footer glass-footer" data-testid="partners-footer">
        <div className="container">
          <div className="footer-bottom">
            <p>&copy; 2025 BHPL Loan Consultancy Services. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/loans" element={<LoansPage />} />
          <Route path="/partners" element={<PartnersPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;