import "./Footer.css";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer id="contact" className="contact">
      <div className="contact-content">
        <div>
          <h2>{t("Get in touch")}</h2>
          <a href="mailto:schuchsistemas@gmail.com" className="contact-email">
            schuchsistemas@gmail.com <ArrowOutwardIcon />
          </a>
        </div>
        <p>{t("A Brazilian developer who loves to create every kind of stuff.")}</p>
      </div>
      <div className="footer-line">
        <span>© {new Date().getFullYear()} Guilherme Schuch</span>
        <Link to="/project/Jada-Mod-Manager" state={{ fromProjectCard: true }}>
          {t("My best project")} <ArrowOutwardIcon fontSize="small" />
        </Link>
        <button type="button" onClick={() => window.scrollTo(0, 0)}>
          {t("To the top")} <ArrowUpwardIcon fontSize="small" />
        </button>
      </div>
    </footer>
  );
}
