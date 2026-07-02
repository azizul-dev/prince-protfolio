"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  
  // Terminal typing simulation state
  const [terminalLines, setTerminalLines] = useState([]);
  const [terminalIndex, setTerminalIndex] = useState(0);

  const fullTerminalScript = [
    { type: "cmd", text: "ssh admin@sarkar-core-gateway.net" },
    { type: "out", text: "Connecting to sarkar-core-gateway.net [192.168.100.1] on port 22..." },
    { type: "out", text: "Warning: Permanently added 'sarkar-core-gateway.net' (RSA) to list of known hosts." },
    { type: "out", text: "admin@sarkar-core-gateway.net's password: ******************" },
    { type: "success", text: "Welcome to SarkarOS v4.12.7 LTS (Cisco Core Engine)" },
    { type: "success", text: "Last login: Thu Jul 02 11:34:22 from 10.0.0.15" },
    { type: "success", text: "Status: ALL INTERFACES ONLINE. LOAD: 0.12, 0.08, 0.05" },
    { type: "cmd", text: "ping -c 4 prince-sarkar.dev" },
    { type: "out", text: "PING prince-sarkar.dev (104.21.43.12) 56(84) bytes of data." },
    { type: "out", text: "64 bytes from 104.21.43.12: icmp_seq=1 ttl=56 time=12.4 ms" },
    { type: "out", text: "64 bytes from 104.21.43.12: icmp_seq=2 ttl=56 time=11.1 ms" },
    { type: "out", text: "64 bytes from 104.21.43.12: icmp_seq=3 ttl=56 time=14.5 ms" },
    { type: "out", text: "64 bytes from 104.21.43.12: icmp_seq=4 ttl=56 time=11.8 ms" },
    { type: "out", text: "--- prince-sarkar.dev ping statistics ---" },
    { type: "out", text: "4 packets transmitted, 4 received, 0% packet loss, time 3004ms" },
    { type: "success", text: "rtt min/avg/max/mdev = 11.1/12.45/14.5/1.29 ms" },
    { type: "cmd", text: "show ip route ospf" },
    { type: "out", text: "O    10.10.10.0/24 [110/2] via 192.168.100.2, 02:44:12, GigabitEthernet0/1" },
    { type: "out", text: "O    10.20.20.0/24 [110/3] via 192.168.100.3, 01:15:33, GigabitEthernet0/2" },
    { type: "success", text: "System diagnostic: OK. Sarkar-Core fully functional." }
  ];

  useEffect(() => {
    // Handle scroll state for Navbar styling
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Check current active section
      const sections = ["home", "about", "resume", "projects", "contact"];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Animate terminal typewriter simulation
    if (terminalIndex < fullTerminalScript.length) {
      const line = fullTerminalScript[terminalIndex];
      const delay = line.type === "cmd" ? 1200 : 350;
      
      const timer = setTimeout(() => {
        setTerminalLines((prev) => [...prev, line]);
        setTerminalIndex((prev) => prev + 1);
      }, delay);

      return () => clearTimeout(timer);
    } else {
      // Loop simulation: clear terminal after 10 seconds and restart
      const restartTimer = setTimeout(() => {
        setTerminalLines([]);
        setTerminalIndex(0);
      }, 10000);
      return () => clearTimeout(restartTimer);
    }
  }, [terminalIndex]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("sarkarprince35@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleNavLinkClick = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      const yOffset = -80; // height of fixed navbar
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div>
      <div className="network-bg"></div>

      {/* Navigation Header */}
      <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
        <div className="navbar-container">
          <a href="#home" onClick={(e) => { e.preventDefault(); handleNavLinkClick("home"); }} className="navbar-logo">
            <span>PRINCE</span>_SARKAR
          </a>

          <button 
            className={`menu-toggle ${menuOpen ? "open" : ""}`} 
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
          >
            <span className="hamburger-bar"></span>
            <span className="hamburger-bar"></span>
            <span className="hamburger-bar"></span>
          </button>

          <nav className={`nav-menu ${menuOpen ? "open" : ""}`}>
            <ul className="navbar-links">
              <li>
                <a 
                  onClick={() => { handleNavLinkClick("home"); setMenuOpen(false); }} 
                  className={`navbar-link ${activeSection === "home" ? "active" : ""}`}
                >
                  Home
                </a>
              </li>
              <li>
                <a 
                  onClick={() => { handleNavLinkClick("about"); setMenuOpen(false); }} 
                  className={`navbar-link ${activeSection === "about" ? "active" : ""}`}
                >
                  About
                </a>
              </li>
              <li>
                <a 
                  onClick={() => { handleNavLinkClick("resume"); setMenuOpen(false); }} 
                  className={`navbar-link ${activeSection === "resume" ? "active" : ""}`}
                >
                  Resume
                </a>
              </li>
              <li>
                <a 
                  onClick={() => { handleNavLinkClick("projects"); setMenuOpen(false); }} 
                  className={`navbar-link ${activeSection === "projects" ? "active" : ""}`}
                >
                  Projects
                </a>
              </li>
              <li>
                <a 
                  onClick={() => { handleNavLinkClick("contact"); setMenuOpen(false); }} 
                  className={`navbar-link ${activeSection === "contact" ? "active" : ""}`}
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero / Home Section */}
      <section id="home" className="section-container" style={{ padding: "0 24px" }}>
        <div className="hero-grid">
          <div className="hero-content">
            <div className="hero-status">
              <span className="status-dot blink"></span>
              Status: Active Routing
            </div>
            
            <h1 className="hero-title">
              Prince Sarkar
            </h1>
            
            <div className="hero-subtitle glow-text">
              Networking Engineer
            </div>
            
            <p className="hero-description">
              Dedicated networking professional specializing in designing, implementing, and securing modern IT network topologies. Currently building routing and switching infrastructure configurations.
            </p>
            
            <div className="hero-buttons">
              <button onClick={() => handleNavLinkClick("about")} className="btn-primary">
                Explore Profile
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
              <button onClick={() => handleNavLinkClick("contact")} className="btn-secondary">
                Get In Touch
              </button>
            </div>
          </div>

          {/* Interactive Terminal Window */}
          <div className="terminal-window">
            <div className="terminal-header">
              <div className="terminal-buttons">
                <span className="terminal-btn btn-close"></span>
                <span className="terminal-btn btn-min"></span>
                <span className="terminal-btn btn-max"></span>
              </div>
              <div className="terminal-title">SarkarOS@Gateway ~ ssh</div>
            </div>
            <div className="terminal-body">
              {terminalLines.map((line, idx) => (
                <div key={idx} className="terminal-line">
                  {line.type === "cmd" && <span className="terminal-prompt">$</span>}
                  <span className={`terminal-${line.type}`}>
                    {line.text}
                  </span>
                </div>
              ))}
              <div className="terminal-line">
                <span className="terminal-prompt">$</span>
                <span className="cursor-blink" style={{ width: "8px", display: "inline-block" }}></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-container" style={{ borderTop: "1px solid rgba(0, 242, 254, 0.05)" }}>
        <h2 className="section-title">About Me</h2>
        
        <div className="about-grid">
          <div className="about-photo-wrapper">
            <div className="about-photo-frame">
              <Image 
                src="/prience.jpeg" 
                alt="Prince Sarkar" 
                width={340} 
                height={340} 
                className="about-photo-img"
                priority
              />
            </div>
            <div className="photo-overlay-decor"></div>
          </div>

          <div className="about-details">
            <h3 style={{ fontSize: "1.8rem", marginBottom: "16px", color: "var(--accent-cyan)" }}>
              Networking Specialist & Systems Explorer
            </h3>
            
            <p className="about-bio">
              Hello! I am <strong>Prince Sarkar</strong>. I am currently in my 7th semester of the <strong>Diploma in Engineering</strong> program at <strong>Satkhira Polytechnic Institute</strong>. 
            </p>
            
            <p className="about-bio" style={{ color: "var(--text-secondary)", marginBottom: "32px" }}>
              My primary passion lies in the architecture of physical and virtual networks. I focus on understanding network flow, routing protocols, firewalls, and troubleshooting complex connectivity issues. I believe in writing clean setups, simulating topologies, and deploying secure servers that form the bedrock of digital systems.
            </p>

            <div className="about-info-grid">
              <div className="info-item">
                <span className="info-label">Current Education</span>
                <span className="info-value">Diploma in Engineering (7th Sem)</span>
              </div>
              <div className="info-item">
                <span className="info-label">Institution</span>
                <span className="info-value">Satkhira Polytechnic Institute</span>
              </div>
              <div className="info-item">
                <span className="info-label">Email Address</span>
                <span className="info-value">
                  <a href="mailto:sarkarprince35@gmail.com">sarkarprince35@gmail.com</a>
                </span>
              </div>
              <div className="info-item">
                <span className="info-label">Social Profile</span>
                <span className="info-value">
                  <a 
                    href="https://www.facebook.com/prince.sarkar.2527?rdid=ciue5RMJ3kBfdE9a&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1HEVzXDnvq%2F%3Fref%3D1#" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    Facebook Profile
                  </a>
                </span>
              </div>
            </div>

            <div>
              <button onClick={() => handleNavLinkClick("resume")} className="btn-primary">
                View My Resume & Skills
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Resume Section */}
      <section id="resume" className="section-container" style={{ borderTop: "1px solid rgba(0, 242, 254, 0.05)" }}>
        <h2 className="section-title">Resume</h2>

        <div className="resume-grid">
          
          {/* Education Timeline */}
          <div>
            <h3 style={{ fontSize: "1.5rem", marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-cyan)" strokeWidth="2">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/>
              </svg>
              Educational Qualifications
            </h3>

            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-content glass-panel">
                  <div className="timeline-date">Currently Pursuing</div>
                  <h4 style={{ fontSize: "1.15rem", marginBottom: "6px" }}>Diploma in Engineering</h4>
                  <p style={{ color: "var(--accent-cyan)", fontSize: "0.9rem", marginBottom: "12px", fontFamily: "var(--font-mono)" }}>
                    Satkhira Polytechnic Institute
                  </p>
                  <p style={{ fontSize: "0.9rem" }}>
                    Currently in the <strong>7th semester</strong>. Specializing in computer systems, network administration, routing principles, server configuration, and practical lab experiments.
                  </p>
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-content glass-panel">
                  <div className="timeline-date">Secondary Level</div>
                  <h4 style={{ fontSize: "1.15rem", marginBottom: "6px" }}>Secondary School Certificate (SSC)</h4>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", marginBottom: "12px" }}>
                    Completed academic secondary qualifications.
                  </p>
                  <p style={{ fontSize: "0.9rem" }}>
                    Established core science, mathematics, and fundamental computer basics that paved the way for polytechnic engineering studies.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Networking & Core Skills */}
          <div>
            <h3 style={{ fontSize: "1.5rem", marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-cyan)" strokeWidth="2">
                <rect x="2" y="2" width="20" height="8" rx="2" ry="2"/>
                <rect x="2" y="14" width="20" height="8" rx="2" ry="2"/>
                <line x1="6" y1="6" x2="6.01" y2="6"/>
                <line x1="6" y1="18" x2="6.01" y2="18"/>
              </svg>
              Technical Expertise
            </h3>
            
            <p style={{ marginBottom: "24px", color: "var(--text-secondary)" }}>
              Equipped with a solid foundation in computer networks, infrastructure management, and hardware troubleshooting.
            </p>

            <div className="skills-grid" style={{ gridTemplateColumns: "1fr", gap: "20px", marginTop: "0" }}>
              
              <div className="skill-card glass-panel" style={{ padding: "20px" }}>
                <div className="skill-header">
                  <span className="skill-name">Routing & Switching (OSPF, RIP, VLAN)</span>
                  <span className="skill-percentage">85%</span>
                </div>
                <div className="skill-bar-bg">
                  <div className="skill-bar-fill" style={{ width: "85%" }}></div>
                </div>
              </div>

              <div className="skill-card glass-panel" style={{ padding: "20px" }}>
                <div className="skill-header">
                  <span className="skill-name">Network Simulation (Cisco Packet Tracer)</span>
                  <span className="skill-percentage">90%</span>
                </div>
                <div className="skill-bar-bg">
                  <div className="skill-bar-fill" style={{ width: "90%" }}></div>
                </div>
              </div>

              <div className="skill-card glass-panel" style={{ padding: "20px" }}>
                <div className="skill-header">
                  <span className="skill-name">Network Security & Firewalls (ACL, NAT)</span>
                  <span className="skill-percentage">75%</span>
                </div>
                <div className="skill-bar-bg">
                  <div className="skill-bar-fill" style={{ width: "75%" }}></div>
                </div>
              </div>

              <div className="skill-card glass-panel" style={{ padding: "20px" }}>
                <div className="skill-header">
                  <span className="skill-name">Linux System Administration (Debian, Ubuntu)</span>
                  <span className="skill-percentage">70%</span>
                </div>
                <div className="skill-bar-bg">
                  <div className="skill-bar-fill" style={{ width: "70%" }}></div>
                </div>
              </div>

              <div className="skill-card glass-panel" style={{ padding: "20px" }}>
                <div className="skill-header">
                  <span className="skill-name">IP Subnetting & Network Troubleshooting</span>
                  <span className="skill-percentage">95%</span>
                </div>
                <div className="skill-bar-bg">
                  <div className="skill-bar-fill" style={{ width: "95%" }}></div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section-container" style={{ borderTop: "1px solid rgba(0, 242, 254, 0.05)" }}>
        <h2 className="section-title">Projects</h2>
        
        <p style={{ textAlign: "center", maxWidth: "600px", margin: "-30px auto 50px", color: "var(--text-secondary)" }}>
          A display of academic configurations, network simulation templates, and systems deployments. 
          <em> (Upcoming lab configurations and personal projects will be updated here shortly)</em>
        </p>

        <div className="projects-grid">
          
          <div className="project-card glass-panel">
            <span className="project-badge">Configuration Simulation</span>
            <h3>Enterprise LAN Topology</h3>
            <p>
              A complete network architecture designed in Cisco Packet Tracer simulating a multi-department enterprise. Implements VLAN segmentation, Inter-VLAN routing, OSPF dynamic routing, and redundant core layers.
            </p>
            <div className="project-tech">
              <span className="tech-tag">Packet Tracer</span>
              <span className="tech-tag">VLAN</span>
              <span className="tech-tag">OSPF</span>
              <span className="tech-tag">Cisco iOS</span>
            </div>
            <div className="project-link-placeholder">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>
              </svg>
              <span>Topology Blueprint Pending</span>
            </div>
          </div>

          <div className="project-card glass-panel">
            <span className="project-badge">Security Concept</span>
            <h3>Gateway NAT & Firewall Rules</h3>
            <p>
              A sandbox router configuration establishing access control lists (ACLs) to block unauthorized packets, alongside Network Address Translation (NAT/PAT) setups to manage internet access for private networks securely.
            </p>
            <div className="project-tech">
              <span className="tech-tag">ACL</span>
              <span className="tech-tag">NAT/PAT</span>
              <span className="tech-tag">Network Security</span>
            </div>
            <div className="project-link-placeholder">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
              <span>Security Rules Checklist Pending</span>
            </div>
          </div>

          <div className="project-card glass-panel">
            <span className="project-badge">Systems Config</span>
            <h3>Linux Intranet Infrastructure</h3>
            <p>
              Deploying core intranet services on an Ubuntu Server environment, configuring BIND9 for local Domain Name System (DNS) resolution, and Kea/DHCP server for dynamic client IP assignments.
            </p>
            <div className="project-tech">
              <span className="tech-tag">Ubuntu Server</span>
              <span className="tech-tag">DHCP</span>
              <span className="tech-tag">DNS (BIND9)</span>
            </div>
            <div className="project-link-placeholder">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/>
              </svg>
              <span>Infrastructure Specs Pending</span>
            </div>
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-container" style={{ borderTop: "1px solid rgba(0, 242, 254, 0.05)", paddingBottom: "140px" }}>
        <h2 className="section-title">Get In Touch</h2>
        
        <div className="contact-card glass-panel">
          <h3 className="glow-text">Establish a Connection</h3>
          <p>
            I am always open to discussing networking designs, internship opportunities, troubleshooting ideas, or standard technology setups. Shoot me an email or follow my social profiles!
          </p>

          <div className="contact-actions">
            <button className="contact-email-btn" onClick={handleCopyEmail}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-cyan)" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              <span>sarkarprince35@gmail.com</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginLeft: "8px", opacity: 0.6 }}>
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
              </svg>
            </button>

            {copied && (
              <span style={{ color: "var(--accent-green)", fontSize: "0.85rem", fontFamily: "var(--font-mono)" }}>
                ✓ Email copied to clipboard! (Connection established)
              </span>
            )}

            <div className="social-links">
              <a 
                href="https://www.facebook.com/prince.sarkar.2527?rdid=ciue5RMJ3kBfdE9a&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1HEVzXDnvq%2F%3Fref%3D1#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-icon-btn"
                title="Connect on Facebook"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>Designed & Developed by Prince Sarkar &copy; {new Date().getFullYear()}</p>
        <p style={{ marginTop: "8px", fontSize: "0.75rem" }}>
          Routing Node Status: <span>ONLINE</span> | Frame Latency: <span>1.02ms</span>
        </p>
      </footer>
    </div>
  );
}
