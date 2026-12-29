import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";

const links = [
  { name: "GitHub", href: "https://github.com/GuilhermeSchuch", Icon: GitHubIcon },
  { name: "LinkedIn", href: "https://linkedin.com/in/guilhermeschuch2005/", Icon: LinkedInIcon },
  { name: "Instagram", href: "https://www.instagram.com/guigui.schuch/", Icon: InstagramIcon },
];

export default function SocialLinks() {
  return (
    <div className="social-links">
      {links.map(({ name, href, Icon }) => (
        <a key={name} href={href} aria-label={name} target="_blank" rel="noopener noreferrer">
          <Icon />
        </a>
      ))}
    </div>
  );
}
