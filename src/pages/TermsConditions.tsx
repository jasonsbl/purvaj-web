import React from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Header from "@/components/purvaj/Header";
import Footer from "@/components/purvaj/Footer";
import { Separator } from "@/components/ui/separator";

const TermsConditions: React.FC = () => {
  const title = "Terms & Conditions – Purvaj Heritage Preservation";
  const description = "Review the terms and conditions for using Purvaj's genealogy and heritage preservation services to protect and celebrate your ancestral legacy.";

  return (
    <HelmetProvider>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href="/terms-and-conditions" />
      </Helmet>

      <Header />
      <main className="min-h-screen bg-[hsl(var(--bg))]">
        {/* Hero Section */}
        <section className="pt-32 pb-16 px-6">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold text-[hsl(var(--ink))] mb-6">
                Terms & Conditions
              </h1>
              <p className="text-xl text-[hsl(var(--text-secondary))] max-w-3xl mx-auto">
                The foundation of our commitment to preserving your family's heritage and enabling meaningful genealogical discoveries.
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
                <h2 className="text-2xl font-bold text-[hsl(var(--ink))] mb-6">Welcome to Your Heritage Journey</h2>
                <p className="text-[hsl(var(--text-secondary))] leading-relaxed mb-4">
                  Welcome to Purvaj, where your family's stories, traditions, and ancestral wisdom find their digital sanctuary. By using our heritage preservation and genealogical research services, you join a community dedicated to honoring the past while building bridges to the future.
                </p>
                <p className="text-[hsl(var(--text-secondary))] leading-relaxed">
                  These Terms and Conditions outline our mutual commitments as we work together to preserve, celebrate, and share your family's invaluable heritage.
                </p>
              </div>

              <Separator className="my-8 bg-[hsl(var(--muted))]" />

              {/* Service Description */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-[hsl(var(--ink))] mb-6">Our Heritage Preservation Services</h2>
                
                <div className="space-y-6">
                  <div className="bg-[hsl(var(--body-white))] p-6 rounded-lg border border-[hsl(var(--muted))]">
                    <h3 className="text-xl font-semibold text-[hsl(var(--accent))] mb-4">Digital Heritage Archive</h3>
                    <ul className="text-[hsl(var(--text-secondary))] leading-relaxed space-y-2 ml-6">
                      <li>• Secure storage and organization of family documents, photographs, and artifacts</li>
                      <li>• AI-powered cataloging and tagging of heritage materials</li>
                      <li>• Multi-generational access controls for family collaboration</li>
                      <li>• Professional digitization services for physical heirlooms</li>
                    </ul>
                  </div>

                  <div className="bg-[hsl(var(--body-white))] p-6 rounded-lg border border-[hsl(var(--muted))]">
                    <h3 className="text-xl font-semibold text-[hsl(var(--accent))] mb-4">Genealogical Research Tools</h3>
                    <ul className="text-[hsl(var(--text-secondary))] leading-relaxed space-y-2 ml-6">
                      <li>• Interactive family tree building and visualization</li>
                      <li>• Access to historical records and genealogical databases</li>
                      <li>• DNA integration and genetic genealogy insights</li>
                      <li>• Expert research assistance and consultation services</li>
                    </ul>
                  </div>

                  <div className="bg-[hsl(var(--body-white))] p-6 rounded-lg border border-[hsl(var(--muted))]">
                    <h3 className="text-xl font-semibold text-[hsl(var(--accent))] mb-4">Cultural Heritage Connection</h3>
                    <ul className="text-[hsl(var(--text-secondary))] leading-relaxed space-y-2 ml-6">
                      <li>• Connection with others who share your ancestral heritage</li>
                      <li>• Cultural events and heritage celebration coordination</li>
                      <li>• Traditional knowledge preservation and sharing</li>
                      <li>• Interfaith and multicultural genealogy support</li>
                    </ul>
                  </div>
                </div>
              </div>

              <Separator className="my-8 bg-[hsl(var(--muted))]" />

              {/* User Responsibilities */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-[hsl(var(--ink))] mb-6">Your Heritage Stewardship Responsibilities</h2>
                <p className="text-[hsl(var(--text-secondary))] leading-relaxed mb-6">
                  As a guardian of your family's heritage, you agree to use our services responsibly:
                </p>
                
                <div className="space-y-4">
                  <div className="bg-[hsl(var(--body-white))] p-4 rounded-lg border-l-4 border-[hsl(var(--accent))]">
                    <h3 className="font-semibold text-[hsl(var(--ink))] mb-2">Authentic Information</h3>
                    <p className="text-[hsl(var(--text-secondary))] text-sm">Provide accurate family information to the best of your knowledge and correct any discovered inaccuracies.</p>
                  </div>
                  <div className="bg-[hsl(var(--body-white))] p-4 rounded-lg border-l-4 border-[hsl(var(--accent))]">
                    <h3 className="font-semibold text-[hsl(var(--ink))] mb-2">Respectful Sharing</h3>
                    <p className="text-[hsl(var(--text-secondary))] text-sm">Share family information respectfully, honoring the privacy and dignity of all family members, living and deceased.</p>
                  </div>
                  <div className="bg-[hsl(var(--body-white))] p-4 rounded-lg border-l-4 border-[hsl(var(--accent))]">
                    <h3 className="font-semibold text-[hsl(var(--ink))] mb-2">Cultural Sensitivity</h3>
                    <p className="text-[hsl(var(--text-secondary))] text-sm">Approach cultural and religious traditions with respect and understanding, especially when collaborating with others.</p>
                  </div>
                  <div className="bg-[hsl(var(--body-white))] p-4 rounded-lg border-l-4 border-[hsl(var(--accent))]">
                    <h3 className="font-semibold text-[hsl(var(--ink))] mb-2">Account Security</h3>
                    <p className="text-[hsl(var(--text-secondary))] text-sm">Protect your account credentials and notify us immediately of any unauthorized access to your heritage data.</p>
                  </div>
                </div>
              </div>

              <Separator className="my-8 bg-[hsl(var(--muted))]" />

              {/* Intellectual Property */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-[hsl(var(--ink))] mb-6">Heritage Rights and Ownership</h2>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-[hsl(var(--body-white))] p-6 rounded-lg border border-[hsl(var(--muted))]">
                    <h3 className="text-lg font-semibold text-[hsl(var(--accent))] mb-3">Your Family Heritage</h3>
                    <p className="text-[hsl(var(--text-secondary))] text-sm leading-relaxed">
                      You retain full ownership of all family photographs, documents, stories, and heritage materials you upload. We serve as the trusted custodian of your family's digital legacy.
                    </p>
                  </div>
                  
                  <div className="bg-[hsl(var(--body-white))] p-6 rounded-lg border border-[hsl(var(--muted))]">
                    <h3 className="text-lg font-semibold text-[hsl(var(--accent))] mb-3">Purvaj Platform</h3>
                    <p className="text-[hsl(var(--text-secondary))] text-sm leading-relaxed">
                      Our genealogy tools, research algorithms, heritage preservation technology, and platform features remain our intellectual property, designed to serve your family's needs.
                    </p>
                  </div>
                  
                  <div className="bg-[hsl(var(--body-white))] p-6 rounded-lg border border-[hsl(var(--muted))]">
                    <h3 className="text-lg font-semibold text-[hsl(var(--accent))] mb-3">Collaborative Research</h3>
                    <p className="text-[hsl(var(--text-secondary))] text-sm leading-relaxed">
                      When families collaborate on shared genealogy projects, all participants retain rights to their contributed materials while gaining shared access to collective discoveries.
                    </p>
                  </div>
                  
                  <div className="bg-[hsl(var(--body-white))] p-6 rounded-lg border border-[hsl(var(--muted))]">
                    <h3 className="text-lg font-semibold text-[hsl(var(--accent))] mb-3">Heritage Community</h3>
                    <p className="text-[hsl(var(--text-secondary))] text-sm leading-relaxed">
                      Community-shared cultural knowledge and traditions remain part of our collective heritage, freely accessible to all members of the cultural community.
                    </p>
                  </div>
                </div>
              </div>

              <Separator className="my-8 bg-[hsl(var(--muted))]" />

              {/* Privacy and Data */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-[hsl(var(--ink))] mb-6">Sacred Trust and Data Protection</h2>
                <p className="text-[hsl(var(--text-secondary))] leading-relaxed mb-6">
                  Your family's heritage is sacred, and we treat it with the reverence it deserves:
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-[hsl(var(--accent))] rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-[hsl(var(--text-secondary))] leading-relaxed">
                      <strong className="text-[hsl(var(--ink))]">Heritage Security:</strong> Enterprise-grade encryption and security measures protect your family's digital legacy
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-[hsl(var(--accent))] rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-[hsl(var(--text-secondary))] leading-relaxed">
                      <strong className="text-[hsl(var(--ink))]">Privacy Controls:</strong> Granular privacy settings allow you to control who can access different aspects of your family history
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-[hsl(var(--accent))] rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-[hsl(var(--text-secondary))] leading-relaxed">
                      <strong className="text-[hsl(var(--ink))]">Data Portability:</strong> Your heritage data remains yours – export it anytime in standard formats
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-[hsl(var(--accent))] rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-[hsl(var(--text-secondary))] leading-relaxed">
                      <strong className="text-[hsl(var(--ink))]">Living Heritage:</strong> Special protections and consent requirements for information about living family members
                    </p>
                  </div>
                </div>
              </div>

              <Separator className="my-8 bg-[hsl(var(--muted))]" />

              {/* Service Availability */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-[hsl(var(--ink))] mb-6">Service Commitment</h2>
                <p className="text-[hsl(var(--text-secondary))] leading-relaxed mb-6">
                  We strive to provide reliable access to your family heritage, while acknowledging the complexities of genealogical research:
                </p>
                
                <div className="bg-gradient-to-r from-[hsl(var(--accent))]/10 to-[hsl(var(--accent-2))]/10 p-6 rounded-lg border border-[hsl(var(--accent))]/20">
                  <ul className="text-[hsl(var(--text-secondary))] leading-relaxed space-y-3">
                    <li>• <strong className="text-[hsl(var(--ink))]">Platform Availability:</strong> We maintain high uptime standards but may occasionally need maintenance for service improvements</li>
                    <li>• <strong className="text-[hsl(var(--ink))]">Research Limitations:</strong> Genealogical research depends on available historical records and may not always yield complete results</li>
                    <li>• <strong className="text-[hsl(var(--ink))]">Third-Party Services:</strong> Some features depend on external genealogical databases and historical archives</li>
                    <li>• <strong className="text-[hsl(var(--ink))]">Continuous Improvement:</strong> We regularly enhance our services based on genealogical research advancements</li>
                  </ul>
                </div>
              </div>

              <Separator className="my-8 bg-[hsl(var(--muted))]" />

              {/* Limitation of Liability */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-[hsl(var(--ink))] mb-6">Service Limitations and Disclaimers</h2>
                <p className="text-[hsl(var(--text-secondary))] leading-relaxed mb-4">
                  While we're dedicated to preserving your heritage with the highest standards, genealogical research and heritage preservation involve inherent limitations:
                </p>
                <ul className="text-[hsl(var(--text-secondary))] leading-relaxed space-y-2 ml-6 mb-6">
                  <li>• Historical records may be incomplete, inaccurate, or unavailable</li>
                  <li>• Genealogical connections are based on available evidence and research methodologies</li>
                  <li>• Cultural and religious interpretations may vary between families and communities</li>
                  <li>• Technology limitations may affect digital preservation and access</li>
                </ul>
                <p className="text-[hsl(var(--text-secondary))] leading-relaxed">
                  We provide our services "as is" and encourage you to verify important genealogical information through multiple sources and professional genealogists when necessary.
                </p>
              </div>

              <Separator className="my-8 bg-[hsl(var(--muted))]" />

              {/* Termination */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-[hsl(var(--ink))] mb-6">Account and Service Continuation</h2>
                <p className="text-[hsl(var(--text-secondary))] leading-relaxed mb-6">
                  We understand that heritage preservation is a long-term commitment spanning generations:
                </p>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-[hsl(var(--body-white))] p-6 rounded-lg border border-[hsl(var(--muted))]">
                    <h3 className="text-lg font-semibold text-[hsl(var(--accent))] mb-3">Legacy Continuity</h3>
                    <p className="text-[hsl(var(--text-secondary))] text-sm">
                      Accounts can be transferred to family members to ensure your heritage preservation continues across generations.
                    </p>
                  </div>
                  
                  <div className="bg-[hsl(var(--body-white))] p-6 rounded-lg border border-[hsl(var(--muted))]">
                    <h3 className="text-lg font-semibold text-[hsl(var(--accent))] mb-3">Data Export</h3>
                    <p className="text-[hsl(var(--text-secondary))] text-sm">
                      Before any account closure, you'll have ample opportunity to export your complete family heritage archive.
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact */}
              <div className="text-center">
                <h2 className="text-2xl font-bold text-[hsl(var(--ink))] mb-6">Questions About These Terms?</h2>
                <p className="text-[hsl(var(--text-secondary))] leading-relaxed mb-6">
                  Our heritage preservation team is here to clarify any aspects of our service commitment to your family's legacy.
                </p>
                <div className="bg-[hsl(var(--body-white))] p-6 rounded-lg border border-[hsl(var(--muted))] inline-block">
                  <p className="text-[hsl(var(--text-secondary))] mb-2">Contact our Heritage Legal Team:</p>
                  <p className="text-[hsl(var(--accent))] font-semibold">legal@purvaj.com</p>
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

export default TermsConditions;