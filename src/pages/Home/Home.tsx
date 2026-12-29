import "./Home.css";
import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";
import ReactTypingEffect from "react-typing-effect";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { ProjectCard, Footer } from "@components/index";
import ProjectPreview from "@components/ProjectPreview/ProjectPreview";
import { projects, companies } from "../../data";
import Artwork from "./Artwork";
import SocialLinks from "./SocialLinks";

const platforms = ["All", "Desktop", "Mobile", "Web"];

const Home = () => {
  const { i18n, t } = useTranslation();
  const { title } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const selectedProject = projects.find(project => project.url === title);
  const [platform, setPlatform] = useState("All");
  const visibleProjects = projects.filter(project =>
    platform === "All" || project.platforms.includes(platform)
  );
  const projectsRef = useRef<HTMLElement>(null);

  useEffect(() => {
    i18n.changeLanguage(navigator.language);
  }, [i18n]);

  const closePreview = () => {
    if (location.state?.fromProjectCard) {
      navigate(-1);
    } else {
      navigate("/", { replace: true });
      projectsRef.current?.scrollIntoView();
    }
  };

  const scrollToProjects = () => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    projectsRef.current?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  };

  if (title && !selectedProject) return <div className="not-found-container">Project not found</div>;

  return (
    <div id="home" className="portfolio">
      <Helmet>
        <title>Guilherme Schuch</title>
        <meta name="keywords" content="Guilherme Schuch, Schuch, Developer, Dev, Jada" />
      </Helmet>
      <main>
        <section className="hero" aria-labelledby="name">
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="hero-role">{t("Software Engineer")}</p>
              <h1 id="name">Guilherme <span>Schuch</span><b>.</b></h1>
              <p className="hero-tagline" aria-label={t("Always creating stuff.")}>
                <span aria-hidden="true">
                  <ReactTypingEffect text={t("Always creating stuff.")} typingDelay={350} speed={75} eraseDelay={5000} />
                </span>
              </p>
              <SocialLinks />
            </div>
            <Artwork />
          </div>
          <button type="button" className="see-projects" onClick={scrollToProjects}>
            {t("See projects")} <ArrowDownwardIcon fontSize="small" />
          </button>
        </section>

        <section id="my-projects" className="projects" ref={projectsRef} aria-labelledby="projects-title">
          <div className="projects-heading">
            <h2 id="projects-title">{t("My projects")}</h2>
            <div className="project-filters" role="group" aria-label={t("Filter by platform")}>
              {platforms.map(option => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={platform === option}
                  onClick={() => setPlatform(option)}
                >
                  {t(option)}
                </button>
              ))}
            </div>
          </div>
          <div className="project-grid" aria-live="polite">
            {visibleProjects.map(project => (
              <ProjectCard key={project.id} data={project} />
            ))}
          </div>
        </section>

        <section id="worked-with" className="companies" aria-labelledby="companies-title">
          <h2 id="companies-title">{t("Worked with")}</h2>
          <div className="company-list">
            {companies.map(company => (
              <a key={company.id} href={company.link} target="_blank" rel="noopener noreferrer">
                <img src={company.image} alt="" />
                {company.name}
                <ArrowOutwardIcon fontSize="small" />
              </a>
            ))}
          </div>
        </section>

        {selectedProject && (
          <ProjectPreview key={selectedProject.id} project={selectedProject} onClose={closePreview} />
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Home;
