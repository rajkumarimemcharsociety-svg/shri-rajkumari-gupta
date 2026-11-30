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
  GraduationCap,
  HandHeart,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./GSTConsultancyPage.css";

export default function GSTConsultancyPage() {
  return (
    <main className="gst-page">
      {/* TOP INFORMATION STRIP */}
      <div className="gst-topline">
        <span>Knowledge</span>
        <span className="gst-topline-dot">•</span>
        <span>Guidance</span>
        <span className="gst-topline-dot">•</span>
        <span>Shared learning since 2017</span>
      </div>

      {/* NAVIGATION */}
      <header className="gst-nav">
        <Link to="/" className="gst-brand">
          <span className="gst-brand-icon">
            <Scale size={25} />
          </span>

          <span>
            <strong>SMT. RAJKUMARI GUPTA</strong>
            <small>Memorial Charitable Society</small>
          </span>
        </Link>

        <nav className="gst-nav-links" aria-label="GST page navigation">
          <Link to="/">Home</Link>
          <a href="#gst-about">About</a>
          <a href="#gst-learning">Learning</a>
          <a href="#gst-free">Free Consultation</a>
          <a href="#gst-purpose">Our Purpose</a>
        </nav>

        <Link to="/" className="gst-nav-cta">
          <ArrowLeft size={15} />
          Back to Home
        </Link>
      </header>

      {/* HERO */}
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

      {/* INTRODUCTION */}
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
            The introduction of Goods and Services Tax (GST) in
            2017 brought a substantial change in India's indirect
            tax system. With the introduction of a new tax framework,
            taxpayers, business groups and professionals had to
            familiarise themselves with its provisions, procedures
            and practical requirements.
          </p>

          <p>
            Shri Arun Kumar Gupta, Founder Member of the Society,
            is a retired Superintendent from the Customs and CGST
            Department. Drawing upon his departmental experience,
            the Society decided to help business groups and
            interested citizens by providing free consultation
            on GST and other laws under the umbrella of
            Rajkumari Gupta Memorial Charitable Society.
          </p>

          <p>
            The initiative was founded on the belief that knowledge
            of laws and compliance requirements should be shared
            and that practical difficulties can be better understood
            when people have an opportunity to discuss them openly.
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

      {/* HOW THE INITIATIVE BEGAN */}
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
              The introduction of GST in 2017 brought a substantial
              change in India's indirect tax system. During this
              period, questions concerning the interpretation of
              provisions, compliance procedures and their
              application to everyday transactions became common.
            </p>

            <p>
              Recognising the need for a place where these questions
              could be discussed, the Society initiated a programme
              of group discussions and free consultation on GST
              and other laws.
            </p>

            <p>
              The initiative sought to provide a space where doubts
              could be raised, experiences exchanged and practical
              difficulties considered collectively, helping
              participants approach their compliance responsibilities
              with greater clarity.
            </p>
          </div>
        </div>
      </section>

      {/* WHATSAPP GROUP */}
      <section className="gst-whatsapp-section">
        <div className="gst-whatsapp-inner">
          <div className="gst-whatsapp-icon">
            <MessageCircle size={35} />
          </div>

          <div className="gst-whatsapp-content">
            <span className="gst-eyebrow">
              A CONNECTED LEARNING COMMUNITY
            </span>

            <h2>The WhatsApp discussion group.</h2>

            <p>
              Apart from conducting group discussions in meetings,
              a WhatsApp group was established in 2017. The group
              is managed by CA Sachin Goel and was initiated with
              willing taxpayers, Chartered Accountants and
              departmental officers.
            </p>

            <p>
              The group provides a forum where participants can
              raise questions, exchange their understanding and
              discuss issues relating to GST and other laws.
              By bringing together people with different
              experiences, the initiative encourages mutual
              assistance and collective learning.
            </p>

            <div className="gst-whatsapp-highlight">
              <MessageCircle size={22} />

              <div>
                <strong>Established in 2017</strong>
                <span>
                  A platform for discussion, questions and
                  practical knowledge-sharing.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LEARNING THROUGH DISCUSSION */}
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
            The group provides a platform for discussing GST
            and other laws through an exchange of professional
            knowledge and practical experience. A question raised
            by one member can help others facing similar issues,
            allowing the benefit of each discussion to extend
            beyond the person seeking guidance.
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
              collectively. Participants can discuss the
              interpretation of provisions and their practical
              application.
            </p>
          </article>

          <article className="gst-learning-card">
            <span className="gst-card-icon">
              <Users size={25} />
            </span>

            <h3>Shared expertise</h3>

            <p>
              Taxpayers, Chartered Accountants, practising
              professionals and departmental officers bring
              their knowledge and perspectives to discussions.
              Their association encourages mutual understanding
              and learning.
            </p>
          </article>

          <article className="gst-learning-card">
            <span className="gst-card-icon">
              <BookOpen size={25} />
            </span>

            <h3>Practical understanding</h3>

            <p>
              The objective is to encourage a better understanding
              of laws, provisions, compliance procedures and
              responsibilities through practical discussion
              and mutual learning.
            </p>
          </article>
        </div>
      </section>

      {/* DEPARTMENTAL PARTICIPATION */}
      <section className="gst-officers-section">
        <div className="gst-officers-inner">
          <div className="gst-officers-icon">
            <Scale size={32} />
          </div>

          <span className="gst-eyebrow">
            DIFFERENT PERSPECTIVES, SHARED UNDERSTANDING
          </span>

          <h2>Participation of departmental officers.</h2>

          <p>
            Departmental officers are also connected to the group.
            Their association brings departmental perspectives
            to discussions alongside the experience of practising
            professionals and taxpayers.
          </p>

          <p>
            This exchange encourages a better understanding
            of the issues encountered by taxpayers, professionals
            and officers in the application of the law.
            The spirit of the group is one of shared learning,
            where members can seek clarification, contribute
            their understanding and learn from the experience
            of others.
          </p>
        </div>
      </section>

      {/* FREE CONSULTATION */}
      <section id="gst-free" className="gst-free-section">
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
            a question and discuss the issue can be valuable.
            Through this initiative, professional knowledge
            is shared as a voluntary service, with the aim
            of helping those who seek clarity.
          </p>

          <div className="gst-free-highlight">
            <HandHeart size={26} />

            <span>
              <strong>Consultation is free of charge.</strong>
              <small>
                This initiative is intended for any willing
                or interested citizen of India.
              </small>
            </span>
          </div>
        </div>
      </section>

      {/* OUR CONTINUING PURPOSE */}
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
          of Rajkumari Gupta Memorial Charitable Society,
          the group remains committed to free consultation,
          informed discussion and mutual learning in GST
          and other laws.
        </p>

        <p>
          Its purpose is to bring people together so that
          questions can be discussed, experience exchanged
          and practical difficulties considered collectively.
          The emphasis remains on helping members understand
          the law and approach their compliance responsibilities
          with greater clarity.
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