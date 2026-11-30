import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  X,
  Images,
  Video,
  HeartHandshake,
  ChevronLeft,
  ChevronRight,
  Target,
  Users,
  Lightbulb,
  Globe,
  ShieldCheck,
} from "lucide-react";
import "./BloodDonationPage.css";

const photos = [
  "/images/blood-donation/photos/1.jpg",
  "/images/blood-donation/photos/2.jpg",
  "/images/blood-donation/photos/3.jpg",
  "/images/blood-donation/photos/4.jpg",
  "/images/blood-donation/photos/5.jpg",
  "/images/blood-donation/photos/6.jpg",
  "/images/blood-donation/photos/7.jpg",
  "/images/blood-donation/photos/8.jpg",
];

const videos = [
  {
    src: "/images/blood-donation/videos/vid 1.mp4",
    title: "Blood Donation Camp — Video 1",
  },
  {
    src: "/images/blood-donation/videos/vid 2.mp4",
    title: "Blood Donation Camp — Video 2",
  },
];

const activities = [
  {
    number: "01",
    icon: HeartHandshake,
    title: "Organisation of Blood Donation Camps",
    text:
      "Regular blood donation camps are organised from time to time in association with hospitals, blood banks and other relevant institutions to encourage voluntary blood donation.",
  },
  {
    number: "02",
    icon: Users,
    title: "Maintenance of Donor Database",
    text:
      "A record of willing blood donors is maintained, containing relevant details such as their names, contact numbers, blood groups and other necessary information, with their consent.",
  },
  {
    number: "03",
    icon: Target,
    title: "Connecting Donors with Recipients",
    text:
      "Whenever any individual or family in society requires blood due to an emergency, surgery, accident or other medical necessity, the Society facilitates communication by contacting suitable voluntary donors from its database.",
  },
  {
    number: "04",
    icon: Lightbulb,
    title: "Awareness and Motivation",
    text:
      "People, particularly the younger generation, are encouraged to participate in voluntary blood donation and understand its importance in saving human lives.",
  },
  {
    number: "05",
    icon: Globe,
    title: "Community Participation",
    text:
      "The project aims to bring together socially responsible individuals and volunteers to create a supportive network where people help one another without discrimination on the grounds of caste, religion, gender, financial status or any other consideration.",
  },
];

export default function BloodDonationPage() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const photosPerSlide = 4;
  const totalSlides = Math.ceil(photos.length / photosPerSlide);

  const nextSlide = () => {
    setCurrentSlide((current) => (current + 1) % totalSlides);
  };

  const previousSlide = () => {
    setCurrentSlide((current) =>
      current === 0 ? totalSlides - 1 : current - 1
    );
  };

  return (
    <main className="blood-page">
      {/* HEADER */}
      <header className="blood-page-header">
        <Link to="/" className="blood-back-link">
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <Link to="/" className="blood-brand">
          <HeartHandshake size={29} />
          <span>
            <strong>SMT. RAJKUMARI GUPTA</strong>
            <small>Memorial Charitable Society</small>
          </span>
        </Link>
      </header>

      {/* HERO */}
      <section className="blood-hero">
        <div className="blood-hero-overlay" />

        <div className="blood-hero-content">
          <span className="blood-eyebrow">
            <Heart size={17} />
            COMMUNITY SERVICE
          </span>

          <h1>Blood Donation &amp; Community Support</h1>

          <p>
            A voluntary initiative rooted in humanity,
            compassion and the belief that timely access
            to blood can help save precious lives.
          </p>

          <a href="#blood-photos" className="blood-primary-button">
            Explore Photos &amp; Videos <ArrowRight size={17} />
          </a>
        </div>
      </section>

      {/* PHOTO GALLERY — TOP OF PAGE */}
      <section className="blood-gallery-section" id="blood-photos">
        <div className="blood-section-heading">
          <div className="blood-heading-icon">
            <Images size={23} />
          </div>

          <div>
            <span className="blood-section-label">
              PHOTO GALLERY
            </span>
            <h2>Moments from the Camp</h2>
            <p>
              Explore photographs capturing participation,
              compassion and community service.
            </p>
          </div>
        </div>

        <div className="blood-slideshow">
          <div className="blood-slideshow-toolbar">
            <span className="blood-slide-counter">
              {String(currentSlide + 1).padStart(2, "0")}
              {" / "}
              {String(totalSlides).padStart(2, "0")}
            </span>

            <div className="blood-slideshow-controls">
              <button
                type="button"
                onClick={previousSlide}
                aria-label="Previous photo collection"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next photo collection"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="blood-slideshow-viewport">
            <div
              className="blood-slideshow-track"
              style={{
                transform: `translateX(-${currentSlide * 100}%)`,
              }}
            >
              {Array.from({ length: totalSlides }, (_, slideIndex) => {
                const slidePhotos = photos.slice(
                  slideIndex * photosPerSlide,
                  (slideIndex + 1) * photosPerSlide
                );

                return (
                  <div
                    className="blood-slideshow-slide"
                    key={slideIndex}
                  >
                    {slidePhotos.map((photo, photoIndex) => {
                      const actualIndex =
                        slideIndex * photosPerSlide + photoIndex;

                      return (
                        <button
                          type="button"
                          className="blood-photo-card"
                          key={photo}
                          onClick={() => setSelectedPhoto(photo)}
                          aria-label={`View blood donation photograph ${actualIndex + 1}`}
                        >
                          <img
                            src={photo}
                            alt={`Blood donation camp photograph ${actualIndex + 1}`}
                            loading={slideIndex === 0 ? "eager" : "lazy"}
                          />

                          <span className="blood-photo-overlay">
                            View Photo <ArrowRight size={16} />
                          </span>

                          <span className="blood-photo-number">
                            {String(actualIndex + 1).padStart(2, "0")}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="blood-slideshow-progress">
            <div
              style={{
                width: `${((currentSlide + 1) / totalSlides) * 100}%`,
              }}
            />
          </div>

          <p className="blood-slideshow-hint">
            <ChevronLeft size={14} />
            Use the arrows to explore all {photos.length} photographs
            <ChevronRight size={14} />
          </p>
        </div>
      </section>

      {/* VIDEO GALLERY — ALSO AT THE TOP */}
      <section className="blood-video-section" id="blood-videos">
        <div className="blood-section-heading">
          <div className="blood-heading-icon">
            <Video size={23} />
          </div>

          <div>
            <span className="blood-section-label">
              VIDEO GALLERY
            </span>
            <h2>Watch the Camp</h2>
            <p>
              Watch recordings and highlights from the event.
            </p>
          </div>
        </div>

        <div className="blood-video-grid">
          {videos.map((video, index) => (
            <article className="blood-video-card" key={video.src}>
              <div className="blood-video-frame">
                <video
                  src={video.src}
                  controls
                  preload="metadata"
                  playsInline
                >
                  Your browser does not support video playback.
                </video>
              </div>

              <div className="blood-video-info">
                <span className="blood-video-number">
                  VIDEO {String(index + 1).padStart(2, "0")}
                </span>

                <h3>{video.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="blood-content-section blood-intro">
        <div className="blood-content-container">
          <span className="blood-section-label">
            PROJECT CONCEPT
          </span>

          <h2>Blood Donation — A Commitment to Humanity</h2>

          <p className="blood-lead">
            Our Society acts as a facilitator connecting
            voluntary donors with people in need, rather
            than undertaking commercial blood collection
            or supply.
          </p>

          <div className="blood-role-note">
            <ShieldCheck size={28} />

            <div>
              <h3>Our role as a facilitator</h3>
              <p>
                The Society endeavours to help individuals
                and families connect with willing voluntary
                donors when blood is required, while
                collaborating with appropriate hospitals,
                blood banks and relevant institutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OBJECTIVE */}
      <section className="blood-content-section">
        <div className="blood-content-container">
          <div className="blood-section-heading blood-content-heading">
            <div className="blood-heading-icon">
              <Target size={23} />
            </div>

            <div>
              <span className="blood-section-label">
                PROJECT OBJECTIVE
              </span>
              <h2>Promoting Voluntary Blood Donation</h2>
            </div>
          </div>

          <div className="blood-content-card">
            <p>
              The primary objective of this project is to
              promote voluntary blood donation as a noble
              act of humanity and social responsibility,
              with the ultimate aim of saving precious
              human lives.
            </p>

            <p>
              The project seeks to develop a well-organised
              network of voluntary blood donors who can be
              approached and connected with individuals in
              need of blood during medical emergencies or
              other critical situations.
            </p>
          </div>
        </div>
      </section>

      {/* PROJECT ACTIVITIES */}
      <section className="blood-content-section blood-activities-section">
        <div className="blood-content-container">
          <div className="blood-section-heading blood-content-heading">
            <div className="blood-heading-icon">
              <HeartHandshake size={23} />
            </div>

            <div>
              <span className="blood-section-label">
                IMPLEMENTATION
              </span>
              <h2>Project Activities &amp; Implementation</h2>
              <p>
                Activities undertaken to encourage voluntary
                blood donation and build a supportive
                community network.
              </p>
            </div>
          </div>

          <div className="blood-activities-grid">
            {activities.map((activity) => {
              const Icon = activity.icon;

              return (
                <article
                  className="blood-activity-card"
                  key={activity.number}
                >
                  <div className="blood-activity-top">
                    <span className="blood-activity-number">
                      {activity.number}
                    </span>

                    <div className="blood-activity-icon">
                      <Icon size={25} />
                    </div>
                  </div>

                  <h3>{activity.title}</h3>

                  <p>{activity.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* VISION AND SOCIAL IMPACT */}
      <section className="blood-content-section">
        <div className="blood-content-container">
          <div className="blood-section-heading blood-content-heading">
            <div className="blood-heading-icon">
              <Lightbulb size={23} />
            </div>

            <div>
              <span className="blood-section-label">
                OUR VISION
              </span>
              <h2>A Reliable Network of Voluntary Donors</h2>
            </div>
          </div>

          <div className="blood-vision-card">
            <div className="blood-vision-icon">
              <Heart size={30} />
            </div>

            <p>
              The vision of this project is to establish a
              reliable and accessible voluntary blood donor
              network so that no person loses their life
              merely due to the non-availability of blood
              at a critical time.
            </p>

            <p>
              Through this initiative, the Society
              endeavours to create a culture of compassion,
              humanity and mutual support, transforming
              voluntary blood donation into a collective
              social movement.
            </p>
          </div>
        </div>
      </section>

      {/* GUIDING PRINCIPLE */}
      <section className="blood-principle-section">
        <div className="blood-principle-inner">
          <HeartHandshake size={40} />

          <span className="blood-section-label">
            OUR GUIDING PRINCIPLE
          </span>

          <h2>Donate Blood, Save Lives</h2>

          <blockquote>
            "A Small Act of Kindness Can Give Someone a Lifetime."
          </blockquote>

          <p>
            Voluntary blood donation is an act of solidarity
            that brings people together through care,
            responsibility and humanity.
          </p>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="blood-closing">
        <HeartHandshake size={36} />

        <h2>Service begins with compassion.</h2>

        <p>
          Learn more about the society's other community
          initiatives and educational programmes.
        </p>

        <Link to="/" className="blood-primary-button">
          Explore Our Website <ArrowRight size={17} />
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="blood-footer">
        © {new Date().getFullYear()} SHRI RAJKUMARI GUPTA

        <span>Education · Opportunity · Dignity</span>
      </footer>

      {/* FULL-SCREEN PHOTO VIEWER */}
      {selectedPhoto && (
        <div
          className="blood-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photograph viewer"
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            className="blood-lightbox-close"
            type="button"
            onClick={() => setSelectedPhoto(null)}
            aria-label="Close photograph"
          >
            <X size={28} />
          </button>

          <button
            className="blood-lightbox-prev"
            type="button"
            onClick={(event) => {
              event.stopPropagation();

              const index = photos.indexOf(selectedPhoto);
              const previous = (index - 1 + photos.length) % photos.length;
              setSelectedPhoto(photos[previous]);
            }}
            aria-label="Previous photograph"
          >
            <ChevronLeft size={30} />
          </button>

          <img
            src={selectedPhoto}
            alt="Expanded blood donation camp"
            onClick={(event) => event.stopPropagation()}
          />

          <button
            className="blood-lightbox-next"
            type="button"
            onClick={(event) => {
              event.stopPropagation();

              const index = photos.indexOf(selectedPhoto);
              const next = (index + 1) % photos.length;
              setSelectedPhoto(photos[next]);
            }}
            aria-label="Next photograph"
          >
            <ChevronRight size={30} />
          </button>
        </div>
      )}
    </main>
  );
}