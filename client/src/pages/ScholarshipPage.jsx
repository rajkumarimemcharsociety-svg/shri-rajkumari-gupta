import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Heart,
  Image as ImageIcon,
  Pause,
  Play,
  ShieldCheck,
  Users,
  Award,
  Wallet,
  Target,
  School,
  ClipboardCheck,
  TrendingUp,
  HandHeart,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./ScholarshipPage.css";

const photos = Array.from({ length: 88 }, (_, index) => {
  const number = index + 1;

  return {
    id: number,
    src: `/images/scholarship/${encodeURIComponent(
      `S (${number}).jpeg`
    )}`,
    alt: `Scholarship and educational support photograph ${number}`,
  };
});

const PHOTOS_PER_SLIDE = 4;
const totalSlides = Math.ceil(photos.length / PHOTOS_PER_SLIDE);

const phaseOneData = [
  { year: "2017–18", amount: "₹1,94,772" },
  { year: "2018–19", amount: "₹4,00,100" },
  { year: "2019–20", amount: "₹53,942" },
  { year: "2020–21", amount: "Nil" },
  { year: "2021–22", amount: "₹64,550" },
  { year: "2022–23", amount: "₹58,320" },
];

const phaseTwoData = [
  { year: "2023–24", receipts: "₹3,03,757", expenditure: "₹1,55,557" },
  { year: "2024–25", receipts: "₹4,51,796", expenditure: "₹3,83,623" },
  { year: "2025–26", receipts: "₹5,67,990", expenditure: "₹3,37,082" },
];

const programmeObjectives = [
  "Provide free quality coaching to students who cannot afford private tuition or coaching facilities.",
  "Identify meritorious students through a transparent annual assessment and selection process.",
  "Encourage regular attendance, discipline, dedication and academic excellence.",
  "Provide scholarships and educational assistance to deserving students.",
  "Extend academic support from elementary education to senior secondary level.",
  "Provide subject-wise coaching through qualified teachers, including PGT-level faculty.",
  "Assist meritorious students in pursuing higher education and professional courses.",
  "Mobilise resources from donors, CSR organisations, institutions and philanthropists.",
  "Ensure that lack of financial resources does not prevent a deserving student from pursuing educational aspirations.",
];

const programmeComponents = [
  {
    letter: "A",
    title: "Free Academic Coaching",
    icon: BookOpen,
    paragraphs: [
      "Free coaching shall be provided by qualified teachers to selected students in various subjects, with particular emphasis on subjects requiring specialised academic guidance.",
      "The Society provides in-house coaching and also arranges external coaching where qualified teachers are not available within the available resources.",
    ],
  },
  {
    letter: "B",
    title: "Merit-Based Selection",
    icon: Award,
    paragraphs: [
      "Students shall be selected through an annual test and other appropriate assessment criteria.",
      "The Society shall determine cutoff marks and eligibility for coaching and scholarships based on academic merit, financial circumstances and available resources.",
    ],
  },
  {
    letter: "C",
    title: "Attendance and Discipline",
    icon: ClipboardCheck,
    paragraphs: [
      "Regular attendance is an important criterion for continuing educational support. Students who demonstrate commitment and willingness to pursue education are prioritised.",
      "Students with attendance exceeding 95% are considered for additional academic support, including specialised or outsourced coaching where required.",
    ],
  },
  {
    letter: "D",
    title: "Scholarships and Transport Assistance",
    icon: Wallet,
    paragraphs: [
      "Scholarships and other educational assistance may be provided to deserving students based on merit, financial need, attendance and availability of funds.",
      "Transport assistance may also be provided to students who require support to attend coaching regularly.",
    ],
  },
  {
    letter: "E",
    title: "Specialised Coaching Through Qualified Faculty",
    icon: GraduationCap,
    paragraphs: [
      "The Society seeks to engage qualified Post Graduate Teachers (PGTs) in Physics, Chemistry, Mathematics, Accountancy, Political Science, Sociology and Economics.",
      "The objective is to provide students with academic guidance comparable to that available to students attending financially well-supported institutions.",
    ],
  },
  {
    letter: "F",
    title: "Higher Education and Professional Course Assistance",
    icon: TrendingUp,
    paragraphs: [
      "The Mission shall extend beyond school-level coaching. Students who successfully complete their schooling and demonstrate exceptional merit, commitment and financial need shall be assisted in pursuing higher education and professional courses.",
      "The Society intends to support students pursuing professional courses where annual fees may be ₹2,00,000 or more, by helping them access financial assistance, scholarships, sponsorships and other funding sources.",
    ],
  },
];

const selectionSteps = [
  "Registration of eligible students.",
  "Verification of educational and financial background, wherever required.",
  "Annual entrance or assessment test.",
  "Merit-based selection according to cutoff criteria.",
  "Regular monitoring of attendance.",
  "Periodic academic assessment.",
  "Review of performance and progress.",
  "Identification of students requiring specialised coaching.",
  "Assessment of students eligible for scholarship or higher education support.",
];

const expectedOutcomes = [
  "Improved academic performance among students from financially weaker families.",
  "Increased access to quality coaching and subject-specific guidance.",
  "Reduction in educational inequality between financially privileged and disadvantaged students.",
  "Improved attendance, discipline and commitment towards studies.",
  "Greater opportunities for students to complete Classes X and XII successfully.",
  "Increased enrolment of deserving students in higher education and professional courses.",
  "Development of a support system through which talented students can pursue careers in professional, technical and other specialised fields.",
  "Long-term improvement in the social and economic condition of beneficiary families.",
];

const resourceSources = [
  "Individual donors and philanthropists.",
  "Corporate Social Responsibility (CSR) support.",
  "Educational institutions and organisations.",
  "Sponsorship of individual students.",
  "Scholarship and education-support programmes.",
  "Contributions from persons and institutions committed to educational advancement.",
];

const facultyBudget = [
  { name: "PGT – Physics", count: "1", monthly: "₹8,000" },
  { name: "PGT – Chemistry", count: "1", monthly: "₹8,000" },
  { name: "PGT – Mathematics", count: "1", monthly: "₹8,000" },
  { name: "PGT – Accountancy", count: "1", monthly: "₹8,000" },
  { name: "PGT – Political Science", count: "1", monthly: "₹8,000" },
  { name: "PGT – Sociology", count: "1", monthly: "₹8,000" },
  { name: "PGT – Economics", count: "1", monthly: "₹8,000" },
  { name: "Coaching support for Classes VI–VIII", count: "—", monthly: "₹20,000" },
  { name: "Aya / Support Staff", count: "1", monthly: "₹4,500" },
];

const outcomesPrinciples = [
  {
    icon: Target,
    title: "Opportunity",
    text: "Opportunity for every deserving student.",
  },
  {
    icon: Award,
    title: "Merit and dedication",
    text: "Support for merit, dedication and perseverance.",
  },
  {
    icon: BookOpen,
    title: "Transformation",
    text: "Education as a means of transforming lives.",
  },
];

export default function ScholarshipPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activePhoto, setActivePhoto] = useState(null);
  const [failedPhotos, setFailedPhotos] = useState({});

  useEffect(() => {
    if (!isPlaying || activePhoto !== null) return undefined;

    const timer = window.setInterval(() => {
      setCurrentSlide((current) => (current + 1) % totalSlides);
    }, 3500);

    return () => window.clearInterval(timer);
  }, [isPlaying, activePhoto]);

  useEffect(() => {
    if (activePhoto === null) return undefined;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActivePhoto(null);
      }

      if (event.key === "ArrowRight") {
        setActivePhoto((current) =>
          current === null ? null : (current + 1) % photos.length
        );
      }

      if (event.key === "ArrowLeft") {
        setActivePhoto((current) =>
          current === null
            ? null
            : (current - 1 + photos.length) % photos.length
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activePhoto]);

  const previousSlide = () => {
    setCurrentSlide((current) => (current - 1 + totalSlides) % totalSlides);
  };

  const nextSlide = () => {
    setCurrentSlide((current) => (current + 1) % totalSlides);
  };

  const previousPhoto = () => {
    setActivePhoto((current) =>
      current === null
        ? null
        : (current - 1 + photos.length) % photos.length
    );
  };

  const nextPhoto = () => {
    setActivePhoto((current) =>
      current === null ? null : (current + 1) % photos.length
    );
  };

  return (
    <main className="scholarship-page">
      {/* TOP INFORMATION BAR */}
      <div className="scholarship-topline">
        <span>Education</span>
        <span className="topline-dot">•</span>
        <span>Opportunity</span>
        <span className="topline-dot">•</span>
        <span>A brighter future</span>
      </div>

      {/* NAVIGATION */}
      <header className="scholarship-nav">
        <Link to="/" className="scholarship-brand">
          <span className="scholarship-brand-icon">
            <BookOpen size={25} />
          </span>

          <span>
            <strong>SMT. RAJKUMARI GUPTA</strong>
            <small>Memorial Charitable Society</small>
          </span>
        </Link>

        <nav className="scholarship-nav-links" aria-label="Scholarship navigation">
          <Link to="/">Home</Link>
          <a href="#education-mission">Mission</a>
          <a href="#scholarship-gallery">Gallery</a>
          <a href="#education-budget">Budget</a>
        </nav>

        <Link to="/" className="scholarship-nav-cta">
          <ArrowLeft size={15} /> Back to Home
        </Link>
      </header>

      {/* HERO */}
      <section className="scholarship-hero">
        <div className="scholarship-hero-decoration decoration-one" />
        <div className="scholarship-hero-decoration decoration-two" />

        <div className="scholarship-hero-content">
          <Link to="/" className="scholarship-back-link">
            <ArrowLeft size={15} />
            Back to homepage
          </Link>

          <span className="scholarship-eyebrow">
            <span /> OUR EDUCATION INITIATIVE
          </span>

          <h1>
            Every child deserves
            <br />
            a <em>chance to shine.</em>
          </h1>

          <p>
            Education opens doors to opportunity. We aim to support meritorious
            and motivated students from economically weaker families through
            coaching, scholarships, academic guidance and assistance in pursuing
            higher education.
          </p>

          <a href="#education-mission" className="scholarship-primary-btn">
            Discover our mission <ArrowRight size={17} />
          </a>

          <div className="scholarship-hero-note">
            <BookOpen size={17} />
            <span>Learning creates possibilities</span>
          </div>
        </div>

        <div className="scholarship-hero-art" aria-hidden="true">
          <div className="hero-art-circle" />

          <div className="hero-art-card">
            <GraduationCap size={84} strokeWidth={1.1} />
            <span>Knowledge is a gift that lasts a lifetime.</span>
          </div>

          <div className="hero-art-orbit" />
        </div>

        <a href="#scholarship-gallery" className="hero-scroll-link">
          Explore the photographs <ArrowDown size={15} />
        </a>
      </section>

      {/* PHOTO SLIDESHOW — MOVED NEAR THE TOP */}
      <section
        id="scholarship-gallery"
        className="scholarship-gallery-section"
      >
        <div className="scholarship-gallery-heading section-reveal">
          <div>
            <span className="scholarship-eyebrow">OUR PHOTO COLLECTION</span>
            <h2>Moments from our journey.</h2>
            <p>
              Explore photographs from the Society's education and scholarship
              support activities.
            </p>
          </div>

          <div className="scholarship-photo-count">
            <ImageIcon size={19} />
            <span>
              <strong>{photos.length}</strong>
              <small>Photographs</small>
            </span>
          </div>
        </div>

        <div className="scholarship-carousel">
          <div className="scholarship-carousel-toolbar">
            <span>
              <strong>{String(currentSlide + 1).padStart(2, "0")}</strong>
              {" / "}
              {String(totalSlides).padStart(2, "0")}
              <span className="carousel-toolbar-label"> photo collections</span>
            </span>

            <div className="scholarship-carousel-controls">
              <button
                type="button"
                className="carousel-control"
                onClick={previousSlide}
                aria-label="Previous photo collection"
              >
                <ChevronLeft size={19} />
              </button>

              <button
                type="button"
                className="carousel-control carousel-play-control"
                onClick={() => setIsPlaying((playing) => !playing)}
                aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
              >
                {isPlaying ? <Pause size={16} /> : <Play size={16} />}
              </button>

              <button
                type="button"
                className="carousel-control"
                onClick={nextSlide}
                aria-label="Next photo collection"
              >
                <ChevronRight size={19} />
              </button>
            </div>
          </div>

          <div className="scholarship-carousel-viewport">
            <div
              className="scholarship-carousel-track"
              style={{
                transform: `translateX(-${currentSlide * 100}%)`,
              }}
            >
              {Array.from({ length: totalSlides }, (_, slideIndex) => {
                const slidePhotos = photos.slice(
                  slideIndex * PHOTOS_PER_SLIDE,
                  (slideIndex + 1) * PHOTOS_PER_SLIDE
                );

                return (
                  <div
                    className="scholarship-carousel-slide"
                    key={slideIndex}
                    aria-label={`Photo collection ${slideIndex + 1}`}
                  >
                    {slidePhotos.map((photo) => (
                      <button
                        type="button"
                        className="scholarship-photo-card"
                        key={photo.id}
                        onClick={() => setActivePhoto(photo.id - 1)}
                        aria-label={`View photograph ${photo.id}`}
                      >
                        {!failedPhotos[photo.id] ? (
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            loading={slideIndex === 0 ? "eager" : "lazy"}
                            decoding="async"
                            onError={() =>
                              setFailedPhotos((current) => ({
                                ...current,
                                [photo.id]: true,
                              }))
                            }
                          />
                        ) : (
                          <span className="scholarship-photo-error">
                            <ImageIcon size={25} />
                            <small>Photo {photo.id} unavailable</small>
                          </span>
                        )}

                        <span className="photo-card-overlay">
                          <span>View photograph</span>
                          <ArrowRight size={16} />
                        </span>

                        <span className="photo-number">
                          {String(photo.id).padStart(2, "0")}
                        </span>
                      </button>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="scholarship-carousel-progress">
            <div
              className="scholarship-carousel-progress-bar"
              style={{
                width: `${((currentSlide + 1) / totalSlides) * 100}%`,
              }}
            />
          </div>

          <p className="scholarship-carousel-hint">
            <ChevronLeft size={14} />
            Use the arrows to explore all {photos.length} photographs
            <ChevronRight size={14} />
          </p>
        </div>

        <p className="scholarship-gallery-note">
          Photographs are presented as supplied. Ensure that images of children
          are published with appropriate consent and that personal or sensitive
          information is not exposed.
        </p>
      </section>

      {/* INTRODUCTION / BACKGROUND */}
      <section
        id="education-mission"
        className="scholarship-content-section scholarship-background-section"
      >
        <div className="scholarship-section-heading">
          <span className="scholarship-eyebrow">BACKGROUND & RATIONALE</span>
          <h2>Education can break the cycle of poverty.</h2>
          <p>
            A mission to transform the lives of meritorious students from
            economically weaker sections.
          </p>
        </div>

        <div className="scholarship-highlight-box">
          <div className="scholarship-highlight-icon">
            <School size={30} />
          </div>

          <p>
            Education is one of the most effective instruments for breaking the
            cycle of poverty and creating opportunities for social and economic
            advancement. However, many meritorious students belonging to
            economically weaker families are unable to achieve their full
            potential because of lack of access to quality education, guidance,
            academic support, coaching and financial resources.
          </p>

          <p>
            The Society has been working in the field of education with the
            objective of providing educational support to underprivileged
            children. Initially, an evening school programme up to Class V was
            started during 2017–18 with the support of A.K. Children Academy.
            The programme continued for several years and provided educational
            assistance to children who otherwise lacked access to adequate
            academic support.
          </p>

          <p>
            In 2023, the Society decided to adopt a broader approach by
            providing free coaching to students of Classes IX to XII who are
            studying in Government schools or schools charging monthly fees of
            less than ₹2,500. The objective was not merely to provide coaching
            but to identify meritorious and dedicated students and support them
            in pursuing higher education and professional careers.
          </p>

          <p>
            The Society believes that poverty should not become a barrier to
            education and that a student's ability, commitment and
            determination should be the primary factors in determining
            educational opportunities.
          </p>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="scholarship-content-section scholarship-vision-section">
        <div className="scholarship-objectives-grid">
          <article className="scholarship-objective-card">
            <span className="scholarship-objective-number">
              <Target size={25} />
            </span>
            <h3>Our Vision</h3>
            <p>
              To create an inclusive educational environment in which talented,
              deserving and motivated students from financially weaker families
              can pursue quality education, develop their abilities and achieve
              their aspirations without being deprived of opportunities due to
              financial constraints.
            </p>
          </article>

          <article className="scholarship-objective-card">
            <span className="scholarship-objective-number">
              <Heart size={25} />
            </span>
            <h3>Our Mission</h3>
            <p>
              To identify meritorious students from economically disadvantaged
              backgrounds, provide them with free academic coaching,
              scholarships, educational guidance and continued support, and
              enable them to pursue higher education and professional courses
              leading to meaningful employment and a better future.
            </p>
          </article>
        </div>
      </section>

      {/* OBJECTIVES */}
      <section className="scholarship-content-section">
        <div className="scholarship-section-heading">
          <span className="scholarship-eyebrow">OUR OBJECTIVES</span>
          <h2>Building a pathway to opportunity.</h2>
          <p>
            The Education Support Mission aims to provide academic support,
            encourage merit and help students pursue their educational
            aspirations.
          </p>
        </div>

        <div className="scholarship-objectives-grid">
          {programmeObjectives.map((objective, index) => (
            <article className="scholarship-objective-card" key={index}>
              <span className="scholarship-objective-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p>{objective}</p>
            </article>
          ))}
        </div>
      </section>

      {/* PROGRAMME EVOLUTION */}
      <section className="scholarship-content-section scholarship-history-section">
        <div className="scholarship-section-heading">
          <span className="scholarship-eyebrow">OUR JOURNEY</span>
          <h2>Programme evolution.</h2>
          <p>
            The Society's educational work has developed through different
            phases of support.
          </p>
        </div>

        <article className="scholarship-program-card">
          <div className="scholarship-program-number">01</div>
          <div className="scholarship-program-content">
            <h3>Phase I – Evening School and Basic Education Support</h3>
            <div className="scholarship-program-badge">2017–2022</div>

            <p>
              The Society initially undertook educational support activities
              with the assistance of A.K. Children Academy and started an
              evening school programme up to Class V.
            </p>

            <div className="scholarship-data-table-wrap">
              <table className="scholarship-data-table">
                <thead>
                  <tr>
                    <th>Year</th>
                    <th>Expenditure</th>
                  </tr>
                </thead>
                <tbody>
                  {phaseOneData.map((item) => (
                    <tr key={item.year}>
                      <td>{item.year}</td>
                      <td>{item.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p>
              Subsequently, owing to administrative and financial arrangements
              being controlled by A.K. Children Academy Society, the Society
              decided to dissociate itself from the earlier programme and
              develop an independent educational support initiative.
            </p>
          </div>
        </article>

        <article className="scholarship-program-card">
          <div className="scholarship-program-number">02</div>
          <div className="scholarship-program-content">
            <h3>Phase II – Free Coaching for Classes IX to XII</h3>
            <div className="scholarship-program-badge">2023 onwards</div>

            <p>
              In 2023, the Society launched a new free coaching initiative for
              students of Classes IX to XII studying in Government schools or
              schools charging less than ₹2,500 per month. Students are
              selected through an annual test, and cutoff marks are determined
              by the Society for admission to the coaching programme and
              scholarship assistance.
            </p>

            <div className="scholarship-data-table-wrap">
              <table className="scholarship-data-table">
                <thead>
                  <tr>
                    <th>Year</th>
                    <th>Receipts</th>
                    <th>Expenditure</th>
                  </tr>
                </thead>
                <tbody>
                  {phaseTwoData.map((item) => (
                    <tr key={item.year}>
                      <td>{item.year}</td>
                      <td>{item.receipts}</td>
                      <td>{item.expenditure}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p>
              During 2023–24 and 2024–25, students were divided into two
              categories based on their test performance. Students in the
              first category received free coaching along with a scholarship
              of ₹2,500, while students in the second category were eligible
              for scholarship assistance.
            </p>

            <p>
              During 2025–26, annual scholarship support was replaced, for
              students of higher merit, by transport assistance of ₹20 per day
              to facilitate their regular attendance.
            </p>
          </div>
        </article>
      </section>

      {/* SCOPE & COVERAGE */}
      <section className="scholarship-content-section">
        <div className="scholarship-section-heading">
          <span className="scholarship-eyebrow">SCOPE & COVERAGE</span>
          <h2>Supporting learning across school levels.</h2>
        </div>

        <div className="scholarship-highlight-box">
          <p>
            The Society has progressively expanded the programme with the
            objective of making educational support available across school
            levels. Initially, coaching was started for Classes IX and X in
            2023. During 2026–27, the programme has been extended up to Class
            XII, with a further decision to commence coaching for Classes VI
            and VII.
          </p>

          <p>
            Since basic coaching support up to Class V is already being
            provided by A.K. Children Academy, the broader objective of the
            Society is to facilitate educational support from Class I to
            Class XII.
          </p>

          <h3>Programme beneficiaries</h3>

          <ul className="scholarship-content-list">
            <li>Students belonging to financially weaker families.</li>
            <li>Students studying in Government schools.</li>
            <li>
              Students studying in schools charging less than ₹2,500 per month.
            </li>
            <li>
              Meritorious students who demonstrate dedication and regular
              attendance.
            </li>
            <li>
              Students who are unable to afford private tuition or competitive
              academic support.
            </li>
          </ul>
        </div>
      </section>

      {/* PROGRAMME COMPONENTS */}
      <section className="scholarship-content-section scholarship-components-section">
        <div className="scholarship-section-heading">
          <span className="scholarship-eyebrow">PROGRAMME COMPONENTS</span>
          <h2>How educational support is delivered.</h2>
          <p>
            The programme combines academic coaching, selection, attendance,
            assistance and future education support.
          </p>
        </div>

        {programmeComponents.map((component) => {
          const ComponentIcon = component.icon;

          return (
            <article className="scholarship-program-card" key={component.letter}>
              <div className="scholarship-program-number">
                {component.letter}
              </div>

              <div className="scholarship-program-content">
                <span className="scholarship-program-badge">
                  <ComponentIcon size={16} />
                  PROGRAMME COMPONENT
                </span>

                <h3>{component.title}</h3>

                {component.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </article>
          );
        })}
      </section>

      {/* CURRENT ACADEMIC SUPPORT */}
      <section className="scholarship-content-section scholarship-current-support">
        <div className="scholarship-section-heading">
          <span className="scholarship-eyebrow">CURRENT ACADEMIC SUPPORT</span>
          <h2>Academic assistance during 2026–27.</h2>
        </div>

        <div className="scholarship-highlight-box">
          <p>
            The Society is presently providing in-house coaching in various
            subjects. However, due to limited financial resources and the
            difficulty of engaging qualified PGT teachers at the available
            honorarium, certain subjects are being supported through outsourced
            coaching arrangements.
          </p>

          <p>
            During 2026–27, external coaching is being arranged for selected
            meritorious students in the following subjects:
          </p>

          <div className="scholarship-data-table-wrap">
            <table className="scholarship-data-table">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Students</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Mathematics</td>
                  <td>5</td>
                </tr>
                <tr>
                  <td>Accountancy</td>
                  <td>2</td>
                </tr>
                <tr>
                  <td>Physics</td>
                  <td>1</td>
                </tr>
                <tr>
                  <td>Chemistry</td>
                  <td>1</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            The Society incurs approximately ₹1,300 to ₹1,500 per student per
            subject for external coaching, with average monthly expenditure
            of approximately ₹12,600.
          </p>

          <h3>Subject coverage</h3>

          <div className="scholarship-data-table-wrap">
            <table className="scholarship-data-table">
              <thead>
                <tr>
                  <th>Class</th>
                  <th>Subjects</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Class XI</td>
                  <td>
                    Physics, Mathematics, Accountancy, English, Political
                    Science and Sociology
                  </td>
                </tr>
                <tr>
                  <td>Class XII</td>
                  <td>English, Political Science and Sociology</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            Due to scarcity of financial resources, coaching in certain
            subjects, particularly Chemistry and Economics, could not be fully
            provided. The Society intends to strengthen the teaching faculty
            and provide comprehensive subject coverage to all eligible
            students.
          </p>
        </div>
      </section>

      {/* FACULTY AND BUDGET */}
      <section
        id="education-budget"
        className="scholarship-content-section scholarship-budget-section"
      >
        <div className="scholarship-section-heading">
          <span className="scholarship-eyebrow">PROPOSED FACULTY & BUDGET</span>
          <h2>Building the academic support system.</h2>
        </div>

        <div className="scholarship-highlight-box">
          <div className="scholarship-data-table-wrap">
            <table className="scholarship-data-table">
              <thead>
                <tr>
                  <th>Particulars</th>
                  <th>No.</th>
                  <th>Monthly Honorarium</th>
                </tr>
              </thead>
              <tbody>
                {facultyBudget.map((item) => (
                  <tr key={item.name}>
                    <td>{item.name}</td>
                    <td>{item.count}</td>
                    <td>{item.monthly}</td>
                  </tr>
                ))}
                <tr className="scholarship-table-total">
                  <td colSpan={2}>Total Monthly Expenditure</td>
                  <td>₹80,500</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>Annual recurring budget</h3>

          <div className="scholarship-data-table-wrap">
            <table className="scholarship-data-table">
              <tbody>
                <tr>
                  <td>Monthly recurring expenditure</td>
                  <td>₹80,500</td>
                </tr>
                <tr>
                  <td>Annual recurring expenditure (₹80,500 × 12)</td>
                  <td>₹9,66,000</td>
                </tr>
                <tr>
                  <td>Permanent donor contribution</td>
                  <td>₹2,40,000</td>
                </tr>
                <tr className="scholarship-table-total">
                  <td>Annual funding requirement</td>
                  <td>₹7,26,000</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            The Society therefore requires additional financial support of
            approximately ₹7,26,000 per annum to meet the proposed recurring
            expenditure, apart from any additional requirement for
            scholarships, transport assistance, external coaching and higher
            education support.
          </p>
        </div>
      </section>

      {/* SELECTION AND MONITORING */}
      <section className="scholarship-content-section scholarship-selection-section">
        <div className="scholarship-section-heading">
          <span className="scholarship-eyebrow">SELECTION & MONITORING</span>
          <h2>A transparent and merit-based mechanism.</h2>
          <p>
            The Society shall endeavour to maintain a transparent and
            merit-based mechanism for selection and monitoring.
          </p>
        </div>

        <div className="scholarship-objectives-grid">
          {selectionSteps.map((step, index) => (
            <article className="scholarship-objective-card" key={index}>
              <span className="scholarship-objective-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p>{step}</p>
            </article>
          ))}
        </div>

        <div className="scholarship-highlight-box scholarship-selection-note">
          <ClipboardCheck size={30} />

          <p>
            Regular attendance, academic performance and willingness to pursue
            education shall be important considerations in continuing
            assistance.
          </p>
        </div>
      </section>

      {/* EXPECTED OUTCOMES */}
      <section className="scholarship-content-section scholarship-outcomes-section">
        <div className="scholarship-section-heading">
          <span className="scholarship-eyebrow">EXPECTED OUTCOMES</span>
          <h2>Creating lasting educational impact.</h2>
        </div>

        <div className="scholarship-objectives-grid">
          {expectedOutcomes.map((outcome, index) => (
            <article className="scholarship-objective-card" key={index}>
              <span className="scholarship-objective-number">
                <CheckCircle2 size={22} />
              </span>
              <p>{outcome}</p>
            </article>
          ))}
        </div>
      </section>

      {/* RESOURCE MOBILISATION */}
      <section className="scholarship-content-section scholarship-resource-section">
        <div className="scholarship-section-heading">
          <span className="scholarship-eyebrow">
            SUSTAINABILITY & RESOURCE MOBILISATION
          </span>
          <h2>A long-term social mission.</h2>
        </div>

        <div className="scholarship-highlight-box">
          <p>
            The programme is being undertaken as a long-term social mission
            rather than a short-term activity. The Society intends to mobilise
            resources through:
          </p>

          <ul className="scholarship-content-list">
            {resourceSources.map((source, index) => (
              <li key={index}>{source}</li>
            ))}
          </ul>

          <p>
            The Society shall endeavour to ensure proper utilisation of funds
            and maintain appropriate records of expenditure and programme
            activities.
          </p>
        </div>
      </section>

      {/* MISSION BEYOND COACHING */}
      <section className="scholarship-content-section scholarship-beyond-section">
        <div className="scholarship-section-heading">
          <span className="scholarship-eyebrow">THE MISSION BEYOND COACHING</span>
          <h2>Helping students pursue their dreams.</h2>
        </div>

        <div className="scholarship-highlight-box">
          <p>
            The Education Support Mission is not merely a coaching programme.
            It is an initiative to identify students who have the ability and
            willingness to study but lack the resources to compete on equal
            terms with others. It seeks to provide them with an opportunity,
            encouragement, academic support and a pathway towards a better
            future.
          </p>

          <p>
            The Society believes that a student who attends classes regularly,
            demonstrates commitment and performs well should not be denied
            higher education because of the financial condition of his or her
            family.
          </p>

          <p>
            For exceptionally meritorious students, the Society shall endeavour
            to extend assistance beyond school education and help them pursue
            professional courses, even where the annual fee is ₹2,00,000 or
            more, by facilitating the mobilisation of funds and connecting
            them with suitable financial assistance.
          </p>

          <p>
            The ultimate objective is to create a generation of educated,
            self-reliant and socially responsible individuals who can transform
            their own lives and, in turn, contribute positively to society.
          </p>
        </div>
      </section>

      {/* CONCLUSION */}
      <section className="scholarship-content-section scholarship-conclusion-section">
        <div className="scholarship-section-heading">
          <span className="scholarship-eyebrow">OUR COMMITMENT</span>
          <h2>Education can transform lives.</h2>
        </div>

        <div className="scholarship-highlight-box">
          <p>
            The Education Support Mission represents the Society's commitment
            to the belief that education can transform lives. By providing
            free coaching, merit-based scholarships, specialised academic
            support and assistance in pursuing higher education, the Society
            seeks to create opportunities for students who are otherwise
            constrained by financial limitations.
          </p>

          <h3>This mission is founded on three fundamental principles:</h3>

          <div className="scholarship-objectives-grid scholarship-principles-grid">
            {outcomesPrinciples.map((principle, index) => {
              const PrincipleIcon = principle.icon;

              return (
                <article className="scholarship-objective-card" key={index}>
                  <span className="scholarship-objective-number">
                    <PrincipleIcon size={24} />
                  </span>

                  <h3>{principle.title}</h3>
                  <p>{principle.text}</p>
                </article>
              );
            })}
          </div>

          <p>
            The Society invites individuals, institutions, CSR partners and
            philanthropists to join this mission and contribute towards
            creating a future in which financial hardship does not prevent a
            deserving student from achieving his or her educational dreams.
          </p>

          <p className="scholarship-conclusion-emphasis">
            This is not merely a project to provide coaching. It is a mission
            to change lives through education.
          </p>
        </div>
      </section>

      {/* CLOSING CALL TO ACTION */}
      <section className="scholarship-cta">
        <div className="scholarship-cta-icon">
          <Heart size={25} />
        </div>

        <span className="scholarship-eyebrow">
          BUILDING A BETTER TOMORROW
        </span>

        <h2>Every opportunity to learn matters.</h2>

        <p>
          Join us in helping talented and deserving students pursue their
          education, grow in confidence and build a brighter future.
        </p>

        <Link to="/" className="scholarship-primary-btn">
          Return to our homepage <ArrowRight size={17} />
        </Link>
      </section>

      {/* FULL-SCREEN PHOTOGRAPH VIEWER */}
      {activePhoto !== null && (
        <div
          className="scholarship-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photograph viewer"
          onClick={() => setActivePhoto(null)}
        >
          <button
            className="lightbox-close"
            onClick={() => setActivePhoto(null)}
            aria-label="Close photograph"
            type="button"
          >
            <X size={25} />
          </button>

          <button
            className="lightbox-arrow lightbox-prev"
            onClick={(event) => {
              event.stopPropagation();
              previousPhoto();
            }}
            aria-label="Previous photograph"
            type="button"
          >
            <ChevronLeft size={29} />
          </button>

          <div
            className="lightbox-image-wrap"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={photos[activePhoto].src}
              alt={photos[activePhoto].alt}
            />

            <div className="lightbox-caption">
              <span>
                Photograph {activePhoto + 1} of {photos.length}
              </span>

              <a
                href={photos[activePhoto].src}
                target="_blank"
                rel="noreferrer"
              >
                Open original <ArrowRight size={14} />
              </a>
            </div>
          </div>

          <button
            className="lightbox-arrow lightbox-next"
            onClick={(event) => {
              event.stopPropagation();
              nextPhoto();
            }}
            aria-label="Next photograph"
            type="button"
          >
            <ChevronRight size={29} />
          </button>
        </div>
      )}
    </main>
  );
}