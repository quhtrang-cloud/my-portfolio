import {
  FaArrowRight,
  FaBriefcase,
  FaGraduationCap,
  FaFlask,
} from 'react-icons/fa6'

function About() {
  return (
    <section
      className="about section-container section-divider about-personal"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="section-heading">
        <p className="section-label">About me</p>
        <h2 id="about-title">A little more about me.</h2>
      </div>

      <div className="about-personal-layout">
        <div className="about-personal-story">
          <p>
            I'm a web developer who enjoys turning complex ideas
            into clear, intuitive digital experiences. I work
            mainly with React, JavaScript and TypeScript, with
            a focus on building responsive interfaces that are
            easy to use and thoughtfully designed.
          </p>

          <p>
            My work spans front-end development, full-stack
            applications and software testing. My professional
            background includes four years in healthcare programme
            planning, alongside earlier experience in web design
            and WordPress. These roles strengthened my analytical
            thinking, attention to detail and ability to work with
            different stakeholders, all of which continue to shape
            my approach to software development.
          </p>

          <p className="about-personal-note">
            Away from my laptop, I'm usually out exploring somewhere
            new, having a little mooch around and learning the
            stories behind places.
          </p>
        </div>

        <aside
          className="about-personal-facts"
          aria-label="Education, testing and professional experience"
        >
          <article className="about-personal-fact">
            <FaGraduationCap aria-hidden="true" />
            <div>
              <h3>MSc with Distinction</h3>
              <p>
                Information Systems · University of Portsmouth
              </p>
            </div>
          </article>

          <article className="about-personal-fact">
            <FaFlask aria-hidden="true" />
            <div>
              <h3>Software testing experience</h3>
              <p>
                Functional, API and cross-browser testing
                using Jest, Supertest, Vitest and Playwright.
              </p>
              <a href="#projects">
                Explore my testing work
                <FaArrowRight aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="about-personal-fact">
            <FaBriefcase aria-hidden="true" />
            <div>
              <h3>4 years in programme planning</h3>
              <p>
                Programme coordination, reporting and stakeholder
                collaboration across 16 provinces in Vietnam.
              </p>
            </div>
          </article>
        </aside>
      </div>
    </section>
  )
}

export default About
