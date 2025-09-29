import React from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Header from "@/components/purvaj/Header";
import Footer from "@/components/purvaj/Footer";
import { Separator } from "@/components/ui/separator";

const PrivacyPolicy: React.FC = () => {
  const title = "Privacy Policy – Purvaj Heritage Preservation";
  const description = "Learn how Purvaj protects and preserves your family's precious memories, genealogical data, and ancestral heritage with the utmost care and security.";

  return (
    <HelmetProvider>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href="/privacy-policy" />
      </Helmet>

      <Header />
      <main className="min-h-screen bg-[hsl(var(--bg))]">
        {/* Hero Section */}
        <section className="pt-32 pb-16 px-6">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold text-[hsl(var(--ink))] mb-6">
                Privacy Policy
              </h1>
              <p className="text-xl text-[hsl(var(--text-secondary))] max-w-3xl mx-auto">
                Protecting your family's sacred memories and ancestral heritage with unwavering commitment to privacy and security.
              </p>
              <div className="flex items-center justify-center gap-2 mt-6 text-[hsl(var(--text-muted))]">
                <span>Last Updated: September 26, 2025</span>
              </div>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="pb-20 px-6">
          <div className="container mx-auto max-w-4xl">
            <div className="bg-[hsl(var(--soft-white))] rounded-2xl p-8 md:p-12 border border-[hsl(var(--muted))]">
              
              {/* Introduction */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-[hsl(var(--ink))] mb-6">Our Sacred Commitment</h2>
                <p className="text-[hsl(var(--text-secondary))] leading-relaxed mb-4">
                  At Purvaj, we understand that your family's history, ancestral records, and genealogical research represent sacred treasures passed down through generations. We treat your personal information and family heritage data with the same reverence and protection that you would expect for your most precious heirlooms.
                </p>
                <p className="text-[hsl(var(--text-secondary))] leading-relaxed">
                  This Privacy Policy explains how we collect, use, protect, and share information when you use our heritage preservation and genealogy services.
                </p>
              </div>

              <Separator className="my-8 bg-[hsl(var(--muted))]" />

              {/* Information We Collect */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-[hsl(var(--ink))] mb-6">Information We Collect</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold text-[hsl(var(--accent))] mb-3">Family Heritage Information</h3>
                    <ul className="text-[hsl(var(--text-secondary))] leading-relaxed space-y-2 ml-6">
                      <li>• Ancestral names, birth/death dates, and family relationships</li>
                      <li>• Historical documents, photographs, and family stories</li>
                      <li>• Genealogical research data and family tree information</li>
                      <li>• Cultural traditions, religious practices, and heritage details</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-[hsl(var(--accent))] mb-3">Personal Account Information</h3>
                    <ul className="text-[hsl(var(--text-secondary))] leading-relaxed space-y-2 ml-6">
                      <li>• Name, email address, and contact information</li>
                      <li>• Account preferences and research interests</li>
                      <li>• Communication history and support interactions</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-[hsl(var(--accent))] mb-3">Usage and Technical Data</h3>
                    <ul className="text-[hsl(var(--text-secondary))] leading-relaxed space-y-2 ml-6">
                      <li>• Website interaction patterns and feature usage</li>
                      <li>• Device information and browser specifications</li>
                      <li>• IP addresses and geographic location (general)</li>
                    </ul>
                  </div>
                </div>
              </div>

              <Separator className="my-8 bg-[hsl(var(--muted))]" />

              {/* How We Use Information */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-[hsl(var(--ink))] mb-6">How We Preserve and Protect Your Heritage</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-[hsl(var(--accent))] rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-[hsl(var(--text-secondary))] leading-relaxed">
                      <strong className="text-[hsl(var(--ink))]">Heritage Preservation:</strong> Digitally archive and organize your family's historical records, photographs, and stories for future generations.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-[hsl(var(--accent))] rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-[hsl(var(--text-secondary))] leading-relaxed">
                      <strong className="text-[hsl(var(--ink))]">Genealogical Research:</strong> Enhance your family research with historical records, expert insights, and connection opportunities.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-[hsl(var(--accent))] rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-[hsl(var(--text-secondary))] leading-relaxed">
                      <strong className="text-[hsl(var(--ink))]">Cultural Connection:</strong> Help you discover and connect with others who share your ancestral heritage and family history.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-[hsl(var(--accent))] rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-[hsl(var(--text-secondary))] leading-relaxed">
                      <strong className="text-[hsl(var(--ink))]">Service Enhancement:</strong> Continuously improve our heritage preservation tools and research capabilities.
                    </p>
                  </div>
                </div>
              </div>

              <Separator className="my-8 bg-[hsl(var(--muted))]" />

              {/* Data Security */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-[hsl(var(--ink))] mb-6">Safeguarding Your Family Legacy</h2>
                <p className="text-[hsl(var(--text-secondary))] leading-relaxed mb-6">
                  Your family's heritage is irreplaceable. We employ enterprise-grade security measures to protect your genealogical data:
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-[hsl(var(--body-white))] p-6 rounded-lg border border-[hsl(var(--muted))]">
                    <h3 className="text-lg font-semibold text-[hsl(var(--accent))] mb-3">Data Encryption</h3>
                    <p className="text-[hsl(var(--text-secondary))] text-sm">
                      All family data is encrypted in transit and at rest using advanced encryption standards.
                    </p>
                  </div>
                  <div className="bg-[hsl(var(--body-white))] p-6 rounded-lg border border-[hsl(var(--muted))]">
                    <h3 className="text-lg font-semibold text-[hsl(var(--accent))] mb-3">Secure Backups</h3>
                    <p className="text-[hsl(var(--text-secondary))] text-sm">
                      Multiple secure backup systems ensure your family heritage is never lost.
                    </p>
                  </div>
                  <div className="bg-[hsl(var(--body-white))] p-6 rounded-lg border border-[hsl(var(--muted))]">
                    <h3 className="text-lg font-semibold text-[hsl(var(--accent))] mb-3">Access Controls</h3>
                    <p className="text-[hsl(var(--text-secondary))] text-sm">
                      Strict access controls ensure only authorized personnel can access heritage data.
                    </p>
                  </div>
                  <div className="bg-[hsl(var(--body-white))] p-6 rounded-lg border border-[hsl(var(--muted))]">
                    <h3 className="text-lg font-semibold text-[hsl(var(--accent))] mb-3">Regular Audits</h3>
                    <p className="text-[hsl(var(--text-secondary))] text-sm">
                      Continuous security monitoring and regular audits maintain the highest protection standards.
                    </p>
                  </div>
                </div>
              </div>

              <Separator className="my-8 bg-[hsl(var(--muted))]" />

              {/* Your Rights */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-[hsl(var(--ink))] mb-6">Your Heritage Rights</h2>
                <p className="text-[hsl(var(--text-secondary))] leading-relaxed mb-6">
                  You maintain full ownership and control over your family's heritage information:
                </p>
                <div className="space-y-4">
                  <div className="bg-[hsl(var(--body-white))] p-4 rounded-lg border-l-4 border-[hsl(var(--accent))]">
                    <h3 className="font-semibold text-[hsl(var(--ink))] mb-2">Access Your Heritage</h3>
                    <p className="text-[hsl(var(--text-secondary))] text-sm">Request copies of all your family heritage data at any time.</p>
                  </div>
                  <div className="bg-[hsl(var(--body-white))] p-4 rounded-lg border-l-4 border-[hsl(var(--accent))]">
                    <h3 className="font-semibold text-[hsl(var(--ink))] mb-2">Update Information</h3>
                    <p className="text-[hsl(var(--text-secondary))] text-sm">Correct or update your family information and genealogical records.</p>
                  </div>
                  <div className="bg-[hsl(var(--body-white))] p-4 rounded-lg border-l-4 border-[hsl(var(--accent))]">
                    <h3 className="font-semibold text-[hsl(var(--ink))] mb-2">Data Portability</h3>
                    <p className="text-[hsl(var(--text-secondary))] text-sm">Export your family heritage data in standard formats for use with other services.</p>
                  </div>
                  <div className="bg-[hsl(var(--body-white))] p-4 rounded-lg border-l-4 border-[hsl(var(--accent))]">
                    <h3 className="font-semibold text-[hsl(var(--ink))] mb-2">Account Deletion</h3>
                    <p className="text-[hsl(var(--text-secondary))] text-sm">Request deletion of your account and associated heritage data (with appropriate safeguards).</p>
                  </div>
                </div>
              </div>

              <Separator className="my-8 bg-[hsl(var(--muted))]" />

              {/* Contact */}
              <div className="text-center">
                <h2 className="text-2xl font-bold text-[hsl(var(--ink))] mb-6">Questions About Your Heritage Privacy?</h2>
                <p className="text-[hsl(var(--text-secondary))] leading-relaxed mb-6">
                  We're here to address any concerns about how we protect your family's precious heritage.
                </p>
                <div className="bg-[hsl(var(--body-white))] p-6 rounded-lg border border-[hsl(var(--muted))] inline-block">
                  <p className="text-[hsl(var(--text-secondary))] mb-2">Contact our Heritage Privacy Team:</p>
                  <p className="text-[hsl(var(--accent))] font-semibold">privacy@purvaj.com</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </HelmetProvider>
  );
};

export default PrivacyPolicy;