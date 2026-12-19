import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import "./legal.css";

const LicensingPage = () => {
  const [selectedPlan, setSelectedPlan] = useState("professional");

  const plans = [
    {
      id: "starter",
      name: "Starter",
      price: "$199",
      period: "/month",
      description: "Perfect for small projects",
      features: [
        { name: "Up to 3 projects", included: true },
        { name: "Email support", included: true },
        { name: "Basic analytics", included: true },
        { name: "Community access", included: true },
        { name: "Priority support", included: false },
        { name: "Dedicated account manager", included: false },
      ],
      color: "from-violet-600 to-fuchsia-600",
      highlighted: false,
    },
    {
      id: "professional",
      name: "Professional",
      price: "$499",
      period: "/month",
      description: "Best for growing teams",
      features: [
        { name: "Unlimited projects", included: true },
        { name: "Priority email support", included: true },
        { name: "Advanced analytics", included: true },
        { name: "Priority support", included: true },
        { name: "Community access", included: true },
        { name: "Dedicated account manager", included: false },
      ],
      color: "from-fuchsia-600 to-amber-600",
      highlighted: true,
    },
    {
      id: "enterprise",
      name: "Enterprise",
      price: "Custom",
      period: "pricing",
      description: "For large organizations",
      features: [
        { name: "Unlimited everything", included: true },
        { name: "24/7 phone support", included: true },
        { name: "Custom integrations", included: true },
        { name: "SLA guarantee", included: true },
        { name: "Custom solutions", included: true },
        { name: "Dedicated account manager", included: true },
      ],
      color: "from-orange-600 to-red-600",
      highlighted: false,
    },
  ];

  const licenses = [
    { name: "MIT", desc: "Permissive open source" },
    { name: "Apache 2.0", desc: "Permissive with patent clause" },
    { name: "GPL v3", desc: "Copyleft open source" },
    { name: "BSD 3-Clause", desc: "Academic and commercial" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <>
      <Helmet>
        <title>Licensing & Pricing | Software Development Plans – Partners</title>
        <meta name="description" content="Explore Partners's flexible licensing and pricing plans for software development, web apps, mobile apps, and IT services. Find the perfect plan for your business." />
      </Helmet>

      <div className="licensing-page">
        {/* Hero Section */}
        <section className="licensing-hero">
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
              <p className="hero-subtitle">Pricing</p>
              <h1 className="hero-title">
                Transparent <span className="gradient-text">Pricing</span>
              </h1>
              <p className="hero-description">
                Choose the perfect plan for your needs
              </p>
              <p className="hero-description-secondary">
                All plans include 14-day free trial. No credit card required.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Pricing Plans */}
        <section className="pricing-section">
          <div className="container">
            <motion.div
              className="pricing-grid"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {plans.map((plan) => (
                <motion.div
                  key={plan.id}
                  variants={itemVariants}
                  onHoverStart={() => setSelectedPlan(plan.id)}
                  className="pricing-card"
                  whileHover={{ 
                    y: -8,
                    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
                  }}
                >
                  {plan.highlighted && (
                    <div className="pricing-badge">Most Popular</div>
                  )}

                  <div className="pricing-card-content">
                    <h3 className="pricing-name">{plan.name}</h3>
                    <p className="pricing-description">{plan.description}</p>

                    <div className="pricing-price">
                      <span className="price-amount">{plan.price}</span>
                      <span className="price-period">{plan.period}</span>
                    </div>

                    <button
                      className={`pricing-button ${plan.highlighted ? 'highlighted' : ''}`}
                    >
                      Get Started
                    </button>

                    <div className="pricing-features">
                      {plan.features.map((feature, idx) => (
                        <div
                          key={idx}
                          className="feature-item"
                        >
                          {feature.included ? (
                            <Check className="feature-icon included" />
                          ) : (
                            <X className="feature-icon excluded" />
                          )}
                          <span className={`feature-text ${feature.included ? 'included' : 'excluded'}`}>
                            {feature.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Open Source Licenses */}
        <section className="licenses-section">
          <div className="container">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="section-header"
            >
              <h2 className="section-title">Open Source Licenses</h2>
              <p className="section-description">
                We support and respect open source software with various license options
              </p>
            </motion.div>

            <motion.div
              className="licenses-grid"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {licenses.map((license, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="license-card"
                >
                  <h3 className="license-name">{license.name}</h3>
                  <p className="license-description">{license.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* FAQ */}
        <section className="faq-section">
          <div className="container">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="section-header"
            >
              <h2 className="section-title">Licensing FAQ</h2>
            </motion.div>

            <motion.div
              className="faq-list"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[
                {
                  q: "Can I upgrade my plan?",
                  a: "Yes! You can upgrade at any time. The new price will be prorated based on your usage."
                },
                {
                  q: "Is there a long-term contract?",
                  a: "No, all our plans are month-to-month. Cancel anytime with no penalties."
                },
                {
                  q: "Do you offer volume discounts?",
                  a: "Yes, for annual subscriptions and enterprise plans. Contact our sales team for details."
                },
              ].map((item, idx) => (
                <motion.div key={idx} variants={itemVariants} className="faq-item">
                  <h3 className="faq-question">{item.q}</h3>
                  <p className="faq-answer">{item.a}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default LicensingPage;
