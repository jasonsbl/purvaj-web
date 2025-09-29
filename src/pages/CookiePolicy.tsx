import React from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Header from "@/components/purvaj/Header";
import Footer from "@/components/purvaj/Footer";
import { Separator } from "@/components/ui/separator";

const CookiePolicy: React.FC = () => {
  const title = "Cookie Policy – Purvaj Heritage Preservation";
  const description = "Learn about how Purvaj uses cookies and similar technologies to enhance your genealogy research experience and preserve your family heritage journey.";

  return (
    <HelmetProvider>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href="/cookie-policy" />
      </Helmet>

      <Header />
      <main className="min-h-screen bg-[hsl(var(--bg))]">
        {/* Hero Section */}
        <section className="pt-32 pb-16 px-6">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold text-[hsl(var(--ink))] mb-6">
                Cookie Policy
              </h1>
              <p className="text-xl text-[hsl(var(--text-secondary))] max-w-3xl mx-auto">
                Understanding how we use cookies to enhance your family heritage preservation journey and genealogical research experience.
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
                <h2 className="text-2xl font-bold text-[hsl(var(--ink))] mb-6">What Are Cookies?</h2>
                <p className="text-[hsl(var(--text-secondary))] leading-relaxed mb-4">
                  Cookies are small text files that are stored on your device when you visit our heritage preservation platform. Think of them as digital breadcrumbs that help us remember your preferences and enhance your genealogical research experience.
                </p>
                <p className="text-[hsl(var(--text-secondary))] leading-relaxed">
                  At Purvaj, we use cookies thoughtfully to help you navigate your family history journey more effectively, remember your research progress, and provide personalized heritage preservation services.
                </p>
              </div>

              <Separator className="my-8 bg-[hsl(var(--muted))]" />

              {/* Types of Cookies */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-[hsl(var(--ink))] mb-6">How We Use Cookies in Heritage Preservation</h2>
                
                <div className="space-y-8">
                  <div className="bg-[hsl(var(--body-white))] p-6 rounded-lg border border-[hsl(var(--muted))]">
                    <h3 className="text-xl font-semibold text-[hsl(var(--accent))] mb-4">Essential Heritage Cookies</h3>
                    <p className="text-[hsl(var(--text-secondary))] leading-relaxed mb-4">
                      These cookies are fundamental to your family heritage research experience and cannot be disabled:
                    </p>
                    <ul className="text-[hsl(var(--text-secondary))] leading-relaxed space-y-2 ml-6">
                      <li>• <strong>Authentication:</strong> Keep you logged in during your genealogy research sessions</li>
                      <li>• <strong>Security:</strong> Protect your family data and prevent unauthorized access</li>
                      <li>• <strong>Session Management:</strong> Maintain your research progress as you explore family trees</li>
                      <li>• <strong>Site Functionality:</strong> Enable core features like document uploads and family tree building</li>
                    </ul>
                  </div>

                  <div className="bg-[hsl(var(--body-white))] p-6 rounded-lg border border-[hsl(var(--muted))]">
                    <h3 className="text-xl font-semibold text-[hsl(var(--accent))] mb-4">Research Enhancement Cookies</h3>
                    <p className="text-[hsl(var(--text-secondary))] leading-relaxed mb-4">
                      These cookies improve your genealogical research experience:
                    </p>
                    <ul className="text-[hsl(var(--text-secondary))] leading-relaxed space-y-2 ml-6">
                      <li>• <strong>Research Preferences:</strong> Remember your preferred research filters and search settings</li>
                      <li>• <strong>Language & Region:</strong> Store your heritage region preferences and display language</li>
                      <li>• <strong>Interface Customization:</strong> Save your preferred layout for family tree visualization</li>
                      <li>• <strong>Recent Searches:</strong> Keep track of your recent genealogical searches and discoveries</li>
                    </ul>
                  </div>

                  <div className="bg-[hsl(var(--body-white))] p-6 rounded-lg border border-[hsl(var(--muted))]">
                    <h3 className="text-xl font-semibold text-[hsl(var(--accent))] mb-4">Analytics & Insights Cookies</h3>
                    <p className="text-[hsl(var(--text-secondary))] leading-relaxed mb-4">
                      These help us understand how families use our heritage preservation tools:
                    </p>
                    <ul className="text-[hsl(var(--text-secondary))] leading-relaxed space-y-2 ml-6">
                      <li>• <strong>Usage Analytics:</strong> Understand which research tools are most valuable to families</li>
                      <li>• <strong>Performance Monitoring:</strong> Ensure our heritage platform loads quickly and reliably</li>
                      <li>• <strong>Feature Development:</strong> Identify which genealogy features need improvement</li>
                      <li>• <strong>Heritage Insights:</strong> Anonymous data to improve our historical records database</li>
                    </ul>
                  </div>

                  <div className="bg-[hsl(var(--body-white))] p-6 rounded-lg border border-[hsl(var(--muted))]">
                    <h3 className="text-xl font-semibold text-[hsl(var(--accent))] mb-4">Heritage Community Cookies</h3>
                    <p className="text-[hsl(var(--text-secondary))] leading-relaxed mb-4">
                      These cookies help connect you with your extended heritage community:
                    </p>
                    <ul className="text-[hsl(var(--text-secondary))] leading-relaxed space-y-2 ml-6">
                      <li>• <strong>Connection Suggestions:</strong> Help identify potential family connections and shared ancestors</li>
                      <li>• <strong>Community Preferences:</strong> Remember your heritage community and cultural group preferences</li>
                      <li>• <strong>Collaboration Tools:</strong> Enable seamless collaboration on shared family research projects</li>
                      <li>• <strong>Cultural Events:</strong> Notify you about relevant heritage events and family gatherings</li>
                    </ul>
                  </div>
                </div>
              </div>

              <Separator className="my-8 bg-[hsl(var(--muted))]" />

              {/* Cookie Management */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-[hsl(var(--ink))] mb-6">Managing Your Cookie Preferences</h2>
                
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-[hsl(var(--body-white))] p-6 rounded-lg border border-[hsl(var(--muted))]">
                    <h3 className="text-lg font-semibold text-[hsl(var(--accent))] mb-3">Browser Settings</h3>
                    <p className="text-[hsl(var(--text-secondary))] text-sm leading-relaxed">
                      You can control cookies through your browser settings. However, disabling essential cookies may limit your access to important heritage preservation features.
                    </p>
                  </div>
                  
                  <div className="bg-[hsl(var(--body-white))] p-6 rounded-lg border border-[hsl(var(--muted))]">
                    <h3 className="text-lg font-semibold text-[hsl(var(--accent))] mb-3">Purvaj Preferences</h3>
                    <p className="text-[hsl(var(--text-secondary))] text-sm leading-relaxed">
                      Access your cookie preferences through your account settings to customize which enhancement cookies you'd like to enable for your research experience.
                    </p>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-[hsl(var(--accent))]/10 to-[hsl(var(--accent-2))]/10 p-6 rounded-lg border border-[hsl(var(--accent))]/20">
                  <h3 className="text-lg font-semibold text-[hsl(var(--ink))] mb-3">Impact on Your Heritage Journey</h3>
                  <p className="text-[hsl(var(--text-secondary))] text-sm leading-relaxed">
                    Disabling certain cookies may affect your ability to save research progress, receive personalized heritage suggestions, or collaborate effectively with family members on genealogical projects.
                  </p>
                </div>
              </div>

              <Separator className="my-8 bg-[hsl(var(--muted))]" />

              {/* Third-Party Cookies */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-[hsl(var(--ink))] mb-6">Heritage Research Partners</h2>
                <p className="text-[hsl(var(--text-secondary))] leading-relaxed mb-6">
                  We work with trusted partners to enhance your genealogical research capabilities. These partners may use cookies to provide:
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-[hsl(var(--accent))] rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-[hsl(var(--text-secondary))] leading-relaxed">
                      <strong className="text-[hsl(var(--ink))]">Historical Records Access:</strong> Integration with genealogical databases and historical archives
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-[hsl(var(--accent))] rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-[hsl(var(--text-secondary))] leading-relaxed">
                      <strong className="text-[hsl(var(--ink))]">DNA Analysis Integration:</strong> Connections to genetic genealogy services for deeper family insights
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-[hsl(var(--accent))] rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-[hsl(var(--text-secondary))] leading-relaxed">
                      <strong className="text-[hsl(var(--ink))]">Cultural Resources:</strong> Access to cultural institutions and heritage organizations
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-[hsl(var(--accent))] rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-[hsl(var(--text-secondary))] leading-relaxed">
                      <strong className="text-[hsl(var(--ink))]">Support Services:</strong> Live chat and customer support integration for genealogy assistance
                    </p>
                  </div>
                </div>
              </div>

              <Separator className="my-8 bg-[hsl(var(--muted))]" />

              {/* Updates */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-[hsl(var(--ink))] mb-6">Policy Updates</h2>
                <p className="text-[hsl(var(--text-secondary))] leading-relaxed mb-4">
                  As we continue to enhance our heritage preservation platform with new genealogical tools and research capabilities, we may update this Cookie Policy to reflect these improvements.
                </p>
                <p className="text-[hsl(var(--text-secondary))] leading-relaxed">
                  We will notify you of any significant changes through your account dashboard and provide options to adjust your cookie preferences accordingly.
                </p>
              </div>

              {/* Contact */}
              <div className="text-center">
                <h2 className="text-2xl font-bold text-[hsl(var(--ink))] mb-6">Questions About Cookies?</h2>
                <p className="text-[hsl(var(--text-secondary))] leading-relaxed mb-6">
                  Our heritage technology team is here to help you understand how cookies enhance your family research experience.
                </p>
                <div className="bg-[hsl(var(--body-white))] p-6 rounded-lg border border-[hsl(var(--muted))] inline-block">
                  <p className="text-[hsl(var(--text-secondary))] mb-2">Contact our Heritage Technology Team:</p>
                  <p className="text-[hsl(var(--accent))] font-semibold">cookies@purvaj.com</p>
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

export default CookiePolicy;