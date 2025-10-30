import React from 'react';
import { FaUsers, FaHandsHelping, FaStar } from 'react-icons/fa';

const Home = () => {
  // Inline styles
  const styles = {
    container: { fontFamily: 'Arial, sans-serif', color: '#1a202c', backgroundColor: '#f7fafc' },
    navbar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 32px', backgroundColor: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', position: 'sticky', top: 0, zIndex: 50 },
    navLogo: { fontSize: '24px', fontWeight: 'bold', color: '#2f855a' },
    navMenu: { display: 'flex', gap: '24px', fontWeight: '500' },
    navLink: { textDecoration: 'none', color: '#1a202c', transition: 'color 0.3s' },
    navLinkHover: { color: '#2f855a' },
    hero: { textAlign: 'center', padding: '120px 16px 80px', color: '#fff', background: 'linear-gradient(to right, #2f855a, #68d391)' },
    heroTitle: { fontSize: '48px', fontWeight: '800', lineHeight: '1.2', marginBottom: '24px' },
    heroText: { fontSize: '20px', marginBottom: '32px' },
    heroButton: { backgroundColor: '#fff', color: '#2f855a', fontWeight: '600', padding: '16px 32px', borderRadius: '9999px', border: 'none', cursor: 'pointer', transition: 'all 0.3s' },
    section: { padding: '80px 16px', maxWidth: '1200px', margin: '0 auto' },
    sectionTitle: { fontSize: '36px', fontWeight: '700', textAlign: 'center', marginBottom: '64px' },
    featureGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '32px' },
    featureCard: { backgroundColor: '#fff', padding: '32px', borderRadius: '24px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)', textAlign: 'center', transition: 'all 0.3s', cursor: 'default' },
    featureIcon: { color: '#2f855a', fontSize: '40px', marginBottom: '16px' },
    featureTitle: { fontSize: '20px', fontWeight: '600', marginBottom: '8px' },
    featureText: { color: '#4a5568' },
    testimonialGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' },
    testimonialCard: { backgroundColor: '#fff', padding: '32px', borderRadius: '24px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)', transition: 'all 0.3s' },
    testimonialText: { fontStyle: 'italic', color: '#4a5568', marginBottom: '16px' },
    testimonialAuthor: { fontWeight: '600', color: '#2f855a' },
    ctaSection: { textAlign: 'center', padding: '80px 16px', background: 'linear-gradient(to right, #c6f6d5, #9ae6b4)' },
    ctaTitle: { fontSize: '36px', fontWeight: '700', marginBottom: '16px' },
    ctaText: { fontSize: '18px', marginBottom: '32px', color: '#4a5568' },
    ctaButton: { backgroundColor: '#2f855a', color: '#fff', fontWeight: '600', padding: '16px 40px', borderRadius: '9999px', border: 'none', cursor: 'pointer', transition: 'all 0.3s' },
    footer: { backgroundColor: '#1a202c', color: '#fff', padding: '40px 16px', marginTop: '40px' },
    footerContainer: { maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' },
    footerLinks: { display: 'flex', gap: '24px' },
    footerLink: { color: '#a0aec0', textDecoration: 'none', transition: 'color 0.3s' }
  };

  return (
    <div style={styles.container}>
      {/* Navbar */}
      <nav style={styles.navbar}>
        <div style={styles.navLogo}>CoopConnect</div>
        <ul style={styles.navMenu}>
          <li><a href="#features" style={styles.navLink}>Features</a></li>
          <li><a href="#testimonials" style={styles.navLink}>Testimonials</a></li>
          <li><a href="#signup" style={{ ...styles.navLink, ...styles.navLinkHover }}>Sign Up</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>Join the Coop Online Membership</h1>
        <p style={styles.heroText}>Access shared resources, benefits, and collaborate with like-minded members in our cooperative.</p>
        <button style={styles.heroButton}>Get Started</button>
      </section>

      {/* Features Section */}
      <section id="features" style={styles.section}>
        <h2 style={styles.sectionTitle}>Why Join Our Coop?</h2>
        <div style={styles.featureGrid}>
          <div style={styles.featureCard}>
            <FaUsers style={styles.featureIcon} />
            <h3 style={styles.featureTitle}>Shared Benefits</h3>
            <p style={styles.featureText}>Members share profits, resources, and opportunities equally.</p>
          </div>
          <div style={styles.featureCard}>
            <FaHandsHelping style={styles.featureIcon} />
            <h3 style={styles.featureTitle}>Community Support</h3>
            <p style={styles.featureText}>Collaborate with like-minded members and grow together.</p>
          </div>
          <div style={styles.featureCard}>
            <FaStar style={styles.featureIcon} />
            <h3 style={styles.featureTitle}>Exclusive Access</h3>
            <p style={styles.featureText}>Get early access to cooperative initiatives, events, and perks.</p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" style={{ ...styles.section, backgroundColor: '#edf2f7' }}>
        <h2 style={styles.sectionTitle}>What Our Members Say</h2>
        <div style={styles.testimonialGrid}>
          <div style={styles.testimonialCard}>
            <p style={styles.testimonialText}>"Joining this coop has been transformative. The support and collaboration are unmatched!"</p>
            <p style={styles.testimonialAuthor}>— Sarah M.</p>
          </div>
          <div style={styles.testimonialCard}>
            <p style={styles.testimonialText}>"A thriving community of people who genuinely help each other. Highly recommend!"</p>
            <p style={styles.testimonialAuthor}>— John D.</p>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section id="signup" style={styles.ctaSection}>
        <h2 style={styles.ctaTitle}>Ready to Become a Member?</h2>
        <p style={styles.ctaText}>Join today and start enjoying all the benefits our cooperative has to offer.</p>
        <button style={styles.ctaButton}>Sign Up Now</button>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerContainer}>
          <div style={{ fontWeight: 'bold', fontSize: '20px', color: '#38a169' }}>CoopConnect</div>
          <div style={styles.footerLinks}>
            <a href="#" style={styles.footerLink}>About</a>
            <a href="#" style={styles.footerLink}>Contact</a>
            <a href="#" style={styles.footerLink}>Privacy</a>
          </div>
          <p style={{ color: '#718096' }}>&copy; 2025 CoopConnect. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
