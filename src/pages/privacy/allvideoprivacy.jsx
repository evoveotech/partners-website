import React from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import "../legal.css";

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

const AllVideoPrivacyPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <>
      <Helmet>
        <title>Piracy & Copyright Policy — All Video Downloader & Player</title>
        <meta
          name="description"
          content="Piracy and copyright policy for the All Video Downloader & Player app — intellectual property rights, DMCA takedown procedure and user responsibilities."
        />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="privacy-page">
        {/* Hero Section */}
        <section className="privacy-hero">
          <div className="container">
            <motion.div
              className="hero-content"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="hero-subtitle">Legal</p>
              <h1 className="hero-title">
                All Video Downloader &amp; Player
              </h1>
              <p className="hero-description">
                Piracy &amp; Copyright Policy
              </p>
              <p className="hero-description-secondary">
                Effective Date: August 5, 2026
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

              <SectionCard title="1. Intellectual Property Rights Commitment">
                <p className="privacy-text">
                  We respect intellectual property rights and are committed to complying with all applicable copyright laws and regulations. Our Video Downloader App is designed to help users download videos for personal, non-commercial use only, in accordance with fair use principles and applicable laws.
                </p>
              </SectionCard>

              <SectionCard title="2. Copyright Policy">
                <p className="privacy-text">
                  We do not host, store, or distribute any copyrighted content on our servers. Our app serves as a tool to facilitate video downloads from publicly available sources. Users are solely responsible for ensuring that their use of downloaded content complies with applicable copyright laws and terms of service of the respective platforms.
                </p>
              </SectionCard>

              <SectionCard title="3. User Responsibilities">
                <p className="privacy-text">Users of our app agree to:</p>
                <ul className="privacy-list">
                  <li>Download videos only for personal, non-commercial use</li>
                  <li>Respect the intellectual property rights of content creators</li>
                  <li>Not redistribute downloaded content without proper authorization</li>
                  <li>Comply with the terms of service of the platforms from which they download content</li>
                  <li>Not use our app for any illegal purposes, including copyright infringement</li>
                </ul>
              </SectionCard>

              <SectionCard title="4. DMCA Takedown Policy">
                <p className="privacy-text">
                  We respond to valid DMCA (Digital Millennium Copyright Act) takedown notices and other legitimate copyright complaints. If you believe that your copyrighted work has been copied in a way that constitutes copyright infringement and is accessible through our app, please notify us immediately.
                </p>
              </SectionCard>

              <SectionCard title="5. DMCA Takedown Procedure">
                <p className="privacy-text">
                  To file a copyright infringement notification, please provide us with the following information:
                </p>
                <ul className="privacy-list">
                  <li>Your physical or electronic signature</li>
                  <li>Identification of the copyrighted work claimed to have been infringed</li>
                  <li>Identification of the material that is claimed to be infringing</li>
                  <li>Your contact information (address, phone number, email)</li>
                  <li>A statement of good faith belief that the use of the material is not authorized</li>
                  <li>A statement that the information in the notification is accurate</li>
                  <li>A statement that you are authorized to act on behalf of the copyright owner</li>
                </ul>
                <p className="privacy-text"><strong>Contact Information for DMCA Notices:</strong></p>
                <ul className="privacy-list">
                  <li>
                    Email:{" "}
                    <a className="privacy-link" href="mailto:raju.bajulal1606@gmail.com">raju.bajulal1606@gmail.com</a>
                  </li>
                  <li>Subject Line: DMCA Takedown Notice - Video Downloader App</li>
                  <li>Response Time: We will respond to valid DMCA notices within 24-48 hours.</li>
                </ul>
              </SectionCard>

              <SectionCard title="6. Action Upon Receipt of Valid Notice">
                <p className="privacy-text">
                  Upon receipt of a valid DMCA notice, we will promptly investigate the claim and take appropriate action, which may include removing or disabling access to the allegedly infringing content. We will also make a good faith effort to contact the user who posted the content so that they may take appropriate action.
                </p>
              </SectionCard>

              <SectionCard title="7. Counter-Notification">
                <p className="privacy-text">
                  If you believe that your content was removed in error, you may file a counter-notification. Your counter-notification must include similar information as the original DMCA notice, along with a statement that you consent to the jurisdiction of the federal district court for the judicial district where you reside.
                </p>
              </SectionCard>

              <SectionCard title="8. No Hosting of Infringing Content">
                <p className="privacy-text">
                  Our app does not host, store, or index any copyrighted content. We provide a tool for users to download content from third-party platforms. We have no control over the content available on these platforms and do not endorse or take responsibility for any user-generated content.
                </p>
              </SectionCard>

              <SectionCard title="9. Modification of Policy">
                <p className="privacy-text">
                  We reserve the right to modify this piracy policy at any time. Changes will be posted on this page with an updated effective date. Your continued use of our app after such modifications constitutes your acceptance of the updated policy.
                </p>
              </SectionCard>

              <SectionCard title="10. Contact Us">
                <p className="privacy-text">
                  If you have any questions about this piracy policy or need to report copyright infringement, please contact us at:
                </p>
                <ul className="privacy-list">
                  <li>
                    Email:{" "}
                    <a className="privacy-link" href="mailto:raju.bajulal1606@gmail.com">raju.bajulal1606@gmail.com</a>
                  </li>
                  <li>App Name: All Video Downloader &amp; Player</li>
                </ul>
                <p className="privacy-text"><em>This policy was last updated on August 5, 2026.</em></p>
              </SectionCard>

            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default AllVideoPrivacyPage;
