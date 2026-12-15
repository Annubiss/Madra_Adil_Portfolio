import { useLayoutEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Download, Mail, SlidersHorizontal } from "lucide-react";

import type { Route } from "./+types/home";
import { projects, type Project } from "~/content/projects";
import { useFlip } from "~/lib/flip";
import { SectionLabel } from "~/components/layout/SectionLabel";
import { BrowserFrame } from "~/components/projects/BrowserFrame";
import { ProjectBadges } from "~/components/projects/ProjectBadges";
import { ProjectEntry } from "~/components/projects/ProjectEntry";
import { StackChip } from "~/components/projects/StackChip";
import { skillsGroup } from "~/content/skillsGroup";
import { useLanguage, useLocalizedPath, useSiteText } from "~/lib/language";
import { ProjectMap } from "~/components/map/ProjectMap";



export function meta({}: Route.MetaArgs) {
  return [
    { title: "Madra Adil · Frontend developer" },
    { name: "description", content: "Frontend developer in Bucharest building with React and TypeScript. Projects with live demos and source code." },
  ];
}



export default function Home() {
  const location = useLocation();
  const featuredProject = projects.find((project) => project.featured);
  

  useLayoutEffect(() => {
    if (!location.hash) return;
    const target = document.getElementById(location.hash.slice(1));
    target?.scrollIntoView();
  }, [location.hash]);

  return (
    <main>
      <ProjectMap />
      <HeroSection />
      {featuredProject && <FeaturedProjectSection project={featuredProject} />}
      <ProjectHistorySection />
      <SkillsSection />
      <AboutSection />
      <ContactSection />
    </main>
  );
}

function HeroSection() {
  const text = useSiteText()
  const stats = [
  { value: "2", label: text.statExperience },
  { value: "2", label: text.statLiveApps },
  { value: "25", label: text.statProjects },
  ];
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="hero-dots absolute inset-0" />
      <div
        aria-hidden="true"
        className="hero-glow absolute left-1/2 -top-64 h-140 w-250 -translate-x-1/2"
      />

      <div className="relative max-w-5xl mx-auto px-6 sm:px-8 pt-24 pb-20">
        <p className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full border border-accent/30 bg-accent/10 text-sm text-accent">
          <span aria-hidden="true" className="relative flex size-2">
            <span className="absolute inset-0 rounded-full bg-accent opacity-75 animate-ping motion-reduce:animate-none" />
            <span className="relative size-2 rounded-full bg-accent" />
          </span>
          {text.heroBadge}
        </p>

        <h1 className="font-display text-5xl sm:text-7xl tracking-tight leading-[1.05]">
          <span className="text-gradient">{text.heroTitle}</span>
          <span className="block text-muted">{text.heroSubtitle}</span>
        </h1>

        <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
          {text.heroIntro}
        </p>

        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-primary">
            {text.heroSeeWork} <span aria-hidden="true">→</span>
          </a>
          <a href="#contact" className="btn btn-secondary">
            {text.heroGetInTouch}
          </a>
        </div>

        <dl className="mt-20 grid sm:grid-cols-3 gap-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col-reverse justify-end gap-1.5 px-7 py-6 rounded-xl border border-line bg-linear-to-b from-foreground/3 to-transparent"
            >
              <dt className="font-mono text-sm text-muted">{stat.label}</dt>
              <dd className="text-4xl font-semibold tracking-tight tabular-nums">{stat.value}</dd>
            </div>
          ))}
        </dl>

        
      </div>
    </section>
  );
}

function FeaturedProjectSection({ project }: { project: Project }) {
  const badgesRef = useFlip<HTMLParagraphElement>(`badges-${project.slug}`);
  const titleRef = useFlip<HTMLHeadingElement>(`title-${project.slug}`);
  const frameRef = useFlip<HTMLDivElement>(`frame-${project.slug}`);
  const text = useSiteText()
  const language = useLanguage()
  const localizedPath = useLocalizedPath()

  return (
    <section id="projects" className="max-w-5xl mx-auto px-6 sm:px-8 pt-16 pb-8">
      <SectionLabel number="01" label={text.sectionFeatured} />

      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div>
          <ProjectBadges
            ref={badgesRef}
            flipId={`badges-${project.slug}`}
            project={project}
            className="mb-4 w-fit"
          />

          <h3
            ref={titleRef}
            data-flip={`title-${project.slug}`}
            className="w-fit origin-top-left text-5xl font-semibold tracking-tight"
          >
            {project.title}
          </h3>

          <p className="mt-4 max-w-xl text-xl leading-relaxed text-muted">{project.summary[language]}</p>

          {project.highlights && (
            <ul className="mt-7 flex flex-col gap-3">
              {project.highlights[language].map((highlight) => (
                <li key={highlight} className="flex items-start gap-3">
                  <Check
                    size={16}
                    strokeWidth={2.25}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-accent"
                  />
                  {highlight}
                </li>
              ))}
            </ul>
          )}

          <ul className="mt-7 flex flex-wrap gap-2">
            {project.stack.map((technology) => (
              <StackChip key={technology} name={technology} />
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link to={localizedPath(`/work/${project.slug}`)} className="btn btn-primary">
              {text.viewDetails} <ArrowRight size={16} aria-hidden="true" />
            </Link>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                {text.live} <ArrowUpRight size={16} aria-hidden="true" className="text-muted" />
                <span className="sr-only">{text.opensInNewTab}</span>
              </a>
            )}

            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              {text.source} <ArrowUpRight size={16} aria-hidden="true" className="text-muted" />
              <span className="sr-only">{text.opensInNewTab}</span>
            </a>
          </div>
        </div>

        <BrowserFrame
          ref={frameRef}
          flipId={`frame-${project.slug}`}
          url={project.liveUrl ?? project.repoUrl}
        >
          <div className="aspect-16/10 grid place-items-center font-mono text-sm text-muted">
            [ screenshot ]
          </div>
        </BrowserFrame>
      </div>
    </section>
  );
}

function ProjectHistorySection() {
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [selectedTechnologies, setSelectedTechnologies] = useState<string[]>([])
  const historyProjects = projects.filter((project) => !project.featured)
  const allTechnologies = [...new Set(historyProjects.flatMap((project) => project.stack))]
  const text = useSiteText()

  function toggleTechnology(technology: string) {
    if(selectedTechnologies.includes(technology)) {
      setSelectedTechnologies(selectedTechnologies.filter((selected) => selected !== technology))
    } else {
        setSelectedTechnologies([...selectedTechnologies, technology])
    }
  }

  const visibleProjects = selectedTechnologies.length > 0 
    ? historyProjects.filter((project) => project.stack.some((technology) => selectedTechnologies.includes(technology))) 
    : historyProjects


  return (
    <section className="max-w-5xl mx-auto px-6 sm:px-8 pb-24 pt-24">
      <SectionLabel number="02" label={text.sectionHistory} />
      <div className="flex flex-wrap items-start gap-3 mb-8">
      <div className={"w-fit bg-surface border border-line rounded-lg shadow-[inset_0_1px_0_rgb(255_255_255/0.05)] "
        + "transition-colors hover:border-line-strong"
      }>
        <button
          type="button"
          aria-expanded={isFilterOpen}
          aria-controls="technology-filter"
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className="w-full min-h-11 inline-flex items-center gap-2 px-4.5 font-medium cursor-pointer"
        >
          <SlidersHorizontal size={18} strokeWidth={2} aria-hidden="true"/>
          {text.filterByTechnology}
          {selectedTechnologies.length > 0 && (
            
            <span className="min-w-5 h-5 px-1.5 bg-accent/15 text-accent font-mono text-xs tabular-nums rounded-full inline-flex items-center justify-center">
              {selectedTechnologies.length}
            </span>
          )}
          <ChevronDown 
            size={15}
            aria-hidden="true"
            className={`text-muted transition-transform ${isFilterOpen ? "rotate-180" : ""}`}
          />
        </button>

        
          <div
            id="technology-filter"
            inert={!isFilterOpen}
            className={`grid transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none ${isFilterOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
          >
            <div className="overflow-hidden">
            <ul className="font-mono px-4.5 py-3 flex flex-col gap-1 border-t border-line">
              {allTechnologies.map((technology) => (
                <li key={technology}>
                  <label className="flex items-center gap-2.5 py-1 cursor-pointer">
                    <span className="relative flex">
                    <input 
                      type="checkbox"
                      className="peer appearance-none size-4 bg-background border border-line-strong checked:bg-accent checked:border-accent rounded cursor-pointer transition-colors"
                      checked={selectedTechnologies.includes(technology)}
                      onChange={() => toggleTechnology(technology)}
                    >
                    </input>

                    <Check 
                      size={12}
                      strokeWidth={3}
                      aria-hidden="true"
                      className="m-auto text-accent-foreground opacity-0 absolute inset-0 pointer-events-none peer-checked:opacity-100"
                    />
                    </span>
                    {technology}
                  </label>
                </li>
              ))}
            </ul>
          </div>
          </div>
        

      </div>
      </div>

      <ol className="relative before:absolute before:left-1.75 before:top-2.5 before:bottom-2.5 before:w-0.5 before:bg-linear-to-b before:from-accent before:via-line before:to-transparent">
        {visibleProjects.map((project) => (
          <ProjectEntry key={project.slug} project={project} />
        ))}
      </ol>
    </section>
  );
}

function SkillsSection() {
  const text = useSiteText()
  const language = useLanguage()
  return (
    <section className="max-w-5xl mx-auto px-6 sm:px-8 pb-24" id="skills">
      <SectionLabel number="03" label={text.sectionSkills}/>

      <div className="grid gap-4 md:grid-cols-3">
        {skillsGroup.map((skill) => (
          <div key={skill.title[language]} className="p-6 bg-surface border border-line rounded-xl">
            <h3 className="font-mono text-accent mb-4">{skill.title[language]}</h3>
            <ul className="flex flex-wrap gap-2">
              {skill.skills.map((skill) => (
                <StackChip name={skill}/>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

function AboutSection() {
  const text = useSiteText()
  return (
    <section id="about" className="max-w-5xl mx-auto px-6 sm:px-8 pb-24">
      <SectionLabel number="04" label={text.sectionAbout}/>
      <div className="max-w-2xl flex flex-col gap-5 text-lg leading-relaxed text-muted">
        <p><strong>{text.aboutLead}</strong>{text.aboutText}</p>
        <p>{text.aboutBackground}</p>
      </div>
    </section>
  )
}

function ContactSection() {
  const text = useSiteText()
  return (
    <section id="contact" className="max-w-5xl mx-auto px-6 sm:px-8 pb-24">
      <SectionLabel number="05" label={text.sectionContact}/>

      <p className="text-3xl sm:text-4xl font-semibold tracking-tight max-w-2xl">
        {text.contactTitle}
      </p>
      <div className="mt-10 max-w-xl overflow-x-auto px-5 py-4 rounded-lg border border-line bg-surface font-mono text-sm leading-loose">
          <p>
            <span className="text-accent">$ </span>
            lfg --role frontend --city bucharest
          </p>
          <p className="text-muted">
            → party: 0/1 · status: searching
            <span aria-hidden="true" className="animate-blink motion-reduce:animate-none"> ▍</span>
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <a className="btn btn-primary" href="mailto:adilmadra9@gmail.com">
            <Mail />
            Email
          </a>
          <a 
            className="btn btn-primary"
            href="https://www.linkedin.com/in/adil-madra/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <ArrowUpRight />
            LinkedIn
          </a>
          <a className="btn btn-primary" download="Madra_Adil_CV_EN.pdf" href="Madra_Adil_CV_EN.pdf">
            <Download />
            CV
          </a>
        </div>
    </section>
  )
}