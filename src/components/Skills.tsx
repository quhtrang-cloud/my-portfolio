
import { useEffect, useId, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import SkillsTagline from './SkillsTagline'

import {
  FaWordpress,
  FaCircleInfo,
  FaCircleCheck,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaNodeJs,
  FaGitAlt,
  FaFigma,
  FaCode,
  FaPenRuler,
  FaTableColumns,
  FaUsers,
  FaImage,
  FaBootstrap,
  FaDatabase,
  FaFlask,
  FaPalette,
  FaLaptopCode,
  FaUniversalAccess,
  FaRoute,
  FaLock,
  FaSitemap,
  FaUserGroup,
  FaClipboardCheck,
  FaGlobe,
  FaMapLocationDot,
  FaCloud,
  FaGears,
} from 'react-icons/fa6'

import {
  SiJavascript,
  SiTypescript,
  SiExpress,
  SiPostgresql,
  SiVercel,
  SiJest,
  SiVite,
  SiVitest,
} from 'react-icons/si'

type Skill = {
  name: string
  icon: ReactNode
}

type SkillGroup = {
  number: string
  title: string
  context: string
  skills: Skill[]
}

type SkillInfoProps = {
  title: string
  children: ReactNode
}

const skillGroups: SkillGroup[] = [
  {
    number: '01',
    title: 'Front-End',
    context:
      'I build responsive interfaces using React, TypeScript and JavaScript. ' +
      'My projects include this portfolio, an IP address lookup tool with interactive maps, ' +
      'and a spreadsheet comparison application. ' +
      'I focus on clear layouts, API integration and accessible interactions.',
    skills: [
      { name: 'React', icon: <FaReact /> },
      { name: 'React Router', icon: <FaRoute /> },
      { name: 'JavaScript ES6+', icon: <SiJavascript /> },
      { name: 'TypeScript', icon: <SiTypescript /> },
      { name: 'HTML5', icon: <FaHtml5 /> },
      { name: 'CSS3', icon: <FaCss3Alt /> },
      { name: 'Bootstrap', icon: <FaBootstrap /> },
      { name: 'Leaflet', icon: <FaMapLocationDot /> },
      { name: 'Responsive Web Design', icon: <FaLaptopCode /> },
      { name: 'Web Accessibility', icon: <FaUniversalAccess /> },
    ],
  },
  {
    number: '02',
    title: 'Back-End & Database',
    context:
      'I developed a healthcare appointment booking system using Node.js, ' +
      'Express and PostgreSQL, including authentication, scheduling and role-based access. ' +
      'I also worked on database design, SQL and application integration ' +
      'for a team-based furniture management project.',
    skills: [
      { name: 'Node.js', icon: <FaNodeJs /> },
      { name: 'Express.js', icon: <SiExpress /> },
      { name: 'REST APIs', icon: <FaCode /> },
      { name: 'Vercel Functions', icon: <FaCloud /> },
      { name: 'PostgreSQL', icon: <SiPostgresql /> },
      { name: 'SQL', icon: <FaDatabase /> },
      { name: 'Relational Database Design', icon: <FaTableColumns /> },
      { name: 'Authentication & Authorisation', icon: <FaLock /> },
    ],
  },
  {
    number: '03',
    title: 'Design & UX',
    context:
      'I use user research, wireframes and prototypes to guide interface design. ' +
      'For my healthcare booking project, I considered usability and accessibility ' +
      'when designing patient journeys. ' +
      'I also apply visual design principles to my portfolio and have experience ' +
      'creating web layouts and digital assets during an internship.',
    skills: [
      { name: 'Figma', icon: <FaFigma /> },
      { name: 'Adobe Photoshop', icon: <FaImage /> },
      { name: 'Canva', icon: <FaPalette /> },
      { name: 'Wireframing', icon: <FaTableColumns /> },
      { name: 'Prototyping', icon: <FaPenRuler /> },
      { name: 'User-Centred Design', icon: <FaUsers /> },
      { name: 'Information Architecture', icon: <FaSitemap /> },
      { name: 'User Flows', icon: <FaRoute /> },
      { name: 'Personas', icon: <FaUserGroup /> },
      { name: 'Heuristic Evaluation', icon: <FaClipboardCheck /> },
    ],
  },
  {
    number: '04',
    title: 'Tools & Workflow',
    context:
      'I use Git and GitHub to manage development work and Vercel to deploy web projects. ' +
      'I tested healthcare booking APIs with Jest and Supertest, ' +
      'used Playwright for cross-browser testing of my IP address lookup tool, ' +
      'and Vitest for spreadsheet comparison logic. ' +
      'I also use GitHub Actions to run automated tests.',
    skills: [
      { name: 'Git', icon: <FaGitAlt /> },
      { name: 'GitHub Actions', icon: <FaGears /> },
      { name: 'Vite', icon: <SiVite /> },
      { name: 'Vercel', icon: <SiVercel /> },

      { name: 'Jest', icon: <SiJest /> },
      { name: 'Vitest', icon: <SiVitest /> },
      { name: 'Supertest', icon: <FaFlask /> },
      { name: 'Playwright', icon: <FaCircleCheck /> },
      { name: 'Manual Testing', icon: <FaClipboardCheck /> },

      { name: 'Cross-Browser Testing', icon: <FaGlobe /> },
      { name: 'Agile / Scrum', icon: <FaUsers /> },
      { name: 'WordPress', icon: <FaWordpress /> },

      { name: 'CSV/XLSX Processing', icon: <FaTableColumns /> },
      { name: 'Data Reconciliation', icon: <FaDatabase /> },
    ],
  },
]

function SkillInfo({ title, children }: SkillInfoProps) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    const dismiss = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !ref.current?.contains(event.target)
      ) {
        setOpen(false)
      }
    }

    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('keydown', escape)

    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  return (
    <div
      className="skill-info"
      ref={ref}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') {
          setOpen(true)
        }
      }}
      onPointerLeave={() => {
        if (!ref.current?.contains(document.activeElement)) {
          setOpen(false)
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false)
        }
      }}
    >
      <button
        type="button"
        className="skill-info-button"
        aria-label={`How I use ${title} skills`}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((previous) => !previous)}
      >
        <FaCircleInfo aria-hidden="true" />
      </button>

      <div
        id={id}
        className="skill-info-tooltip"
        hidden={!open}
      >
        <strong>In practice</strong>
        <p>{children}</p>
      </div>
    </div>
  )
}

function Skills() {
  return (
    <section
      className="skills section-container section-divider"
      id="skills"
      aria-labelledby="skills-title"
    >
      <div className="section-heading">
        <p className="section-label">Skills</p>

        <h2 id="skills-title">
          Technologies and tools I work with.
        </h2>

        <SkillsTagline />
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <article
            className="skill-card"
            key={group.number}
          >
            <div className="skill-card-heading">
              <span
                className="skill-number"
                aria-hidden="true"
              >
                {group.number}
              </span>

              <h3>{group.title}</h3>

              <SkillInfo title={group.title}>
                {group.context}
              </SkillInfo>
            </div>

            <div className="skill-list">
              {group.skills.map((skill) => (
                <div
                  className="skill-item"
                  key={skill.name}
                >
                  <span
                    className="skill-icon"
                    aria-hidden="true"
                  >
                    {skill.icon}
                  </span>

                  <span>{skill.name}</span>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Skills
