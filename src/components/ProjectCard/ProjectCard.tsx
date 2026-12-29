import "./ProjectCard.css";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import GitHubIcon from "@mui/icons-material/GitHub";
import type { projects } from "../../data";

const ProjectCard = ({ data }: { data: (typeof projects)[number] }) => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <article className="project-container">
      <div className="project-art">
        <img className="project-image" src={data.image} alt="" decoding="async" loading="lazy" />
      </div>
      <div className="project-content">
        <h3>
          <button
            type="button"
            className="project-open"
            aria-haspopup="dialog"
            onClick={() => navigate(`/project/${data.url}`, { state: { fromProjectCard: true } })}
          >
            {t(data.title)}
            <ArrowOutwardIcon fontSize="small" />
          </button>
        </h3>
        <p>{t(data.summary)}</p>
        <div className="project-meta">
          <ul aria-label={t("Techs")}>
            {data.techs.map(tech => (
              <li key={tech.name}>{tech.name}</li>
            ))}
          </ul>
          {data.github && (
            <a
              className="project-github"
              href={data.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${data.title} GitHub`}
              title="GitHub"
            >
              <GitHubIcon fontSize="small" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
