import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  HandHeart,
  Heart,
  HeartHandshake,
  Home,
  Users,
  Wallet,
} from "lucide-react";
import "./ProjectVolunteersPage.css";

const contributionWays = [
  {
    icon: Brain,
    number: "01",
    title: "Mental Association",
    description:
      "By sharing ideas, knowledge, suggestions, guidance, professional expertise and active participation in planning and managing social welfare activities.",
  },
  {
    icon: HandHeart,
    number: "02",
    title: "Physical Association",
    description:
      "By personally participating in social activities, fieldwork, awareness campaigns, blood donation initiatives, educational assistance, marriage assistance and other welfare projects.",
  },
  {
    icon: Wallet,
    number: "03",
    title: "Financial Association",
    description:
      "By voluntarily extending financial assistance or arranging financial support from willing individuals and other well-wishers for the implementation of the Society's projects.",
  },
  {
    icon: HeartHandshake,
    number: "04",
    title: "Combined Association",
    description:
      "A volunteer may contribute through any combination of the above means, according to their willingness, resources, interest and capacity.",
  },
];

export default function ProjectVolunteersPage() {
  return (
    <div className="volunteer-page">
      {/* TOP NAVIGATION */}
      <div className="volunteer-topbar">
        <Link to="/" className="volunteer-home-button">
          <Home size={18} />
          <span>Back to Home</span>
        </Link>
      </div>

      {/* HERO */}
      <section className="volunteer-hero">
        <div className="volunteer-hero-overlay"></div>

        <div className="volunteer-hero-content">
          <div className="volunteer-hero-icon">
            <Users size={40} />
          </div>

          <span className="volunteer-eyebrow">
            PEOPLE • PURPOSE • HUMANITY
          </span>

          <h1>
            Project <span>Volunteers</span>
          </h1>

          <h2>
            VOLUNTEER ASSOCIATION – A STEP TOWARDS SOCIAL RESPONSIBILITY
          </h2>

          <p className="volunteer-hero-quote">
            "No Membership Fee, No Compulsion – Only Willingness to Serve."
          </p>

          <p className="volunteer-hero-hindi">
            "न कोई सदस्यता शुल्क, न कोई योगदान की बाध्यता — केवल समाज सेवा
            की भावना।"
          </p>

          <a href="#volunteer-concept" className="volunteer-hero-cta">
            Learn About Volunteering
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section
        className="volunteer-section volunteer-introduction"
        id="volunteer-concept"
      >
        <div className="volunteer-section-heading">
          <span className="volunteer-section-label">OUR APPROACH</span>
          <h2>Association Through the Spirit of Service</h2>
        </div>

        <div className="volunteer-intro-card">
          <div className="volunteer-intro-icon">
            <Heart size={35} />
          </div>

          <p>
            The concept should clearly convey that any person can become
            associated with the Society as a Volunteer without paying any
            membership fee or contribution. The volunteer may contribute
            through mental involvement, physical participation, financial
            assistance, or any combination thereof, depending upon their
            willingness and capacity.
          </p>
        </div>

        <div className="volunteer-welcome">
          <Users size={30} />

          <p>
            Our Society welcomes every individual who wishes to associate
            with us and contribute towards our social welfare projects
            with a spirit of humanity, cooperation and social
            responsibility.
          </p>
        </div>
      </section>

      {/* WHO CAN JOIN */}
      <section className="volunteer-section volunteer-eligibility">
        <div className="volunteer-section-heading">
          <span className="volunteer-section-label">OPEN TO EVERYONE</span>
          <h2>Everyone is Welcome</h2>
        </div>

        <div className="volunteer-eligibility-card">
          <div className="volunteer-eligibility-icon">
            <HeartHandshake size={38} />
          </div>

          <p>
            Any person, irrespective of caste, religion, financial status
            or background, may voluntarily associate with the Society as
            a Volunteer without payment of any membership fee,
            registration fee or compulsory contribution.
          </p>

          <div className="volunteer-no-fee-badge">
            <Heart size={17} />
            <span>No Membership or Registration Fee</span>
          </div>
        </div>
      </section>

      {/* CONTRIBUTION METHODS */}
      <section className="volunteer-section volunteer-contributions">
        <div className="volunteer-section-heading">
          <span className="volunteer-section-label">
            HOW YOU CAN PARTICIPATE
          </span>

          <h2>Ways to Associate With the Society</h2>

          <p>
            A volunteer may associate with any one or all of the
            projects undertaken by the Society and may contribute in
            any of the following ways.
          </p>
        </div>

        <div className="volunteer-methods-grid">
          {contributionWays.map((way) => {
            const Icon = way.icon;

            return (
              <article className="volunteer-method-card" key={way.number}>
                <div className="volunteer-method-number">
                  {way.number}
                </div>

                <div className="volunteer-method-icon">
                  <Icon size={30} />
                </div>

                <h3>{way.title}</h3>

                <p>{way.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* NO COMPULSION */}
      <section className="volunteer-section volunteer-compulsion">
        <div className="volunteer-compulsion-card">
          <div className="volunteer-compulsion-icon">
            <Heart size={36} />
          </div>

          <div>
            <span className="volunteer-section-label">
              SERVICE BY CHOICE
            </span>

            <h2>There Is No Compulsion</h2>

            <p>
              There is no compulsion to contribute financially or
              physically. Even a person who can only provide ideas,
              guidance, time or moral support is equally welcome and
              valued.
            </p>
          </div>
        </div>
      </section>

      {/* OBJECTIVE */}
      <section className="volunteer-section volunteer-objective">
        <div className="volunteer-section-heading">
          <span className="volunteer-section-label">
            OUR OBJECTIVE
          </span>

          <h2>Building a Network of Socially Responsible Individuals</h2>
        </div>

        <div className="volunteer-objective-card">
          <p>
            Our objective is not to collect membership fees but to build
            a network of socially responsible individuals who are willing
            to join hands and make a meaningful difference in the lives
            of financially weaker and underprivileged sections of society.
          </p>
        </div>
      </section>

      {/* CLOSING */}
      <section className="volunteer-closing">
        <div className="volunteer-closing-inner">
          <div className="volunteer-closing-icon">
            <HeartHandshake size={42} />
          </div>

          <h2>
            Association is by willingness, contribution is by capacity,
            and service is by humanity.
          </h2>

          <p>
            Together, let us create a society where everyone can
            contribute something, however small, towards the welfare
            of others.
          </p>

          <Link to="/" className="volunteer-closing-button">
            <ArrowLeft size={18} />
            Return to Homepage
          </Link>
        </div>
      </section>

      {/* BACK TO TOP */}
      <button
        className="volunteer-back-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        ↑
      </button>
    </div>
  );
}