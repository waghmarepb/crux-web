
'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import GeometricHero from '../components/GeometricHero';
import ParticleBackground from '../components/ParticleBackground';
import FlowParticles from '../components/FlowParticles';
import HeroParticles from '../components/HeroParticles';
import {
  FaWhatsapp,
  FaPrint,
  FaMicrophone,
  FaShareAlt,
  FaFileInvoice,
  FaGooglePlay,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
  FaBook,
  FaRupeeSign
} from 'react-icons/fa';

export default function Home() {

  useEffect(() => {
    // Basic Intersection Observer for scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          // Add a class for CSS animations if needed, 
          // reusing existing 'scroll-reveal' logic from global CSS if mapped, 
          // or just simple opacity transition.
          (entry.target as HTMLElement).style.opacity = '1';
          (entry.target as HTMLElement).style.transform = 'translateY(0)';
        }
      });
    }, observerOptions);

    document.querySelectorAll('.scroll-reveal').forEach(el => {
      observer.observe(el);
      // Set initial state
      (el as HTMLElement).style.opacity = '0';
      (el as HTMLElement).style.transform = 'translateY(30px)';
      (el as HTMLElement).style.transition = 'all 0.8s ease';
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main>
      {/* Header */}
      <header>
        <div className="nav-container">
          <a href="#" className="nav-logo">
            <img src="/assets/logo.png" alt="CRUX Logo" style={{ height: '40px', width: 'auto' }} />
            CRUX<span>.</span>
          </a>
          <nav className="nav-links">
            <a href="#how-it-works" className="nav-link">How it Works</a>
            <a href="#features" className="nav-link">Features</a>
            <a href="#why-free" className="nav-link">Why Free?</a>
            <a href="#support" className="nav-link">Support</a>
            <a href="#download" className="nav-btn">Download App</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <HeroParticles />
        <div className="hero-container">
          <div className="hero-content">
            <div className="made-in-india-badge">
              🇮🇳 Made for Indian Business
            </div>
            <h1 className="logo-hero">Bharat ka <span>Smart</span> Billing App</h1>
            <p className="tagline">Create GST Invoices, Print Thermal Receipts & Share on WhatsApp in 10 seconds.</p>

            <div style={{ marginTop: '2rem', marginBottom: '3rem', display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <a href="#download" className="cta-button play-store-btn">
                <FaGooglePlay className="play-icon" />
                <div className="play-text">
                  <span className="play-small">Get it on</span>
                  <span className="play-large">Google Play</span>
                </div>
              </a>
              <a href="#demo" className="secondary-cta">
                Watch Demo →
              </a>
            </div>

            <div className="hero-features">
              <div className="hero-badge">
                <FaRupeeSign color="#FF6B35" /> GST Compliant
              </div>
              <div className="hero-badge" style={{ color: '#25D366' }}>
                <FaWhatsapp size={20} /> WhatsApp Share
              </div>
              <div className="hero-badge" style={{ color: '#004E89' }}>
                <FaPrint size={20} /> Thermal Print
              </div>
            </div>
          </div>
          <div className="hero-image-container">
            <div className="hero-blob"></div>
            {/* Using standard img tag for now to avoid needing width/height config if complex, or Next Image with fill */}
            <img src="/assets/app_dashboard_mockup.png" alt="CRUX App Dashboard" className="hero-image" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features" id="features">
        <h2 className="section-title scroll-reveal">Powerful Features</h2>
        <p className="section-subtitle scroll-reveal">Everything you need to create professional invoices in seconds</p>

        <div className="features-grid">
          <div className="feature-card scroll-reveal">
            <div className="feature-icon-wrapper">
              <FaMicrophone />
            </div>
            <h3 className="feature-title">Voice to Bill</h3>
            <p className="feature-description">Just speak item names and prices in Hindi or English. CRUX automatically creates the bill. "Ek chai aur do samosa" - Try it!</p>
          </div>

          <div className="feature-card scroll-reveal">
            <div className="feature-icon-wrapper" style={{ color: '#25D366' }}>
              <FaWhatsapp />
            </div>
            <h3 className="feature-title" style={{ color: '#25D366' }}>WhatsApp Sharing</h3>
            <p className="feature-description">Send professional invoices directly to your customer's WhatsApp in one click. No need to save numbers or print paper.</p>
          </div>

          <div className="feature-card scroll-reveal">
            <div className="feature-icon-wrapper">
              <FaFileInvoice />
            </div>
            <h3 className="feature-title">GST Ready</h3>
            <p className="feature-description">Perfect for Composition or Regular dealers. Add HSN codes, GST numbers, and generate compliant tax invoices instantly.</p>
          </div>

          <div className="feature-card scroll-reveal">
            <div className="feature-icon-wrapper" style={{ color: '#004E89' }}>
              <FaPrint />
            </div>
            <h3 className="feature-title">Thermal Printing</h3>
            <p className="feature-description">Connect any Bluetooth Thermal Printer and print receipts instantly on the go. Supports 58mm and 80mm.</p>
          </div>


        </div>
      </section>

      {/* Support Section */}
      <section className="support-section" id="support">
        <ParticleBackground />
        <div className="support-container">
          <div className="support-content scroll-reveal">
            <span className="support-badge">🤝 24/7 Support</span>
            <h2 className="support-title">We're here to help you grow</h2>
            <p className="support-subtitle">Stuck somewhere? Need help with GST? Our team is available 7 days a week to ensure your business never stops.</p>

            <div className="support-options">
              <a href="#" className="support-card whatsapp-card">
                <div className="support-icon-box whatsapp-icon">
                  <FaWhatsapp />
                </div>
                <div className="support-text-box">
                  <h3>Chat on WhatsApp</h3>
                  <p>Get instant replies</p>
                </div>
                <div className="arrow-icon">→</div>
              </a>

              <a href="#" className="support-card call-card">
                <div className="support-icon-box call-icon">
                  <FaMicrophone />
                </div>
                <div className="support-text-box">
                  <h3>Call Support</h3>
                  <p>+91 98765 43210</p>
                </div>
                <div className="arrow-icon">→</div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works-section" id="how-it-works">
        <h2 className="section-title">How It Works</h2>
        <p className="section-subtitle">Create a bill in just 3 simple steps</p>

        <div className="steps-container">
          <div className="step-card">
            <div className="step-number">1</div>
            <div className="step-icon mic-wrapper"><FaMicrophone className="mic-anim" /></div>
            <h3>Tap Mic</h3>
            <p>Press the microphone button on the dashboard.</p>
          </div>
          <div className="step-line"></div>
          <div className="step-card">
            <div className="step-number">2</div>
            <div className="step-icon coin-wrapper"><FaRupeeSign className="coin-anim" /></div>
            <h3>Speak Items</h3>
            <p>Say "2 Masala Dosa 100 rupees" in your language.</p>
          </div>
          <div className="step-line"></div>
          <div className="step-card">
            <div className="step-number">3</div>
            <div className="step-icon print-wrapper"><FaPrint className="print-anim" /></div>
            <h3>Print / Share</h3>
            <p>Bill is ready! Print via thermal printer or share on WhatsApp.</p>
          </div>
        </div>
      </section>

      {/* Free Section */}
      <section className="free-section" id="why-free">
        <FlowParticles />
        <div className="free-content">
          <h2 className="free-title">100% Free</h2>
          <p className="free-text">No hidden fees. No premium tiers. No limitations. CRUX gives you everything you need without asking for anything in return.</p>

          <div className="unlimited-list">
            <div className="unlimited-item">∞ Customers</div>
            <div className="unlimited-item">∞ Products</div>
            <div className="unlimited-item">∞ Invoices</div>
            <div className="unlimited-item">∞ Sharing</div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="comparison-section">
        <h2 className="section-title">Why Business Owners Choose CRUX</h2>
        <p className="section-subtitle">See why we are better than other invoice apps in the market</p>

        <div className="comparison-container">
          {/* Other Apps Card */}
          <div className="comparison-card other-card">
            <div className="card-header">
              <h3>Other Invoice Apps</h3>
              <p>Standard Market Options</p>
            </div>
            <ul className="comparison-list">
              <li className="bad">❌ Monthly Subscription Fees</li>
              <li className="bad">❌ Manual Typing Required</li>
              <li className="bad">❌ Complex Interface</li>
              <li className="bad">❌ No Thermal Printing Support</li>
              <li className="bad">❌ Limited Free Invoices</li>
            </ul>
          </div>

          {/* CRUX Card */}
          <div className="comparison-card crux-card">
            <div className="card-badge">Best Choice</div>
            <div className="card-header">
              <h3>CRUX App</h3>
              <p>The Smart Way to Bill</p>
            </div>
            <ul className="comparison-list">
              <li className="good">✅ <strong>100% Free</strong></li>
              <li className="good">✅ <strong>Voice-First Creation</strong></li>
              <li className="good">✅ <strong>Super Easy Interface</strong></li>
              <li className="good">✅ <strong>Real-Time Thermal Print</strong></li>
              <li className="good">✅ <strong>Unlimited Everything</strong></li>
            </ul>
            <a href="#download" className="crux-btn">Switch to CRUX</a>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <h2 className="section-title">Trusted by Vyaparis</h2>
        <p className="section-subtitle">See what Indian business owners are saying about CRUX</p>

        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p className="review-text">"Pehle bill banane mein bahut time lagta tha. Ab bas bolta hoon aur bill ready. CRUX ne mera 2 ghanta daily bachaya hai."</p>
            <div className="reviewer-info">
              <div className="reviewer-avatar">RK</div>
              <div>
                <h4>Ramesh Kumar</h4>
                <p>Kirana Store Owner, Delhi</p>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p className="review-text">"Best app for thermal printing. I use a generic bluetooth printer and it works perfectly. formatting is very professional."</p>
            <div className="reviewer-info">
              <div className="reviewer-avatar">AP</div>
              <div>
                <h4>Amit Patel</h4>
                <p>Hardware Shop, Gujarat</p>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p className="review-text">"My customers love getting bills on WhatsApp. It looks very professional and they can pay me online easily."</p>
            <div className="reviewer-info">
              <div className="reviewer-avatar">PS</div>
              <div>
                <h4>Priya Singh</h4>
                <p>Boutique Owner, Bangalore</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <h2 className="section-title">Common Questions</h2>
        <div className="faq-container">
          <div className="faq-item">
            <h3>Is CRUX really free?</h3>
            <p>Yes, CRUX is 100% free to use. There are no hidden charges, subscription fees, or limits on invoices.</p>
          </div>
          <div className="faq-item">
            <h3>Does it work offline?</h3>
            <p>Yes! You can create and save invoices even without the internet. Data syncs when you come online.</p>
          </div>
          <div className="faq-item">
            <h3>Is my data safe?</h3>
            <p>Absolutely. We use bank-grade encryption to store your data securely in the cloud.</p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta-section" id="download">
        <GeometricHero />
        <div className="final-cta-content">
          <h2>Ready to upgrade your business?</h2>
          <p>Join 10,000+ Smart Vyaparis today.</p>
          <a href="#" className="final-download-btn">
            <FaGooglePlay style={{ marginRight: '10px' }} /> Download CRUX Now
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer-widgets">
        <div className="footer-grid">
          <div className="footer-brand">
            <h2>CRUX<span>.</span></h2>
            <p>Empowering Indian SMEs with smart, voice-first technology. Helping Shopkeepers, Wholesalers, and Distributors grow their business.</p>
            <div className="footer-social">
              <a href="#" className="social-icon"><FaInstagram /></a>
              <a href="#" className="social-icon"><FaTwitter /></a>
              <a href="#" className="social-icon"><FaLinkedin /></a>
            </div>
          </div>

          <div className="footer-col">
            <h3>Product</h3>
            <ul className="footer-links">
              <li><a href="#">Invoice Maker</a></li>
              <li><a href="#">GST Billing</a></li>
              <li><a href="#">Inventory</a></li>
              <li><a href="#">Thermal Printing</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Resources</h3>
            <ul className="footer-links">
              <li><a href="#">GST Calculator</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Tutorials</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Contact</h3>
            <ul className="footer-links">
              <li><a href="#">support@crux.in</a></li>
              <li><a href="#">+91 98765 43210</a></li>
              <li><a href="#">Bangalore, India</a></li>
            </ul>
          </div>
        </div>
      </footer>
      <div className="footer-bottom">
        <p>&copy; 2024 CRUX Technologies Pvt Ltd. All rights reserved.</p>
        <div className="made-in-india">
          Made with <span style={{ color: '#e25555' }}>❤️</span> in India 🇮🇳
        </div>
      </div>
    </main>
  );
}
