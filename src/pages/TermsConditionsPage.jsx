import React from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import "./legal.css";

const SectionCard = ({ title, children }) => (
  <motion.section
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    className="terms-section-card"
  >
    <h2 className="terms-section-title">{title}</h2>
    <div className="terms-section-content">{children}</div>
  </motion.section>
);

const TermsConditionsPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 40,
      scale: 0.95 
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <>
      <Helmet>
        <title>Terms & Conditions | Software Development Services – Partners</title>
        <meta
          name="description"
          content="Read Partners's terms and conditions for software development services, web development, mobile apps, and IT consulting projects."
        />
      </Helmet>

      <div className="terms-page">
        {/* Hero Section */}
        <section className="terms-hero">
          <div className="hero-background">
            <div className="blob blob-1"></div>
            <div className="blob blob-2"></div>
            <div className="blob blob-3"></div>
          </div>
          <div className="container">
            <motion.div
              className="hero-content"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="hero-subtitle">Legal</p>
              <h1 className="hero-title">
                Terms & <span className="gradient-text">Conditions</span>
              </h1>
              <p className="hero-description">
                These Terms & Conditions govern your use of mobile applications and services provided by Partners.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Content Section */}
        <section className="terms-content">
          <div className="container">
            <motion.div 
              className="terms-sections"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
            >
              <SectionCard title="Agreement">
                <p className="terms-text">By downloading or using our apps, you agree to these terms.</p>
              </SectionCard>

              <SectionCard title="1. Use of App">
                <p className="terms-text">You agree to use our apps only for lawful purposes.</p>
                <p className="terms-text">You must not misuse, hack, or attempt to damage the app.</p>
              </SectionCard>

              <SectionCard title="2. Intellectual Property">
                <p className="terms-text">All content including:</p>
                <ul className="terms-list">
                  <li>logo</li>
                  <li>design</li>
                  <li>graphics</li>
                  <li>app features</li>
                </ul>
                <p className="terms-text">are owned by Partners and protected by copyright laws.</p>
                <p className="terms-text">You may not copy or reuse without permission.</p>
              </SectionCard>

              <SectionCard title="3. User Responsibilities">
                <p className="terms-text">You agree:</p>
                <ul className="terms-list">
                  <li>not to misuse the app</li>
                  <li>not to upload harmful content</li>
                  <li>not to reverse engineer the app</li>
                </ul>
              </SectionCard>

              <SectionCard title="4. In-App Purchases & Ads">
                <p className="terms-text">Some apps may contain:</p>
                <ul className="terms-list">
                  <li>Ads</li>
                  <li>In-app purchases</li>
                </ul>
                <p className="terms-text">We are not responsible for third-party ad content.</p>
              </SectionCard>

              <SectionCard title="5. Account & Data">
                <p className="terms-text">If login features exist:</p>
                <ul className="terms-list">
                  <li>You are responsible for your account</li>
                  <li>Do not share login details</li>
                </ul>
              </SectionCard>

              <SectionCard title="6. Limitation of Liability">
                <p className="terms-text">We are not responsible for:</p>
                <ul className="terms-list">
                  <li>data loss</li>
                  <li>device damage</li>
                  <li>indirect damages</li>
                </ul>
                <p className="terms-text">Use app at your own risk.</p>
              </SectionCard>

              <SectionCard title="7. Changes to Terms">
                <p className="terms-text">We may update terms anytime.</p>
                <p className="terms-text">Continued use means you accept changes.</p>
              </SectionCard>

              <SectionCard title="8. Contact">
                <p className="terms-text">Partners</p>
                <p className="terms-text">
                  <a className="terms-link" href="mailto:info@partners.com">info@partners.com</a>
                </p>
                <p className="terms-text">
                  <a className="terms-link" href="https://partners.com" target="_blank" rel="noopener noreferrer">https://partners.com</a>
                </p>
              </SectionCard>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default TermsConditionsPage;
