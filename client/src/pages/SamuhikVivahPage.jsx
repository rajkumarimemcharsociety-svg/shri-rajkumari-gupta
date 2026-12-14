import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Camera,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  X,
  Heart,
  Users,
  HandHeart,
  ShieldCheck,
  Sparkles,
  CircleCheck,
  Landmark,
  MessageCircleHeart,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./SamuhikVivahPage.css";

// Vite discovers images automatically, including when you add more later.
const allImages = import.meta.glob(
  "../assets/samuhik-vivah/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  { eager: true, query: "?url", import: "default" }
);

const events = [
  { id: "3rd", title: "3rd Samuhik Vivah", date: "8 March 2015" },
  { id: "4th", title: "4th Samuhik Vivah", date: "28 February 2016" },
  { id: "5th", title: "5th Samuhik Vivah", date: "18 February 2018" },
  { id: "6th", title: "6th Samuhik Vivah", date: "1 December 2019" },
  { id: "8th", title: "8th Samuhik Vivah", date: "27 November 2022" },
];

const marriageHistory = [
  { number: 1, date: "02.12.2012", marriages: 4 },
  { number: 2, date: "08.12.2013", marriages: 4 },
  { number: 3, date: "08.03.2015", marriages: 6 },
  { number: 4, date: "28.02.2016", marriages: 7 },
  { number: 5, date: "18.02.2018", marriages: 4 },
  { number: 6, date: "01.12.2019", marriages: 5 },
  { number: 7, date: "14.02.2021", marriages: 4 },
  { number: 8, date: "27.11.2022", marriages: 6 },
  { number: 9, date: "25.02.2024", marriages: 6 },
];

const schemeObjectives = [
  "To provide assistance to economically weaker families in arranging the marriages of their daughters.",
  "To organise simple, dignified and collective marriage ceremonies without unnecessary expenditure or extravagance.",
  "To encourage financially capable individuals, families and organisations to voluntarily contribute towards this noble cause.",
  "To revive the traditional spirit of social cooperation, mutual assistance and collective responsibility.",
  "To ensure that no family feels isolated or helpless merely because of its financial circumstances.",
  "To promote the belief that the marriage of a daughter is not merely the responsibility of her parents but also a shared social responsibility.",
];

const assistanceTypes = [
  {
    title: "Financial Contributions",
    text: "Voluntary financial assistance towards the arrangements of the programme.",
  },
  {
    title: "Marriage & Household Articles",
    text: "Necessary household or marriage-related articles for participating families.",
  },
  {
    title: "Venue & Logistics",
    text: "Venue arrangements, facilities and logistical support.",
  },
  {
    title: "Food & Hospitality",
    text: "Food, hospitality and other essential arrangements for the event.",
  },
  {
    title: "Voluntary Services",
    text: "Personal involvement, volunteer support and services.",
  },
  {
    title: "Other Support",
    text: "Any other assistance considered appropriate for organising the programme.",
  },
];

const societyResponsibilities = [
  "Identifying and selecting deserving beneficiary families.",
  "Planning and organising collective marriage ceremonies.",
  "Coordinating with donors, volunteers, supporters and participating organisations.",
  "Arranging necessary facilities and logistical support.",
  "Ensuring proper utilisation and accounting of contributions.",
  "Encouraging wider participation in the initiative.",
  "Promoting awareness about simple marriages and collective social responsibility.",
];

export default function SamuhikVivahPage() {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [activePhoto, setActivePhoto] = useState(null);

  const eventPhotos = useMemo(() => {
    return Object.fromEntries(
      events.map((event) => {
        const photos = Object.entries(allImages)
          .filter(([path]) =>
            path.includes(`/samuhik-vivah/${event.id}/`)
          )
          .sort(([a], [b]) =>
            a.localeCompare(b, undefined, { numeric: true })
          )
          .map(([path, src]) => ({
            src,
            alt: `${event.title} community wedding photograph`,
            name: path.split("/").pop(),
          }));

        return [event.id, photos];
      })
    );
  }, []);

  const currentEvent = events.find(
    (event) => event.id === selectedEvent
  );

  const photos = selectedEvent ? eventPhotos[selectedEvent] : [];

  function closeGallery() {
    setSelectedEvent(null);
    setActivePhoto(null);
  }

  function changePhoto(direction) {
    setActivePhoto((current) => {
      if (current === null || photos.length === 0) return current;
      return (current + direction + photos.length) % photos.length;
    });
  }

  return (
    <main className="samuhik-page">
      {/* TOPBAR */}
      <div className="samuhik-topbar">
        <Link to="/" className="samuhik-brand">
          <span className="samuhik-brand-icon">
            <HeartHandshake size={25} />
          </span>
          <span>
            <strong>SMT. RAJKUMARI GUPTA</strong>
            <small>Memorial Charitable Society</small>
          </span>
        </Link>

        <Link to="/" className="samuhik-home-link">
          <ArrowLeft size={17} /> Back to Home
        </Link>
      </div>

      {/* HERO */}
      <section className="samuhik-hero">
        <span className="samuhik-eyebrow">
          OUR COMMUNITY INITIATIVE
        </span>

        <h1>Samuhik Vivah Gallery</h1>

        <p>
          Celebrating new beginnings, dignity and togetherness.
          Explore photographs from our community wedding events.
        </p>

        <div className="samuhik-hero-meta">
          <span><Camera size={17} /> 5 event galleries</span>
          <span><HeartHandshake size={17} /> Community support</span>
        </div>
      </section>

      {/* EXISTING PHOTOGRAPH GALLERY */}
      <section className="samuhik-content">

        {selectedEvent && (
          <button
            className="samuhik-back-button"
            onClick={closeGallery}
          >
            <ArrowLeft size={17} /> All marriage events
          </button>
        )}

        <div className="samuhik-section-heading">
          <div>
            <span className="samuhik-eyebrow">
              {selectedEvent ? "EVENT PHOTOGRAPHS" : "OUR JOURNEY"}
            </span>

            <h2>
              {currentEvent
                ? currentEvent.title
                : "Marriage Events"}
            </h2>

            <p>
              {currentEvent
                ? `Memories from ${currentEvent.date}`
                : "Choose an event to explore its photographs."}
            </p>
          </div>
        </div>

        {!selectedEvent ? (
          <div className="samuhik-event-grid">
            {events.map((event) => {
              const images = eventPhotos[event.id];
              const cover = images[0];

              return (
                <button
                  type="button"
                  className="samuhik-event-card"
                  key={event.id}
                  onClick={() => setSelectedEvent(event.id)}
                >
                  <div className="samuhik-card-image">
                    {cover ? (
                      <img
                        src={cover.src}
                        alt={cover.alt}
                        loading="lazy"
                      />
                    ) : (
                      <div className="samuhik-empty-cover">
                        <Camera size={36} />
                        <span>Photographs coming soon</span>
                      </div>
                    )}

                    <span className="samuhik-event-number">
                      {event.id.toUpperCase()}
                    </span>
                  </div>

                  <div className="samuhik-card-body">
                    <h3>{event.title}</h3>

                    <p className="samuhik-event-date">
                      <CalendarDays size={16} />
                      {event.date}
                    </p>

                    <div className="samuhik-card-footer">
                      <span>
                        {images.length} {images.length === 1 ? "photo" : "photos"}
                      </span>

                      <span className="samuhik-view-link">
                        View gallery <ArrowRight size={16} />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        ) : photos.length === 0 ? (
          <div className="samuhik-no-photos">
            <Camera size={42} />
            <h3>No photographs found yet</h3>
            <p>
              Add this event's photos to
              {" "}src/assets/samuhik-vivah/{selectedEvent}/
              {" "}and they will appear here automatically.
            </p>
          </div>
        ) : (
          <div className="samuhik-photo-grid">
            {photos.map((photo, index) => (
              <button
                type="button"
                className="samuhik-photo-card"
                key={photo.src}
                onClick={() => setActivePhoto(index)}
                aria-label={`Open photograph ${index + 1}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                />

                <span className="samuhik-photo-overlay">
                  <Camera size={19} />
                  View photo
                </span>
              </button>
            ))}
          </div>
        )}
      </section>


      {/* INTRODUCTION TO THE SCHEME */}
      <section className="samuhik-scheme-intro">
        <div className="samuhik-scheme-container">

          <div className="samuhik-scheme-heading">
            <span className="samuhik-scheme-label">
              <Heart size={17} /> OUR SOCIAL INITIATIVE
            </span>

            <h2>
              Simple Collective Marriage Scheme
            </h2>

            <h3>
              Saral Samuhik Vivah Yojana
            </h3>

            <p>
              A community initiative for dignity, compassion
              and shared responsibility.
            </p>
          </div>

          {/* PHILOSOPHY */}
          <div className="samuhik-philosophy-card">
            <div className="samuhik-philosophy-icon">
              <HeartHandshake size={36} />
            </div>

            <div>
              <h3>Vasudhaiva Kutumbakam</h3>

              <span className="samuhik-philosophy-translation">
                The World Is One Family
              </span>

              <p>
                Marriage is not merely a personal or family occasion;
                it is also an important social responsibility.
                Traditionally, marriage ceremonies were occasions
                for collective participation, where members of the
                community voluntarily extended assistance to families
                according to their capacity.
              </p>

              <p>
                Over time, this spirit of voluntary social cooperation
                has weakened in many places. Social participation may
                sometimes become a matter of obligation, pressure or
                formality rather than a genuine expression of goodwill.
              </p>

              <p>
                Shrimati Rajkumari Gupta Memorial Charitable Society
                believes that the spirit of collective responsibility
                and mutual cooperation should be revived. The Society
                is guided by the Indian philosophy of
                <strong> Vasudhaiva Kutumbakam — The World Is One Family.</strong>
              </p>

              <p>
                Arranging the marriage of a daughter can become a
                considerable financial burden for economically weaker
                families. The Society believes that financial
                limitations should not deprive any daughter of the
                opportunity to marry with dignity and respect.
                With this objective, the Society undertakes simple
                collective marriage ceremonies for daughters belonging
                to economically weaker and deserving families.
              </p>
            </div>
          </div>

          {/* OBJECTIVES */}
          <section className="samuhik-scheme-section">
            <div className="samuhik-scheme-title">
              <span>01</span>
              <div>
                <h2>Objectives of the Scheme</h2>
                <p>The principles guiding our collective efforts.</p>
              </div>
            </div>

            <div className="samuhik-objectives-grid">
              {schemeObjectives.map((objective, index) => (
                <article
                  className="samuhik-objective-card"
                  key={index}
                >
                  <span className="samuhik-objective-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <CircleCheck size={21} />
                  <p>{objective}</p>
                </article>
              ))}
            </div>
          </section>

          {/* NEED */}
          <section className="samuhik-scheme-section">
            <div className="samuhik-scheme-title">
              <span>02</span>
              <div>
                <h2>Why This Initiative Matters</h2>
                <p>Bridging the gap through collective participation.</p>
              </div>
            </div>

            <div className="samuhik-text-card">
              <p>
                Many families, despite their sincere desire, are
                unable to arrange the marriages of their daughters
                due to financial constraints. At the same time,
                individuals and families in society may have the
                financial capacity and willingness to assist,
                but lack an appropriate platform through which
                to contribute meaningfully.
              </p>

              <p>
                The Society seeks to bridge this gap by creating
                an organised platform where deserving families
                can receive assistance and socially responsible
                individuals can participate in a meaningful manner.
                The initiative is founded on the understanding
                that even a small contribution from many people
                can collectively create a significant impact.
              </p>
            </div>
          </section>

          {/* IMPLEMENTATION */}
          <section className="samuhik-scheme-section">
            <div className="samuhik-scheme-title">
              <span>03</span>
              <div>
                <h2>Nature & Manner of Implementation</h2>
                <p>How the programme is organised.</p>
              </div>
            </div>

            <div className="samuhik-text-card">
              <p>
                Under the scheme, the Society identifies economically
                weaker and deserving families whose daughters are
                eligible for assistance. It endeavours to organise
                collective marriage ceremonies in which multiple
                couples solemnise their marriages together in a
                simple and dignified manner.
              </p>

              <p>
                The programme is organised with voluntary
                participation and cooperation of members,
                relatives, well-wishers, institutions and other
                socially responsible individuals.
                Assistance may be extended in different forms:
              </p>
            </div>

            <div className="samuhik-assistance-grid">
              {assistanceTypes.map((item, index) => (
                <article
                  className="samuhik-assistance-card"
                  key={index}
                >
                  <div className="samuhik-assistance-icon">
                    <HandHeart size={24} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>

            <div className="samuhik-highlight-note">
              <ShieldCheck size={25} />
              <p>
                The Society endeavours to ensure that all arrangements
                remain simple, respectful and consistent with the
                dignity of participating families.
              </p>
            </div>
          </section>

          {/* VOLUNTARY PARTICIPATION */}
          <section className="samuhik-scheme-section">
            <div className="samuhik-scheme-title">
              <span>04</span>
              <div>
                <h2>Voluntary Participation & Contribution</h2>
                <p>Service through willingness, not obligation.</p>
              </div>
            </div>

            <div className="samuhik-text-card">
              <p>
                The most important feature of this initiative is
                that participation and contributions are entirely
                voluntary. No individual, family, member or
                organisation shall be subjected to any pressure
                or obligation to contribute.
              </p>

              <p>
                The Society believes that genuine social service
                can only be achieved when assistance is extended
                willingly, with a sense of compassion and
                responsibility. Individuals and organisations
                who believe in the objectives of the scheme may
                associate themselves as supporters or participants
                and contribute according to their capacity and
                willingness.
              </p>

              <p>
                Contributions may be made in monetary or
                non-monetary form, subject to the Society's
                applicable procedures.
              </p>
            </div>
          </section>

          {/* UTILISATION */}
          <section className="samuhik-scheme-section">
            <div className="samuhik-scheme-title">
              <span>05</span>
              <div>
                <h2>Utilisation of Contributions</h2>
                <p>Transparency and responsible use of support.</p>
              </div>
            </div>

            <div className="samuhik-text-card samuhik-transparency-card">
              <ShieldCheck size={34} />

              <div>
                <p>
                  The Society shall make appropriate arrangements
                  for receiving, recording and utilising contributions
                  made towards this initiative. Contributions and
                  savings generated through the programme shall be
                  utilised for future collective marriage programmes
                  and related activities of the scheme.
                </p>

                <p>
                  Proper records of receipts and expenditure shall
                  be maintained to ensure transparency and
                  accountability. The Society shall make every
                  reasonable effort to ensure that contributions
                  are utilised for the intended charitable purpose.
                </p>
              </div>
            </div>
          </section>

          {/* ROLE OF SOCIETY */}
          <section className="samuhik-scheme-section">
            <div className="samuhik-scheme-title">
              <span>06</span>
              <div>
                <h2>Role of the Society</h2>
                <p>Coordination, facilitation and responsible organisation.</p>
              </div>
            </div>

            <div className="samuhik-role-grid">
              {societyResponsibilities.map((item, index) => (
                <article className="samuhik-role-item" key={index}>
                  <CircleCheck size={21} />
                  <p>{item}</p>
                </article>
              ))}
            </div>

            <div className="samuhik-text-card">
              <p>
                The Society may associate other charitable
                institutions, social organisations and individuals
                who are willing to support the initiative.
              </p>
            </div>
          </section>

          {/* SOCIAL MOVEMENT */}
          <section className="samuhik-scheme-section">
            <div className="samuhik-scheme-title">
              <span>07</span>
              <div>
                <h2>A Social Movement, Not Merely a Marriage Programme</h2>
                <p>Building a culture of shared responsibility.</p>
              </div>
            </div>

            <div className="samuhik-movement-card">
              <div className="samuhik-movement-icon">
                <Users size={34} />
              </div>

              <p>
                The Society wishes to emphasise that this initiative
                is not merely an arrangement for conducting collective
                marriage ceremonies. It is an effort to develop a
                broader social movement based on compassion,
                cooperation and shared responsibility.
              </p>

              <p>
                The purpose is to inspire society to recognise
                that the difficulties faced by one family are,
                in a larger sense, the concern of the entire
                community. The Society also appeals to families
                who are financially capable of arranging their
                own children's marriages to consider supporting
                the marriages of daughters belonging to
                economically weaker families.
              </p>

              <p>
                By adopting simplicity and voluntarily extending
                assistance, society can reduce unnecessary
                financial burdens and create an atmosphere of
                equality, dignity and mutual respect.
              </p>
            </div>
          </section>

          {/* TRACK RECORD */}
          <section className="samuhik-scheme-section samuhik-history-section">
            <div className="samuhik-scheme-title">
              <span>08</span>
              <div>
                <h2>Our Track Record</h2>
                <p>Collective marriage events organised since 2012.</p>
              </div>
            </div>

            <div className="samuhik-history-summary">
              <div>
                <span className="samuhik-history-stat-icon">
                  <HeartHandshake size={30} />
                </span>
                <strong>9</strong>
                <span>Collective Marriage Events</span>
              </div>

              <div>
                <span className="samuhik-history-stat-icon">
                  <Users size={30} />
                </span>
                <strong>46</strong>
                <span>Marriages Facilitated</span>
              </div>

              <div>
                <span className="samuhik-history-stat-icon">
                  <CalendarDays size={30} />
                </span>
                <strong>2012–2024</strong>
                <span>Programme History</span>
              </div>
            </div>

            <div className="samuhik-history-table-wrap">
              <table className="samuhik-history-table">
                <thead>
                  <tr>
                    <th>S. No.</th>
                    <th>Date of Samuhik Vivah</th>
                    <th>Number of Marriages</th>
                  </tr>
                </thead>

                <tbody>
                  {marriageHistory.map((item) => (
                    <tr key={item.number}>
                      <td>{item.number}</td>
                      <td>{item.date}</td>
                      <td>{item.marriages}</td>
                    </tr>
                  ))}
                </tbody>

                <tfoot>
                  <tr>
                    <td colSpan="2">TOTAL</td>
                    <td>46</td>
                  </tr>
                </tfoot>
              </table>
            </div>

            <p className="samuhik-history-disclaimer">
              Across nine collective marriage events, the Society
              has facilitated a total of 46 marriages. Event-wise
              receipt and expenditure figures were not specified
              in the supplied record.
            </p>
          </section>

          {/* MENTORING */}
          <section className="samuhik-scheme-section">
            <div className="samuhik-scheme-title">
              <span>09</span>
              <div>
                <h2>Mentoring & Follow-up</h2>
                <p>Care beyond the wedding ceremony.</p>
              </div>
            </div>

            <div className="samuhik-text-card">
              <p>
                Mentors were appointed to follow up with couples
                after their marriages and to track their married
                life. It was observed that most couples were
                leading happy married lives, with a few exceptions.
              </p>

              <p>
                Whenever any concern or dispute between couples
                or their families was brought to the Society's
                notice, efforts were made to resolve the matter
                through discussion and negotiation with both families.
              </p>

              <p>
                This follow-up reflects the Society's effort to
                provide humane support beyond the ceremony itself,
                wherever concerns are brought to its attention
                and assistance is feasible.
              </p>
            </div>
          </section>

          {/* FUTURE APPROACH */}
          <section className="samuhik-scheme-section">
            <div className="samuhik-scheme-title">
              <span>10</span>
              <div>
                <h2>Programme Evolution & Future Approach</h2>
                <p>Working with others to serve deserving families.</p>
              </div>
            </div>

            <div className="samuhik-text-card">
              <p>
                The Society started its Samuhik Vivah initiative
                in 2012. In the years thereafter, the Uttar Pradesh
                Government and other organisations, including
                Bharat Vikas Parishad, also began organising
                collective marriage programmes in the area.
              </p>

              <p>
                In view of the availability of similar initiatives,
                the Society decided, wherever possible, to facilitate
                marriages through programmes organised by these
                organisations. Where participation in such programmes
                is not possible, the Society will endeavour to assist
                deserving families and take responsibility for
                facilitating their marriage arrangements.
              </p>
            </div>
          </section>

          {/* APPEAL */}
          <section className="samuhik-scheme-section">
            <div className="samuhik-scheme-title">
              <span>11</span>
              <div>
                <h2>Appeal to Society</h2>
                <p>Every contribution can make a meaningful difference.</p>
              </div>
            </div>

            <div className="samuhik-appeal-card">
              <div className="samuhik-appeal-icon">
                <MessageCircleHeart size={36} />
              </div>

              <p>
                The Society sincerely appeals to members of society,
                socially responsible individuals, charitable
                organisations and well-wishers to come forward
                and associate themselves with this initiative.
              </p>

              <p>
                Every contribution—whether financial, material
                or through personal participation—has the potential
                to bring happiness into the lives of deserving
                families. Families who are financially capable
                of arranging their own celebrations are encouraged
                to consider supporting a deserving family.
              </p>

              <p>
                Those interested in supporting the scheme or
                organising similar collective marriage programmes
                may contact the Society for coordination and
                necessary assistance.
              </p>
            </div>
          </section>

          {/* CONCLUSION */}
          <section className="samuhik-conclusion">
            <span className="samuhik-conclusion-icon">
              <Sparkles size={30} />
            </span>

            <h2>Our Commitment</h2>

            <p>
              The Simple Collective Marriage Scheme is an expression
              of the Society's commitment to social welfare and its
              belief in the philosophy of Vasudhaiva Kutumbakam.
              The Society firmly believes that the true strength
              of a community lies not merely in its economic
              prosperity, but in its willingness to stand together
              and support those who need assistance.
            </p>

            <p>
              The endeavour is to create a society in which no
              economically weaker family feels burdened or helpless
              in arranging the marriage of its daughter.
            </p>

            <blockquote>
              “Let us come together to make the marriage of every
              daughter a matter of happiness, dignity and collective
              celebration rather than a financial burden on her family.”
            </blockquote>

            <span className="samuhik-conclusion-society">
              SHRIMATI RAJKUMARI GUPTA MEMORIAL CHARITABLE SOCIETY
            </span>

            <span className="samuhik-conclusion-philosophy">
              VASUDHAIVA KUTUMBAKAM — THE WORLD IS ONE FAMILY
            </span>
          </section>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="samuhik-footer">
        <p>
          SHRI RAJKUMARI GUPTA Education & Social Welfare
        </p>
        <span>Working together for a more caring community.</span>
      </footer>

      {/* PHOTO LIGHTBOX */}
      {activePhoto !== null && photos[activePhoto] && (
        <div
          className="samuhik-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photograph viewer"
          onClick={() => setActivePhoto(null)}
        >
          <button
            className="samuhik-lightbox-close"
            onClick={() => setActivePhoto(null)}
            aria-label="Close photo"
          >
            <X size={26} />
          </button>

          {photos.length > 1 && (
            <button
              className="samuhik-lightbox-arrow samuhik-lightbox-prev"
              onClick={(e) => {
                e.stopPropagation();
                changePhoto(-1);
              }}
              aria-label="Previous photo"
            >
              <ChevronLeft size={30} />
            </button>
          )}

          <img
            className="samuhik-lightbox-image"
            src={photos[activePhoto].src}
            alt={photos[activePhoto].alt}
            onClick={(e) => e.stopPropagation()}
          />

          {photos.length > 1 && (
            <button
              className="samuhik-lightbox-arrow samuhik-lightbox-next"
              onClick={(e) => {
                e.stopPropagation();
                changePhoto(1);
              }}
              aria-label="Next photo"
            >
              <ChevronRight size={30} />
            </button>
          )}

          <p className="samuhik-lightbox-count">
            {activePhoto + 1} / {photos.length}
          </p>
        </div>
      )}
    </main>
  );
}