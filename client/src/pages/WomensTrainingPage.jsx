import { useEffect, useState } from "react";

import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Heart,
  Image as ImageIcon,
  Pause,
  Play,
  Scissors,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./ScholarshipPage.css";

const photoNames = [
  "1.jpeg",
  "2.jpeg",
  "3.jpeg",
  "4.jpeg",
  "5.jpeg",
  "6.jpeg",
  "7.jpeg",
  "8.jpeg",
  "9.jpeg",
  "10.jpeg",
  "WhatsApp Image 2023-10-08 at 18.32.43 (1).jpeg",
  "WhatsApp Image 2023-10-08 at 18.32.43 (2).jpeg",
  "WhatsApp Image 2023-10-08 at 18.32.43 (3).jpeg",
  "WhatsApp Image 2023-10-08 at 18.32.43 (4).jpeg",
  "WhatsApp Image 2023-10-08 at 18.32.43 (6).jpeg",
  "WhatsApp Image 2023-10-08 at 18.32.44 (1).jpeg",
  "WhatsApp Image 2023-10-08 at 18.32.44 (2).jpeg",
  "WhatsApp Image 2023-10-08 at 18.32.44 (3).jpeg",
  "WhatsApp Image 2023-10-08 at 18.32.44 (4).jpeg",
  "WhatsApp Image 2023-10-08 at 18.32.44 (5).jpeg",
  "WhatsApp Image 2023-10-08 at 18.32.44.jpeg",
  "WhatsApp Image 2023-10-08 at 18.32.45 (1).jpeg",
  "WhatsApp Image 2023-10-08 at 18.32.45 (2).jpeg",
  "WhatsApp Image 2023-10-08 at 18.32.45.jpeg",
  "WhatsApp Image 2023-10-08 at 18.32.46 (1).jpeg",
  "WhatsApp Image 2023-10-08 at 18.32.46.jpeg",
];

const photos = photoNames.map((name, index) => ({
  id: index + 1,
  src: `/images/womens-training/${encodeURIComponent(name)}`,
  alt: `Women's skill training centre photograph ${index + 1}`,
}));

const PHOTOS_PER_SLIDE = 4;
const totalSlides = Math.ceil(photos.length / PHOTOS_PER_SLIDE);

export default function WomensTrainingPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activePhoto, setActivePhoto] = useState(null);
  const [failedPhotos, setFailedPhotos] = useState({});

  useEffect(() => {
    if (!isPlaying || activePhoto !== null) return;

    const timer = window.setInterval(() => {
      setCurrentSlide((current) => (current + 1) % totalSlides);
    }, 3500);

    return () => window.clearInterval(timer);
  }, [isPlaying, activePhoto]);

  useEffect(() => {
    if (activePhoto === null) return;

    const oldOverflow = document.body.style.overflow;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setActivePhoto(null);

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
      document.body.style.overflow = oldOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activePhoto]);

  const previousSlide = () =>
    setCurrentSlide((current) => (current - 1 + totalSlides) % totalSlides);

  const nextSlide = () =>
    setCurrentSlide((current) => (current + 1) % totalSlides);

  const previousPhoto = () =>
    setActivePhoto((current) =>
      current === null ? null : (current - 1 + photos.length) % photos.length
    );

  const nextPhoto = () =>
    setActivePhoto((current) =>
      current === null ? null : (current + 1) % photos.length
    );

  return (
    <main className="scholarship-page">
      {/* TOP STRIP */}
      <div className="scholarship-topline">
        <span>Skills</span>
        <span className="topline-dot">•</span>
        <span>Confidence</span>
        <span className="topline-dot">•</span>
        <span>Opportunity for women</span>
      </div>

      {/* NAVIGATION */}
      <header className="scholarship-nav">
        <Link to="/" className="scholarship-brand">
          <span className="scholarship-brand-icon">
  <Scissors size={25} />
</span>

          <span>
            <strong>SMT. RAJKUMARI GUPTA</strong>
            <small>Memorial Charitable Society</small>
          </span>
        </Link>

        <nav className="scholarship-nav-links" aria-label="Training navigation">
          <Link to="/">Home</Link>
          <a href="#about-training">About</a>
          <a href="#training-gallery">Gallery</a>
        </nav>

        <Link to="/" className="scholarship-nav-cta">
          Back To Home <ArrowLeft size={15} />
        </Link>
      </header>

      {/* =====================================================
          PHOTO SLIDESHOW - AT THE TOP
      ====================================================== */}
      <section
        id="training-gallery"
        className="scholarship-gallery-section"
      >
        <div className="scholarship-gallery-heading">
          <div>
            <span className="scholarship-eyebrow">
              LIFE AT THE TRAINING CENTRE
            </span>

            <h2>Every skill starts with learning.</h2>

            <p>
              Explore photographs from the Women's Skill Training Centre.
              Select any photograph to view it in full screen.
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
              <span className="carousel-toolbar-label">
                {" "}photo collections
              </span>
            </span>

            <div className="scholarship-carousel-controls">
              <button
                type="button"
                className="carousel-control"
                onClick={previousSlide}
                aria-label="Previous collection"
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
                aria-label="Next collection"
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
              {Array.from({ length: totalSlides }, (_, slideIndex) => (
                <div
                  className="scholarship-carousel-slide"
                  key={slideIndex}
                >
                  {photos
                    .slice(
                      slideIndex * PHOTOS_PER_SLIDE,
                      (slideIndex + 1) * PHOTOS_PER_SLIDE
                    )
                    .map((photo) => (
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
                              setFailedPhotos((old) => ({
                                ...old,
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
              ))}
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
          Please ensure that photographs are published with appropriate
          permission and that personal or sensitive information is not exposed.
        </p>
      </section>

      {/* =====================================================
          HERO SECTION
      ====================================================== */}
      <section className="scholarship-hero">
        <div className="scholarship-hero-decoration decoration-one" />
        <div className="scholarship-hero-decoration decoration-two" />

        <div className="scholarship-hero-content">
          <Link to="/" className="scholarship-back-link">
            <ArrowLeft size={15} /> Back to homepage
          </Link>

          <span className="scholarship-eyebrow">
            <span /> WOMEN'S SKILL DEVELOPMENT
          </span>

          <h1>
            Skills that create
            <br />
            <em>new possibilities.</em>
          </h1>

          <p>
            Empowering women through practical vocational skills,
            digital literacy and livelihood opportunities.
          </p>

          <a href="#about-training" className="scholarship-primary-btn">
            Discover the programme <ArrowRight size={17} />
          </a>

          <div className="scholarship-hero-note">
            <Scissors size={17} />
            <span>Skill, Opportunity and Self-Reliance for Every Woman</span>
          </div>
        </div>

        <div className="scholarship-hero-art" aria-hidden="true">
          <div className="hero-art-circle" />

          <div className="hero-art-card">
            <Scissors size={78} strokeWidth={1.1} />
            <span>Knowledge, creativity and skills can open doors.</span>
          </div>

          <div className="hero-art-orbit" />
        </div>

        <a href="#about-training" className="hero-scroll-link">
          Explore the programme <ArrowDown size={15} />
        </a>
      </section>

      {/* =====================================================
          1. BACKGROUND AND RATIONALE
      ====================================================== */}
      <section id="about-training" className="scholarship-intro">
        <div className="scholarship-intro-heading">
          <span className="scholarship-eyebrow">
            BACKGROUND AND RATIONALE
          </span>

          <h2>
            Empowering Women Through Skills, Digital Literacy
            and Livelihood Opportunities
          </h2>
        </div>

        <div className="scholarship-intro-copy">
          <p>
            In 2019, the Society initiated its second project by establishing
            a training centre exclusively for girls and women. The centre
            offers short-term training programmes at basic and advanced
            levels in stitching, beautician services and mehndi application.
          </p>

          <p>
            The programme is intended to equip underprivileged girls and
            women with practical skills that can help them establish their
            own small businesses, become self-employed or obtain suitable
            employment.
          </p>

          <p>
            Recognising the growing importance of digital services in
            everyday life, computer training was also initiated from
            January 2026. The digital programme includes basic and
            advanced computer skills and assistance in understanding
            and preparing commonly required public documents and
            services, such as Aadhaar and PAN-related documentation,
            in furtherance of the Digital India initiative.
          </p>
        </div>
      </section>

      {/* =====================================================
          2. VISION
      ====================================================== */}
      <section className="scholarship-content-section">
        <div className="scholarship-section-heading">
          <span className="scholarship-eyebrow">02 · OUR VISION</span>
          <h2>Our Vision</h2>
        </div>

        <div className="scholarship-highlight-box">
          <div className="scholarship-highlight-icon">
            <Heart size={28} />
          </div>

          <p>
            To enable girls and women from disadvantaged backgrounds
            to become skilled, confident and economically self-reliant
            through accessible vocational and digital training.
          </p>
        </div>
      </section>

      {/* =====================================================
          3. MISSION
      ====================================================== */}
      <section className="scholarship-content-section">
        <div className="scholarship-section-heading">
          <span className="scholarship-eyebrow">03 · OUR MISSION</span>
          <h2>Our Mission</h2>
        </div>

        <div className="scholarship-highlight-box">
          <div className="scholarship-highlight-icon">
            <BookOpen size={28} />
          </div>

          <p>
            To provide practical, short-duration and relevant skill
            training, prioritising underprivileged girls and women,
            and supporting them in translating their skills into
            employment, self-employment and sustainable livelihood
            opportunities.
          </p>
        </div>
      </section>

      {/* =====================================================
          4. OBJECTIVES
      ====================================================== */}
      <section className="scholarship-content-section">
        <div className="scholarship-section-heading">
          <span className="scholarship-eyebrow">04 · OBJECTIVES</span>
          <h2>Objectives of the Training Centre</h2>

          <p>
            The programme seeks to achieve the following objectives:
          </p>
        </div>

        <div className="scholarship-objectives-grid">
          {[
            "Provide basic and advanced vocational training in stitching, beautician services and mehndi.",
            "Develop practical skills that can be used to secure employment or start a home-based or small business.",
            "Expand access to basic and advanced computer training and digital literacy.",
            "Build confidence, independence and the capacity to participate in economic activity.",
            "Give priority to girls and women, particularly those facing financial or social barriers to training.",
            "Encourage trainees to use their skills for long-term livelihood improvement.",
          ].map((item, index) => (
            <article className="scholarship-objective-card" key={index}>
              <span className="scholarship-objective-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <CheckCircle2 size={22} />

              <p>{item}</p>
            </article>
          ))}
        </div>
      </section>

      {/* =====================================================
          5. PROGRAMME COMPONENTS
      ====================================================== */}
      <section className="scholarship-content-section">
        <div className="scholarship-section-heading">
          <span className="scholarship-eyebrow">
            05 · PROGRAMME COMPONENTS
          </span>

          <h2>Training Programmes</h2>

          <p>
            The centre focuses on vocational training and digital literacy
            to provide practical and accessible learning opportunities.
          </p>
        </div>

        {/* STITCHING */}
        <article className="scholarship-program-card">
          <div className="scholarship-program-number">A</div>

          <div className="scholarship-program-content">
            <h3>Stitching and Tailoring</h3>

            <p>
              Short-term basic and advanced courses in stitching and
              tailoring will provide participants with practical
              garment-making and tailoring skills.
            </p>

            <p>
              Training is intended to enable participants to undertake
              tailoring work, accept orders, work with local establishments
              or establish a small tailoring activity from home.
            </p>

            <div className="scholarship-program-tags">
              <span>Basic training</span>
              <span>Advanced training</span>
              <span>Tailoring</span>
              <span>Home-based work</span>
            </div>
          </div>
        </article>

        {/* BEAUTICIAN */}
        <article className="scholarship-program-card">
          <div className="scholarship-program-number">B</div>

          <div className="scholarship-program-content">
            <h3>Beautician Training</h3>

            <p>
              Basic and advanced beautician training will introduce
              participants to relevant beauty-care skills and practical
              techniques.
            </p>

            <p>
              The programme aims to help trainees seek work in beauty
              parlours or provide services independently, including
              through a small home-based service.
            </p>

            <div className="scholarship-program-tags">
              <span>Basic training</span>
              <span>Advanced training</span>
              <span>Beauty care</span>
              <span>Self-employment</span>
            </div>
          </div>
        </article>

        {/* MEHNDI */}
        <article className="scholarship-program-card">
          <div className="scholarship-program-number">C</div>

          <div className="scholarship-program-content">
            <h3>Mehndi Training</h3>

            <p>
              Training in mehndi application will develop participants'
              practical and creative skills for personal, festive and
              event-related services.
            </p>

            <p>
              Trainees may use these skills to generate income
              independently or alongside other vocational activities.
            </p>

            <div className="scholarship-program-tags">
              <span>Mehndi application</span>
              <span>Creative skills</span>
              <span>Event services</span>
              <span>Income generation</span>
            </div>
          </div>
        </article>

        {/* COMPUTER AND DIGITAL LITERACY */}
        <article className="scholarship-program-card">
          <div className="scholarship-program-number">D</div>

          <div className="scholarship-program-content">
            <span className="scholarship-program-badge">
              INITIATED JANUARY 2026
            </span>

            <h3>Computer and Digital Literacy</h3>

            <p>
              Initiated in January 2026, computer training includes
              basic and advanced computer instruction and guidance
              related to commonly used public documentation and
              digital services, including Aadhaar and PAN-related
              documentation.
            </p>

            <p>
              This component seeks to improve participants' ability
              to access digital services and navigate documentation
              requirements associated with public life and the
              Digital India initiative.
            </p>

            <div className="scholarship-program-tags">
              <span>Basic computers</span>
              <span>Advanced computers</span>
              <span>Digital literacy</span>
              <span>Aadhaar-related documentation</span>
              <span>PAN-related documentation</span>
            </div>
          </div>
        </article>
      </section>

      {/* =====================================================
          6. PRIORITY BENEFICIARIES
      ====================================================== */}
      <section className="scholarship-content-section">
        <div className="scholarship-section-heading">
          <span className="scholarship-eyebrow">
            06 · PRIORITY BENEFICIARIES
          </span>

          <h2>Who the Programme Seeks to Support</h2>
        </div>

        <div className="scholarship-highlight-box">
          <div className="scholarship-highlight-icon">
            <Heart size={28} />
          </div>

          <p>
            The programme primarily focuses on underprivileged girls
            and women. Priority is given to female participants across
            the training courses, with particular attention to those
            who may lack access to vocational training because of
            financial constraints or limited opportunities.
          </p>
        </div>
      </section>

      {/* =====================================================
          7. TRAINING APPROACH
      ====================================================== */}
      <section className="scholarship-content-section">
        <div className="scholarship-section-heading">
          <span className="scholarship-eyebrow">
            07 · TRAINING APPROACH
          </span>

          <h2>How Learning Takes Place</h2>
        </div>

        <div className="scholarship-objectives-grid">
          {[
            "Short-term, accessible courses at basic and advanced levels.",
            "Practical and hands-on instruction in the selected skill.",
            "Training designed around skills that can be applied in employment or self-employment.",
            "Encouragement to use acquired skills for earning, small-scale entrepreneurship and livelihood development.",
            "Digital training to help participants become more familiar with computers and routine public-documentation services.",
          ].map((item, index) => (
            <article className="scholarship-objective-card" key={index}>
              <span className="scholarship-objective-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <CheckCircle2 size={22} />

              <p>{item}</p>
            </article>
          ))}
        </div>
      </section>

      {/* =====================================================
          8. EXPECTED OUTCOMES
      ====================================================== */}
      <section className="scholarship-content-section">
        <div className="scholarship-section-heading">
          <span className="scholarship-eyebrow">
            08 · EXPECTED OUTCOMES
          </span>

          <h2>Expected Outcomes</h2>

          <p>
            The programme aims to support the following outcomes:
          </p>
        </div>

        <div className="scholarship-objectives-grid">
          {[
            "Participants acquire practical vocational skills in stitching, beautician services and mehndi.",
            "More trainees become capable of pursuing employment or self-employment.",
            "Participants gain confidence to start small, home-based or local service activities.",
            "Improved digital literacy and familiarity with basic computer and documentation processes.",
            "Greater economic independence and livelihood opportunities for girls and women from disadvantaged backgrounds.",
          ].map((item, index) => (
            <article className="scholarship-objective-card" key={index}>
              <span className="scholarship-objective-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <CheckCircle2 size={22} />

              <p>{item}</p>
            </article>
          ))}
        </div>
      </section>

      {/* =====================================================
          9. MONITORING AND RECORD KEEPING
      ====================================================== */}
      <section className="scholarship-content-section">
        <div className="scholarship-section-heading">
          <span className="scholarship-eyebrow">
            09 · MONITORING AND RECORD KEEPING
          </span>

          <h2>Monitoring and Record Keeping</h2>
        </div>

        <div className="scholarship-highlight-box">
          <div className="scholarship-highlight-icon">
            <BookOpen size={28} />
          </div>

          <p>
            The Society proposes to maintain programme-wise and year-wise
            records of the number of girls and women trained, the number
            subsequently working or self-employed, receipts, expenditure
            and other relevant remarks.
          </p>

          <p>
            These records will help assess the programme's reach,
            outcomes and financial requirements. The year-wise outcome
            and financial figures may be inserted in the programme
            tables maintained by the Society.
          </p>
        </div>
      </section>

      {/* =====================================================
          10. SUSTAINABILITY AND RESOURCE REQUIREMENTS
      ====================================================== */}
      <section className="scholarship-content-section">
        <div className="scholarship-section-heading">
          <span className="scholarship-eyebrow">
            10 · SUSTAINABILITY
          </span>

          <h2>Sustainability and Resource Requirements</h2>
        </div>

        <div className="scholarship-highlight-box">
          <div className="scholarship-highlight-icon">
            <Heart size={28} />
          </div>

          <p>
            The continued operation and expansion of the Training Centre
            will depend on the availability of trainers, training
            materials, equipment, computers, consumables, space and
            programme funding.
          </p>

          <p>
            Support from donors, philanthropists, institutions and
            CSR partners can help sustain the courses, improve
            training facilities and extend the programme to more
            beneficiaries.
          </p>
        </div>
      </section>

      {/* =====================================================
          11. SOCIAL IMPACT
      ====================================================== */}
      <section className="scholarship-content-section">
        <div className="scholarship-section-heading">
          <span className="scholarship-eyebrow">
            11 · SOCIAL IMPACT
          </span>

          <h2>From Learning to Earning</h2>
        </div>

        <div className="scholarship-highlight-box">
          <div className="scholarship-highlight-icon">
            <Heart size={28} />
          </div>

          <p>
            The Training Centre seeks to address a practical barrier
            to economic participation: lack of access to skills.
            By offering vocational and digital training to girls
            and women, the project aims to support a pathway from
            learning to earning.
          </p>

          <p>
            Its intended impact is not limited to completing a course;
            it is to help participants use their skills to improve
            their financial circumstances, contribute to their families
            and move towards greater independence.
          </p>
        </div>
      </section>

      {/* =====================================================
          12. CONCLUSION
      ====================================================== */}
      <section className="scholarship-content-section">
        <div className="scholarship-section-heading">
          <span className="scholarship-eyebrow">
            12 · CONCLUSION
          </span>

          <h2>Skill, Opportunity and Self-Reliance for Every Woman</h2>
        </div>

        <div className="scholarship-highlight-box">
          <div className="scholarship-highlight-icon">
            <Scissors size={28} />
          </div>

          <p>
            The Skill Training Centre is an initiative to make practical
            skills and digital knowledge accessible to underprivileged
            girls and women.
          </p>

          <p>
            Through short-term basic and advanced training in stitching,
            beautician services and mehndi, together with computer and
            digital-documentation training, the Society seeks to create
            opportunities for employment, self-employment and dignified
            livelihoods.
          </p>

          <p>
            With sustained community and donor support, the Centre
            can continue to build skills, confidence and economic
            self-reliance among women.
          </p>
        </div>
      </section>

      {/* =====================================================
          CLOSING BANNER
      ====================================================== */}
      <section className="scholarship-cta">
        <div className="scholarship-cta-icon">
          <Heart size={25} />
        </div>

        <span className="scholarship-eyebrow">
          SKILL · OPPORTUNITY · SELF-RELIANCE
        </span>

        <h2>Skill, Opportunity and Self-Reliance for Every Woman</h2>

        <p>
          Supporting girls and women through vocational skills,
          digital literacy and livelihood opportunities.
        </p>

        <Link to="/" className="scholarship-primary-btn">
          Return to homepage <ArrowRight size={17} />
        </Link>
      </section>

      {/* =====================================================
          FULL-SCREEN PHOTO VIEWER
      ====================================================== */}
      {activePhoto !== null && (
        <div
          className="scholarship-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Training photograph viewer"
          onClick={() => setActivePhoto(null)}
        >
          <button
            className="lightbox-close"
            type="button"
            onClick={() => setActivePhoto(null)}
            aria-label="Close photograph"
          >
            <X size={25} />
          </button>

          <button
            className="lightbox-arrow lightbox-prev"
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              previousPhoto();
            }}
            aria-label="Previous photograph"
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
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              nextPhoto();
            }}
            aria-label="Next photograph"
          >
            <ChevronRight size={29} />
          </button>
        </div>
      )}
    </main>
  );
}