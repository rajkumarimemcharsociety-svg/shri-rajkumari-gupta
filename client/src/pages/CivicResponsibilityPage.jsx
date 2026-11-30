
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Users,
  Scale,
  HeartHandshake,
  Lightbulb,
  Leaf,
  HandHeart,
  Landmark,
  Megaphone,
  BookOpen,
  CheckCircle2,
  Target,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./CivicResponsibilityPage.css";

const objectives = [
  {
    icon: Lightbulb,
    title: "Promoting Self-Improvement",
    text: "To encourage individuals to identify and correct their own shortcomings before criticising the mistakes of others.",
  },
  {
    icon: Users,
    title: "Creating Civic Responsibility",
    text: "To develop awareness among citizens regarding their duties and responsibilities towards society, the nation and fellow human beings.",
  },
  {
    icon: Scale,
    title: "Balancing Rights with Duties",
    text: "To educate citizens that while they should remain conscious of their constitutional and legal rights, they must equally understand and fulfil their corresponding duties and responsibilities.",
  },
  {
    icon: ShieldCheck,
    title: "Developing Responsible Citizenship",
    text: "To motivate people to follow laws, respect public property, maintain cleanliness, protect the environment, observe traffic rules and contribute positively to public welfare.",
  },
  {
    icon: HeartHandshake,
    title: "Promoting Social Harmony",
    text: "To encourage mutual respect, cooperation, tolerance and responsible behaviour among individuals, irrespective of their caste, religion, economic status or social background.",
  },
  {
    icon: HandHeart,
    title: "Encouraging Collective Accountability",
    text: "To inspire citizens not merely to complain about social problems but to take constructive initiatives within their individual capacity to address them.",
  },
];

const activities = [
  {
    icon: Megaphone,
    title: "Awareness Programmes",
    text: "Organising awareness programmes, seminars, discussions and public campaigns on civic duties and responsible citizenship.",
  },
  {
    icon: BookOpen,
    title: "Promoting the Message",
    text: 'Promoting the slogan "Hum Sudhrenge, Jag Sudhrega" through social media, public meetings, educational institutions and community platforms.',
  },
  {
    icon: CheckCircle2,
    title: "Good Personal Habits",
    text: "Encouraging citizens to adopt good personal habits and responsible social behaviour.",
  },
  {
    icon: Landmark,
    title: "Constitutional and Civic Awareness",
    text: "Creating awareness about constitutional duties, legal obligations and responsibilities towards public institutions and community resources.",
  },
  {
    icon: Leaf,
    title: "Community Participation",
    text: "Motivating citizens to actively participate in cleanliness drives, environmental protection, traffic awareness and other community welfare activities.",
  },
  {
    icon: Target,
    title: "Constructive Public Participation",
    text: "Encouraging constructive public participation and voluntary initiatives for resolving local social issues.",
  },
];

function CivicResponsibilityPage() {
  return (
    <div className="civic-page">
      {/* TOP BAR */}
      <header className="civic-topbar">
        <div className="civic-topbar-inner">
          <Link to="/" className="civic-brand">
            <span className="civic-brand-icon">
              <ShieldCheck size={23} />
            </span>
            <span>
              <strong>SHRI RAJKUMARI GUPTA</strong>
              <small>Memorial Charitable Society</small>
            </span>
          </Link>

          <Link to="/" className="civic-home-link">
            <ArrowLeft size={17} />
            Back to Home
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section className="civic-hero">
        <div className="civic-hero-inner">
          <span className="civic-eyebrow">
            OUR COMMUNITY INITIATIVE
          </span>

          <div className="civic-hero-icon">
            <ShieldCheck size={46} />
          </div>

          <h1>Civic Responsibility</h1>

          <p className="civic-hero-subtitle">
            Hum Sudhrenge, Jag Sudhrega
          </p>

          <p className="civic-hero-description">
            A Better Society Begins with a Better Individual.
            Promoting self-improvement, civic awareness,
            responsible citizenship and positive social change.
          </p>

          <a href="#civic-background" className="civic-hero-button">
            Explore the Initiative
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* MOTTO */}
      <section className="civic-motto">
        <div className="civic-motto-inner">
          <span className="civic-motto-label">
            OUR GUIDING MESSAGE
          </span>

          <h2>
            पहले स्वयं सुधरें, फिर समाज को सुधारें
          </h2>

          <p>
            Because change begins with us.
          </p>

          <div className="civic-motto-english">
            "Hum Sudhrenge, Jag Sudhrega"
          </div>

          <small>
            If We Improve Ourselves, Society Will Improve.
          </small>
        </div>
      </section>

      {/* BACKGROUND */}
      <section
        className="civic-section civic-background-section"
        id="civic-background"
      >
        <div className="civic-section-inner civic-two-column">
          <div className="civic-section-heading">
            <span className="civic-eyebrow">
              BACKGROUND AND RATIONALE
            </span>

            <h2>
              Change begins with self-improvement.
            </h2>

            <div className="civic-heading-line" />
          </div>

          <div className="civic-text-content">
            <p>
              It has been observed that, in society, individuals
              often tend to identify and criticise the mistakes
              of others while overlooking their own shortcomings
              and responsibilities. There is a general tendency
              to expect improvement in society without first
              making efforts towards self-improvement.
            </p>

            <p>
              Recognising this social attitude, the Society has
              initiated this project with the motivating slogan:
            </p>

            <div className="civic-quote-box">
              <span className="civic-quote-icon">
                <Lightbulb size={28} />
              </span>

              <blockquote>
                "Hum Sudhrenge, Jag Sudhrega"
              </blockquote>

              <p>
                If We Improve Ourselves, Society Will Improve.
              </p>
            </div>

            <p>
              The project is based on the belief that meaningful
              social change begins with individual self-discipline,
              personal accountability and a sense of responsibility
              towards the community.
            </p>
          </div>
        </div>
      </section>

      {/* OBJECTIVES */}
      <section className="civic-section civic-objectives-section">
        <div className="civic-section-inner">
          <div className="civic-center-heading">
            <span className="civic-eyebrow">
              WHAT WE AIM TO ACHIEVE
            </span>

            <h2>Objectives of the Project</h2>

            <p>
              Developing a sense of civic responsibility among
              citizens and encouraging them to become responsible,
              aware and constructive members of society.
            </p>
          </div>

          <div className="civic-objectives-grid">
            {objectives.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  className="civic-objective-card"
                  key={item.title}
                >
                  <div className="civic-card-number">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <span className="civic-card-icon">
                    <Icon size={28} />
                  </span>

                  <h3>{item.title}</h3>

                  <p>{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ACTIVITIES */}
      <section className="civic-section civic-activities-section">
        <div className="civic-section-inner">
          <div className="civic-center-heading">
            <span className="civic-eyebrow">
              ACTION AND IMPLEMENTATION
            </span>

            <h2>Project Activities and Implementation</h2>

            <p>
              Under this initiative, the Society endeavours to
              undertake the following activities.
            </p>
          </div>

          <div className="civic-activities-grid">
            {activities.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  className="civic-activity-card"
                  key={item.title}
                >
                  <span className="civic-activity-icon">
                    <Icon size={26} />
                  </span>

                  <div>
                    <span className="civic-activity-number">
                      ACTIVITY {index + 1}
                    </span>

                    <h3>{item.title}</h3>

                    <p>{item.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* VISION */}
      <section className="civic-section civic-vision-section">
        <div className="civic-section-inner civic-vision-inner">
          <div className="civic-vision-icon">
            <HeartHandshake size={46} />
          </div>

          <span className="civic-eyebrow">
            VISION AND EXPECTED SOCIAL IMPACT
          </span>

          <h2>
            From criticism to constructive action.
          </h2>

          <p>
            The vision of this project is to create a society
            where every individual understands that social
            transformation cannot be achieved merely by pointing
            out the mistakes of others; rather, it begins with
            self-correction, discipline and responsible conduct.
          </p>

          <p>
            The Society seeks to cultivate a culture in which
            citizens are not only conscious of their rights but
            are equally committed to fulfilling their duties
            towards society and the nation.
          </p>

          <p>
            Through this initiative, the Society aims to
            transform the attitude of citizens from being mere
            observers and critics of social problems into active
            participants in bringing about positive change.
          </p>
        </div>
      </section>

      {/* CLOSING */}
      <section className="civic-closing">
        <div className="civic-closing-inner">
          <span className="civic-closing-icon">
            <ShieldCheck size={35} />
          </span>

          <span className="civic-eyebrow">
            GUIDING PHILOSOPHY
          </span>

          <h2>
            "Hum Sudhrenge, Jag Sudhrega"
          </h2>

          <h3>
            A Better Society Begins with a Better Individual.
          </h3>

          <p>
            The fundamental belief of this project is that when
            individuals become responsible, society becomes
            progressive, harmonious and stronger.
          </p>

          <Link to="/" className="civic-back-button">
            <ArrowLeft size={18} />
            Return to Homepage
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="civic-footer">
        <p>
          SHRI RAJKUMARI GUPTA Education &amp; Social Welfare
        </p>

        <small>
          Working together for a more caring community.
        </small>
      </footer>
    </div>
  );
}

export default CivicResponsibilityPage;
