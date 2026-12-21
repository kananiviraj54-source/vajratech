import Link from "next/link";
import { company } from "@/data/company";

const answers = [
  ["Can you redesign an existing website or web application?", "Yes. We review the existing pages, user journeys, and technical setup, then agree on the redesign scope. A website redesign can include responsive layouts, UI/UX improvements, content structure, and integration with your existing tools."],
  ["What should I prepare before starting a custom software project?", "Prepare a description of the problem, the people who will use the software, your current workflow, and the tools it needs to connect with. Example screens, required reports, and a preferred timeline help us discuss scope and priorities."],
  ["Can you connect a mobile app to our website and business systems?", "Yes. API and systems integration can connect a mobile app with your website, customer portal, or internal software. We first review the available APIs, data requirements, authentication, and access permissions."],
  ["Is ongoing website maintenance available?", "Maintenance and technology support can be included in an agreed engagement. We define which updates, troubleshooting tasks, and improvements are covered, along with the support arrangements your project needs."],
  ["What does VajraTech Labs build?", "VajraTech Labs builds custom business software, websites, mobile apps, AI and machine learning solutions, and cloud platforms. Our services also include UI/UX design, SEO, social media advertising, and technology consulting."],
  ["Can you build custom software for our existing workflow?", "Yes. We start by understanding your users, business processes, and existing tools. We define the scope and milestones, build in stages with your feedback, and prepare the software for launch and handover."],
  ["Do you develop local AI and business automation tools?", "Yes. We develop local AI solutions and automation tools around your business needs. We discuss your data, deployment environment, hardware, and integration requirements before recommending an approach."],
  ["Where is VajraTech Labs located?", "VajraTech Labs has locations in Surat, Gujarat, India and Los Angeles, California, United States. Contact our team to discuss your project and collaboration requirements."],
  ["Can you help with SEO and social media ads?", "Yes. Our digital marketing services include search engine optimization, content marketing, and social media advertising. We plan the work around your audience, website, and business goals."],
  ["How can I get a software development estimate?", "Share your goals, required features, existing systems, and preferred timeline through our contact page. We review the requirements with you before defining the project scope and estimate."],
];

export default function ServiceAnswers() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${company.url}/services#questions`,
    mainEntity: answers.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
  return (
    <section className="container section" id="questions" aria-labelledby="service-questions">
      <div className="section-heading">
        <div><p className="eyebrow">PROJECT QUESTIONS</p><h2 id="service-questions">Start with clear answers.</h2></div>
        <p>Explore how we work, what we build, and how to get your project started.</p>
      </div>
      <div className="value-grid">
        {answers.map(([question, answer]) => (
          <article className="value-card" key={question}><h3>{question}</h3><p>{answer}</p></article>
        ))}
      </div>
      <p><Link href="/contact">Discuss your project with VajraTech Labs →</Link></p>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    </section>
  );
}
