"use client"
import { projects } from "@/data/portfolio"
import ProjectBox from "../ProjectBox"
import SectionTitle from "../SectionTitle"
import AnimatedWrapper from "@/utils/AnimatedWrapper"

interface ProjectsProps {
  projectImages: Record<number, string>
}

const Projects = ({ projectImages }: ProjectsProps) => {
  return (
    <section id="projects" className="flex flex-col scroll-mt-12">
      <SectionTitle index="04" title="Projects" count={projects.length} />

      <div className="flex flex-col">
        {projects.map((project, index) => (
          <AnimatedWrapper key={project.id} delay={index * 0.075}>
            <ProjectBox
              title={project.title}
              roleMeta={project.roleMeta}
              year={project.year}
              statusLabel={project.statusLabel}
              content={project.content}
              metrics={project.metrics}
              highlights={project.highlights}
              skill={project.skill}
              img={projectImages[project.id]}
              url={project.url}
              github={project.github}
            />
          </AnimatedWrapper>
        ))}
      </div>
    </section>
  )
}

export default Projects
