
import {
  BookOpen,
  Heart,
  HandHeart,
  GraduationCap,
  Users,
  Scale,
  Lightbulb,
  Landmark,
  Globe2,
  ShieldCheck,
  ArrowUp,
} from "lucide-react";
import "./OriginPhilosophyPage.css";
import { Link } from "react-router-dom";
import { Home } from "lucide-react";

const visionPoints = [
  "Promote the spirit of Vasudhaiva Kutumbakam and strengthen family and social relationships.",
  "Encourage collective responsibility and voluntary participation in social welfare activities.",
  "Support economically weaker families, particularly in arranging dignified marriages for their daughters.",
  "Promote education by providing scholarships and assistance to meritorious and deserving students.",
  "Encourage simplicity, dignity, equality and mutual cooperation in social functions.",
  "Develop a sense of responsibility among citizens towards the welfare of society.",
  "Create a platform where individuals and families can contribute their time, resources, knowledge and efforts for the common good.",
];

const values = [
  {
    icon: Heart,
    title: "Service Before Self",
    text: "Social welfare and the needs of deserving people shall be given priority over personal interests.",
  },
  {
    icon: Users,
    title: "Voluntary Participation",
    text: "Every contribution shall be based on willingness, commitment and personal belief.",
  },
  {
    icon: HandHeart,
    title: "Equality and Dignity",
    text: "Every beneficiary shall be treated with respect, irrespective of financial or social background.",
  },
  {
    icon: ShieldCheck,
    title: "Transparency and Accountability",
    text: "The activities and resources of the Society shall be managed responsibly and transparently.",
  },
  {
    icon: Globe2,
    title: "Collective Responsibility",
    text: "Social problems shall be addressed through collective efforts rather than leaving the responsibility to individual families.",
  },
  {
    icon: Lightbulb,
    title: "Simplicity and Compassion",
    text: "The Society shall promote simple living, meaningful celebrations and genuine assistance to those in need.",
  },
];

export default function OriginPhilosophyPage() {
  return (
    <main className="origin-page">
      {/* HERO */}
      <section className="origin-hero">
        <div className="origin-hero-overlay">
          <div className="origin-container">
            <span className="origin-eyebrow">
              OUR ROOTS • OUR BELIEFS • OUR PURPOSE
            </span>

            <h1>
              Origin, Philosophy
              <br />
              &amp; Values of Society
            </h1>

            <p className="origin-hero-subtitle">
              Bridging the Gap, Empowering Lives.
              <br />
              A Collective Responsibility, Not an Act of Charity.
            </p>

            <div className="origin-hero-quote">
              <span></span>
              Vasudhaiva Kutumbakam – The World Is One Family.
            </div>
            <Link to="/" className="origin-home-button">
  <Home size={18} />
  <span>Back to Home</span>
</Link>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="origin-section origin-introduction">
        <div className="origin-container origin-two-column">
          <div className="origin-section-heading">
            <span className="origin-label">OUR STORY</span>
            <h2>The Inspiration Behind the Society</h2>
          </div>

          <div className="origin-content">
            <p>
              Shrimati Rajkumari Gupta was born in Rampur. She passed away on
              31st May 1993. She was a religious, compassionate and socially
              committed person who believed in treating every member of society
              as part of her own family. She shared the joys and sorrows of
              others and always extended support to those in need.
            </p>

            <p>
              Inspired by her values, ideals and spirit of service, her family
              decided to establish a charitable society in her loving memory.
              The initial initiative was undertaken by her four sons and other
              family members, with the objective of carrying forward her legacy
              of compassion, cooperation and social responsibility.
            </p>

            <p>
              During the initial years, the Society focused on providing
              scholarships to meritorious students belonging to economically
              weaker sections of society, thereby supporting their education and
              encouraging them to build a better future.
            </p>
          </div>
        </div>
      </section>

      {/* VASUDHAIVA */}
      <section className="origin-section origin-highlight">
        <div className="origin-container">
          <div className="origin-center-heading">
            <span className="origin-label">OUR PHILOSOPHY</span>
            <h2>Vasudhaiva Kutumbakam</h2>
            <p className="origin-heading-subtitle">
              The World Is One Family
            </p>
          </div>

          <div className="origin-content origin-content-wide">
            <p>
              The Society firmly believes in the ancient Indian philosophy of
              "Vasudhaiva Kutumbakam" – The World Is One Family.
            </p>

            <p>
              Traditionally, people in villages and communities used to extend
              collective support to families on important occasions,
              particularly marriages. Over time, this spirit of voluntary
              cooperation gradually weakened and, in many instances, social
              support became a matter of obligation or pressure rather than
              genuine willingness.
            </p>

            <p>
              The family of Late Shrimati Rajkumari Gupta believed that social
              traditions should promote dignity, equality and mutual assistance
              rather than create financial burdens.
            </p>

            <p>
              On the occasion of the marriage of daughters Aastha and Chavi on
              30th October 2009, the family consciously decided not to accept
              gifts or presents. The underlying thought was that marriage is
              not merely a personal or family event; it is also a social
              responsibility in which the community can participate with love,
              dignity and mutual cooperation.
            </p>

            <p>
              The family recognized that many economically weaker families
              face considerable financial difficulties in arranging marriages
              for their daughters. It was therefore felt that financially
              capable individuals and families should voluntarily extend
              assistance to such families so that marriages could be conducted
              with dignity and without unnecessary financial hardship.
            </p>
          </div>
        </div>
      </section>

      {/* COLLECTIVE MARRIAGES */}
      <section className="origin-section">
        <div className="origin-container">
          <div className="origin-center-heading">
            <span className="origin-label">THE BEGINNING OF AN INITIATIVE</span>
            <h2>The Beginning of Collective Marriage Initiative</h2>
          </div>

          <div className="origin-content origin-content-wide">
            <p>
              With this philosophy in mind, the family decided to organize a
              simple collective marriage ceremony for four daughters belonging
              to families who were unable to bear the expenses of marriage.
            </p>

            <div className="origin-timeline">
              <div className="origin-timeline-item">
                <div className="origin-timeline-marker">
                  <Heart size={22} />
                </div>

                <div className="origin-timeline-content">
                  <span className="origin-timeline-date">
                    2 DECEMBER 2012
                  </span>
                  <h3>First Collective Marriage Programme</h3>

                  <p>
                    The first such collective marriage programme was
                    successfully organized on 2nd December 2012, on the
                    occasion of the marriage of Aastha.
                  </p>

                  <p>
                    The programme received wholehearted support from
                    relatives, well-wishers and various organizations. Their
                    contribution was not limited to financial assistance;
                    they also extended their valuable time, personal
                    involvement, encouragement and physical support.
                  </p>

                  <p>
                    The success of this initiative demonstrated that
                    collective social responsibility can bring meaningful
                    change in the lives of deserving families.
                  </p>
                </div>
              </div>

              <div className="origin-timeline-item">
                <div className="origin-timeline-marker">
                  <Users size={22} />
                </div>

                <div className="origin-timeline-content">
                  <span className="origin-timeline-date">
                    8 DECEMBER 2013
                  </span>
                  <h3>Second Collective Marriage Programme</h3>

                  <p>
                    Encouraged by the savings generated through this
                    programme and the enthusiastic participation of
                    supporters, the family decided to organize another
                    collective marriage programme.
                  </p>

                  <p>
                    Accordingly, the second collective marriage programme
                    was organized on 8th December 2013, on the occasion of
                    the wedding anniversaries of Meena, Lalima, Suman
                    Lalwani and Neetu Gupta, daughters of Shri C.L. Baroja.
                  </p>

                  <p>
                    These initiatives strengthened the belief that society
                    can collectively support deserving families and help
                    them celebrate important occasions with dignity and
                    happiness.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PARTNERSHIP FOR HUMANITY */}
      <section className="origin-section origin-highlight">
        <div className="origin-container origin-two-column">
          <div className="origin-section-heading">
            <span className="origin-label">OUR BELIEF</span>
            <h2>A Partnership for Humanity</h2>
          </div>

          <div className="origin-content">
            <p>
              We believe that society is strengthened when people who have
              the capacity to help come forward to support those who need
              assistance. Our objective is to create a meaningful connection
              between the privileged and underprivileged sections of society,
              where resources, opportunities and responsibilities are shared
              for the common good.
            </p>

            <p>
              We do not consider assistance as charity, favour or an
              obligation imposed upon the beneficiary. Rather, we consider
              it a collective social responsibility and an expression of
              humanity.
            </p>

            <p>
              We encourage financially capable and well-placed individuals
              to contribute willingly, without any expectation of personal
              benefit, recognition or return. At the same time, we strive
              to ensure that beneficiaries receive assistance without any
              feeling of inferiority, indebtedness or obligation.
            </p>

            <p>
              Our Society is intended to create a sustainable relationship
              between those who can contribute and those who need support,
              rather than operate merely as a charitable donation
              organisation.
            </p>

            <div className="origin-tagline-cards">
              <div>
                <span>01</span>
                <p>Bridging the Gap, Empowering Lives.</p>
              </div>

              <div>
                <span>02</span>
                <p>Together for Humanity, together for a Better Society.</p>
              </div>

              <div>
                <span>03</span>
                <p>An Opportunity to Give, A Chance to Grow.</p>
              </div>
            </div>

            <div className="origin-feature-quote">
              Bridging the Gap, Empowering Lives – A Collective
              Responsibility, Not an Act of Charity.
            </div>
          </div>
        </div>
      </section>

      {/* VISION */}
      <section className="origin-section">
        <div className="origin-container">
          <div className="origin-center-heading">
            <span className="origin-label">OUR VISION</span>
            <h2>The Vision of the Society</h2>
          </div>

          <div className="origin-content origin-content-wide">
            <p className="origin-vision-intro">
              The vision of Shrimati Rajkumari Gupta Memorial Charitable
              Society is to develop a compassionate, responsible and
              mutually supportive society in which people consider the
              difficulties of others as their own and voluntarily come
              forward to help those in need.
            </p>

            <div className="origin-vision-grid">
              {visionPoints.map((point, index) => (
                <div className="origin-vision-card" key={index}>
                  <span className="origin-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p>{point}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="origin-section origin-highlight">
        <div className="origin-container">
          <div className="origin-center-heading">
            <span className="origin-label">OUR MISSION</span>
            <h2>Mission and Objectives</h2>
          </div>

          <div className="origin-content origin-content-wide">
            <p>
              The Society shall work towards the welfare of society
              without restricting its activities to the interests of any
              particular family or individual.
            </p>

            <p className="origin-mission-intro">
              Its principal objectives shall include:
            </p>

            <div className="origin-objective-grid">
              <article className="origin-objective-card">
                <GraduationCap size={34} />

                <h3>A. Educational Assistance</h3>

                <ul>
                  <li>
                    Providing scholarships and educational assistance to
                    meritorious students belonging to economically
                    weaker sections.
                  </li>

                  <li>
                    Encouraging students to pursue education and develop
                    their skills.
                  </li>

                  <li>
                    Supporting deserving students in overcoming
                    financial difficulties in their educational journey.
                  </li>
                </ul>
              </article>

              <article className="origin-objective-card">
                <Heart size={34} />

                <h3>B. Social Welfare and Collective Marriages</h3>

                <ul>
                  <li>
                    Organizing simple and dignified collective marriage
                    ceremonies for daughters of economically weaker
                    families.
                  </li>

                  <li>
                    Extending financial and other necessary assistance
                    to deserving families.
                  </li>

                  <li>
                    Encouraging affluent and financially capable
                    individuals to voluntarily support such initiatives.
                  </li>

                  <li>
                    Promoting social awareness against unnecessary
                    expenditure and financial pressure associated with
                    marriages.
                  </li>
                </ul>
              </article>

              <article className="origin-objective-card">
                <Users size={34} />

                <h3>C. Community Support and Cooperation</h3>

                <ul>
                  <li>
                    Identifying families and individuals requiring
                    assistance.
                  </li>

                  <li>
                    Encouraging members to contribute voluntarily
                    through financial assistance, personal participation,
                    professional expertise and other resources.
                  </li>

                  <li>
                    Promoting mutual respect, social harmony and a
                    sense of belonging.
                  </li>
                </ul>
              </article>

              <article className="origin-objective-card">
                <Lightbulb size={34} />

                <h3>D. Development of Responsible Citizens</h3>

                <ul>
                  <li>
                    Encouraging individuals to understand their social
                    responsibilities.
                  </li>

                  <li>
                    Promoting voluntary service, compassion,
                    cooperation and collective participation.
                  </li>

                  <li>
                    Developing a culture in which helping others
                    becomes a shared social value.
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* MEMBERSHIP */}
      <section className="origin-section">
        <div className="origin-container origin-two-column">
          <div className="origin-section-heading">
            <span className="origin-label">PARTICIPATE</span>
            <h2>Membership and Organizational Structure</h2>
          </div>

          <div className="origin-content">
            <p>
              The Society shall welcome individuals and families who
              believe in its philosophy, objectives and spirit of social
              service.
            </p>

            <p>
              Membership shall primarily be intended for individuals who
              understand their social responsibilities and are willing
              to contribute towards the welfare of society.
            </p>

            <div className="origin-membership-card">
              <Users size={30} />

              <h3>1. Annual Members</h3>

              <p>
                Individuals who obtain membership by paying the
                prescribed annual membership fee.
              </p>
            </div>

            <div className="origin-membership-card">
              <Heart size={30} />

              <h3>2. Life Members</h3>

              <p>
                Individuals who obtain permanent membership by paying
                the prescribed life membership fee.
              </p>
            </div>

            <p>
              Persons interested in becoming members shall submit the
              prescribed membership form along with the applicable
              membership fee to the President or Secretary of the
              Society. Membership forms and relevant details may also
              be provided through e-mail or other suitable
              communication methods.
            </p>

            <p>
              The Society shall function in accordance with its
              approved rules, regulations and governing framework.
            </p>
          </div>
        </div>
      </section>

      {/* PROJECT PARTICIPATION */}
      <section className="origin-section origin-highlight">
        <div className="origin-container origin-two-column">
          <div className="origin-section-heading">
            <span className="origin-label">JOIN OUR INITIATIVES</span>
            <h2>Voluntary Participation in Social Projects</h2>
          </div>

          <div className="origin-content">
            <p>
              Apart from regular members, the Society shall encourage
              individuals who are interested in participating in
              specific charitable and social welfare projects.
            </p>

            <p>
              Any person who believes in the concept of a particular
              project and is willing to contribute voluntarily may be
              associated with that project as a Co-opted Member or
              Project Supporter, as applicable.
            </p>

            <p>
              Such participation shall be voluntary, and no membership
              fee shall be payable merely for joining or contributing
              to an individual project.
            </p>

            <p>
              This provision is intended to ensure that the Society
              benefits from the participation of the maximum possible
              number of socially responsible individuals, irrespective
              of whether they hold regular membership.
            </p>
          </div>
        </div>
      </section>

      {/* TRANSFORMATION */}
      <section className="origin-section">
        <div className="origin-container">
          <div className="origin-center-heading">
            <span className="origin-label">FROM FAMILY INITIATIVE TO COMMUNITY</span>
            <h2>Transformation into a Public Charitable Society</h2>
          </div>

          <div className="origin-content origin-content-wide">
            <p>
              Initially, the initiative was conceived as a family-based
              charitable activity. However, when the concept was discussed
              with members of society, several individuals appreciated
              the idea and expressed their willingness to participate.
            </p>

            <p>
              Recognizing that the philosophy of Vasudhaiva Kutumbakam
              extends beyond family boundaries, it was decided to
              transform the family initiative into a public charitable
              society so that more people could participate in its
              activities and contribute towards its objectives.
            </p>

            <p>
              For this purpose, discussions were held with Shri Rajiv
              Gupta, Shri Yashpal 'Lav', Shri C.L. Baroja, Shri Pawan
              Gautam, Shri Rajkumar Jindal and Smt. Rajni Agarwal,
              who extended their consent and support to the initiative.
            </p>

            <p>
              Thereafter, the decision to establish Shrimati Rajkumari
              Gupta Memorial Charitable Society was collectively taken
              by eleven persons, including the founder&apos;s four sons –
              Ajay, Arun, Amit and Anuj.
            </p>

            <p>
              Subsequently, Smt. Pushpa Bansal, Smt. Kusum Goyal and
              Smt. Ruby Agarwal also joined the Society as members.
            </p>

            <div className="origin-transformation-box">
              <Landmark size={38} />

              <p>
                Thus, what began as a family initiative gradually
                evolved into a collective social movement based on
                the values of compassion, cooperation and shared
                responsibility.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="origin-section origin-highlight">
        <div className="origin-container">
          <div className="origin-center-heading">
            <span className="origin-label">WHAT GUIDES US</span>
            <h2>Guiding Principles and Values</h2>
          </div>

          <div className="origin-content origin-content-wide">
            <div className="origin-principle-banner">
              The privileged have the opportunity to support, the
              underprivileged deserve the opportunity to progress, and
              society has the collective responsibility to bridge the gap
              between them.
            </div>

            <div className="origin-values-grid">
              {values.map(({ icon: Icon, title, text }) => (
                <article className="origin-value-card" key={title}>
                  <div className="origin-value-icon">
                    <Icon size={28} />
                  </div>

                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* LEGACY */}
      <section className="origin-section">
        <div className="origin-container origin-two-column">
          <div className="origin-section-heading">
            <span className="origin-label">OUR LARGER PURPOSE</span>
            <h2>Continuing the Legacy</h2>
          </div>

          <div className="origin-content">
            <p>
              The establishment of this Society is not merely an effort
              to preserve the memory of Late Shrimati Rajkumari Gupta;
              it is an endeavour to keep her ideals and values alive
              through meaningful social activities.
            </p>

            <p>
              Her philosophy of considering the entire society as one
              family has inspired the family to extend its efforts
              beyond its immediate members and work for the welfare
              of society at large.
            </p>

            <p>
              The family believes that the true tribute to her memory
              would be to create a platform where people voluntarily
              come together, understand one another&apos;s difficulties
              and extend support without expecting anything in return.
            </p>

            <p>
              The Society therefore welcomes additional family members,
              relatives, well-wishers and other socially responsible
              individuals to associate themselves with its activities
              and contribute towards its objectives.
            </p>

            <p>
              Every member and participant shall work in accordance
              with the vision, mission, objectives and decisions of
              the Society.
            </p>
          </div>
        </div>
      </section>

      {/* COMMITMENT */}
      <section className="origin-commitment">
        <div className="origin-container origin-commitment-inner">
          <div className="origin-commitment-icon">
            <BookOpen size={40} />
          </div>

          <span className="origin-label">OUR COMMITMENT</span>

          <h2>
            A Society Where No Family Feels Alone, No Deserving Student
            Is Deprived of Education, and No Daughter&apos;s Marriage
            Becomes an Unbearable Financial Burden on Her Family.
          </h2>

          <p>
            Shrimati Rajkumari Gupta Memorial Charitable Society
            aspires to build a community founded on love, compassion,
            mutual respect and collective responsibility.
          </p>

          <p>
            We believe that even a small contribution, when made
            collectively by many people, can create a significant
            and lasting social impact.
          </p>

          <div className="origin-final-quote">
            <span>OUR GUIDING PHILOSOPHY</span>
            <h3>
              Vasudhaiva Kutumbakam
            </h3>
            <p>The World Is One Family.</p>
          </div>
        </div>
      </section>

      {/* BACK TO TOP */}
      <button
        type="button"
        className="origin-back-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        <ArrowUp size={20} />
      </button>
    </main>
  );
}
