import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const [isVisible, setIsVisible] = useState({});
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[id^="section-"]').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const partners = [
    'https://cdn.prod.website-files.com/68529e1f6436d005a0ac2c80/68552e7306ae7b1e6721ffba_logo-privia%201.png',
    'https://cdn.prod.website-files.com/68529e1f6436d005a0ac2c80/68552e7306ae7b1e6721ffbe_logo-priority%20(1).png',
    'https://cdn.prod.website-files.com/68529e1f6436d005a0ac2c80/68552e7406ae7b1e6721ffc1_texas-oncology-colored.svg',
    'https://cdn.prod.website-files.com/68529e1f6436d005a0ac2c80/68552e7406ae7b1e6721ffc2_ochsner-alt.png',
    'https://cdn.prod.website-files.com/68529e1f6436d005a0ac2c80/68552e7406ae7b1e6721ffc0_Commons-clinic-dark.svg',
    'https://cdn.prod.website-files.com/68529e1f6436d005a0ac2c80/68552e7306ae7b1e6721ffbc_logo-covenant.png',
    'https://cdn.prod.website-files.com/68529e1f6436d005a0ac2c80/68552e7306ae7b1e6721ffb7_MedCura-Health-Logo-Horizontal_Lockup-Color.svg',
    'https://cdn.prod.website-files.com/68529e1f6436d005a0ac2c80/68552e7406ae7b1e6721ffc4_Pearl-Health-Logo_color.svg',
  ];

  const ehrLogos = [
    'https://cdn.prod.website-files.com/65d79b481b4c5692f91141de/686ecc0af9070ad3528ef112_athenahealth.svg',
    'https://cdn.prod.website-files.com/65d79b481b4c5692f91141de/686ecc0a19929a771cecdd22_eClinicalWorks.svg',
    'https://cdn.prod.website-files.com/65d79b481b4c5692f91141de/686ecc0acb3bd43cb6997928_Epic.svg',
    'https://cdn.prod.website-files.com/65d79b481b4c5692f91141de/686ecc0a780bf6c94d43a47a_flatiron.svg',
    'https://cdn.prod.website-files.com/68529e1f6436d005a0ac2c80/6895c9989f4c7608054657a7_ontada.png',
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero-section" id="section-hero">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              More than just<br />documenting care.<br />
              <span className="text-blue">Simplifying it.</span>
            </h1>
            <p className="hero-subtitle">
              Meet the ambient OS that takes care of your most complex workflows. 
              From specialty documentation and coding, to data delivery where it's needed most.
            </p>
            <Link to="/contact" className="btn-hero">REQUEST A DEMO</Link>
          </div>
          <div className="hero-mockup-container" style={{ transform: `translateY(${scrollY * 0.1}px)` }}>
            <img 
              src="https://cdn.prod.website-files.com/68529e1f6436d005a0ac2c80/68543b346eee76153a6d58f0_waves.svg" 
              alt="Waves" 
              className="hero-waves"
            />
            <div className="hero-mockup-wrapper">
              <img 
                src="https://cdn.prod.website-files.com/68529e1f6436d005a0ac2c80/6895cc859d1f96a983ce6021_Note.png" 
                alt="Clinical Note" 
                className="mockup-note"
              />
              <div className="mockup-phone-container">
                <img 
                  src="https://cdn.prod.website-files.com/68529e1f6436d005a0ac2c80/6895c64aa3fc292cc44ae5e0_iPhone%20recording.svg" 
                  alt="Recording" 
                  className="mockup-phone"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Logo Carousel */}
      <section className="partners-section" id="section-partners">
        <div className="partners-carousel">
          <div className="carousel-track">
            {[...partners, ...partners, ...partners].map((logo, index) => (
              <div key={index} className="partner-logo">
                <img src={logo} alt="Partner" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Discover Features */}
      <section className="discover-section" id="section-discover">
        <div className="container">
          <h2 className="section-title-center">Discover the power of ambient AI</h2>
          
          <div className="features-grid">
            <div className={`feature-card ${isVisible['section-discover'] ? 'fade-in-up' : ''}`}>
              <img src="https://cdn.prod.website-files.com/65d79b481b4c5692f91141de/686ed447781aea4a20672b3e_Img.webp" alt="AI Medical Scribe" />
              <h3>AI Medical Scribe</h3>
              <p>The most advanced speech recognition models document the natural conversation between clinician and patient.</p>
              <Link to="/solutions/ai-medical-scribe" className="feature-link">Explore AI medical scribe →</Link>
            </div>

            <div className={`feature-card ${isVisible['section-discover'] ? 'fade-in-up' : ''}`} style={{ animationDelay: '0.1s' }}>
              <img src="https://cdn.prod.website-files.com/68529e1f6436d005a0ac2c80/68961904131669e4742b87e5_Img-1.webp" alt="AI Pre-charting" />
              <h3>AI Pre-charting</h3>
              <p>Walk into visits prepared, connected to the full context of care, and focused on what matters most.</p>
              <Link to="/solutions/ai-medical-scribe/pre-charting" className="feature-link">Explore AI Pre-charting →</Link>
            </div>

            <div className={`feature-card ${isVisible['section-discover'] ? 'fade-in-up' : ''}`} style={{ animationDelay: '0.2s' }}>
              <img src="https://cdn.prod.website-files.com/68529e1f6436d005a0ac2c80/6895c7d2d08df7791bad18be_Img-1.webp" alt="AI Coding" />
              <h3>AI Coding</h3>
              <p>Automate complete and compliant coding with real-time insights and audit-ready documentation.</p>
              <Link to="/solutions/ai-coding" className="feature-link">Explore ai coding →</Link>
            </div>

            <div className={`feature-card ${isVisible['section-discover'] ? 'fade-in-up' : ''}`} style={{ animationDelay: '0.3s' }}>
              <img src="https://cdn.prod.website-files.com/68529e1f6436d005a0ac2c80/68faaaccb72b57662eb9bd54_home%20page.webp" alt="Customization" />
              <h3>Customization Studio</h3>
              <p>DeepScribe intuitively learns your style and voice, evolves as you go, and gives you nearly limitless options to fine tune every detail.</p>
              <Link to="/solutions/customization-studio" className="feature-link">Explore Customization →</Link>
            </div>

            <div className={`feature-card ${isVisible['section-discover'] ? 'fade-in-up' : ''}`} style={{ animationDelay: '0.4s' }}>
              <img src="https://cdn.prod.website-files.com/68529e1f6436d005a0ac2c80/6895c899c7ac39d4fa305c58_Img-3.webp" alt="DeepScribe Assist" />
              <h3>DeepScribe Assist</h3>
              <p>Key insights surface at the point of care, helping health systems achieve their most important quality goals.</p>
              <Link to="/solutions/deepscribe-assist" className="feature-link">Explore deepscribe assist →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Oncology Section */}
      <section className="oncology-section" id="section-oncology">
        <div className="container">
          <div className="oncology-content">
            <div className={`oncology-text ${isVisible['section-oncology'] ? 'slide-in-left' : ''}`}>
              <h2>Ambient AI made for oncology</h2>
              <p>With 1.3 million oncology visits captured per year, DeepScribe is the leading ambient system for cancer care, with oncology-specific AI that's ideal for longitudinal care.</p>
              <ul className="oncology-features">
                <li>Comprehensive pre-charting for oncologists</li>
                <li>Context-aware notes</li>
                <li>Automated interval history documented</li>
              </ul>
              <div className="oncology-actions">
                <Link to="/contact" className="btn-secondary">Request a demo</Link>
                <Link to="/specialties/oncology" className="btn-link-dark">Learn more</Link>
              </div>
            </div>
            <div className={`oncology-image ${isVisible['section-oncology'] ? 'slide-in-right' : ''}`}>
              <img src="https://cdn.prod.website-files.com/68529e1f6436d005a0ac2c80/68c49255b917eb3c98ddaa4a_oncology%20homepage.webp" alt="Oncology" />
            </div>
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="workflow-section" id="section-workflow">
        <div className="container">
          <h2 className="section-title-center">Less work. Better care.</h2>
          <p className="section-subtitle-center">Automate tasks and share key patient data at just the right time. Improve clinical and financial outcomes.</p>
          
          <div className="workflow-grid">
            <div className={`workflow-card ${isVisible['section-workflow'] ? 'fade-in-up' : ''}`}>
              <h3>Pre-visit</h3>
              <ul>
                <li>AI pre-charting</li>
                <li>HCC code insights</li>
              </ul>
              <img src="https://cdn.prod.website-files.com/68529e1f6436d005a0ac2c80/6895c8c2842b9921ca9062ed_Img-5.webp" alt="Pre-visit" />
            </div>

            <div className={`workflow-card ${isVisible['section-workflow'] ? 'fade-in-up' : ''}`} style={{ animationDelay: '0.2s' }}>
              <h3>During visit</h3>
              <ul>
                <li>Context aware documentation</li>
                <li>Deep personalization</li>
              </ul>
              <img src="https://cdn.prod.website-files.com/68529e1f6436d005a0ac2c80/6895c8cd233d27a7f1c2cb80_Img-6.webp" alt="During visit" />
            </div>

            <div className={`workflow-card ${isVisible['section-workflow'] ? 'fade-in-up' : ''}`} style={{ animationDelay: '0.4s' }}>
              <h3>Post-visit</h3>
              <ul>
                <li>Coding intelligence</li>
                <li>Automated ordering to EHR</li>
                <li>Diagnosis intelligence</li>
              </ul>
              <img src="https://cdn.prod.website-files.com/68529e1f6436d005a0ac2c80/68f00f8442b32686e263673d_post-visit.webp" alt="Post-visit" />
            </div>
          </div>
        </div>
      </section>

      {/* KLAS Score Section */}
      <section className="klas-section" id="section-klas">
        <div className="container">
          <div className="klas-content">
            <div className={`klas-text ${isVisible['section-klas'] ? 'fade-in' : ''}`}>
              <h3>DeepScribe achieves top scores in KLAS Spotlight Report</h3>
              <Link to="/klas" className="btn-link-dark">Read the report</Link>
            </div>
            <div className={`klas-score ${isVisible['section-klas'] ? 'fade-in' : ''}`}>
              <div className="score-number">98.8</div>
              <div className="score-label">out of 100</div>
              <p className="score-description">Overall performance score</p>
            </div>
          </div>
          <div className="klas-badges">
            <img src="https://cdn.prod.website-files.com/68529e1f6436d005a0ac2c80/6855b43acb32fc16734be210_soc2.webp" alt="SOC2" />
            <img src="https://cdn.prod.website-files.com/68529e1f6436d005a0ac2c80/6855b50c1342de325aca6f7b_hipaa.svg" alt="HIPAA" />
          </div>
        </div>
      </section>

      {/* Context Awareness */}
      <section className="context-section" id="section-context">
        <div className="container">
          <div className="context-content">
            <div className={`context-image ${isVisible['section-context'] ? 'slide-in-left' : ''}`}>
              <img src="https://cdn.prod.website-files.com/68529e1f6436d005a0ac2c80/6855c6f49515ba2198a09906_home-context-awareness.jpg" alt="Context" />
            </div>
            <div className={`context-text ${isVisible['section-context'] ? 'slide-in-right' : ''}`}>
              <span className="context-label">Context awareness</span>
              <h2>Smarter notes, informed by the whole picture</h2>
              <p>DeepScribe pulls forward the full scope of each patient's care journey, adapting it for the current day's note: past notes, labs, imaging, medications, diagnoses, and more.</p>
            </div>
          </div>
        </div>
      </section>

      {/* EHR Integrations */}
      <section className="ehr-section" id="section-ehr">
        <div className="container">
          <h3 className="ehr-title">DeepScribe integrates with the most widely used EHRs</h3>
          <Link to="/ehr-integrations" className="btn-link-dark">See integrations</Link>
          <div className="ehr-logos">
            <div className="ehr-track">
              {[...ehrLogos, ...ehrLogos, ...ehrLogos].map((logo, index) => (
                <div key={index} className="ehr-logo">
                  <img src={logo} alt="EHR" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section" id="section-testimonials">
        <div className="container">
          <h2 className="section-title-center">Trusted by leaders in healthcare</h2>
          <p className="section-subtitle-center">Discover why 80% of clinicians choose DeepScribe</p>
          
          <div className="testimonials-grid">
            <div className={`testimonial-card ${isVisible['section-testimonials'] ? 'fade-in-up' : ''}`}>
              <img src="https://cdn.prod.website-files.com/68529e1f6436d005a0ac2c80/6895c9fd179c1fda2e7afa68_texas-oncology.svg" alt="Texas Oncology" className="testimonial-logo" />
              <p>"This innovative technology not only allows our clinicians to reduce time spent on documentation by significant hours each day, but also strengthens our ability to deliver better care."</p>
              <div className="testimonial-author">
                <img src="https://cdn.prod.website-files.com/68529e1f6436d005a0ac2c80/6855dea7644063a6f99c77d7_steven-paulson-120px.jpg" alt="Author" />
                <div>
                  <div className="author-name">R. Steven Paulson, MD</div>
                  <div className="author-title">President & CEO</div>
                </div>
              </div>
            </div>

            <div className={`testimonial-card ${isVisible['section-testimonials'] ? 'fade-in-up' : ''}`} style={{ animationDelay: '0.2s' }}>
              <img src="https://cdn.prod.website-files.com/68529e1f6436d005a0ac2c80/6895ca03b433716b2588b63b_ochsner-health.svg" alt="Ochsner Health" className="testimonial-logo" />
              <p>"Our physicians can focus entirely on the patient, knowing that documentation is being completed seamlessly in the background."</p>
              <div className="testimonial-author">
                <img src="https://cdn.prod.website-files.com/68529e1f6436d005a0ac2c80/6855dea744af119abca706c5_jason-hill-120px.jpg" alt="Author" />
                <div>
                  <div className="author-name">Jason Hill, MD</div>
                  <div className="author-title">Innovation Officer</div>
                </div>
              </div>
            </div>

            <div className={`testimonial-card ${isVisible['section-testimonials'] ? 'fade-in-up' : ''}`} style={{ animationDelay: '0.4s' }}>
              <img src="https://cdn.prod.website-files.com/68529e1f6436d005a0ac2c80/6895ca09301ec67713373f20_covenant-healthcare.webp" alt="Covenant Healthcare" className="testimonial-logo" />
              <p>"DeepScribe is empowering us to alleviate the documentation burden, deliver exceptional patient care, and make good on our promise to prioritize clinician well-being."</p>
              <div className="testimonial-author">
                <img src="https://cdn.prod.website-files.com/68529e1f6436d005a0ac2c80/6895c9ee4df2d0c272b3e7dc_frank-fear-2-120px.jpg" alt="Author" />
                <div>
                  <div className="author-name">Frank Fear</div>
                  <div className="author-title">Chief Information Officer</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="cta-section" id="section-cta">
        <div className="cta-container">
          <div className={`cta-content ${isVisible['section-cta'] ? 'fade-in' : ''}`}>
            <h2>High-quality clinical notes. High-impact insights.</h2>
            <p>Learn how DeepScribe can help your organization deliver a better experience for patients and providers alike.</p>
            <Link to="/contact" className="btn-cta">Get in touch</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
