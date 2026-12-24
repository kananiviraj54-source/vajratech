import ServiceExplorer from "@/components/ServiceExplorer";
import ServiceAnswers from "@/components/ServiceAnswers";
import { PageHero } from "@/components/Marketing";
import { pageMetadata, breadcrumbSchema } from "@/lib/seo";
export const metadata = pageMetadata(
  "Web, Software & AI Development Services",
  "Web development, custom software, mobile apps, AI, cloud, SEO, and social media ads from VajraTech Labs in Surat, India and Los Angeles, USA.",
  "/services",
);
export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="OUR EXPERTISE"
        title="Custom software, web development, AI, and digital marketing services."
        description="VajraTech Labs brings software development, mobile apps, local AI, UI/UX design, cloud engineering, SEO, and social media advertising together. Our team in Surat and Los Angeles helps define your scope and build around your business goals."
      />
      <section className="container section">
        <ServiceExplorer />
      </section>
      <section className="container section" aria-labelledby="business-development-services">
        <div className="section-heading">
          <div>
            <p className="eyebrow">BUILT FOR YOUR BUSINESS</p>
            <h2 id="business-development-services">Web and software development in Surat, with a Los Angeles presence.</h2>
          </div>
          <p>Work with VajraTech Labs to turn an idea or an existing business process into a digital product. We define the requirements, integrations, and delivery scope with you.</p>
        </div>
        <div className="value-grid">
          <article className="value-card">
            <h3>Website and e-commerce development</h3>
            <p>Build a responsive business website, online store, or web application with clear navigation and a layout that works across screen sizes. Our web development work includes UI/UX design, API integration, and preparation for launch.</p>
          </article>
          <article className="value-card">
            <h3>Custom software and mobile applications</h3>
            <p>Create business applications around your workflows, including customer portals, internal tools, dashboards, and mobile apps. We can connect existing systems and modernize applications as your requirements evolve.</p>
          </article>
          <article className="value-card">
            <h3>AI development and business automation</h3>
            <p>Explore machine learning, local AI assistants, and workflow automation for your team. We assess your data, deployment environment, and integration needs to choose a suitable implementation.</p>
          </article>
          <article className="value-card">
            <h3>SEO and digital marketing</h3>
            <p>Help customers discover your business through technical SEO, website content, and social media advertising. We plan campaigns around your audience and business goals, with scope agreed before work begins.</p>
          </article>
          <article className="value-card">
            <h3>Business portals and management software</h3>
            <p>Discuss a customer relationship management system, inventory application, order management portal, or reporting dashboard. We map your approval steps, user roles, and reporting needs before defining a custom business software project.</p>
          </article>
          <article className="value-card">
            <h3>API development and system integration</h3>
            <p>Connect your website, mobile application, and internal business tools through APIs. Integration planning covers the data each system needs, access permissions, error handling, and how information stays consistent between applications.</p>
          </article>
          <article className="value-card">
            <h3>Cloud deployment and application modernization</h3>
            <p>Plan cloud hosting, deployment workflows, and improvements to existing applications. We review the current setup, operational needs, and migration scope to help your team maintain and evolve its software.</p>
          </article>
          <article className="value-card">
            <h3>UI/UX design and product prototyping</h3>
            <p>Clarify a product before development through user flows, wireframes, and interactive prototypes. Website and application design focuses on the tasks your customers need to complete, from finding information to submitting an inquiry or placing an order.</p>
          </article>
        </div>
      </section>
      <ServiceAnswers />
      <section className="service-scope-section">
        <div className="container section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A PRACTICAL WAY TO WORK TOGETHER</p>
              <h2>Clear steps. Useful progress.</h2>
            </div>
            <p>
              The exact plan depends on your project. We keep the work visible,
              agree on what success means, and make decisions with your team at
              each important step.
            </p>
          </div>
          <div className="value-grid" style={{ marginTop: 0 }}>
            {[
              [
                "01 · Understand",
                "We learn about your users, goals, existing tools, and constraints. Then we agree on the most valuable problem to solve first.",
              ],
              [
                "02 · Plan and build",
                "We define the scope, milestones, and review points, then develop in manageable stages with your feedback along the way.",
              ],
              [
                "03 · Launch and improve",
                "We prepare the launch, hand over what your team needs, and can continue with maintenance, optimization, or campaign support.",
              ],
            ].map(([t, d]) => (
              <article className="value-card" key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
