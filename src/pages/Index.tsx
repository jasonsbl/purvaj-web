import React from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Header from "@/components/purvaj/Header";
import Footer from "@/components/purvaj/Footer";
import Hero from "@/components/purvaj/Hero";
import Pillars from "@/components/purvaj/Pillars";
import Stats from "@/components/purvaj/Stats";
import Story from "@/components/purvaj/Story";
import Testimonials from "@/components/purvaj/Testimonials";
import FoundersQuote from "@/components/purvaj/FoundersQuote";
import Blogs from "@/components/purvaj/Blogs";

const Index: React.FC = () => {
  const title = "Purvaj – Preserve and Celebrate Ancestral Legacy";
  const description = "Purvaj is the sanctuary for your family's sacred memories, traditions, and lineage—uniting faiths, generations, and geographies.";
  const orgLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Purvaj",
    url: "https://purvaj.com/",
    logo: "/lovable-uploads/432637e9-9065-4be1-b2e1-cca4a7a7ca7a.png",
    sameAs: [],
  };

  return (
    <HelmetProvider>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href="/" />
        <script type="application/ld+json">{JSON.stringify(orgLd)}</script>
      </Helmet>

      <Header />
      <main>
        <Hero />
        <Pillars />
        <Stats />
        <Story />
        <Testimonials />
        <FoundersQuote />
        <Blogs />
      </main>
      <Footer />
    </HelmetProvider>
  );
};

export default Index;
