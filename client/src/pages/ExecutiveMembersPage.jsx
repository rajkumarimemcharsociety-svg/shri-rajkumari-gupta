import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Download,
  Home,
  FileSpreadsheet,
  Users,
} from "lucide-react";
import "./ExecutiveMembersPage.css";

export default function ExecutiveMembersPage() {
  // Replace this URL with the OneDrive Embed URL
  // after generating it from your Excel file.
  const embedUrl = "https://1drv.ms/x/c/a89d4e180fb457b9/IQRVI45ioktpSbzjrWzsXx6HAQsG_7RPsyQX7wdBCkA21ag";

  // Replace with your original OneDrive sharing link.
  const originalUrl = "https://1drv.ms/x/c/a89d4e180fb457b9/IQBVI45ioktpSbzjrWzsXx6HAbxI8Ccl0t3ebSJI9kWuDes?e=bmcP4v";

  return (
    <div className="executive-members-page">
      {/* HEADER */}
      <header className="executive-members-header">
        <Link to="/" className="executive-members-home">
          <Home size={18} />
          Back to Home
        </Link>
      </header>

      {/* HERO */}
      <section className="executive-members-hero">
        <div className="executive-members-icon">
          <Users size={38} />
        </div>

        <span className="executive-members-eyebrow">
          SHRI RAJKUMARI GUPTA
        </span>

        <h1>Executive Members</h1>

        <p>
          Meet the executive members of our society.
        </p>

        <a
          href={originalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="executive-members-download"
        >
          <Download size={18} />
          Open Original Excel File
        </a>
      </section>

      {/* EXCEL VIEWER */}
      <section className="executive-members-viewer-section">
        <div className="executive-members-viewer-heading">
          <FileSpreadsheet size={24} />
          <h2>Executive Members Register</h2>
        </div>

        <div className="executive-members-viewer">
          <iframe
            title="Executive Members Excel Register"
            src={embedUrl}
            frameBorder="0"
            scrolling="yes"
            allowFullScreen
          />
        </div>

        <p className="executive-members-note">
          View the original Excel spreadsheet within this page.
          Scroll through the workbook to view its contents.
        </p>

        <div className="executive-members-fallback">
          <p>
            If the embedded spreadsheet does not load on your
            device, open the original Excel file directly.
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

      {/* FOOTER */}
      <footer className="executive-members-footer">
        <Link to="/" className="executive-members-return">
          <ArrowLeft size={18} />
          Return to Homepage
        </Link>
      </footer>
    </div>
  );
}