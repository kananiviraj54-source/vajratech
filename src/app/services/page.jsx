import ServiceExplorer from "@/components/ServiceExplorer";
import ServiceAnswers from "@/components/ServiceAnswers";
import { PageHero } from "@/components/Marketing";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Software, Local AI, SEO & Digital Marketing Services",
  "Explore custom software, web, mobile, local AI, cloud, SEO, social media advertising, content marketing, and technology consulting services.",
  "/services",
);
export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="OUR EXPERTISE"
        title="Technology and growth services, shaped around your business."
        description="Bring us a product idea, a workflow that needs fixing, or a goal to reach more customers. We’ll help define the right scope and deliver the digital work to move it forward."
      />
      <section className="container section">
        <ServiceExplorer />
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
    </>
  );
}
