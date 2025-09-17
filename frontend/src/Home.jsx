import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={styles.page}>
      {/* Navbar */}
      <nav style={styles.navbar}>
        <div style={styles.navContainer}>
          <div style={styles.logo}>🐔 Chicken Store</div>
          <div style={styles.navLinks}>
            <Link to="/register" style={styles.navButton}>
              Register
            </Link>
            <Link to="/login" style={styles.navButtonAlt}>
              Login
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header style={styles.hero}>
        <div style={styles.heroOverlay}>
          <h1 style={styles.heroTitle}>Smart Chicken Store Management</h1>
          <p style={styles.heroSubtitle}>
            Streamline bird stock, sales, inventory, and compliance with one
            centralized platform.
          </p>
          <div>
            <Link to="/register" style={styles.ctaButton}>
              🚀 Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section style={styles.featuresSection}>
        <h2 style={styles.sectionTitle}>✨ Key Features</h2>
        <div style={styles.cardGrid}>
          {features.map((f, i) => (
            <div key={i} style={styles.card}>
              <div style={styles.cardIcon}>{f.icon}</div>
              <h3 style={styles.cardTitle}>{f.title}</h3>
              <p style={styles.cardDesc}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        © {new Date().getFullYear()} Chicken Store | All Rights Reserved
      </footer>
    </div>
  );
}

const features = [
  {
    icon: "🐔",
    title: "Live Bird Stock",
    desc: "Track batches, suppliers, and mortality logs.",
  },
  { icon: "💵", title: "Sales & Billing", desc: "POS with GST-compliant invoices." },
  { icon: "📊", title: "Profit & Loss", desc: "Daily reports with PDF/Excel export." },
  { icon: "📦", title: "Inventory", desc: "Low-stock alerts & supply tracking." },
  { icon: "👥", title: "Role-Based Access", desc: "Admin, Manager, and Cashier logins." },
  { icon: "⚙️", title: "Hardware Integration", desc: "Supports weighing scales & printers." },
];

const styles = {
  page: {
    fontFamily: "Poppins, Segoe UI, sans-serif",
    background: "#f4f7f9",
    color: "#333",
  },

  // Navbar
  navbar: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    background: "linear-gradient(135deg, #2b6777, #52ab98)",
    color: "#fff",
    zIndex: 10,
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
  },
  navContainer: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "12px 24px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: {
    fontSize: "22px",
    fontWeight: "bold",
    whiteSpace: "nowrap",
  },
  navLinks: {
    display: "flex",
    gap: "12px",
  },
  navButton: {
    padding: "8px 16px",
    borderRadius: "30px",
    textDecoration: "none",
    color: "#fff",
    background: "linear-gradient(135deg,#52ab98,#2b6777)",
    fontWeight: "500",
    transition: "all 0.3s ease",
    whiteSpace: "nowrap",
  },
  navButtonAlt: {
    padding: "8px 16px",
    borderRadius: "30px",
    textDecoration: "none",
    color: "#fff",
    background: "linear-gradient(135deg,#2b6777,#52ab98)",
    fontWeight: "500",
    transition: "all 0.3s ease",
    whiteSpace: "nowrap",
  },

  // Hero
  hero: {
    height: "100vh",
    backgroundImage:
      "url(https://images.unsplash.com/photo-1604909053124-93d4e83af9ed?auto=format&fit=crop&w=1470&q=80)",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    position: "relative",
    paddingTop: "80px", // so content doesn’t hide behind navbar
  },
  heroOverlay: {
    background: "rgba(0,0,0,0.6)",
    padding: "50px",
    borderRadius: "16px",
    color: "#fff",
    maxWidth: "700px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
  },
  heroTitle: {
    fontSize: "46px",
    marginBottom: "20px",
    fontWeight: "700",
    background: "linear-gradient(90deg,#52ab98,#a8edea)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  heroSubtitle: { fontSize: "18px", marginBottom: "25px", color: "#ddd" },
  ctaButton: {
    padding: "14px 30px",
    background: "linear-gradient(135deg,#52ab98,#2b6777)",
    borderRadius: "30px",
    textDecoration: "none",
    color: "#fff",
    fontWeight: "bold",
    boxShadow: "0 6px 14px rgba(0,0,0,0.3)",
    transition: "all 0.3s ease",
  },

  // Features
  featuresSection: { padding: "100px 20px", textAlign: "center" },
  sectionTitle: {
    fontSize: "32px",
    marginBottom: "50px",
    color: "#2b6777",
    fontWeight: "700",
  },
  cardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "25px",
    padding: "0 40px",
  },
  card: {
    background: "rgba(255,255,255,0.9)",
    borderRadius: "16px",
    padding: "30px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
    transition: "transform 0.3s, box-shadow 0.3s",
    backdropFilter: "blur(8px)",
  },
  cardIcon: { fontSize: "42px", marginBottom: "15px" },
  cardTitle: { fontSize: "20px", marginBottom: "10px", color: "#2b6777" },
  cardDesc: { fontSize: "15px", color: "#555" },

  // Footer
  footer: {
    background: "linear-gradient(135deg,#2b6777,#52ab98)",
    color: "#fff",
    textAlign: "center",
    padding: "25px",
    marginTop: "60px",
    fontWeight: "500",
  },
};
