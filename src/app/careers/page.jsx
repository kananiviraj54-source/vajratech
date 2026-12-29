import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  BriefcaseBusiness,
  GraduationCap,
  ArrowDown,
} from "lucide-react";
import { PageHero } from "@/components/Marketing";
import { company } from "@/data/company";
import { pageMetadata, breadcrumbSchema } from "@/lib/seo";
export const metadata = pageMetadata(
  "Careers — Website Development & Sales Internships",
  "Explore Website Development Intern and Sales Intern opportunities at VajraTech Labs. Introduce yourself to our team.",
  "/careers",
);
const paths = [
  {
    title: "Website Development Intern",
    icon: Code2,
    description:
      "Work alongside our engineering team to build responsive websites, landing pages, and modern web interfaces for real business projects.",
    skills: ["HTML, CSS & JavaScript", "React / Next.js", "Responsive UI"],
    detail:
      "Share a GitHub repository, live demo, or personal/college web project you built, and explain the parts you worked on.",
  },
  {
    title: "Sales Intern",
    icon: BriefcaseBusiness,
    description:
      "Support client outreach, lead research, discovery call coordination, and follow-ups for our web, software, and digital growth services.",
    skills: ["Lead research & outreach", "Client communication", "CRM & follow-ups"],
    detail:
      "Tell us about your interest in technology sales, any outreach or communication experience, and your availability.",
  },
  {
    title: "Paid Internship Opportunity",
    icon: GraduationCap,
    description:
      "Join our structured paid internship program to work on real-world projects with mentorship, practical learning, and a stipend.",
    skills: ["Paid Stipend", "Hands-on Projects", "Mentorship"],
    detail:
      "Visit our internship portal to explore available tracks, program details, and submit your application directly.",
    href: "https://internships.vajratechlabs.in/",
    ctaLabel: "Apply for Paid Internship",
  },
];
function introductionLink(area) {
  return `mailto:${company.email}?subject=${encodeURIComponent(`Career introduction — ${area}`)}&body=${encodeURIComponent(`Hello VajraTech Labs,\n\nI am interested in ${area}.\n\nName:\nLocation:\nExperience / education:\nPortfolio or GitHub:\nAvailability:\n\nA little about my work:\n\n`)}`;
}
export default function Careers() {
  return (
    <>
      <PageHero
        eyebrow="CAREERS AT VAJRATECH LABS"
        title="Bring your curiosity. Build something useful."
        description="Interested in thoughtful technology, practical problem-solving, and work that makes a difference to a business? Tell us what you enjoy building and where you want to grow."
      />
      <section className="container section career-intro">
        <div>
          <p className="eyebrow">PEOPLE BEHIND THE POSSIBILITIES</p>
          <h2>
            Your perspective
            <br />
            belongs in the conversation.
          </h2>
          <p>
            Good products need different ways of thinking. We value people who
            ask questions, communicate clearly, and care about the quality of
            what they create.
          </p>
          <a className="text-link" href="#career-paths">
            Explore internships <ArrowDown size={16} />
          </a>
        </div>
        <div className="career-note">
          <span className="eyebrow">A GOOD PLACE TO START</span>
          <h3>Show us how you think.</h3>
          <p>
            Professional work, a personal project, an open-source contribution,
            or a considered portfolio can help us understand your approach.
          </p>
          <p>
            Early in your career? Share what you have learned and a project you
            are proud to explain.
          </p>
        </div>
      </section>
      <section className="career-paths-section" id="career-paths">
        <div className="container section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">INTERNSHIP OPPORTUNITIES</p>
              <h2>Open intern roles.</h2>
            </div>
            <p>
              We are currently welcoming applications for Website Development
              and Sales interns. Introduce yourself below to get started.
            </p>
          </div>
          <div className="career-path-grid !grid-cols-1 md:!grid-cols-3">
            {paths.map((path) => {
              const Icon = path.icon;
              const isExternal = Boolean(path.href);
              return (
                <article className="career-path" key={path.title}>
                  <span className="service-icon">
                    <Icon size={24} />
                  </span>
                  <h3>{path.title}</h3>
                  <p>{path.description}</p>
                  <div className="tags">
                    {path.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                  <details>
                    <summary>What to include in your introduction</summary>
                    <p>{path.detail}</p>
                  </details>
                  <a
                    className="text-link"
                    href={path.href ?? introductionLink(path.title)}
                    {...(isExternal
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {path.ctaLabel ?? "Introduce yourself"}{" "}
                    <ArrowUpRight size={16} />
                  </a>
                </article>
              );
            })}
          </div>
          <p className="career-email-note">
            Introduction links prepare a draft in your email app. Add your
            details, attach your résumé if you wish, and send it to complete
            your introduction.
          </p>
        </div>
      </section>
      <section className="container section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">HOW WE APPROACH THE CONVERSATION</p>
            <h2>A clear next step.</h2>
          </div>
          <p>
            We review introductions against current needs. If there is a
            potential match, we can discuss a suitable opportunity together.
          </p>
        </div>
        <div className="career-process">
          {[
            [
              "Introduce yourself",
              "Share your area of interest, relevant experience, and a portfolio or project link.",
            ],
            [
              "Talk about the work",
              "If there is a suitable opportunity, we discuss your approach, interests, and the role’s expectations.",
            ],
            [
              "Agree on what follows",
              "Role scope, location, working arrangements, and any further steps are confirmed directly with you.",
            ],
          ].map(([title, text], i) => (
            <div key={title}>
              <span className="process-number">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="container career-questions">
        <p className="eyebrow">A FEW USEFUL DETAILS</p>
        <h2>Before you say hello.</h2>
        <div className="career-faq">
          {[
            [
              "Are you currently hiring?",
              "Contact us to confirm current vacancies. The areas above describe our work and are not a promise of an available position.",
            ],
            [
              "Can I introduce myself as a student or early-career candidate?",
              "Yes. Tell us about your interests, education, and projects. Internship and entry-level availability is confirmed directly by the team.",
            ],
            [
              "Are opportunities remote or based in Surat?",
              "Location, remote options, and working arrangements depend on the specific opportunity. Ask the team before making plans.",
            ],
            [
              "What should I send?",
              "A short introduction, your area of interest, location, relevant experience, and a portfolio or project link. A résumé is welcome; please leave out identity documents and unrelated sensitive information.",
            ],
          ].map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
        <div className="career-final-link">
          <a className="button" href={introductionLink("General introduction")}>
            Start your introduction <ArrowUpRight size={17} />
          </a>
          <Link href="/contact" className="text-link">
            Have a question? Contact our team <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Careers", path: "/careers" }])).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
