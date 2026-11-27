
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  MessageCircle,
  Users,
  Lightbulb,
  Scale,
  Heart,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./GSTConsultancyPage.css";

export default function GSTConsultancyPage() {
  return (
    <main className="gst-page">
      {/* Top information strip */}
      <div className="gst-topline">
        <span>Knowledge</span>
        <span className="gst-topline-dot">•</span>
        <span>Guidance</span>
        <span className="gst-topline-dot">•</span>
        <span>Shared learning since 2017</span>
      </div>

      {/* Page navigation */}
      <header className="gst-nav">
        <Link to="/" className="gst-brand">
          <span className="gst-brand-icon">
            <BookOpen size={25} />
          </span>

          <span>
            <strong>SHRI RAJKUMARI GUPTA</strong>
            <small>EDUCATION &amp; SOCIAL WELFARE</small>
          </span>
        </Link>

        <nav className="gst-nav-links" aria-label="GST page navigation">
          <Link to="/">Home</Link>
          <a href="#gst-about">About</a>
          <a href="#gst-learning">Learning</a>
          <a href="#gst-purpose">Our Purpose</a>
        </nav>

        <Link to="/" className="gst-nav-cta">
          Back to Home <ArrowLeft size={15} />
        </Link>
      </header>

      {/* Hero */}
      <section className="gst-hero">
        <div className="gst-decoration gst-decoration-one" />
        <div className="gst-decoration gst-decoration-two" />

        <div className="gst-hero-content">
          <Link to="/" className="gst-back-link">
            <ArrowLeft size={15} />
            Back to homepage
          </Link>

          <span className="gst-eyebrow">
            <span />
            KNOWLEDGE SHARED, KNOWLEDGE GAINED
          </span>

          <h1>
            Rajkumari GST
            <br />
            &amp; <em>Other Laws.</em>
          </h1>

          <p>
            Free consultation and shared learning since 2017
            for any willing or interested citizen of India.
          </p>

          <a href="#gst-about" className="gst-primary-btn">
            Discover our initiative <ArrowRight size={17} />
          </a>

          <div className="gst-hero-note">
            <MessageCircle size={17} />
            <span>Discussion, understanding and mutual assistance</span>
          </div>
        </div>

        <div className="gst-hero-art" aria-hidden="true">
          <div className="gst-art-circle" />

          <div className="gst-art-card">
            <Scale size={82} strokeWidth={1.2} />

            <span>
              Knowledge of laws becomes valuable when it is shared.
            </span>
          </div>

          <div className="gst-art-orbit" />
        </div>

        <a href="#gst-about" className="gst-scroll-link">
          Explore our initiative <ArrowDown size={15} />
        </a>
      </section>

      {/* About the initiative */}
      <section id="gst-about" className="gst-intro">
        <div className="gst-intro-heading">
          <span className="gst-eyebrow">
            OUR JOURNEY SINCE 2017
          </span>

          <h2>
            Making knowledge
            <br />
            <em>accessible to all.</em>
          </h2>
        </div>

        <div className="gst-intro-copy">
          <p>
            The introduction of GST in 2017 brought a substantial
            change in India's indirect tax system. Shri Arun Kumar
            Gupta, Founder Member of the Society and a retired
            Superintendent from the Customs and CGST Department,
            brought his departmental experience to an initiative
            aimed at helping business groups understand GST and
            other laws.
          </p>

          <p>
            Under the umbrella of Rajkumari Gupta Memorial
            Charitable Society, the initiative began offering
            free consultation and creating a platform where
            questions, practical difficulties and experiences
            could be discussed openly.
          </p>

          <div className="gst-principles">
            <div>
              <span className="gst-principle-icon">
                <BookOpen size={20} />
              </span>

              <span>
                <strong>Knowledge sharing</strong>
                <small>Learning through experience</small>
              </span>
            </div>

            <div>
              <span className="gst-principle-icon">
                <Users size={20} />
              </span>

              <span>
                <strong>Community discussion</strong>
                <small>Professionals and participants</small>
              </span>
            </div>

            <div>
              <span className="gst-principle-icon">
                <Heart size={20} />
              </span>

              <span>
                <strong>Free consultation</strong>
                <small>Guidance without consultation charges</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* How it began */}
      <section className="gst-story-section">
        <div className="gst-story-inner">
          <div className="gst-story-icon">
            <Lightbulb size={32} />
          </div>

          <div className="gst-story-copy">
            <span className="gst-eyebrow">
              THE BEGINNING
            </span>

            <h2>How the initiative began.</h2>

            <p>
              With the changing indirect tax framework in 2017,
              taxpayers, Chartered Accountants and departmental
              officers began facing questions about interpretation
              of provisions, compliance procedures and their
              application to everyday transactions.
            </p>

            <p>
              A WhatsApp group was established in 2017, managed
              by CA Sachin Goel, bringing together willing
              taxpayers, Chartered Accountants and departmental
              officers. Along with group discussions, the
              platform created a space for mutual assistance
              and exchange of practical knowledge.
            </p>
          </div>
        </div>
      </section>

      {/* Learning through discussion */}
      <section id="gst-learning" className="gst-learning-section">
        <div className="gst-learning-heading">
          <span className="gst-eyebrow">
            A PLATFORM FOR SHARED EXPERIENCE
          </span>

          <h2>
            Learning through
            <br />
            <em>discussion.</em>
          </h2>

          <p>
            A question raised by one member can help others
            facing similar situations. Through discussion,
            experience and different perspectives, learning
            becomes useful to the wider community.
          </p>
        </div>

        <div className="gst-learning-grid">
          <article className="gst-learning-card">
            <span className="gst-card-icon">
              <MessageCircle size={25} />
            </span>

            <h3>Open discussions</h3>

            <p>
              A platform where doubts can be raised, experiences
              exchanged and practical difficulties considered
              collectively.
            </p>
          </article>

          <article className="gst-learning-card">
            <span className="gst-card-icon">
              <Users size={25} />
            </span>

            <h3>Shared expertise</h3>

            <p>
              Taxpayers, practising professionals and departmental
              officers bring their knowledge and perspectives
              to discussions.
            </p>
          </article>

          <article className="gst-learning-card">
            <span className="gst-card-icon">
              <BookOpen size={25} />
            </span>

            <h3>Practical understanding</h3>

            <p>
              The objective is to encourage a better understanding
              of laws, provisions and compliance responsibilities
              through mutual learning.
            </p>
          </article>
        </div>
      </section>

      {/* Free consultation */}
      <section className="gst-free-section">
        <div className="gst-free-icon">
          <CheckCircle2 size={35} />
        </div>

        <div className="gst-free-content">
          <span className="gst-eyebrow">
            KNOWLEDGE WITHOUT A FINANCIAL BARRIER
          </span>

          <h2>Free consultation for all.</h2>

          <p>
            Consultation through the group is free for all.
            This remains a central feature of the initiative
            and reflects the Society's commitment to making
            guidance accessible without a financial barrier.
          </p>

          <p>
            For someone facing uncertainty about a tax provision
            or compliance requirement, an opportunity to ask
            a question and discuss it can be valuable.
            Professional knowledge is shared as voluntary
            service, with the aim of helping those who seek clarity.
          </p>
        </div>
      </section>

      {/* Continuing purpose */}
      <section id="gst-purpose" className="gst-purpose-section">
        <div className="gst-purpose-icon">
          <Heart size={25} />
        </div>

        <span className="gst-eyebrow">
          OUR CONTINUING PURPOSE
        </span>

        <h2>
          Knowledge becomes more useful
          <br />
          <em>when it is shared.</em>
        </h2>

        <p>
          Since its establishment in 2017, Rajkumari GST &amp;
          Other Laws has continued with the belief that knowledge
          becomes more useful when it is shared. Under the umbrella
          of Rajkumari Gupta Memorial Charitable Society, the group
          remains committed to free consultation, informed
          discussion and mutual learning in GST and other laws.
        </p>

        <p className="gst-purpose-highlight">
          Our purpose is simple: to share what we know,
          learn from one another and make guidance available
          to all, free of charge.
        </p>

        <Link to="/" className="gst-primary-btn">
          Return to our homepage <ArrowRight size={17} />
        </Link>
      </section>
    </main>
  );
}
