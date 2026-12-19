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
    className="privacy-section-card"
  >
    <h2 className="privacy-section-title">{title}</h2>
    <div className="privacy-section-content">{children}</div>
  </motion.section>
);

const PrivacyPolicyPage = () => {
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
        <title>Privacy Policy | Data Protection & Security – Partners</title>
        <meta
          name="description"
          content="Read Partners's privacy policy for software development services. Learn how we protect your data in web development, mobile apps, and IT consulting projects."
        />
      </Helmet>

      <div className="privacy-page">
        {/* Hero Section */}
        <section className="privacy-hero">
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
                Privacy <span className="gradient-text">Policy</span>
              </h1>
              <p className="hero-description">
                This Privacy Policy applies to mobile applications and services developed and published by Partners ("we", "our", or "us").
              </p>
              <p className="hero-description-secondary">
                This page provides a general overview of how we collect, use, and protect user information across our applications and services.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Content Section */}
        <section className="privacy-content">
          <div className="container">
            <motion.div 
              className="privacy-sections"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
            >

              <SectionCard title="1. Information We Collect">
                <p className="privacy-text">
                  We may collect limited information to improve our apps and provide a better user experience.
                </p>
                <p className="privacy-text">Types of information may include:</p>
                <ul className="privacy-list">
                  <li>Device information (device type, OS version, language)</li>
                  <li>App usage data and analytics</li>
                  <li>Crash logs and performance data</li>
                  <li>Advertising ID (for ad personalization, where applicable)</li>
                </ul>
                <p className="privacy-text">We do <strong>not</strong> sell personal data to any third party.</p>
              </SectionCard>

              <SectionCard title="2. How We Use Information">
                <p className="privacy-text">We use collected data to:</p>
                <ul className="privacy-list">
                  <li>Improve app performance and user experience</li>
                  <li>Fix bugs and crashes</li>
                  <li>Show relevant ads (where ads are enabled in the app)</li>
                  <li>Provide customer support</li>
                </ul>
              </SectionCard>

              <SectionCard title="3. Advertising">
                <p className="privacy-text">Some of our apps may show third-party ads via Google AdMob. Ad networks may collect:</p>
                <ul className="privacy-list">
                  <li>Device identifiers</li>
                  <li>Non-personal usage data</li>
                </ul>
                <p className="privacy-text">
                  You can reset your advertising ID at any time from your device settings.
                </p>
              </SectionCard>

              <SectionCard title="4. Data Sharing">
                <p className="privacy-text">We do <strong>not</strong> sell or rent personal data.</p>
                <p className="privacy-text">We may share limited data with trusted partners (analytics providers, ad networks) solely for the purpose of improving our services.</p>
              </SectionCard>

              <SectionCard title="5. Data Security">
                <p className="privacy-text">We take reasonable security measures to protect user data, including app sandboxing and encrypted data in transit where applicable.</p>
                <p className="privacy-text">No internet service is 100% secure. We will notify users of any significant security changes.</p>
              </SectionCard>

              <SectionCard title="6. User Rights">
                <p className="privacy-text">Users can:</p>
                <ul className="privacy-list">
                  <li>Delete any app at any time to remove locally stored data</li>
                  <li>Reset their advertising ID from device settings</li>
                  <li>Contact us to request deletion of any data we may hold</li>
                  <li>Opt out of analytics where applicable</li>
                </ul>
              </SectionCard>

              <SectionCard title="7. Children&apos;s Privacy">
                <p className="privacy-text">
                  We take children&apos;s privacy seriously. Applications we publish that are designed for children comply with the Google Play Families Policy and applicable child data protection regulations.
                </p>
                <p className="privacy-text">We do not knowingly collect personal information from children under 13 without appropriate safeguards.</p>
              </SectionCard>

              <SectionCard title="8. Changes to This Policy">
                <p className="privacy-text">We may update this Privacy Policy from time to time. The updated version will be posted on this page. Continued use of our apps after changes constitutes acceptance of the updated policy.</p>
              </SectionCard>

              <SectionCard title="9. Contact Us">
                <p className="privacy-text">If you have any questions about this Privacy Policy, please contact us:</p>
                <p className="privacy-text"><strong>Company:</strong> Partners</p>
                <p className="privacy-text">
                  <strong>Email:</strong>{" "}
                  <a className="privacy-link" href="mailto:info@partners.com">info@partners.com</a>
                </p>
                <p className="privacy-text">
                  <strong>Phone:</strong>{" "}
                  <a className="privacy-link" href="tel:+916582519480">+91 6582519480</a>
                </p>
              </SectionCard>

            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default PrivacyPolicyPage;
