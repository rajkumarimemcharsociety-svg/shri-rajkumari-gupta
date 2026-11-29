import { Link } from "react-router-dom";
import { ArrowLeft, Download, Home, FileSpreadsheet } from "lucide-react";
import "./MemberListPage.css";

export default function MemberListPage() {
  const embedUrl =
    "https://1drv.ms/x/c/a89d4e180fb457b9/IQQu1a8Y_ujpSaHvvBqEDYTFAUUQWzv4nG1If7gHOcgrbD8";

  const originalUrl =
    "https://1drv.ms/x/c/a89d4e180fb457b9/IQAu1a8Y_ujpSaHvvBqEDYTFAe_FlpydJRXr3HlHuCPATaA?e=a4Hr5V";

  return (
    <div className="member-list-page">
      <header className="member-list-header">
        <Link to="/" className="member-list-home">
          <Home size={18} />
          Back to Home
        </Link>
      </header>

      <section className="member-list-heading">
        <div className="member-list-heading-icon">
          <FileSpreadsheet size={36} />
        </div>

        <span className="member-list-eyebrow">
          SHRI RAJKUMARI GUPTA
        </span>

        <h1>Society Member List</h1>

        <p>
          View the society's member list in its original spreadsheet format.
        </p>

        <a
          href={originalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="member-list-download"
        >
          <Download size={18} />
          Open Original Excel File
        </a>
      </section>

      <section className="member-list-viewer-section">
        <div className="member-list-viewer-title">
          <FileSpreadsheet size={22} />
          <h2>Member Register</h2>
        </div>

        <div className="member-list-viewer">
          <iframe
            title="Society Member List Excel Viewer"
            src={embedUrl}
            frameBorder="0"
            scrolling="yes"
            allowFullScreen
          />
        </div>

        <p className="member-list-viewer-note">
          Browse the original spreadsheet directly within this page.
        </p>

        <div className="member-list-mobile-fallback">
          <p>
            If the spreadsheet does not load, open the original
            workbook directly.
          </p>

          <a
            href={originalUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Download size={18} />
            Open Original Excel
          </a>
        </div>
      </section>

      <footer className="member-list-footer">
        <Link to="/" className="member-list-return">
          <ArrowLeft size={18} />
          Return to Homepage
        </Link>
      </footer>
    </div>
  );
}