import { useState, useRef } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import './threshold.css'
import './resume.css'
import './case-study.css'

/* ─── The single key to the deck ─────────────────────────────── */
/* Change this to her password — it locks the work behind the gate */
const DECK_PASSWORD = 'atelier'

/* ─── Motion language ────────────────────────────────────────── */
const EASE = [0.22, 1, 0.36, 1]
const PRINT = 0.9

/* ─── Threshold — one screen, nothing scrolls ────────────────── */
const StatementLine = ({ children, delay, reduce }) => (
  <span className="line-mask">
    <motion.span
      className="line-mask-inner"
      initial={{ y: '115%' }}
      animate={{ y: 0 }}
      transition={{
        duration: reduce ? 0 : 0.85,
        ease: EASE,
        delay: reduce ? 0 : delay,
      }}
    >
      {children}
    </motion.span>
  </span>
)

/* ─── Case studies — the dark room behind the gate ───────────── */
const CASE_STUDIES = [
  { id: 1, title: 'Uprio', slug: 'uprio' },
  { id: 2, title: null },
  { id: 3, title: null },
  { id: 4, title: null },
]

/* ─── Uprio — distilled from CaseStudy- Uprio/Content/Text.md ── */
/* Facts intact; lightly recomposed to the site's voice.         */
const UPRIO = {
  name: 'Uprio',
  meta: 'AI-powered ed-tech · Parent dashboard · Project Lead',
  lede: (
    <>
      Engage · Learn · Progress —{' '}
      <span className="case-lede-em">an AI-powered ed-tech platform</span> for
      students of Class 4 to 10, focused on personalised coaching.
    </>
  ),
  brief: [
    'Uprio is an AI-powered e-learning platform for students of Class 4 to 10, built to disrupt local tuitions. Its three-facet teaching model is designed to stimulate academic growth and encourage holistic development.',
    'Partnering with Uprio, we developed a seamless and intuitive dashboard for parents — keeping them informed about their child’s progress through the academic year and fostering confidence in their future.',
    'As Project Lead, I shaped the overall strategy and approach, working alongside three designers to create and validate the UX flows, align the UI with the brand philosophy, and deliver dev-ready components to engineering.',
  ],
  problem: [
    'Classroom teaching pace exceeds the comfort level of many students.',
    'Parents are dissatisfied with their child’s learning experience at school.',
    'Teachers struggle to provide individual attention to each student.',
  ],
  vision:
    'Empower parents to actively manage and understand their child’s education and academic progress.',
  approach: [
    'Ensure alignment between Uprio’s vision, user needs, and AI integration, guided by best UX practices.',
    'Iterative design — define needs, prototype, and refine based on user and stakeholder feedback.',
    'Brand-aligned visuals creating a cohesive and beautiful user experience.',
  ],
  research: {
    lede: 'The primary study focused on observing and comprehending the teaching methods and techniques employed during a tuition class session. Through this observation, we gained insights into the instructional process, its sequence, and the requisite skills involved — alongside investigating parental expectations and the gaps that needed to be addressed.',
    inquiries: [
      'Teaching methods and strategies',
      'Student engagement and behaviour management practices',
      "Gaps in parents' expectations",
      'Exam preparedness',
      'Use of exam and offline tools',
      'Skills required in a good tutor',
    ],
    cohorts: [
      { value: '12', label: 'neighbourhood tutors' },
      { value: '12', label: 'parents of Class 4–10 students' },
      { value: '4', label: 'cities across India' },
    ],
    findings: [
      'Tangible teaching aids, physical demonstrations, and role-playing significantly enhance understanding.',
      'Sharing doubts directly from classwork, notebooks, and textbooks is more efficient — encouraging even reluctant students to ask questions.',
      "Despite teachers' efforts, maintaining physical attendance in class remains beyond their ultimate control.",
    ],
  },
  personas: {
    kicker: 'Understanding the parents',
    items: [
      {
        name: 'Active Monitors',
        label: 'Persona 01',
        body: 'Regularly seeks detailed updates and is highly engaged in their child’s academic progress. Expects personal attention, concept clarity, exam performance, and visibility into daily classroom activities.',
      },
      {
        name: 'Periodic Reviewers',
        label: 'Persona 02',
        body: 'Monitors sporadically — due to time constraints or consistent performance. Expects progress reports, syllabus alignment, and a trusted connection with tutors.',
      },
    ],
  },
  solutions: [
    'Multi-faceted student progress reports',
    'Immersive classrooms, replicated digitally',
    'Intimate AI guidance for tailored learning journeys',
    'Personalized learning paths to foster academic excellence',
  ],
  dashboard: [
    {
      kicker: 'Today’s Class',
      problem: ['What class is scheduled today?', 'What’s being taught?', 'How did the student perform?'],
      solution:
        'Comprehensive class details, student performance analytics, real-time attention levels, and a clear overview of topics covered.',
      figures: ['todays-class', 'todays-class-mobile-1'],
      captions: ['Today’s class — the parent dashboard', 'Today’s class — mobile variants'],
    },
    {
      kicker: 'Class Timeline',
      problem: ['What is the lesson structure of the class by the tutor?', 'Is my child receiving personal guidance?'],
      solution:
        'A subject-wise dynamic class timeline showcasing student progress, key milestones, and an interactive view to dive deeper.',
      figures: ['class-timeline', 'todays-class-mobile-2', 'mobile-variants'],
      captions: ['Class timeline — lesson structure and milestones', 'Class timeline — mobile variants', 'Mobile variants'],
    },
  ],
  launch: [
    'After successful project completion in April 2024, the product was soft-launched and tested with a few dozen students and parents.',
    'The project expanded my insight into the deficiencies of neighbourhood tuition centres. A pivotal focus was strategically prioritising features — particularly using methods to sustain parental engagement and encourage consistent platform usage.',
  ],
}

const UPRIO_IMAGES = {
  logo: '/case-studies/uprio/logo.png',
  'our-approach': '/case-studies/uprio/our-approach.png',
  'user-cohorts': '/case-studies/uprio/user-cohorts.png',
  'persona-research': '/case-studies/uprio/persona-research.png',
  'todays-class': '/case-studies/uprio/todays-class.png',
  'todays-class-mobile-1': '/case-studies/uprio/todays-class-mobile-1.png',
  'todays-class-mobile-2': '/case-studies/uprio/todays-class-mobile-2.png',
  'mobile-variants': '/case-studies/uprio/mobile-variants.png',
  'class-timeline': '/case-studies/uprio/class-timeline.png',
}

/* ─── Resume — distilled from Pratishtha-Aswal-2026.md ───────── */
const SUMMARY = [
  'Design leader with 12+ years translating research',
  'into measurable product outcomes — from redefining',
  'core editing paradigms at Adobe to building and',
  'scaling multi-disciplinary design studios.',
]

const METRICS = [
  { value: '35%', label: 'uplift in desktop export rate', context: 'Adobe Express — intent-based image editing' },
  { value: '51%', label: 'uplift in mobile export rate', context: 'Adobe Express — purpose-built native editor' },
  { value: '15', label: 'person design studio, run end to end', context: 'Think Design Havas — P&L and business development' },
]

const EXPERIENCE = [
  {
    role: 'Product Design Manager 2',
    company: 'Adobe Express',
    place: 'Noida',
    period: 'Feb 2025 – Present',
    note: 'Led the image editing charter across web and mobile — redefining a tool-based model into an intent-based, agentic experience. Built and mentored a high-performing design team.',
  },
  {
    role: 'Design Studio Head',
    company: 'Think Design Havas',
    place: 'Gurgaon',
    period: 'Feb 2022 – Jan 2025',
    note: 'Led a 15-person studio with full ownership of P&L and business development across 12+ domains. Shipped Nectar, a personalised wellness platform for women.',
  },
  {
    role: 'Senior UX Design Lead',
    company: 'Think Design Havas',
    place: 'Delhi',
    period: 'Apr 2020 – Feb 2021',
    note: 'Directed the Royal Canin D2C product detail page redesign across global markets, aligning multilingual content with local regulations.',
  },
  {
    role: 'UX Design Lead',
    company: 'Think Design Havas',
    place: 'Delhi',
    period: 'Apr 2019 – Feb 2020',
    note: 'Led the redesign of Changi Airport’s iChangi app pitch — scaling its service through contextually intelligent, adaptive UX.',
  },
  {
    role: 'Deputy Lead, UX Design',
    company: 'Think Design Havas',
    place: 'Delhi',
    period: 'Apr 2017 – Mar 2019',
    note: 'Ran Samsung’s Gen Z and Millennial research across 9 cities and 300+ interviews, informing the Samsung J Series; designed Zee5’s Android TV app from the ground up.',
  },
  {
    role: 'Project Coordinator / UX Designer',
    company: 'Think Design Havas',
    place: 'Delhi',
    period: 'Feb 2014 – Mar 2017',
    note: 'Built core UI/UX skills across platforms and domains while managing external stakeholders.',
  },
]

const FORMATION = {
  degree: 'B.Des, Communication Design',
  school: 'Symbiosis Institute of Design, Pune',
  years: '2009 – 2013',
}

const LINKEDIN_URL = 'https://linkedin.com/in/pratishtha-aswal2436366a'

/* ─── Uprio case study view ──────────────────────────────────── */
const UprioCase = ({ onBack }) => {
  const reduce = useReducedMotion()
  const reveal = (delay) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0 : 0.7, ease: EASE, delay: reduce ? 0 : delay },
  })

  return (
    <motion.div
      className="case-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduce ? 0 : 0.5, ease: 'linear' }}
    >
      <div className="case-inner">
        {/* Masthead */}
        <motion.header className="case-masthead" {...reveal(0.1)}>
          <img className="case-logo" src={UPRIO_IMAGES.logo} alt="Uprio" />
          <h1 className="case-name">{UPRIO.name}</h1>
          <p className="case-meta">{UPRIO.meta}</p>
          <div className="hairline" />
        </motion.header>

        {/* Lede */}
        <motion.p className="case-lede" {...reveal(0.25)}>
          {UPRIO.lede}
        </motion.p>

        {/* The Brief */}
        <motion.section className="case-section" {...reveal(0.4)}>
          <p className="case-kicker">The Brief</p>
          {UPRIO.brief.map((para, i) => (
            <p className="case-body" key={i}>{para}</p>
          ))}

          <p className="case-kicker">Problem</p>
          <ul className="case-list">
            {UPRIO.problem.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>

          <p className="case-kicker">Vision</p>
          <p className="case-body">{UPRIO.vision}</p>
        </motion.section>

        {/* The Approach */}
        <motion.section className="case-section" {...reveal(0.5)}>
          <p className="case-kicker">The Approach</p>
          <ul className="case-list">
            {UPRIO.approach.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>

          <figure className="case-figure">
            <img src={UPRIO_IMAGES['our-approach']} alt="Our approach" loading="lazy" />
            <figcaption className="case-figure-caption">
              The approach — vision, user needs, and AI integration, aligned.
            </figcaption>
          </figure>
        </motion.section>

        {/* The Research */}
        <motion.section className="case-section" {...reveal(0.6)}>
          <p className="case-kicker">The Research</p>
          <p className="case-body">{UPRIO.research.lede}</p>

          <p className="case-kicker">Areas of inquiry</p>
          <ul className="case-list">
            {UPRIO.research.inquiries.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>

          {/* Genuine data — quiet numbers */}
          <div className="case-metrics">
            {UPRIO.research.cohorts.map((c) => (
              <div className="case-metric" key={c.label}>
                <span className="case-metric-value">{c.value}</span>
                <span className="case-metric-label">{c.label}</span>
              </div>
            ))}
          </div>

          <figure className="case-figure">
            <img src={UPRIO_IMAGES['user-cohorts']} alt="User cohorts" loading="lazy" />
            <figcaption className="case-figure-caption">
              User cohorts — tutors and parents across Delhi NCR, Bangalore, Meerut, and Mysore.
            </figcaption>
          </figure>

          <p className="case-kicker">Key findings</p>
          <ul className="case-list">
            {UPRIO.research.findings.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </motion.section>

        {/* Personas */}
        <motion.section className="case-section" {...reveal(0.7)}>
          <p className="case-kicker">{UPRIO.personas.kicker}</p>

          <div className="case-personas">
            {UPRIO.personas.items.map((p) => (
              <div className="case-persona" key={p.name}>
                <p className="case-persona-label">{p.label}</p>
                <h3 className="case-persona-name">{p.name}</h3>
                <p className="case-persona-body">{p.body}</p>
              </div>
            ))}
          </div>

          <figure className="case-figure">
            <img src={UPRIO_IMAGES['persona-research']} alt="Persona research" loading="lazy" />
            <figcaption className="case-figure-caption">
              Two parent personas — Active Monitors and Periodic Reviewers.
            </figcaption>
          </figure>
        </motion.section>

        {/* Possible solutions */}
        <motion.section className="case-section" {...reveal(0.8)}>
          <p className="case-kicker">Possible solutions</p>
          <ul className="case-list">
            {UPRIO.solutions.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </motion.section>

        {/* The Parent Dashboard */}
        <motion.section className="case-section" {...reveal(0.9)}>
          <p className="case-kicker">The Parent Dashboard</p>

          {UPRIO.dashboard.map((block) => (
            <div className="case-section" key={block.kicker}>
              <p className="case-kicker">{block.kicker}</p>
              <ul className="case-list">
                {block.problem.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
              <p className="case-body">{block.solution}</p>

              {block.figures.map((fig, i) => (
                <figure className="case-figure" key={fig}>
                  <img
                    src={UPRIO_IMAGES[fig]}
                    alt={block.captions[i]}
                    loading="lazy"
                  />
                  <figcaption className="case-figure-caption">
                    {block.captions[i]}
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </motion.section>

        {/* The Launch */}
        <motion.section className="case-section case-closing" {...reveal(1.0)}>
          <p className="case-closing-kicker">The Launch</p>
          {UPRIO.launch.map((para, i) => (
            <p className="case-body" key={i}>{para}</p>
          ))}
        </motion.section>

        {/* Closing */}
        <motion.footer className="foot foot--deck" {...reveal(1.1)}>
          <button className="deck-return" onClick={onBack}>
            ← All work
          </button>
          <span>© 2026</span>
        </motion.footer>
      </div>
    </motion.div>
  )
}

/* ─── Resume page ────────────────────────────────────────────── */
const ResumePage = ({ onReturn }) => {
  const reduce = useReducedMotion()
  const reveal = (delay) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0 : 0.7, ease: EASE, delay: reduce ? 0 : delay },
  })

  return (
    <motion.div
      className="resume-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduce ? 0 : 0.5, ease: 'linear' }}
    >
      <div className="resume-inner">
        <motion.header className="resume-header" {...reveal(0.1)}>
          <h1 className="resume-name">Pratishtha Aswal</h1>
          <p className="resume-title">Product Design Manager — Adobe</p>
          <div className="hairline" />
        </motion.header>

        <motion.section className="resume-section" {...reveal(0.25)}>
          <p className="resume-summary">
            {SUMMARY.map((line, i) => (
              <span key={i} className="resume-summary-line">{line}</span>
            ))}
          </p>
        </motion.section>

        <motion.section className="resume-section" {...reveal(0.4)}>
          <p className="resume-kicker">Selected outcomes</p>
          <div className="resume-metrics">
            {METRICS.map((m) => (
              <div className="resume-metric" key={m.value}>
                <span className="resume-metric-value">{m.value}</span>
                <span className="resume-metric-label">{m.label}</span>
                <span className="resume-metric-context">{m.context}</span>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section className="resume-section" {...reveal(0.55)}>
          <p className="resume-kicker">Experience</p>
          <div className="resume-rows">
            {EXPERIENCE.map((exp) => (
              <div className="resume-row" key={`${exp.role}-${exp.company}`}>
                <div className="resume-row-head">
                  <p className="resume-row-role">{exp.role}</p>
                  <p className="resume-row-period">{exp.period}</p>
                </div>
                <p className="resume-row-company">{exp.company} · {exp.place}</p>
                <p className="resume-row-note">{exp.note}</p>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section className="resume-section resume-section--formation" {...reveal(0.7)}>
          <div className="resume-formation">
            <p className="resume-formation-degree">{FORMATION.degree}</p>
            <p className="resume-formation-school">{FORMATION.school} — {FORMATION.years}</p>
          </div>
        </motion.section>

        <motion.footer className="resume-foot" {...reveal(0.85)}>
          <button className="resume-return" onClick={onReturn}>← Return</button>
          <div className="resume-foot-right">
            <a className="resume-link" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </motion.footer>
      </div>
    </motion.div>
  )
}

/* ─── App ────────────────────────────────────────────────────── */
export default function App() {
  const reduce = useReducedMotion()
  const [view, setView] = useState('home')
  const [entered, setEntered] = useState(false)
  const [openCase, setOpenCase] = useState(null) // null = index
  const [focus, setFocus] = useState(false)
  const [error, setError] = useState(false)
  const [value, setValue] = useState('')
  const inputRef = useRef(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (value.trim() === DECK_PASSWORD) {
      setFocus(false)
      setEntered(true)
      setOpenCase(null)
    } else {
      setError(true)
      window.setTimeout(() => setError(false), 520)
    }
  }

  const goToResume = () => {
    setView('resume')
    window.scrollTo(0, 0)
  }

  const goHome = () => {
    setView('home')
    window.scrollTo(0, 0)
  }

  return (
    <div className="site">
      {view === 'resume' ? (
        <ResumePage onReturn={goHome} />
      ) : (
        <>
          {/* ——— The threshold ——— */}
          <div className="threshold" aria-hidden={entered}>
            <div className="threshold-inner">
              <section className="zone-identity">
                <h1 className="name-wrap">
                  <span className="line-mask">
                    <motion.span
                      className="name"
                      initial={{ y: '108%' }}
                      animate={{ y: 0 }}
                      transition={{ duration: reduce ? 0 : PRINT, ease: EASE, delay: reduce ? 0 : 0.4 }}
                    >
                      Pratishtha Aswal
                    </motion.span>
                  </span>
                </h1>

                <motion.p
                  className="meta"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: reduce ? 0 : 0.6, ease: 'linear', delay: reduce ? 0 : 1.45 }}
                >
                  Product Design Manager — Adobe
                </motion.p>

                <p className="statement">
                  <StatementLine delay={1.65} reduce={reduce}>Design leadership,</StatementLine>
                  <StatementLine delay={1.78} reduce={reduce}>practiced across teams</StatementLine>
                  <StatementLine delay={1.91} reduce={reduce}>and outcomes.</StatementLine>
                </p>
              </section>

              <motion.section
                className="zone-access"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: reduce ? 0 : 0.8, ease: 'linear', delay: reduce ? 0 : 2.05 }}
              >
                <div className="hairline" />

                <form className="gate" onSubmit={handleSubmit} noValidate>
                  <label className="gate-label" htmlFor="deck-password">Password</label>

                  <div className={error ? 'gate-row gate-row--error' : 'gate-row'}>
                    <input
                      id="deck-password"
                      ref={inputRef}
                      type="password"
                      value={value}
                      onChange={(e) => setValue(e.target.value)}
                      onFocus={() => setFocus(true)}
                      onBlur={() => setFocus(false)}
                      autoComplete="current-password"
                      aria-label="Password to the deck"
                      className="gate-input"
                    />

                    <span className={focus ? 'gate-dot gate-dot--visible' : 'gate-dot'} />

                    <motion.button
                      type="submit"
                      className={focus ? 'gate-enter gate-enter--visible' : 'gate-enter'}
                      tabIndex={focus ? 0 : -1}
                    >
                      Enter
                    </motion.button>
                  </div>

                  <AnimatePresence>
                    {error && (
                      <motion.p
                        className="gate-error"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        role="alert"
                      >
                        Incorrect password — try again
                      </motion.p>
                    )}
                  </AnimatePresence>
                </form>
              </motion.section>
            </div>

            <footer className="foot">
              <button className="foot-resume" onClick={goToResume}>Resume</button>
              <span>© 2026</span>
            </footer>
          </div>

          {/* ——— The deck — lifts from the paper, one seamless sheet ——— */}
          <motion.main
            className={openCase ? 'deck deck--case' : 'deck'}
            initial={false}
            animate={{
              y: entered ? '0%' : '100%',
              opacity: reduce ? (entered ? 1 : 0) : 1,
            }}
            transition={reduce ? { duration: 0.3, ease: 'easeOut' } : { duration: 0.95, ease: EASE }}
            aria-hidden={!entered}
          >
            {openCase === 'uprio' ? (
              <UprioCase onBack={() => setOpenCase(null)} />
            ) : (
              <div className="deck-inner">
                <p className="deck-name">Pratishtha Aswal</p>

                <div className="deck-center">
                  <h2 className="deck-title">Case Studies.</h2>

                  <div className="case-index">
                    {CASE_STUDIES.map((cs) => (
                      <div
                        className={cs.title ? 'case-row case-row--filled' : 'case-row'}
                        key={cs.id}
                      >
                        <span className="case-numeral">{String(cs.id).padStart(2, '0')}</span>
                        {cs.title ? (
                          <button className="case-title case-title--link" onClick={() => setOpenCase(cs.slug)}>
                            {cs.title}
                          </button>
                        ) : (
                          <span className="case-title case-title--empty" aria-hidden="true" />
                        )}
                        {cs.title && (
                          <span className="case-chevron" aria-hidden="true">→</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {!openCase && (
              <footer className="foot foot--deck">
                <button
                  className="deck-return"
                  onClick={() => {
                    setEntered(false)
                    setValue('')
                    window.setTimeout(() => inputRef.current?.focus(), 1000)
                  }}
                >
                  ← Return
                </button>
                <span>© 2026</span>
              </footer>
            )}
          </motion.main>
        </>
      )}
    </div>
  )
}