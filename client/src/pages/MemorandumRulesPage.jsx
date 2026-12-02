
import {
  ArrowLeft,
  ArrowUp,
  BookOpen,
  Building2,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  FileText,
  Landmark,
  Scale,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./MemorandumRulesPage.css";

const objectives = [
  "To help financially and socially challenged persons through justifiable assistance, including facilitating marriages and arranging educational support.",
  "To announce and provide scholarships and assist students through tuition, books, stationery, uniforms, stipends, midday meals, medals and other educational incentives, without distinction of caste, colour, race, creed or sex.",
  "To promote good educational standards among the masses and cultivate educational awareness in society.",
  "To develop the mental, spiritual and moral level of the public, particularly socially and financially backward communities, through seminars, roadshows and interactive sessions.",
  "To establish, maintain or support homes for older persons, orphanages and other institutions providing relief to poor, needy and destitute people, particularly orphans, widows and older persons.",
  "To develop national spirit and a sense of responsibility towards society and the nation.",
];

const membershipTypes = [
  {
    name: "Patron",
    detail:
      "A person making a great or extraordinary contribution to SRGMCS may be nominated as Patron for life by the General House.",
  },
  {
    name: "Founder Member",
    detail:
      "Life members who sign the Memorandum are described as Founder Members.",
  },
  {
    name: "Life Member",
    detail:
      "The Rules specify a one-time life membership fee of ₹11,000, or another amount decided by the Board from time to time.",
  },
  {
    name: "Biannual Member",
    detail:
      "Membership for a single two-year term, with a fee specified in the Rules as ₹1,200, or as decided by the Board.",
  },
  {
    name: "Pro-tem Member",
    detail:
      "A temporary membership category for a person admitted during the middle of a term. The Rules specify a quarterly fee of ₹150, or as decided by the Board.",
  },
  {
    name: "Co-opted Member",
    detail:
      "A person admitted for a particular project or purpose for the time being, without paying a membership fee.",
  },
];

const eligibility = [
  "Must be a major, meaning above 18 years of age.",
  "Must have a good reputation, sound mind, good character and high moral values.",
  "Must not have been declared insolvent by a court.",
  "Must not have been declared a proclaimed offender by a court.",
  "Must not be involved in an act of moral turpitude.",
  "Must have faith in the Society's motto, aims and objectives and follow the conduct expected of its members.",
  "Must wish to fulfil responsibilities towards society and the nation without expecting advantage or privilege in return.",
  "Must believe in simple living, transparency, high thinking and high moral values.",
];

const officeBearerDuties = [
  {
    title: "President",
    detail:
      "Acts as Chief Executive for implementing the decisions of the Committee, presides over meetings, regulates proceedings and is responsible for the Society's general administration. The President also maintains liaison with government authorities and represents the Society in inter-institutional meetings.",
  },
  {
    title: "Vice-President",
    detail:
      "Presides over meetings in the absence of the President and performs other tasks assigned by the President or Board.",
  },
  {
    title: "Secretary",
    detail:
      "Acts as the executive officer, communicates matters affecting the Society's interests, calls Board and General Body meetings, maintains records and minutes, handles correspondence and carries out day-to-day administrative work. The Rules also describe responsibilities concerning court proceedings and staff administration.",
  },
  {
    title: "Joint Secretary",
    detail:
      "Assists the Secretary in the day-to-day running of the Society and performs the Secretary's functions in the Secretary's absence.",
  },
  {
    title: "Treasurer",
    detail:
      "Oversees monetary transactions, safe deposit of funds, receipts and payments, accounting records, vouchers, investment records, annual audit and timely filing of statutory returns and dues.",
  },
  {
    title: "Joint Treasurer",
    detail:
      "Assists the Treasurer in day-to-day work and performs the Treasurer's functions in the Treasurer's absence.",
  },
];

const foundingBoard = [
  ["Budh Dev Gupta", "Patron"],
  ["Chunni Lal Bareja", "President"],
  ["Yash Pal Luv", "Vice-President"],
  ["Ajay Kumar Gupta", "Secretary"],
  ["Pawan Gautam", "Joint Secretary"],
  ["Raj Kumar Jindal", "Treasurer"],
  ["Rajni Agarwal", "Joint Treasurer"],
  ["Arun Kumar Gupta", "Member"],
  ["Amit Kumar Gupta", "Member"],
  ["Rajeev Gupta", "Member"],
  ["Anuj Kumar Gupta", "Member"],
];

function SectionHeading({ eyebrow, title, description, icon: Icon }) {
  return (
    <div className="mr-section-heading">
      <span className="mr-section-icon">
        <Icon size={21} />
      </span>
      <div>
        {eyebrow && <span className="mr-eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
}

export default function MemorandumRulesPage() {
  return (
    <div className="mr-page">
      <header className="mr-header">
        <Link to="/" className="mr-brand">
          <span className="mr-brand-icon">
            <Landmark size={25} />
          </span>
          <span>
            <strong>SHRI RAJKUMARI GUPTA</strong>
            <small>Memorial Charitable Society</small>
          </span>
        </Link>

        <Link to="/" className="mr-home-link">
          <ArrowLeft size={17} />
          Back to Home
        </Link>
      </header>

      <section className="mr-hero">
        <div className="mr-hero-content">
          <span className="mr-hero-label">
            SOCIETY GOVERNANCE & TRANSPARENCY
          </span>
          <h1>Memorandum &amp; Rules</h1>
          <p>
            The foundation, objectives, membership framework and governance
            provisions of Shrimati Rajkumari Gupta Memorial Charitable Society.
          </p>
          <div className="mr-hero-tags">
            <span><BookOpen size={15} /> Memorandum of Association</span>
            <span><Scale size={15} /> Rules &amp; Regulations</span>
          </div>
        </div>
      </section>

      <main className="mr-main">
        <div className="mr-intro">
          <span className="mr-eyebrow">OFFICIAL SOCIETY INFORMATION</span>
          <h2>About the Society's governing documents</h2>
          <p>
            The Memorandum of Association sets out the Society's identity,
            registered office, area of operation, motto and aims. The Rules
            and Regulations describe how membership, meetings, management,
            elections, financial responsibilities and other internal matters
            are governed.
          </p>
          <p className="mr-note">
            The information below is a reader-friendly presentation of the
            uploaded documents. Where a question of legal interpretation or
            exact wording arises, the original signed documents should be
            consulted.
          </p>
        </div>

        <section className="mr-section" id="society-details">
          <SectionHeading
            eyebrow="01 · IDENTITY"
            title="Name, Office & Area of Operation"
            description="The identifying particulars stated in the Memorandum and Rules."
            icon={Building2}
          />

          <div className="mr-detail-grid">
            <article className="mr-detail-card">
              <span>Official name</span>
              <h3>Shrimati Rajkumari Gupta Memorial Charitable Society</h3>
              <p>Referred to in the documents as SRGMCS.</p>
            </article>
            <article className="mr-detail-card">
              <span>Registered office</span>
              <h3>8/1, Sector-3, Rajendra Nagar</h3>
              <p>
                A.K. Children Academy, Sahibabad, Ghaziabad – 201005,
                Uttar Pradesh.
              </p>
            </article>
            <article className="mr-detail-card">
              <span>Area of operation</span>
              <h3>All over India</h3>
              <p>As stated in the Memorandum and Rules.</p>
            </article>
            <article className="mr-detail-card">
              <span>Official financial year</span>
              <h3>1 April – 31 March</h3>
              <p>As specified in the Rules and Regulations.</p>
            </article>
          </div>
        </section>

        <section className="mr-section mr-motto-section">
          <SectionHeading
            eyebrow="02 · GUIDING MOTTO"
            title="Vasudeva Kutumbhakam"
            description="The philosophy stated in the Memorandum."
            icon={HeartIcon}
          />
          <blockquote>
            “We believe in the ideology of Vasudeva Kutumbhakam.”
          </blockquote>
          <p>
            The Memorandum describes the Society's motto as assisting
            financially and physically challenged members of society and
            developing a feeling of social and national responsibility,
            with a spirit of service and generosity towards people in need.
          </p>
        </section>

        <section className="mr-section" id="objectives">
          <SectionHeading
            eyebrow="03 · MEMORANDUM OF ASSOCIATION"
            title="Aims & Objectives of the Society"
            description="The objectives reproduced in a clear, reader-friendly format from the Memorandum."
            icon={TargetIcon}
          />
          <div className="mr-objective-list">
            {objectives.map((item, index) => (
              <article className="mr-objective" key={index}>
                <span>{String.fromCharCode(65 + index)}</span>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mr-section" id="membership">
          <SectionHeading
            eyebrow="04 · MEMBERSHIP"
            title="Categories of Membership"
            description="The Rules describe the following membership categories."
            icon={Users}
          />
          <div className="mr-membership-grid">
            {membershipTypes.map((item) => (
              <article className="mr-info-card" key={item.name}>
                <h3>{item.name}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
          <p className="mr-note">
            Membership fees shown here are the amounts written in the uploaded
            Rules. The document also allows the Board to decide fees from time
            to time. Confirm the currently applicable fee with the Society
            before making any payment.
          </p>
        </section>

        <section className="mr-section">
          <SectionHeading
            eyebrow="05 · ADMISSION"
            title="Eligibility & Admission Procedure"
            description="The membership conditions and process described in the Rules."
            icon={CheckCircle2}
          />
          <div className="mr-two-column">
            <div className="mr-panel">
              <h3>Eligibility conditions</h3>
              <ul className="mr-check-list">
                {eligibility.map((item, index) => (
                  <li key={index}>
                    <CheckCircle2 size={17} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mr-panel">
              <h3>How admission is considered</h3>
              <ol className="mr-number-list">
                <li>
                  Membership is by invitation from a member, subject to Board
                  approval.
                </li>
                <li>
                  A person wishing to become a member is initially admitted
                  under a Pro-tem or Biannual category and may subsequently
                  become a Life Member.
                </li>
                <li>
                  An application with the prescribed fee is submitted to the
                  Secretary.
                </li>
                <li>
                  The Secretary scrutinises the application and forwards it
                  with comments to the Board.
                </li>
                <li>
                  The Board considers the application and approves or rejects
                  it. Communication is then made to the applicant.
                </li>
              </ol>
            </div>
          </div>
          <div className="mr-highlight">
            <ShieldCheck size={23} />
            <p>
              The Secretary maintains a Register of Members containing details
              such as name and address, membership class, admission date,
              membership number, contact details and termination details
              where applicable.
            </p>
          </div>
        </section>

        <section className="mr-section">
          <SectionHeading
            eyebrow="06 · MEMBER CONDUCT"
            title="Conduct & Termination of Membership"
            description="The expectations and circumstances described in the Rules."
            icon={ShieldCheck}
          />
          <div className="mr-two-column">
            <div className="mr-panel">
              <h3>Expected conduct</h3>
              <ul>
                <li>Members are expected to act as role models in society.</li>
                <li>
                  Members holding a political office-bearer position without
                  prior Board approval cannot serve as Board members while
                  holding that position.
                </li>
              </ul>
            </div>
            <div className="mr-panel">
              <h3>Termination provisions</h3>
              <ul>
                <li>Death, insanity or insolvency.</li>
                <li>Resignation by the member.</li>
                <li>Expulsion from membership.</li>
                <li>
                  Conduct found to be against the Society's aims and objectives.
                </li>
              </ul>
              <p>
                The Rules also describe the effect of holding a political
                office-bearer position without prior Board approval on Board
                membership.
              </p>
            </div>
          </div>
        </section>

        <section className="mr-section" id="projects">
          <SectionHeading
            eyebrow="07 · PROJECTS"
            title="Project Proposals & Responsibility"
            description="How members may propose and take responsibility for projects."
            icon={ClipboardList}
          />
          <div className="mr-panel">
            <p>
              A Life or Biannual Member may propose a project within the aims
              and objectives of SRGMCS, subject to Board approval. Once
              approved, the project becomes the responsibility of the member
              who proposed it.
            </p>
            <p>
              The member may name the project, co-opt an outside person and
              obtain monetary, physical or other assistance from persons of
              socially acceptable background who have bona fide intentions
              and faith in the project.
            </p>
            <p>
              The member acts as Project Convenor and is responsible for
              successful completion. Office Bearers may participate, but the
              Rules place the final decision on project-related matters with
              the Project Convenor.
            </p>
          </div>
        </section>

        <section className="mr-section" id="management">
          <SectionHeading
            eyebrow="08 · GOVERNANCE"
            title="Management Structure"
            description="The Rules identify two bodies for managing the Society's affairs."
            icon={Landmark}
          />
          <div className="mr-management-grid">
            <article className="mr-management-card">
              <span className="mr-management-number">01</span>
              <h3>General Body</h3>
              <p>
                Consists of all Life Members and Biannual Members, including
                Board members.
              </p>
            </article>
            <article className="mr-management-card">
              <span className="mr-management-number">02</span>
              <h3>Board of Management</h3>
              <p>
                Manages the affairs of SRGMCS and works towards achieving its
                aims and objectives.
              </p>
            </article>
          </div>

          <div className="mr-panel mr-board-composition">
            <h3>Board composition described in the Rules</h3>
            <ul>
              <li>Patron</li>
              <li>Office Bearers</li>
              <li>Executive Members</li>
              <li>Special Invitees</li>
              <li>Permanent Invitees</li>
            </ul>
            <p>
              The Rules state that the Board's term is two financial years.
              The Board in place at the time of registration was to work until
              the end of its first term, and no member may occupy the same post
              for more than two consecutive terms, excluding a mid-term
              appointment.
            </p>
            <p>
              Executive Members are nominated from Life or Biannual Members.
              The Rules specify a maximum of nine Executive Members. Special
              Invitees may be invited for a special purpose, and the outgoing
              President and Secretary are described as Permanent Invitees to
              Board meetings.
            </p>
          </div>
        </section>

        <section className="mr-section">
          <SectionHeading
            eyebrow="09 · GENERAL BODY"
            title="Meetings & Responsibilities of the General Body"
            description="Annual and extraordinary meetings, notice and decision-making."
            icon={CalendarDays}
          />
          <div className="mr-panel">
            <h3>Annual General Body Meeting</h3>
            <ul>
              <li>
                To be held, as far as possible, on the last Sunday of June,
                July or August, but not later than 30 September each year.
              </li>
              <li>
                Members are to receive at least seven days' notice stating
                the date and venue.
              </li>
              <li>
                Matters are generally approved by a simple majority of the
                total membership voting in person or otherwise, subject to
                the specific provisions of the Rules.
              </li>
            </ul>
            <h3>Functions described in the Rules</h3>
            <ul>
              <li>Consider the Secretary's report for the preceding year.</li>
              <li>
                Consider the audit report, Balance Sheet, Cash Flow and
                Income and Expenditure Statement.
              </li>
              <li>
                Consider and sanction planned expenditure exceeding the
                financial powers of the Board.
              </li>
              <li>
                Approve amendments to the constitution or rules and
                regulations, following the prescribed process.
              </li>
            </ul>
          </div>
          <div className="mr-panel">
            <h3>Amendments & Extraordinary General Body Meetings</h3>
            <ul>
              <li>
                A proposed resolution to alter an existing rule or make a new
                rule must be sent in writing to the Secretary at least 20 days
                before the meeting.
              </li>
              <li>
                Notice of the resolution is to be given to members.
              </li>
              <li>
                The Rules specify support by at least two-thirds of the total
                members present and voting for such a resolution.
              </li>
              <li>
                An Extraordinary General Body Meeting may be called by the
                Secretary with Board approval, or on a written request signed
                by at least one-fifth of the total Life Members.
              </li>
              <li>
                The Rules also provide a procedure if the Secretary or
                President does not call the requested meeting, and allow an
                emergency meeting by the President with at least 48 hours'
                notice.
              </li>
              <li>
                The agenda is to be communicated at least seven days before
                the AGM or EOGM, except where the emergency provision applies.
              </li>
            </ul>
          </div>
        </section>

        <section className="mr-section">
          <SectionHeading
            eyebrow="10 · BOARD OF MANAGEMENT"
            title="Board Meetings & Powers"
            description="The Board's meeting frequency, quorum and responsibilities."
            icon={Users}
          />
          <div className="mr-detail-grid">
            <article className="mr-detail-card">
              <span>Meeting frequency</span>
              <h3>At least once every quarter</h3>
              <p>
                The Board may meet more often as considered necessary to
                manage the Society's affairs.
              </p>
            </article>
            <article className="mr-detail-card">
              <span>Quorum</span>
              <h3>At least one-fourth</h3>
              <p>
                At least one-fourth of the Board's strength is required for
                the quorum.
              </p>
            </article>
            <article className="mr-detail-card">
              <span>Decision-making</span>
              <h3>Majority of votes</h3>
              <p>
                The President of the meeting has a casting vote in case of
                equality.
              </p>
            </article>
            <article className="mr-detail-card">
              <span>Meeting notice</span>
              <h3>At least seven days</h3>
              <p>
                The Secretary sends written agenda and meeting notice to
                Board members.
              </p>
            </article>
          </div>
          <div className="mr-panel">
            <h3>Board responsibilities</h3>
            <ul>
              <li>
                Take necessary collective action to achieve the Society's
                aims and objectives.
              </li>
              <li>
                Refer disputes or deadlocks within the Board to the General
                Body for decision.
              </li>
              <li>
                Decide on investment of corpus funds within guidelines agreed
                by the General Body. The Rules specify a two-thirds majority
                for investment decisions.
              </li>
              <li>
                Institute, conduct, defend, compound or abandon legal
                proceedings concerning the Society.
              </li>
              <li>Approve agendas for General Body meetings.</li>
              <li>Oversee the day-to-day working of the Society.</li>
              <li>Constitute committees for specific purposes.</li>
              <li>Appoint an auditor for the Board's tenure.</li>
            </ul>
          </div>
        </section>

        <section className="mr-section">
          <SectionHeading
            eyebrow="11 · OFFICE BEARERS"
            title="Roles & Responsibilities"
            description="The duties assigned to the office-bearers in the Rules."
            icon={ShieldCheck}
          />
          <div className="mr-role-grid">
            {officeBearerDuties.map((item) => (
              <article className="mr-role-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mr-section" id="elections">
          <SectionHeading
            eyebrow="12 · ELECTIONS"
            title="Election Procedure"
            description="The process for election and nomination of Board positions."
            icon={Scale}
          />
          <div className="mr-panel">
            <ul>
              <li>
                An independent Election Commissioner is nominated by the
                Board to supervise the election process and ensure free and
                fair elections.
              </li>
              <li>
                The President, Secretary and Treasurer are elected through
                the election process.
              </li>
              <li>
                The Vice-President, Joint Secretary, Joint Treasurer and
                Executive Members are nominated by the newly elected
                President in consultation with the Secretary and Treasurer.
              </li>
              <li>
                The Rules state that only Life Members and Biannual Members
                have voting power in elections.
              </li>
            </ul>
            <h3>Election schedule stated in the Rules</h3>
            <div className="mr-timeline">
              <div><strong>30 September</strong><span>Appointment of Election Commissioner</span></div>
              <div><strong>31 December</strong><span>Notification of election</span></div>
              <div><strong>28 February</strong><span>Completion of election process</span></div>
            </div>
            <p className="mr-note">
              The dates above are reproduced from the schedule in the
              uploaded Rules and refer to the preceding year as stated there.
            </p>
          </div>
        </section>

        <section className="mr-section" id="finance">
          <SectionHeading
            eyebrow="13 · FINANCIAL GOVERNANCE"
            title="Funds Management & Financial Controls"
            description="The financial responsibilities and safeguards in the Rules."
            icon={Wallet}
          />
          <div className="mr-panel">
            <ul>
              <li>
                The Secretary or President and Treasurer are to open a bank
                account for the Society.
              </li>
              <li>
                The account is to be jointly operated by the President or
                Secretary together with the Treasurer.
              </li>
              <li>
                The President or Secretary may authorise a substitute
                signatory in the manner described in the Rules. The Treasurer
                does not have the same substitution power.
              </li>
              <li>
                The Treasurer maintains statements of accounts, receipts,
                payments, vouchers and investment records, and arranges the
                annual audit.
              </li>
              <li>
                Statutory taxes, returns and other dues are to be filed or
                deposited with the concerned authority within due time.
              </li>
              <li>
                As far as possible, transactions are to be made through
                cheque. The Rules specifically require transactions of
                ₹5,000 and above to be made through cheque.
              </li>
              <li>
                Donations in kind, cash or otherwise are to be accepted only
                after issuing a receipt.
              </li>
            </ul>
          </div>
        </section>

        <section className="mr-section">
          <SectionHeading
            eyebrow="14 · RECORD KEEPING"
            title="Statutory Documents & Registers"
            description="Records assigned to the Secretary and Treasurer."
            icon={FileText}
          />
          <div className="mr-two-column">
            <div className="mr-panel">
              <h3>Records maintained by the Secretary</h3>
              <ul>
                <li>Membership Register.</li>
                <li>
                  Proceedings Register containing minutes of General Body,
                  EOGM and Board meetings.
                </li>
                <li>Attendance Register for the respective meetings.</li>
                <li>Fixed Assets Register.</li>
                <li>Register of all contracts.</li>
              </ul>
            </div>
            <div className="mr-panel">
              <h3>Records maintained by the Treasurer</h3>
              <ul>
                <li>
                  Account books, including Cash Book, Ledgers and financial
                  statements.
                </li>
                <li>Audited Balance Sheet.</li>
                <li>Income and Expenditure Account.</li>
                <li>Day Book.</li>
                <li>Other documents required by the Board of Management.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mr-section">
          <SectionHeading
            eyebrow="15 · AMENDMENT & DISSOLUTION"
            title="Amendment of Rules & Dissolution"
            description="The provisions recorded in the uploaded Rules."
            icon={Scale}
          />
          <div className="mr-two-column">
            <div className="mr-panel">
              <h3>Amendment</h3>
              <p>
                The Rules contain a provision for amendment of clauses of
                the Memorandum and the Society's Rules and Regulations. The
                provision describes approval by a two-thirds majority of
                persons present and entitled to vote at an Executive Committee
                meeting, followed by approval of the General Body.
              </p>
              <p>
                The General Body provisions also prescribe a notice and
                voting process for resolutions altering rules or making
                new rules.
              </p>
            </div>
            <div className="mr-panel">
              <h3>Dissolution</h3>
              <p>
                The document refers to Section 13(5) of the Societies
                Registration Act and states that dissolution requires a
                three-fifths majority of the General Body.
              </p>
              <p>
                After settlement of debts and liabilities, remaining property
                or surplus is not to be distributed among members. The
                document provides for transfer to another society or
                institution with similar objects, or as required by the
                applicable law.
              </p>
            </div>
          </div>
        </section>

        <section className="mr-section">
          <SectionHeading
            eyebrow="16 · FOUNDING RECORD"
            title="First Board of Management"
            description="Names and designations as listed in the Memorandum's founding record."
            icon={Users}
          />
          <div className="mr-panel">
            <p className="mr-note">
              This is the historical first Board listed in the Memorandum.
              It is not a current office-bearer list.
            </p>
            <div className="mr-table-wrap">
              <table className="mr-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Designation in the Memorandum</th>
                  </tr>
                </thead>
                <tbody>
                  {foundingBoard.map(([name, designation]) => (
                    <tr key={name}>
                      <td>{name}</td>
                      <td>{designation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="mr-documents">
          <div>
            <span className="mr-eyebrow">ORIGINAL RECORDS</span>
            <h2>Read the signed documents</h2>
            <p>
              For the complete original wording, signatures and document
              layout, consult the uploaded PDFs.
            </p>
          </div>
          <div className="mr-document-links">
            <a
              href="/documents/memorendum%20and%20rules.pdf"
              target="_blank"
              rel="noreferrer"
            >
              <FileText size={18} />
              Memorandum of Association
            </a>
            <a
              href="/documents/Rules%281%29.pdf"
              target="_blank"
              rel="noreferrer"
            >
              <FileText size={18} />
              Rules &amp; Regulations
            </a>
          </div>
        </section>

        <section className="mr-disclaimer">
          <ShieldCheck size={22} />
          <div>
            <h3>Important note</h3>
            <p>
              This webpage is an informational presentation of the uploaded
              governing documents. It is not a replacement for the signed
              Memorandum, Rules and Regulations, or professional legal
              advice. In case of any difference, refer to the original
              documents and applicable law.
            </p>
          </div>
        </section>
      </main>

      <footer className="mr-footer">
        <strong>SHRI RAJKUMARI GUPTA MEMORIAL CHARITABLE SOCIETY</strong>
        <p>Education • Opportunity • Dignity</p>
        <Link to="/">Return to Homepage <ArrowLeft size={15} /></Link>
      </footer>

      <button
        className="mr-back-top"
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        <ArrowUp size={19} />
      </button>
    </div>
  );
}

function HeartIcon(props) {
  return <BookOpen {...props} />;
}

function TargetIcon(props) {
  return <CheckCircle2 {...props} />;
}


