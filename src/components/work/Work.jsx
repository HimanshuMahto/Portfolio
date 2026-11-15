import { ExternalLink } from 'lucide-react';
import GitHubIcon from '../icons/GitHubIcon';
import { Reveal } from '../animations/AnimatedSection';
import { projectsData } from './Data';
import AutopilotVisual from './visuals/AutopilotVisual';
import CompanionVisual from './visuals/CompanionVisual';
import './work.css';

const VISUALS = { autopilot: AutopilotVisual, companion: CompanionVisual };

const featured = projectsData.filter((p) => p.featured);
const rest = projectsData.filter((p) => !p.featured);

const CardLinks = ({ project }) => (
  <div className="work__card-links">
    <a
      href={project.link}
      target="_blank"
      rel="noreferrer"
      className="work__card-link"
      aria-label={`${project.title} on GitHub`}
    >
      <GitHubIcon size={16} />
    </a>
    {project.demoLink && (
      <a
        href={project.demoLink}
        target="_blank"
        rel="noreferrer"
        className="work__card-link"
        aria-label={`${project.title} live demo`}
      >
        <ExternalLink size={16} />
      </a>
    )}
  </div>
);

const CardTags = ({ techStack }) => (
  <div className="work__tags">
    {techStack.map((tech) => (
      <span key={tech} className="work__tag">{tech}</span>
    ))}
  </div>
);

const FeaturedCard = ({ project }) => {
  const Visual = VISUALS[project.visual];
  return (
    <article className="work__card work__featured">
      <div className="work__featured-body">
        <div className="work__card-header">
          <span className="work__card-category">{project.category}</span>
          <CardLinks project={project} />
        </div>
        <h3 className="work__card-title work__featured-title">{project.title}</h3>
        <p className="work__featured-desc">{project.description}</p>
        <ul className="work__highlights">
          {project.highlights.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <CardTags techStack={project.techStack} />
      </div>
      {Visual && (
        <div className="work__featured-visual">
          <Visual />
        </div>
      )}
    </article>
  );
};

const ProjectCard = ({ project }) => (
  <article className="work__card">
    <div className="work__card-header">
      <span className="work__card-category">{project.category}</span>
      <CardLinks project={project} />
    </div>

    <h3 className="work__card-title">{project.title}</h3>
    <p className="work__card-desc">{project.description}</p>

    <CardTags techStack={project.techStack} />
  </article>
);

const Work = () => (
  <section className="work section" id="work">
    <div className="container">
      <Reveal>
        <span className="section-label">Projects</span>
        <h2 className="section-title">Things I&apos;ve built</h2>
        <p className="section-subtitle">
          Side projects, experiments, and things that scratched my own itch.
        </p>
      </Reveal>

      <div className="work__featured-list">
        {featured.map((project) => (
          <Reveal key={project.id}>
            <FeaturedCard project={project} />
          </Reveal>
        ))}
      </div>

      <div className="work__grid">
        {rest.map((project, i) => (
          <Reveal key={project.id} delay={i * 50}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>

      <Reveal delay={100}>
        <div className="work__footer">
          <a
            href="https://github.com/HimanshuMahto"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            <GitHubIcon size={15} /> View all on GitHub
          </a>
        </div>
      </Reveal>
    </div>
  </section>
);

export default Work;
