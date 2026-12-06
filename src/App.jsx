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
  { id: 1, title: 'Crop V2', slug: 'crop-v2' },
  { id: 2, title: 'Native Image Editor', slug: 'native-image-editor' },
  { id: 3, title: 'Expressive Text', slug: 'expressive-text' },
  { id: 4, title: 'Uprio', slug: 'uprio' },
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

/* ─── Crop V2 case study view ───────────────────────────────── */
const CropV2Case = ({ onBack }) => {
  const reduce = useReducedMotion()
  const photoRef = useRef(null)
  const dragRef = useRef(null)
  const [crop, setCrop] = useState({ x: 18, y: 16, w: 52, h: 62 })
  const [dragging, setDragging] = useState(false)

  const reveal = (delay) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0 : 0.7, ease: EASE, delay: reduce ? 0 : delay },
  })

  const clamp = (next) => {
    const w = Math.max(18, Math.min(100, next.w))
    const h = Math.max(18, Math.min(100, next.h))
    return {
      w,
      h,
      x: Math.max(0, Math.min(100 - w, next.x)),
      y: Math.max(0, Math.min(100 - h, next.y)),
    }
  }

  const pointerPercent = (event) => {
    const bounds = photoRef.current.getBoundingClientRect()
    return {
      x: ((event.clientX - bounds.left) / bounds.width) * 100,
      y: ((event.clientY - bounds.top) / bounds.height) * 100,
    }
  }

  const startDrag = (event) => {
    const handle = event.target.dataset.handle || 'move'
    dragRef.current = {
      handle,
      start: pointerPercent(event),
      original: crop,
    }
    setDragging(true)
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const moveDrag = (event) => {
    const drag = dragRef.current
    if (!drag) return
    const point = pointerPercent(event)
    const dx = point.x - drag.start.x
    const dy = point.y - drag.start.y
    const original = drag.original

    if (drag.handle === 'move') {
      setCrop(clamp({ ...original, x: original.x + dx, y: original.y + dy }))
      return
    }

    let left = original.x
    let top = original.y
    let right = original.x + original.w
    let bottom = original.y + original.h
    if (drag.handle.includes('w')) left = Math.max(0, Math.min(right - 18, original.x + dx))
    if (drag.handle.includes('e')) right = Math.min(100, Math.max(left + 18, right + dx))
    if (drag.handle.includes('n')) top = Math.max(0, Math.min(bottom - 18, original.y + dy))
    if (drag.handle.includes('s')) bottom = Math.min(100, Math.max(top + 18, bottom + dy))
    setCrop({ x: left, y: top, w: right - left, h: bottom - top })
  }

  const endDrag = () => {
    dragRef.current = null
    setDragging(false)
  }

  const onCropKeyDown = (event) => {
    const step = event.shiftKey ? 5 : 2
    let next = { ...crop }
    if (event.key === 'ArrowLeft') next = event.shiftKey ? { ...next, w: next.w - step } : { ...next, x: next.x - step }
    else if (event.key === 'ArrowRight') next = event.shiftKey ? { ...next, w: next.w + step } : { ...next, x: next.x + step }
    else if (event.key === 'ArrowUp') next = event.shiftKey ? { ...next, h: next.h - step } : { ...next, y: next.y - step }
    else if (event.key === 'ArrowDown') next = event.shiftKey ? { ...next, h: next.h + step } : { ...next, y: next.y + step }
    else return
    event.preventDefault()
    setCrop(clamp(next))
  }

  const principles = [
    {
      title: 'Focus on the crop, not the clutter',
      changes: [
        ['Focus ghosting', 'The active image stays sharp while everything else fades back.'],
        ['Idle and active opacity', 'The area outside the crop dims differently at rest and mid-drag.'],
        ['Clean frame', 'Decorations are hidden while you crop.'],
        ['Grid on demand', "The thirds grid shows up only while you're dragging."],
      ],
      fixes: 'Noise and jumps',
    },
    {
      title: 'Never lose the controls',
      changes: [
        ['Always-visible handles', "They stay on screen and can't be panned away."],
        ['Side handles', 'Edges can be dragged, not just corners.'],
        ['Handle guardrails', 'Handles stay within valid limits.'],
        ['Bounded dragging', "Handles can't be pulled past the image."],
      ],
      fixes: 'Too many frames, lost handles',
    },
    {
      title: 'Never leave the frame empty',
      changes: [
        ['Scale and rotate to fill', 'Rotating scales the image so no empty corners appear.'],
        ['Image snap', 'The image always covers the crop area.'],
        ['Rotate guardrails', 'Rotation stays in a valid range.'],
      ],
      fixes: 'The wrong mental model',
    },
    {
      title: 'Respect what you meant',
      changes: [
        [
          'Intent-aware cropping',
          'Your composition holds when you adjust the image or switch aspect ratio, and the frame stays inside the image.',
        ],
      ],
      fixes: 'The wrong mental model, format-first friction',
    },
  ]

  const takeaways = [
    ['Hold the direction, trust the craft', 'My role was to make sure the team always knew what better meant, then get out of their way.'],
    ['Collect before you design', 'Scattered feedback became a shared evidence board and a problem the whole team could agree on.'],
    ['Design for the hardest case', 'An image hanging off a phone screen led to a model that works in every context.'],
    ['Name the principle, not just the fix', 'Four principles made ten changes easier to review, build, and carry to other surfaces.'],
  ]

  return (
    <motion.div
      className="crop-case crop-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduce ? 0 : 0.5, ease: 'linear' }}
    >
      <div className="crop-case-inner">
        <motion.header className="crop-hero" {...reveal(0.1)}>
          <div className="crop-hero-copy">
            <p className="crop-kicker">Adobe Express · Imaging · 2026</p>
            <h1>Crop V2: the frame is the control</h1>
            <p className="crop-lede">
              We rebuilt one of Adobe Express’s most-used edits around a single rule:
              the frame stays put, and the photo moves beneath it.
            </p>
            <div className="crop-meta">
              <span><b>Role</b> Design manager</span>
              <span><b>Scope</b> Desktop and mobile</span>
              <span><b>Timeline</b> March–October 2026</span>
            </div>
          </div>

          <div className="crop-playground">
            <div className="crop-photo" ref={photoRef}>
              <svg viewBox="0 0 400 300" aria-hidden="true">
                <defs>
                  <linearGradient id="crop-sky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#7D5CFF" />
                    <stop offset=".55" stopColor="#FF9FB2" />
                    <stop offset="1" stopColor="#FFD39A" />
                  </linearGradient>
                </defs>
                <rect width="400" height="300" fill="url(#crop-sky)" />
                <circle cx="262" cy="150" r="44" fill="#FFF1C9" />
                <path d="M0 210 C60 170 110 175 160 200 S260 160 320 185 S380 200 400 190 V300 H0Z" fill="#6B3FA8" />
                <path d="M0 240 C70 215 130 230 190 245 S300 220 400 238 V300 H0Z" fill="#3E2470" />
                <path d="M0 268 C90 255 170 262 250 272 S350 262 400 266 V300 H0Z" fill="#24143F" />
              </svg>
              <div
                className={`crop-frame${dragging ? ' is-dragging' : ''}`}
                role="group"
                tabIndex="0"
                aria-label="Interactive crop frame"
                onPointerDown={startDrag}
                onPointerMove={moveDrag}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                onKeyDown={onCropKeyDown}
                style={{ left: `${crop.x}%`, top: `${crop.y}%`, width: `${crop.w}%`, height: `${crop.h}%` }}
              >
                <span className="crop-grid" />
                {['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'].map((handle) => (
                  <span className={`crop-handle crop-handle--${handle}`} data-handle={handle} key={handle} />
                ))}
              </div>
            </div>
            <p className="crop-instruction">Try it — drag the frame or resize it</p>
          </div>
        </motion.header>

        <motion.section className="crop-section" {...reveal(0.2)}>
          <p className="crop-kicker">The problem</p>
          <h2>Crop was broken. The bug report disagreed.</h2>
          <p className="crop-body">
            Complaints came from research, internal testers, partner teams, and feedback.
            One partner team filed crop as a bug and it was closed as “working as designed.”
            The controls did what they were built to do. They did not do what people expected.
          </p>
          <div className="crop-notes">
            <blockquote>“I can't figure out where I can edit it from here.”</blockquote>
            <blockquote>“I want to see it fully — what it's going to look like as a viewer.”</blockquote>
            <blockquote>“Two separate frames create confusion about which frame to interact with.”</blockquote>
          </div>
        </motion.section>

        <motion.section className="crop-section" {...reveal(0.3)}>
          <h2>What all that feedback added up to</h2>
          <div className="crop-feedback-grid">
            <article className="crop-feedback-item">
              <h3>The wrong mental model</h3>
              <p className="crop-body">
                People arrived with photo-editing expectations. The editor treated crop as a layout
                operation, so it felt unpredictable.
              </p>
            </article>
            <article className="crop-feedback-item">
              <h3>Hard to find</h3>
              <p className="crop-body">
                No visible label, and some people had to pick a format size before they could crop at all.
              </p>
            </article>
            <article className="crop-feedback-item">
              <h3>Too many frames</h3>
              <p className="crop-body">
                The image and crop frames moved independently, so nobody could tell what a drag would move.
                Edges didn't respond, only corners did.
              </p>
            </article>
            <article className="crop-feedback-item">
              <h3>Lost handles on mobile</h3>
              <p className="crop-body">
                When an image hung off the canvas, its handles went off-screen with it, and the rotate icon
                got hidden.
              </p>
            </article>
            <article className="crop-feedback-item">
              <h3>Noise and jumps</h3>
              <p className="crop-body">
                Unexpected zooms, images shifting on the first drag, and a crowded canvas during a precise edit.
              </p>
            </article>
          </div>
        </motion.section>

        <motion.section className="crop-section crop-insight" {...reveal(0.4)}>
          <p className="crop-kicker">Key insight</p>
          <h2>Anchor the frame. Move the photo.</h2>
          <p className="crop-body">
            Handles pinned to the image meant every control depended on whether the image happened
            to be fully visible. We flipped the model: the crop frame stays anchored and on screen,
            while the image moves beneath it.
          </p>
        </motion.section>

        <motion.section className="crop-section" {...reveal(0.5)}>
          <p className="crop-kicker">The designs</p>
          <h2>One mental model across desktop and mobile</h2>
          <div className="crop-design-grid">
            {[
              ['Starting point', 'Frames drift apart, empty space appears, and controls disappear.'],
              ['One frame', 'A single bounding box makes the crop control obvious.'],
              ['Always filled', 'The image is contained, covered, and ready to export.'],
              ['Focus mode', 'The active image stays sharp while everything else fades back.'],
              ['Gestures', 'Drag, pinch, twist, and resize with one consistent frame.'],
              ['Edge cases', 'If a frame nears an edge, the canvas pans instead of losing handles.'],
            ].map(([title, text]) => (
              <figure className="crop-design" key={title}>
                <div className="crop-design-preview">
                  <span />
                  <span />
                </div>
                <figcaption><b>{title}</b><span>{text}</span></figcaption>
              </figure>
            ))}
          </div>
        </motion.section>

        <motion.section className="crop-section" {...reveal(0.6)}>
          <p className="crop-kicker">Principles</p>
          <h2>Four principles, twelve changes</h2>
          <div className="crop-principles">
            {principles.map(({ title, changes, fixes }, index) => (
              <article key={title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <ul className="crop-principle-changes">
                  {changes.map(([name, description]) => (
                    <li key={name}><strong>{name}.</strong> {description}</li>
                  ))}
                </ul>
                <p className="crop-principle-fixes"><strong>Fixes:</strong> {fixes}</p>
              </article>
            ))}
          </div>
        </motion.section>

        <motion.section className="crop-section" {...reveal(0.7)}>
          <p className="crop-kicker">The A/B test</p>
          <h2>Both metrics moved</h2>
          <p className="crop-body">
            Existing crop was tested against Crop V2 for desktop and mobile users who opened crop,
            August 14–September 11, 2026.
          </p>
          <div className="crop-metrics">
            <article>
              <strong>+3.0%</strong>
              <h3>Export rate</h3>
              <p>56.9% before → 58.6% with Crop V2</p>
            </article>
            <article>
              <strong>+2.5%</strong>
              <h3>Day 2–7 retention</h3>
              <p>44.1% before → 45.2% with Crop V2</p>
            </article>
          </div>
        </motion.section>

        <motion.section className="crop-section" {...reveal(0.8)}>
          <p className="crop-kicker">Outcome</p>
          <h2>Roll it out to everyone</h2>
          <p className="crop-body">
            Data science recommended global rollout. Snap and guardrails removed the
            fiddly, error-prone parts, helping people land the crop they meant and finish.
            Next were global rollout and measurement across monthly active users and month-one retention.
          </p>
          <ol className="crop-timeline">
            {[
              ['Jan', 'Crop identified as a major pain point'],
              ['Feb', 'Feedback consolidated'],
              ['Mar', 'Single-frame model proposed'],
              ['Apr', 'Desktop and mobile handed off'],
              ['Aug', 'A/B test launched'],
              ['Oct', 'Rollout recommended'],
            ].map(([month, text]) => (
              <li key={month}><b>{month}</b><span>{text}</span></li>
            ))}
          </ol>
        </motion.section>

        <motion.section className="crop-section crop-closing" {...reveal(0.9)}>
          <p className="crop-kicker">Key takeaways</p>
          <h2>What I'm taking with me</h2>
          <div className="crop-takeaways">
            {takeaways.map(([title, text]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </motion.section>

        <motion.footer className="foot foot--deck" {...reveal(1)}>
          <button className="deck-return" onClick={onBack}>← All work</button>
          <span>© 2026</span>
        </motion.footer>
      </div>
    </motion.div>
  )
}

/* ─── Native Image Editor case study ────────────────────────── */
const NativeImageEditorCase = ({ onBack }) => {
  const reduce = useReducedMotion()
  const [mode, setMode] = useState('prompt')
  const [effect, setEffect] = useState('')
  const [selectedTool, setSelectedTool] = useState('')

  const reveal = (delay) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0 : 0.7, ease: EASE, delay: reduce ? 0 : delay },
  })

  const filters = {
    enhance: 'saturate(1.25) contrast(1.08)',
    adjust: 'brightness(1.12) contrast(1.05)',
    filter: 'sepia(.45) saturate(1.2)',
    golden: 'sepia(.35) saturate(1.5) hue-rotate(-12deg) brightness(1.05)',
    moody: 'contrast(1.35) saturate(.75) brightness(.85)',
    bw: 'grayscale(1) contrast(1.15)',
  }

  const applyEdit = (key, tool = '') => {
    setEffect(filters[key] || '')
    setSelectedTool(tool)
  }

  const phases = [
    ['01', 'Make single-image editing simple', 'Move photo editing out of the multi-element design editor and into a native, focused editor with everyday tools front and centre.'],
    ['02', 'Make editing agentic', 'Add a prompt bar and suggestions so people can describe an edit, while keeping every manual tool one tap away.'],
  ]

  const tools = [
    ['Erase', '+601%'],
    ['Filters', '+256%'],
    ['Auto-enhance', '+173%'],
    ['Transform', '+133%'],
    ['Adjustments', '+78%'],
    ['Crop', '+64%'],
    ['Remove background', '+30%'],
  ]

  const principles = [
    ['Foundations first', 'The biggest lift came from a native build with no UX changes. Speed and focus came before AI, making the next phase possible.'],
    ['AI earns trust through reliability', 'A follow-up planner experiment exposed timeouts, unsupported requests, and errors that cost exports. Those need fixing before it can scale.'],
    ['The work travels', 'The Native Image Editor ships inside Nimbus for Android; the focused editor is also being tested on iOS.'],
  ]

  return (
    <motion.div
      className="native-case native-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduce ? 0 : 0.5, ease: 'linear' }}
    >
      <div className="native-case-inner">
        <motion.header className="native-hero" {...reveal(0.1)}>
          <div className="native-hero-copy">
            <p className="native-kicker">Adobe Express · Imaging · 2026</p>
            <h1>Native Image Editor: one photo, one job</h1>
            <p className="native-lede">
              Most people who open Express to fix one photo want a good-looking image, quickly.
              We built a focused editor around the outcome, not the toolbox — first native and fast,
              then conversational, with every tool still one tap away.
            </p>
            <div className="native-meta">
              <span><b>Role</b> Design manager, strategy and direction</span>
              <span><b>Team</b> Design team led hands-on execution</span>
              <span><b>Surface</b> Android native editor</span>
            </div>
          </div>

          <div className="native-demo">
            <div className="native-mode" role="group" aria-label="Editor demo mode">
              <button type="button" aria-pressed={mode === 'manual'} onClick={() => setMode('manual')}>Phase 1: tools</button>
              <button type="button" aria-pressed={mode === 'prompt'} onClick={() => setMode('prompt')}>Phase 2: tools + prompt</button>
            </div>
            <div className="native-phone">
              <div className="native-screen">
                <div className="native-topbar"><span aria-hidden="true">←</span><b>Photo Editor</b><span className="native-export">Export</span></div>
                <div className="native-canvas">
                  <svg viewBox="0 0 300 380" role="img" aria-label="Illustration of a lake at sunset" style={{ filter: effect }}>
                    <defs>
                      <linearGradient id="native-sky" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#3FA6C9" />
                        <stop offset=".6" stopColor="#9FD6C8" />
                        <stop offset="1" stopColor="#F7E4B0" />
                      </linearGradient>
                    </defs>
                    <rect width="300" height="380" fill="url(#native-sky)" />
                    <circle cx="205" cy="150" r="34" fill="#FFF4CF" />
                    <path d="M0 220 L60 160 L110 205 L170 140 L240 210 L300 170 V260 H0Z" fill="#2F6B5E" />
                    <rect y="250" width="300" height="130" fill="#4F9DB3" />
                    <path d="M0 262 H300 M20 290 H140 M170 300 H290 M40 330 H200" stroke="#BDE3EC" strokeWidth="3" opacity=".6" />
                    <path d="M90 300 l40 -8 l40 8 l-6 10 h-68z" fill="#C7623F" />
                  </svg>
                </div>
                {mode === 'prompt' && (
                  <div className="native-prompt-area">
                    <div className="native-suggestions" aria-label="Suggested edits">
                      <button type="button" onClick={() => applyEdit('golden')}>✦ Golden hour</button>
                      <button type="button" onClick={() => applyEdit('moody')}>✦ Moody</button>
                      <button type="button" onClick={() => applyEdit('bw')}>✦ Black &amp; white</button>
                    </div>
                    <div className="native-prompt-input"><span>Describe your edit</span><button type="button" aria-label="Apply golden hour edit" onClick={() => applyEdit('golden')}>↑</button></div>
                  </div>
                )}
                <div className="native-toolrow" aria-label="Editing tools">
                  {[
                    ['enhance', 'Enhance'],
                    ['crop', 'Crop'],
                    ['adjust', 'Adjust'],
                    ['filter', 'Filters'],
                    ['erase', 'Erase'],
                  ].map(([key, label]) => (
                    <button
                      type="button"
                      className={selectedTool === key ? 'is-selected' : ''}
                      aria-pressed={selectedTool === key}
                      key={key}
                      onClick={() => applyEdit(key, key)}
                    >
                      <i aria-hidden="true" />{label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <p className="native-demo-caption">Tap a tool or try a suggestion. Both paths stay open.</p>
          </div>
        </motion.header>

        <motion.section className="native-section" {...reveal(0.2)}>
          <p className="native-kicker">Strategy</p>
          <h2>One image, one job, done well</h2>
          <p className="native-body">
            People editing a single photo shouldn’t have to cross an editor built for whole designs.
            Success meant a completed edit: a good-looking photo, exported. Export rate became the
            measure because finishing one job well is the best first taste of what Express can do.
          </p>
          <blockquote className="native-quote">
            <span>North star</span>
            Help people who aren’t experts get professional-quality results without having to learn professional tools.
          </blockquote>
          <div className="native-decisions">
            <article>
              <h3>Know who it’s for</h3>
              <p>
                Our segment isn’t creative professionals. They’re people who want their photos to look
                good and don’t want to learn a toolbox to get there. Every decision was checked against
                that person.
              </p>
            </article>
            <article>
              <h3>Outcomes over tools</h3>
              <p>
                The editor is built around what someone wants to end up with, not the tools that get them
                there. The everyday tools sit in one row, and the prompt bar later led with ready-made
                outcomes such as “Make it golden hour.”
              </p>
            </article>
            <article>
              <h3>Route intent to the right door</h3>
              <p>
                Someone who opens Express to fix one photo shouldn’t have to wade through an editor built
                for whole designs. Landing them in a focused editor was the first job.
              </p>
            </article>
            <article>
              <h3>A finished job is the first taste of Express</h3>
              <p>
                Success meant a completed edit: a good-looking photo, exported. We chose export rate as
                the measure because finishing one job well is the best flavour of what Express can do.
              </p>
            </article>
          </div>
          <p className="native-body">
            I shaped the strategy and sequencing with product, and protected the focus. The design
            team brought the editor to native, closed gaps found in every build, and designed and
            tested the prompt bar.
          </p>
        </motion.section>

        <motion.section className="native-section" {...reveal(0.3)}>
          <p className="native-kicker">Sequencing</p>
          <h2>Two phases, in the right order</h2>
          <p className="native-body">
            We didn’t jump straight to AI. A prompt bar on a slow, cluttered editor would only add
            a text box to the problem. First make sure the focused editor works; then make outcomes
            conversational.
          </p>
          <div className="native-phases">
            {phases.map(([number, title, text]) => (
              <article key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </motion.section>

        <motion.section className="native-section native-band native-band--one" {...reveal(0.4)}>
          <p className="native-kicker">Phase 1 · Native focused mode</p>
          <h2>Speed was the first feature</h2>
          <p className="native-body">
            Android single-image edits ran through a web focused editor or the full design editor,
            built for multi-element layouts. We brought the focused experience to a native Android
            build on Adobe’s ImageCore engine. Engineering moved from research spikes to production
            in about six weeks; design closed gaps like crop padding, overlay colours, and inconsistent trays.
          </p>
          <div className="native-speed">
            <article><strong>3×</strong><span>faster load time than the web focused editor</span></article>
            <article><strong>4×</strong><span>faster background removal</span></article>
            <article><strong>2×</strong><span>faster export</span></article>
          </div>
          <p className="native-footnote">Stable from day one: 99.8% crash-free users, and most edits finish in about a second.</p>
        </motion.section>

        <motion.section className="native-section" {...reveal(0.5)}>
          <p className="native-kicker">Phase 1 · Experiment</p>
          <h2>Faster, and more finished</h2>
          <p className="native-body">
            A/B test with new Android users, April 28–May 18, 2026. The treatment was the native
            build with no UX changes, isolating the impact of speed and focus.
          </p>
          <div className="native-results">
            <article>
              <strong>+51%</strong>
              <h3>Overall export rate</h3>
              <p>12.85% web → 19.46% native · statistically significant at 95%</p>
            </article>
            <article>
              <strong>+3.7%</strong>
              <h3>Day 2–7 return rate</h3>
              <p>10.8% → 11.2% · directionally positive, significant at 90%, not 95%</p>
            </article>
          </div>
          <div className="native-tool-lifts">
            <h3>Exports rose. So did editing.</h3>
            <p className="native-muted">Tool usage lift, native vs. before (all significant at 95%)</p>
            {tools.map(([name, value], index) => (
              <div className="native-lift" key={name}>
                <span>{name}</span>
                <span className="native-lift-track"><i style={{ width: `${[100, 43, 29, 22, 13, 11, 5][index]}%` }} /></span>
                <b>{value}</b>
              </div>
            ))}
          </div>
          <p className="native-body">
            Exports from the old design-editor path fell about 29%: editing moved to where it
            belonged, while total exports and nearly every tool’s usage rose. The treatment was
            rolled out to everyone.
          </p>
        </motion.section>

        <motion.section className="native-section native-band native-band--two" {...reveal(0.6)}>
          <p className="native-kicker">Phase 2 · Prompt bar in the native editor</p>
          <h2>Tools or prompt: which should lead?</h2>
          <p className="native-body">
            With a fast, focused editor in place, we could ask the bigger question: would people
            rather tap through tools or describe the edit? We designed a manual-first versus
            prompt-first experiment, aligned to Nimbus so the winner could carry into the next-generation app.
          </p>
          <div className="native-decisions">
            <article><h3>Keep the tools in sight</h3><p>Manual tools mattered in user studies and usage data, so they stayed visible. The prompt joined them; it didn’t replace them.</p></article>
            <article><h3>Suggestions to get started</h3><p>Ready-made generative edits helped people past a blank text box. Prompts cached after first load to stay fast.</p></article>
            <article><h3>Preserve work through sign-in</h3><p>The image and manual edits survive whether sign-in happens before choosing a tool or after choosing a prompt.</p></article>
            <article><h3>Draw on familiar patterns</h3><p>Prompt fields grow to a maximum height instead of showing a scrollbar. Processing animations were aligned with Nimbus and built once.</p></article>
          </div>
          <p className="native-footnote">The experiment stayed narrow: one question, manual-first versus prompt-first, without adding unrelated features.</p>
        </motion.section>

        <motion.section className="native-section" {...reveal(0.7)}>
          <p className="native-kicker">Phase 2 · Results</p>
          <h2>Far more people started editing</h2>
          <p className="native-body">
            After reviewing the results in Amplitude, the team raised the prompt bar experiment to
            100% of new users in late June. It has since rolled out fully.
          </p>
          <div className="native-results">
            <article><strong>+93.8%</strong><h3>First-time action rate</h3><p>Nearly twice as many people took their first editing action.</p></article>
            <article><strong>+2.0%</strong><h3>Export rate</h3><p>A further lift on top of Phase 1’s gains.</p></article>
          </div>
          <blockquote className="native-quote native-quote--small">
            The FY26 Imaging review called the prompt bar one of the year’s top Generative AI retention wins, adding about 3,300 retained users per quarter.
          </blockquote>
        </motion.section>

        <motion.section className="native-section native-design-section" {...reveal(0.75)}>
          <h2>The designs, up close</h2>
          <figure className="native-design-feature">
            <div className="native-design-preview">
              <strong>Web vs. native, side by side</strong>
              <span>Demo from the Phase 1 launch email</span>
            </div>
            <figcaption className="native-design-caption">
              <b>Speed</b>
              <span>The same edit on the same device: the native editor loads and finishes long before the web version.</span>
            </figcaption>
          </figure>
          <div className="native-design-grid">
            {[
              ['Native focused editor', 'Screenshot: Express Photo Editor SOT, mobile', 'Focused', 'One image, everyday tools in one row, no design-editor clutter.'],
              ['Prompt bar variants', 'Screenshot: Prompt-based photo editing, “Option C”', 'Options', 'Variants for where the prompt bar, suggestions and tools sit together.'],
              ['Suggestion pills', 'Screenshot: suggestion pills with S2 icons', 'Inspire', 'Ready-made prompts so nobody has to start from a blank box.'],
              ['Logged-out flow', 'Screenshot: logged-out prompt flow', 'Sign-in', 'Keeping the photo and edits safe through sign-up and sign-in.'],
            ].map(([previewTitle, previewDescription, title, text]) => (
              <figure className="native-design-card" key={title}>
                <div className="native-design-preview">
                  <strong>{previewTitle}</strong>
                  <span>{previewDescription}</span>
                </div>
                <figcaption className="native-design-caption">
                  <b>{title}</b>
                  <span>{text}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </motion.section>

        <motion.section className="native-section" {...reveal(0.8)}>
          <p className="native-kicker">Learnings and next steps</p>
          <h2>Keep the foundation reliable</h2>
          <div className="native-learnings">
            {principles.map(([title, text]) => (
              <article key={title}><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
          <ol className="native-timeline">
            {[
              ['Feb–Apr', 'Native build goes from research spike to release in about six weeks'],
              ['Apr 10', 'Native editor released to 2% of new users'],
              ['Apr 28', 'Phase 1 A/B test begins'],
              ['May 28', 'Results: +51% exports; rollout begins'],
              ['May–Jun', 'Prompt bar designed and tested'],
              ['Late Jun', 'Prompt bar reaches 100% of new users'],
            ].map(([date, text]) => (
              <li key={date}><b>{date}</b><span>{text}</span></li>
            ))}
          </ol>
        </motion.section>

        <motion.section className="native-section native-closing" {...reveal(0.9)}>
          <p className="native-kicker">Why it worked</p>
          <h2>One image. One job. One good outcome.</h2>
          <p className="native-body">
            We resisted putting AI on top of an editor that wasn’t ready. Phase 1 proved a fast,
            single-purpose editor changes behaviour on its own. Phase 2 asked one clear question:
            tools or prompt? The answer was both, side by side.
          </p>
          <p className="native-body native-muted">
            A follow-up planner-based prompt experiment did not support full rollout. Timeouts,
            unsupported requests, and errors reduced exports; those reliability issues need fixing
            before it is tested again.
          </p>
        </motion.section>

        <motion.footer className="foot foot--deck" {...reveal(1)}>
          <button className="deck-return" onClick={onBack}>← All work</button>
          <span>© 2026</span>
        </motion.footer>
      </div>
    </motion.div>
  )
}

/* ─── Expressive Text case study ────────────────────────────── */
const ExpressiveTextCase = ({ onBack }) => {
  const reduce = useReducedMotion()
  const [text, setText] = useState('Santorini')
  const [recipe, setRecipe] = useState('editorial')
  const [size, setSize] = useState(100)
  const [opacity, setOpacity] = useState(100)

  const reveal = (delay) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0 : 0.7, ease: EASE, delay: reduce ? 0 : delay },
  })

  const compositionText = text.trim().toUpperCase() || ' '
  const fontSize = (max, width, factor) => Math.max(10, Math.min(max, width / (compositionText.length * factor))) * size / 100
  const recipeDetails = {
    editorial: ['Image-aware', 'Finds the open sky and places the text there, guided by the composition.'],
    behind: ['AI-assisted', 'Segmentation and depth put the text behind the subject, so the photo stays in front.'],
    ground: ['Image-aware and AI-assisted', 'Detects the water surface and anchors the text to it in perspective.'],
  }
  const intents = [
    {
      title: 'Product and commercial',
      intent: 'Promote, sell, announce',
      description: 'High-impact promotional type, bold colour, strong hierarchy; the product stays dominant.',
      recipes: ['Oversized type', 'Badge', 'Behind product', 'Around subject', 'Integrated type', 'Editorial'],
    },
    {
      title: 'Personal and lifestyle',
      intent: 'Express, tell a story, capture a moment',
      description: 'Expressive display type and environmental placement make the text part of the image.',
      recipes: ['Around subject', 'Over image', 'Behind subject', 'Along path', 'Type as graphic', 'Playful type', 'Perspective aligned'],
    },
    {
      title: 'Personal branding and creator',
      intent: 'Introduce, express, connect',
      description: 'Subtle, consistent, repeatable compositions.',
      recipes: ['Watermark', 'Sign', 'Handwritten', 'Over image', 'Around subject', 'Framing'],
    },
  ]
  const leadership = [
    ['I framed the question', 'How might we turn a photo and a text message into a designed composition? Everything else was built to answer it.'],
    ['I named the gap', 'People know how to edit text. They may not know what it can become. The goal shifted from more tools to showing the possibility.'],
    ['I built a system, not a gallery', 'A recipe bundles the design decisions people lack into something a system can choose, adapt, and apply.'],
    ['I set the guardrails for AI', 'AI can make the creative decision inside a design language, while the text stays editable.'],
  ]
  const safeguards = [
    ['The right recipe for the image', 'Recommendations follow image and intent, using a map of 24 image types and traits against 14 recipes.'],
    ['A predictable look', 'AI reads the image. Designed rules render the text, so the same recipe behaves consistently.'],
    ['Guardrails on generation', 'Where AI composes, it must preserve the subject, keep the text readable, and hold the hierarchy.'],
    ['Always refinable', 'Text and design properties stay editable, so a good starting point can always be improved.'],
  ]

  return (
    <motion.div
      className="expressive-case expressive-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduce ? 0 : 0.5, ease: 'linear' }}
    >
      <div className="expressive-inner">
        <motion.header className="expressive-hero" {...reveal(0.1)}>
          <div>
            <p className="expressive-kicker">Adobe Express · Imaging · 2026</p>
            <h1>Expressive text: what a caption can become</h1>
            <p className="expressive-lede">
              People can edit text on a photo. They can’t see what it could become.
              This strategy turns a photo and a short message into a designed composition
              — and shapes the roadmap to make it real.
            </p>
            <div className="expressive-meta">
              <span><b>Role</b> Design manager, Imaging</span>
              <span><b>Focus</b> Strategy and early exploration</span>
              <span><b>Next</b> Full feature deep dive with the design team</span>
            </div>
          </div>

          <div className="expressive-demo">
            <div className="expressive-stage">
              <svg viewBox="0 0 400 300" role="img" aria-label="Interactive text recipes over a coastal scene with a domed building">
                <defs>
                  <linearGradient id="expressive-sky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#7DB6DA" />
                    <stop offset="1" stopColor="#D4E9F4" />
                  </linearGradient>
                  <linearGradient id="expressive-sea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#3A78AC" />
                    <stop offset="1" stopColor="#1B4A78" />
                  </linearGradient>
                </defs>
                <rect width="400" height="150" fill="url(#expressive-sky)" />
                <rect y="150" width="400" height="150" fill="url(#expressive-sea)" />
                <path d="M0 150 H400" stroke="#E8F3F9" strokeOpacity=".6" />
                {recipe === 'behind' && (
                  <text
                    x="200"
                    y="220"
                    textAnchor="middle"
                    fontFamily="Georgia, serif"
                    fontWeight="900"
                    fontSize={fontSize(108, 372, .78)}
                    fill="#fff"
                    opacity={opacity / 100}
                  >{compositionText}</text>
                )}
                <g aria-hidden="true">
                  <rect x="30" y="200" width="165" height="100" fill="#F7F9FB" />
                  <rect x="195" y="232" width="34" height="68" fill="#EDF1F5" />
                  <path d="M65 200 A50 50 0 0 1 165 200 Z" fill="#2B5DB8" />
                  <rect x="110" y="138" width="10" height="14" fill="#F7F9FB" />
                  <rect x="52" y="226" width="14" height="22" rx="7" fill="#3C4A63" fillOpacity=".55" />
                  <rect x="92" y="226" width="14" height="22" rx="7" fill="#3C4A63" fillOpacity=".55" />
                  <rect x="132" y="226" width="14" height="22" rx="7" fill="#3C4A63" fillOpacity=".55" />
                </g>
                {recipe === 'editorial' && (
                  <g fill="#14233A" opacity={opacity / 100}>
                    <text
                      x="24"
                      y="84"
                      fontFamily="Georgia, serif"
                      fontWeight="700"
                      fontSize={fontSize(56, 340, .8)}
                      letterSpacing="1.5"
                    >{compositionText}</text>
                    <rect x="24" y="98" width="56" height="2.5" />
                  </g>
                )}
                {recipe === 'ground' && (
                  <text
                    x="305"
                    y="268"
                    textAnchor="middle"
                    transform="translate(305 268) scale(1 .42) skewX(-28) translate(-305 -268)"
                    fontFamily="Georgia, serif"
                    fontWeight="700"
                    fontSize={fontSize(40, 170, .8)}
                    letterSpacing="1"
                    fill="#fff"
                    opacity={(opacity / 100) * .8}
                  >{compositionText}</text>
                )}
              </svg>
            </div>
            <div className="expressive-controls">
              <label className="expressive-text-input">
                <span>Your text</span>
                <input
                  type="text"
                  value={text}
                  maxLength={14}
                  autoComplete="off"
                  spellCheck="false"
                  onChange={(event) => setText(event.target.value)}
                />
              </label>
              <div className="expressive-recipes" role="group" aria-label="Composition recipe">
                {[
                  ['editorial', 'Editorial'],
                  ['behind', 'Behind subject'],
                  ['ground', 'Ground'],
                ].map(([key, label]) => (
                  <button
                    type="button"
                    key={key}
                    aria-pressed={recipe === key}
                    onClick={() => setRecipe(key)}
                  >{label}</button>
                ))}
              </div>
              <div className="expressive-sliders">
                <label>Size <span>{size}%</span><input type="range" min="60" max="130" value={size} onChange={(event) => setSize(Number(event.target.value))} /></label>
                <label>Opacity <span>{opacity}%</span><input type="range" min="30" max="100" value={opacity} onChange={(event) => setOpacity(Number(event.target.value))} /></label>
              </div>
              <p className="expressive-readout" aria-live="polite">
                <b>{recipeDetails[recipe][0]}.</b> {recipeDetails[recipe][1]}
              </p>
            </div>
          </div>
        </motion.header>

        <motion.section className="expressive-section" {...reveal(0.2)}>
          <p className="expressive-kicker">The strategy</p>
          <h2>From text tools to showing what text can become</h2>
          <p className="expressive-body">
            I led the strategy and early exploration. The design team has since started a deep
            dive on a full feature.
          </p>
          <blockquote className="expressive-quote">
            <span>Strategy in one line</span>
            People can edit text. Show them what it can become.
          </blockquote>
          <p className="expressive-body expressive-muted">
            North star: help people who aren’t experts get professional-quality results without
            having to learn professional tools.
          </p>
        </motion.section>

        <motion.section className="expressive-section" {...reveal(0.3)}>
          <p className="expressive-kicker">Leadership</p>
          <h2>How I led this</h2>
          <div className="expressive-card-grid">
            {leadership.map(([title, body]) => (
              <article key={title}><h3>{title}</h3><p>{body}</p></article>
            ))}
          </div>
        </motion.section>

        <motion.section className="expressive-section" {...reveal(0.4)}>
          <p className="expressive-kicker">Audience</p>
          <h2>Intent decides what “good” looks like</h2>
          <p className="expressive-body">
            Images and goals create different expectations for a good text composition.
            We grouped those expectations by intent.
          </p>
          <div className="expressive-intents">
            {intents.map((segment) => (
              <article key={segment.title}>
                <h3>{segment.title}</h3>
                <p className="expressive-intent">{segment.intent}</p>
                <p>{segment.description}</p>
                <ul>
                  {segment.recipes.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </motion.section>

        <motion.section className="expressive-section" {...reveal(0.5)}>
          <p className="expressive-kicker">The skill gap</p>
          <h2>Recipes take on the design judgement</h2>
          <p className="expressive-body">
            People arrive with a photo and know what to write. What they lack is the design
            judgement in between. Each recipe handles a decision so they don’t have to.
          </p>
          <ol className="expressive-flow">
            <li><b>Photo</b><span>I bring the image</span></li>
            <li><b>Text</b><span>I know what to write</span></li>
            <li className="is-gap"><b>Composition and styling</b><span>I have to figure it out</span></li>
            <li><b>Edit</b><span>I refine it</span></li>
          </ol>
          <div className="expressive-decisions">
            <article><b>Where should text go?</b><span>Placement: find open space, subject, surface, and depth.</span></article>
            <article><b>How should text interact with the image?</b><span>Composition: behind the subject, along a contour, on the ground, or as a caption.</span></article>
            <article><b>What combination works?</b><span>Typographic taste: bundle type, scale, colour, hierarchy, and treatment.</span></article>
          </div>
        </motion.section>

        <motion.section className="expressive-section expressive-ladder" {...reveal(0.6)}>
          <p className="expressive-kicker">Recipe intelligence</p>
          <h2>One ladder, four steps of intelligence</h2>
          <div className="expressive-ladder-grid">
            {[
              ['01', 'Generic', 'Fixed, predefined treatments.'],
              ['02', 'Image-aware', 'Adapts to composition and negative space.'],
              ['03', 'Intelligent', 'AI decides how text meets the image.'],
              ['04', 'Bespoke', 'Generated from guardrails, intent, and the image.'],
            ].map(([number, title, body]) => (
              <article key={number}><span>{number}</span><h3>{title}</h3><p>{body}</p></article>
            ))}
          </div>
        </motion.section>

        <motion.section className="expressive-section" {...reveal(0.7)}>
          <p className="expressive-kicker">Good results, reliably</p>
          <h2>A system, not a lucky try</h2>
          <p className="expressive-body">
            AI can propose the creative decision. A consistent design language and editable
            output make the result dependable and refinable.
          </p>
          <div className="expressive-card-grid">
            {safeguards.map(([title, body]) => (
              <article key={title}><h3>{title}</h3><p>{body}</p></article>
            ))}
          </div>
        </motion.section>

        <motion.section className="expressive-section expressive-roadmap" {...reveal(0.8)}>
          <p className="expressive-kicker">The roadmap</p>
          <h2>How the strategy shaped what comes next</h2>
          <p className="expressive-body">
            The intelligence ladder gave the roadmap its order. The open questions gave it its first decisions.
          </p>
          <div className="expressive-roadmap-grid">
            <article><h3>Climb the ladder in order</h3><p>Start with recipes that need the least image understanding, then add image-aware and AI-assisted ones. Generated compositions are the long bet.</p></article>
            <article><h3>Go deep on one full feature</h3><p>The design team is taking the strategy into a deep dive before widening scope.</p></article>
            <article><h3>Editable by default</h3><p>All 14 recipes keep text editable. The roadmap treats editability as the default.</p></article>
          </div>
          <p className="expressive-open"><b>Still open:</b> how expressive text behaves across surfaces.</p>
        </motion.section>

        <motion.section className="expressive-section expressive-closing" {...reveal(0.9)}>
          <p className="expressive-kicker">Key takeaways</p>
          <h2>Name the gap. Give the system a vocabulary. Hand over with guardrails.</h2>
          <div className="expressive-takeaways">
            <p>What people couldn’t see mattered more than what they couldn’t do.</p>
            <p>The recipe gave design, product, and AI one word to build on.</p>
            <p>Strategy earns its keep when the next team can go further than I would have.</p>
          </div>
        </motion.section>

        <motion.footer className="foot foot--deck" {...reveal(1)}>
          <button className="deck-return" onClick={onBack}>← All work</button>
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
  const [hasScrolled, setHasScrolled] = useState(false)
  const [focus, setFocus] = useState(false)
  const [error, setError] = useState(false)
  const [value, setValue] = useState('')
  const siteRef = useRef(null)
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
    siteRef.current?.scrollTo(0, 0)
    setHasScrolled(false)
  }

  const goHome = () => {
    setView('home')
    siteRef.current?.scrollTo(0, 0)
    setHasScrolled(false)
  }

  return (
    <div
      className="site"
      ref={siteRef}
      onScroll={(event) => setHasScrolled(event.currentTarget.scrollTop > 24)}
    >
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
                  I’m a Design Manager at Adobe. I lead the design team behind image editing in Adobe Express
                </motion.p>

                <p className="statement">
                  <StatementLine delay={1.65} reduce={reduce}>My work sits where product strategy,</StatementLine>
                  <StatementLine delay={1.78} reduce={reduce}>craft and team health meet.</StatementLine>
                </p>
              </section>

              <motion.section
                className="zone-access"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: reduce ? 0 : 0.8, ease: 'linear', delay: reduce ? 0 : 2.05 }}
              >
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

            <motion.section
              id="landing-lead"
              className="landing-lead"
              aria-labelledby="landing-lead-heading"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: reduce ? 0 : 0.65, ease: EASE }}
            >
              <h2 id="landing-lead-heading">How I lead</h2>
              <p className="landing-lead-intro">Four habits define how I lead.</p>
              <div className="landing-ways">
                <article className="landing-way">
                  <h3>I give ambiguity a direction.</h3>
                  <p>I turn open-ended opportunities into clear points of view, through competitive audits, vision work, and an imaging charter that gives the team a shared answer to “what are we building toward, and what are we not?”</p>
                </article>
                <article className="landing-way">
                  <h3>I keep the quality bar visible.</h3>
                  <p>I stay hands-on with strategy and prototyping, so my feedback comes from the work itself, not from opinion.</p>
                </article>
                <article className="landing-way">
                  <h3>I build teams through experience, not mandate.</h3>
                  <p>I would rather co-create than hand off, and I would rather design a moment that helps a team see a pattern than issue a directive about it. I hire carefully, give feedback that is specific and kind, and build the conditions in which designers grow.</p>
                </article>
                <article className="landing-way">
                  <h3>I treat the system as part of the design.</h3>
                  <p>I work closely with product and engineering, and I fix process friction as readily as design problems, because good design needs a healthy system around it.</p>
                </article>
              </div>
            </motion.section>

            <footer className="foot">
              <button className="foot-resume" onClick={goToResume}>Resume</button>
              <span>© 2026</span>
            </footer>
          </div>

          {view === 'home' && (
            <a
              className={`scroll-cue${hasScrolled || entered ? ' scroll-cue--hidden' : ''}`}
              href="#landing-lead"
              aria-hidden={hasScrolled || entered}
              tabIndex={hasScrolled || entered ? -1 : 0}
            >
              <span>Scroll</span>
              <span className="scroll-cue-arrow" aria-hidden="true">↓</span>
            </a>
          )}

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
            ) : openCase === 'crop-v2' ? (
              <CropV2Case onBack={() => setOpenCase(null)} />
            ) : openCase === 'native-image-editor' ? (
              <NativeImageEditorCase onBack={() => setOpenCase(null)} />
            ) : openCase === 'expressive-text' ? (
              <ExpressiveTextCase onBack={() => setOpenCase(null)} />
            ) : openCase === 'expressive-text' ? (
              <ExpressiveTextCase onBack={() => setOpenCase(null)} />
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