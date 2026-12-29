import "./Header.css";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const sections = [
  { id: "my-projects", name: "My projects" },
  { id: "worked-with", name: "Worked with" },
];

const Header = () => {
  const { t } = useTranslation();
  const [active, setActive] = useState<string>();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const updateActive = () => {
      setScrolled(window.scrollY > 24);
      const marker = Math.min(220, window.innerHeight / 3);
      const current = sections.find(({ id }) => {
        const rect = document.getElementById(id)?.getBoundingClientRect();
        return rect && rect.top <= marker && rect.bottom >= marker;
      });
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      setActive(atBottom && window.scrollY > 0 ? "contact" : current?.id);
    };

    if (pathname === "/" && hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    }
    updateActive();
    window.addEventListener("scroll", updateActive);
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [pathname, hash]);

  const goToSection = (id: string) => {
    if (pathname !== "/") {
      navigate({ pathname: "/", hash: id });
      return;
    }
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <header className="header-container" data-scrolled={scrolled}>
      <nav>
        <button className="wordmark" onClick={() => goToSection("home")} aria-label="Guilherme Schuch">
          GS<span>.</span>
        </button>
        {sections.map(({ id, name }) => (
          <button
            key={id}
            type="button"
            aria-current={active === id ? "location" : undefined}
            onClick={() => goToSection(id)}
          >
            {t(name)}
          </button>
        ))}
        <button
          className="nav-contact"
          aria-label={t("Get in touch")}
          aria-current={active === "contact" ? "location" : undefined}
          onClick={() => goToSection("contact")}
        >
          <span>{t("Get in touch")}</span> <ArrowOutwardIcon fontSize="small" />
          <MailOutlineIcon className="contact-icon" fontSize="small" />
        </button>
      </nav>
    </header>
  );
};

export default Header;
