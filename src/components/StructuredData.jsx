import React from "react";
import { Helmet } from "react-helmet-async";

const StructuredData = ({ data }) => {
  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(data)}
      </script>
    </Helmet>
  );
};

export const OrganizationSchema = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Partners",
    "url": "https://partners.com",
    "logo": "https://partners.com/og-cover.png",
    "description": "Custom software development company serving clients globally with web development, mobile apps, cloud solutions, and AI/ML integration.",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91 6582519480",
      "contactType": "customer service",
      "email": "info@partners.com",
      "availableLanguage": ["English", "Hindi", "Gujarati"]
    },
    "areaServed": ["India", "United States", "United Kingdom", "Canada", "Australia", "UAE"],
    "foundingDate": "2020"
  };

  return <StructuredData data={schema} />;
};

export const WebPageSchema = ({ title, description, url }) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": title,
    "description": description,
    "url": url,
    "publisher": {
      "@type": "Organization",
      "name": "Partners",
      "logo": "https://partners.com/og-cover.png"
    }
  };

  return <StructuredData data={schema} />;
};

export const ServiceSchema = ({ name, description, provider }) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": name,
    "description": description,
    "provider": {
      "@type": "Organization",
      "name": provider || "Partners",
      "url": "https://partners.com"
    },
    "areaServed": ["India", "United States", "United Kingdom", "Canada", "Australia", "UAE"]
  };

  return <StructuredData data={schema} />;
};

export const BreadcrumbSchema = ({ items }) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };

  return <StructuredData data={schema} />;
};

export const FAQSchema = ({ faqs }) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  };

  return <StructuredData data={schema} />;
};

export default StructuredData;