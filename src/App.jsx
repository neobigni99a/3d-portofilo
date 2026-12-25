import { useEffect, useRef, useState, Suspense, lazy } from 'react'
import { motion, useScroll, useTransform, useSpring, useInView, useMotionValue } from 'framer-motion'

const Scene = lazy(() => import('./components/Scene.jsx'))

const PROJECTS = [
  { id: '01', name: 'Aether Studio', category: 'Brand / Web', description: 'A digital identity for a future-facing architecture practice. Motion, typography, and space in conversation.', color: '#d7ff6a', year: '2025', tags: ['React', 'WebGL', 'Art Direction'] },
  { id: '02', name: 'Nocturne', category: 'Product / App', description: 'A mood-driven music experience that adapts its interface to the sound it plays. Immersive and personal.', color: '#9ef0ff', year: '2025', tags: ['UI/UX', 'Mobile', 'Prototype'] },
  { id: '03', name: 'Kinetic Lab', category: 'Creative Dev', description: 'An interactive playground exploring physics, gesture, and generative form on the web.', color: '#ffb86b', year: '2024', tags: ['Three.js', 'Interaction', 'R&D'] },
  { id: '04', name: 'Monograph', category: 'Editorial / Web', description: 'A long-form reading experience for a culture magazine, built around pace, rhythm, and clarity.', color: '#d4b8ff', year: '2024', tags: ['Next.js', 'Typography', 'CMS'] },
]

const SERVICES = [
  { icon: '◈', title: 'Creative Development', text: 'Bringing ideas to life with code that feels alive — performant, expressive, and built to last.' },
  { icon: '◎', title: 'Interactive Design', text: 'Interfaces that invite touch, curiosity, and delight. Every detail considered, every motion meaningful.' },
  { icon: '⬡', title: '3D & WebGL', text: 'Immersive three-dimensional experiences that run smoothly in the browser and tell a story.' },
  { icon: '✦', title: 'Art Direction', text: 'A clear visual voice for brands that want to be felt, not just seen. Bold, refined, memorable.' },
]

const PROCESS = [
  { num: '01', title: 'Discover', text: 'We dig into the why — your goals, your audience, the feeling you want to leave behind.' },
  { num: '02', title: 'Shape', text: 'Ideas take form through direction, prototypes, and a visual language that fits like a glove.' },
  { num: '03', title: 'Build', text: 'Craft meets code. I build with care, obsessing over motion, detail, and performance.' },
  { num: '04', title: 'Launch', text: "We ship something you're proud of — and make sure it lands with impact." },
]

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  return reduced
}

function Magnetic({ children, className, as = 'button', strength = 0.2, href, onClick, type, 'aria-label': ariaLabel }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.2 })
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.2 })
  const Tag = as
  const handleMove = (e) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const handleLeave = () => { x.set(0); y.set(0) }
  return (
    <motion.div style={{ x: sx, y: sy, display: 'inline-block' }} className="magnetic-wrap">
      <Tag ref={ref} className={className} href={href} onClick={onClick} type={type} aria-label={ariaLabel} onMouseMove={handleMove} onMouseLeave={handleLeave}>
        {children}
      </Tag>
    </motion.div>
  )
}

function Reveal({ children, delay = 0, y = 28, className }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  return (
    <motion.div ref={ref} className={className}
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y, filter: 'blur(6px)' }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay }}>
      {children}
    </motion.div>
  )
}

function SectionLabel({ index, label }) {
  return (
    <div className="section-label">
      <span className="section-label-index">{index}</span>
      <span className="section-label-line" aria-hidden="true" />
      <span className="section-label-text">{label}</span>
    </div>
  )
}
function ProjectArt({ color, index, hovered }) {
  const shapes = [
    <g key="a">
      <circle cx="200" cy="160" r="90" fill="none" stroke={color} strokeWidth="1" opacity="0.6" />
      <circle cx="200" cy="160" r="130" fill="none" stroke={color} strokeWidth="0.5" opacity="0.25" />
      <circle cx="260" cy="120" r="55" fill={color} opacity="0.08" />
      <line x1="70" y1="260" x2="330" y2="60" stroke={color} strokeWidth="0.5" opacity="0.35" />
      <circle cx="200" cy="160" r="5" fill={color} />
      <rect x="250" y="200" width="70" height="70" rx="2" fill="none" stroke={color} strokeWidth="0.75" opacity="0.4" transform="rotate(15 285 235)" />
    </g>,
    <g key="b">
      <path d="M80 240 Q 140 80 200 160 T 320 100" fill="none" stroke={color} strokeWidth="1.5" opacity="0.7" />
      <path d="M80 260 Q 140 120 200 190 T 320 140" fill="none" stroke={color} strokeWidth="0.75" opacity="0.3" />
      <circle cx="200" cy="160" r="100" fill="none" stroke={color} strokeWidth="0.5" opacity="0.2" />
      <circle cx="200" cy="160" r="3" fill={color} />
      <circle cx="320" cy="100" r="6" fill={color} opacity="0.8" />
      <circle cx="120" cy="190" r="40" fill={color} opacity="0.05" />
    </g>,
    <g key="c">
      {[0,1,2,3,4,5].map(i => (
        <polygon key={i} points="200,70 270,200 130,200" fill="none" stroke={color} strokeWidth="0.75" opacity={0.5 - i * 0.07} transform={`rotate(${i * 15} 200 160) scale(${1 - i * 0.08})`} style={{transformOrigin: '200px 160px'}} />
      ))}
      <circle cx="200" cy="160" r="4" fill={color} />
      <line x1="60" y1="160" x2="340" y2="160" stroke={color} strokeWidth="0.5" opacity="0.2" />
    </g>,
    <g key="d">
      {[0,1,2,3,4,5,6,7].map(i => (
        <line key={i} x1={90 + i * 30} y1="80" x2={90 + i * 30} y2="240" stroke={color} strokeWidth={i === 3 ? 1.5 : 0.5} opacity={i === 3 ? 0.7 : 0.2} />
      ))}
      <line x1="70" y1="160" x2="330" y2="160" stroke={color} strokeWidth="0.5" opacity="0.3" />
      <circle cx="180" cy="160" r="50" fill="none" stroke={color} strokeWidth="1" opacity="0.5" />
      <circle cx="180" cy="160" r="4" fill={color} />
    </g>,
  ]
  return (
    <svg viewBox="0 0 400 320" className="project-svg" aria-hidden="true">
      <defs>
        <radialGradient id={`pg-${index}`} cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
        <filter id={`glow-${index}`}>
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <rect width="400" height="320" fill={`url(#pg-${index})`} />
      <g style={{ transform: hovered ? 'scale(1.04) rotate(1.5deg)' : 'scale(1) rotate(0deg)', transformOrigin: '200px 160px', transition: 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)' }}>
        <g filter={`url(#glow-${index})`}>{shapes[index]}</g>
      </g>
      <g opacity="0.07" stroke="#f4f1ec" strokeWidth="0.5">
        {[0,1,2,3,4].map(i => <line key={`h${i}`} x1="0" y1={i*80} x2="400" y2={i*80} />)}
        {[0,1,2,3,4,5].map(i => <line key={`v${i}`} x1={i*80} y1="0" x2={i*80} y2="320" />)}
      </g>
    </svg>
  )
}

function ProjectCard({ project, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const [hovered, setHovered] = useState(false)
  const scrollToContact = (e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
  return (
    <motion.article ref={ref} className="project-card"
      initial={{ opacity: 0, y: 34 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: index * 0.08 }}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)} onBlur={() => setHovered(false)}>
      <a className="project-link" href="#contact" onClick={scrollToContact} aria-label={`Open ${project.name} project inquiry`}>
        <div className="project-visual">
          <div className="project-visual-inner">
            <div className="project-art"><ProjectArt color={project.color} index={index} hovered={hovered} /></div>
            <div className="project-visual-top">
              <span className="project-id">{project.id}</span>
              <span className="project-year">{project.year}</span>
            </div>
            <div className={`project-hover-cta ${hovered ? 'visible' : ''}`}>
              <span className="project-hover-pill">
                <span>Discuss this project</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" stroke="currentColor" strokeWidth="1.5"/></svg>
              </span>
            </div>
          </div>
        </div>
        <div className="project-meta">
          <div className="project-meta-top">
            <p className="project-category">{project.category}</p>
            <span className="project-arrow" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M7 17 17 7M7 7h10v10" stroke="currentColor" strokeWidth="1.4"/></svg>
            </span>
          </div>
          <h3 className="project-name">{project.name}</h3>
          <p className="project-desc">{project.description}</p>
          <div className="project-tags">{project.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
        </div>
      </a>
    </motion.article>
  )
}

function Marquee() {
  const items = ['CREATIVE DEVELOPMENT', 'INTERACTIVE DESIGN', 'WEBGL EXPERIENCES', 'ART DIRECTION', 'DIGITAL CRAFT']
  const row = [...items, ...items]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((item, i) => (
          <span key={i} className="marquee-item"><span className="marquee-star">✦</span>{item}</span>
        ))}
      </div>
    </div>
  )
}

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [time, setTime] = useState('')
  const [activeSection, setActiveSection] = useState('')
  const pointer = useRef({ x: 0, y: 0 })
  const heroRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()
  const [cursorVisible, setCursorVisible] = useState(false)
  const cursorX = useMotionValue(-999)
  const cursorY = useMotionValue(-999)
  const cursorXS = useSpring(cursorX, { stiffness: 180, damping: 28, mass: 0.35 })
  const cursorYS = useSpring(cursorY, { stiffness: 180, damping: 28, mass: 0.35 })

  const { scrollYProgress: pageProgress } = useScroll()
  const pageScaleX = useSpring(pageProgress, { stiffness: 160, damping: 30, mass: 0.2 })

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0])
  const orbY = useTransform(scrollYProgress, [0, 1], [0, -50])
  const orbScale = useTransform(scrollYProgress, [0, 0.85], [1, 0.92])
  const smoothHeroY = useSpring(heroY, { stiffness: 90, damping: 28, mass: 0.4 })
  const smoothOrbY = useSpring(orbY, { stiffness: 90, damping: 28, mass: 0.4 })
  const smoothOrbScale = useSpring(orbScale, { stiffness: 90, damping: 28, mass: 0.4 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const tick = () => {
      const d = new Date()
      setTime(d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'UTC', hour12: false }) + ' UTC')
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      if (!cursorVisible) setCursorVisible(true)
    }
    const onLeave = () => setCursorVisible(false)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
    }
  }, [cursorVisible, cursorX, cursorY])

  useEffect(() => {
    const ids = ['work', 'about', 'services', 'process', 'contact']
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActiveSection(entry.target.id) })
    }, { rootMargin: '-25% 0px -55% 0px', threshold: 0 })
    sections.forEach((s) => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)
  const scrollTo = (id) => (e) => {
    e.preventDefault()
    closeMenu()
    const el = document.getElementById(id)
    if (el) {
      const navH = 80
      const top = el.getBoundingClientRect().top + window.scrollY - navH
      window.scrollTo({ top: Math.max(top, 0), behavior: reducedMotion ? 'auto' : 'smooth' })
    }
  }

  const navItems = [
    { id: 'work', label: 'Work' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'process', label: 'Process' },
  ]

  return (
    <div className="page">
      <div className="ambient" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <motion.div className={`cursor-glow ${cursorVisible ? 'visible' : ''}`} style={{ x: cursorXS, y: cursorYS }} aria-hidden="true" />
      <div className="scroll-progress" aria-hidden="true"><motion.div className="scroll-progress-bar" style={{ scaleX: pageScaleX }} /></div>
      <a className="skip-link" href="#work" onClick={scrollTo('work')}>Skip to content</a>

      <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <a className="brand" href="#top" onClick={scrollTo('top')} aria-label="Aria Nova home">
          <span className="brand-mark" />
          <span className="brand-name">aria<span className="brand-dot">.</span>nova</span>
        </a>
        <div className="nav-right">
          <nav className="nav-links" aria-label="Primary">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`} onClick={scrollTo(item.id)} className={activeSection === item.id ? 'active' : ''} aria-current={activeSection === item.id ? 'true' : undefined}>
                {item.label}
              </a>
            ))}
          </nav>
          <Magnetic className="nav-cta" as="a" href="#contact" onClick={scrollTo('contact')} strength={0.18}>
            <span>Let's talk</span>
          </Magnetic>
          <button className={`menu-toggle ${menuOpen ? 'open' : ''}`} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(v => !v)}>
            <span /><span /><span />
          </button>
        </div>
      </header>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`} id="mobile-menu" aria-hidden={!menuOpen}>
        {navItems.map((item) => (
          <a key={item.id} href={`#${item.id}`} onClick={scrollTo(item.id)} tabIndex={menuOpen ? 0 : -1} className={activeSection === item.id ? 'active' : ''}>{item.label}</a>
        ))}
        <a href="#contact" onClick={scrollTo('contact')} className="mobile-menu-cta" tabIndex={menuOpen ? 0 : -1}>Let's talk <span aria-hidden="true">↗</span></a>
      </div>

      <main>
        <section className="hero" id="top" ref={heroRef}>
          <div className="hero-inner">
            <motion.div className="hero-copy" style={reducedMotion ? undefined : { y: smoothHeroY, opacity: heroOpacity }}>
              <motion.p className="eyebrow" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}>
                <span className="eyebrow-line" aria-hidden="true" />
                Creative Developer & Designer
              </motion.p>
              <h1 className="hero-title-wrap" aria-label="Digital experiences that feel alive.">
                <span className="hero-title-mask">
                  <motion.span className="hero-title" initial={{ y: '115%' }} animate={{ y: 0 }} transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}>Digital</motion.span>
                </span>
                <span className="hero-title-mask">
                  <motion.span className="hero-title hero-title-outline" initial={{ y: '115%' }} animate={{ y: 0 }} transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1], delay: 0.26 }}>experiences</motion.span>
                </span>
                <span className="hero-title-mask">
                  <motion.span className="hero-title hero-title-serif" initial={{ y: '115%' }} animate={{ y: 0 }} transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1], delay: 0.37 }}>that <span className="hero-title-accent">feel alive.</span></motion.span>
                </span>
              </h1>
              <motion.p className="hero-lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.65 }}>
                I'm Aria Nova — I craft immersive web experiences where thoughtful design meets playful, modern code. <span className="hero-lead-dim">Built to be felt, not just seen.</span>
              </motion.p>
              <motion.div className="hero-actions" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.78 }}>
                <Magnetic className="btn-primary" as="a" href="#work" onClick={scrollTo('work')} strength={0.16}>
                  <span>See the work</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5"/></svg>
                </Magnetic>
                <a className="btn-ghost" href="#contact" onClick={scrollTo('contact')}>
                  <span className="btn-ghost-dot" aria-hidden="true" />
                  <span className="btn-ghost-text">Available for new projects</span>
                </a>
              </motion.div>
              <motion.div className="hero-meta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.0 }}>
                <span className="hero-meta-item">Awwwards-minded</span>
                <span className="hero-meta-dot" aria-hidden="true" />
                <span className="hero-meta-item">Design + Code</span>
                <span className="hero-meta-dot" aria-hidden="true" />
                <span className="hero-meta-item">2025 Portfolio</span>
              </motion.div>
            </motion.div>

            <motion.div className="hero-scene-wrap" style={reducedMotion ? undefined : { y: smoothOrbY, scale: smoothOrbScale }}>
              <motion.div className="hero-scene" initial={{ opacity: 0, scale: 0.94, filter: 'blur(10px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}>
                <div className="hero-scene-glow" aria-hidden="true" />
                <Suspense fallback={<div className="scene-fallback"><div className="scene-fallback-orb" /></div>}>
                  <Scene pointer={pointer} reduced={reducedMotion} />
                </Suspense>
                <div className="scene-badge scene-badge-a">
                  <span className="badge-pulse" aria-hidden="true" />
                  <span>Interactive / 3D</span>
                </div>
                <div className="scene-badge scene-badge-b">
                  <span className="badge-mono">follows your cursor</span>
                </div>
                <div className="scene-caption">
                  <span className="scene-caption-line" aria-hidden="true" />
                  <span>Drag your cursor. Feel the depth.</span>
                </div>
              </motion.div>
            </motion.div>
          </div>

          <motion.div className="hero-foot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.0 }}>
            <div className="hero-foot-left">
              <span className="hero-foot-label">Based in</span>
              <span className="hero-foot-value">Tehran / Worldwide</span>
            </div>
            <div className="hero-foot-center">
              <button className="scroll-hint" onClick={scrollTo('work')} aria-label="Scroll to selected work">
                <span className="scroll-hint-line" aria-hidden="true" />
                <span className="scroll-hint-text">Scroll to explore</span>
              </button>
            </div>
            <div className="hero-foot-right">
              <span className="hero-foot-label">Local time</span>
              <span className="hero-foot-value hero-foot-mono" aria-live="off">{time || '—'}</span>
            </div>
          </motion.div>
        </section>

        <Marquee />

        <section className="section-statement">
          <div className="section-inner">
            <Reveal>
              <p className="statement-text">
                I don't just build websites — I build <span className="statement-accent">moments</span> people remember.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="statement-meta">
                <span className="statement-meta-line" aria-hidden="true" />
                <span className="statement-meta-text">A portfolio of craft, code & curiosity</span>
              </div>
            </Reveal>
          </div>
        </section>
        {/* WORK */}
        <section className="section section-work" id="work" aria-labelledby="work-title">
          <div className="section-inner">
            <div className="section-head">
              <Reveal><SectionLabel index="01" label="Selected work" /></Reveal>
              <Reveal delay={0.08}>
                <h2 className="section-title" id="work-title">Projects built with <span className="text-accent">care</span> &amp; curiosity.</h2>
              </Reveal>
              <Reveal delay={0.14}>
                <p className="section-lead">A small collection of things I've designed and built — each one a chance to make the web feel a little more human.</p>
              </Reveal>
            </div>
            <div className="projects-grid">
              {PROJECTS.map((p, i) => (<ProjectCard key={p.id} project={p} index={i} />))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section section-about" id="about" aria-labelledby="about-title">
          <div className="section-inner about-layout">
            <div className="about-visual">
              <Reveal>
                <div className="about-portrait">
                  <div className="about-portrait-inner">
                    <svg viewBox="0 0 500 620" className="portrait-svg" role="img" aria-label="Abstract portrait illustration representing Aria Nova">
                      <defs>
                        <linearGradient id="portraitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#d7ff6a" stopOpacity="0.25" />
                          <stop offset="50%" stopColor="#9ef0ff" stopOpacity="0.08" />
                          <stop offset="100%" stopColor="#ffb86b" stopOpacity="0.2" />
                        </linearGradient>
                        <pattern id="portraitGrid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f4f1ec" strokeWidth="0.4" opacity="0.12"/>
                        </pattern>
                        <radialGradient id="portraitGlow" cx="50%" cy="40%" r="50%">
                          <stop offset="0%" stopColor="#d7ff6a" stopOpacity="0.35" />
                          <stop offset="100%" stopColor="#d7ff6a" stopOpacity="0" />
                        </radialGradient>
                      </defs>
                      <rect width="500" height="620" fill="#141416" />
                      <rect width="500" height="620" fill="url(#portraitGrad)" />
                      <rect width="500" height="620" fill="url(#portraitGrid)" />
                      <ellipse cx="250" cy="260" rx="180" ry="200" fill="url(#portraitGlow)" />
                      <g transform="translate(250 290)">
                        <circle cx="0" cy="0" r="130" fill="none" stroke="#d7ff6a" strokeWidth="0.75" opacity="0.5" />
                        <circle cx="0" cy="0" r="90" fill="none" stroke="#f4f1ec" strokeWidth="0.5" opacity="0.2" />
                        <ellipse cx="0" cy="-10" rx="70" ry="90" fill="none" stroke="#f4f1ec" strokeWidth="0.75" opacity="0.35" />
                        <path d="M-55 10 Q -30 -10 0 5 Q 30 -10 55 10" fill="none" stroke="#d7ff6a" strokeWidth="1.5" opacity="0.7" />
                        <circle cx="-28" cy="-25" r="4" fill="#f4f1ec" opacity="0.8" />
                        <circle cx="28" cy="-25" r="4" fill="#f4f1ec" opacity="0.8" />
                        <path d="M-20 55 Q 0 70 20 55" fill="none" stroke="#f4f1ec" strokeWidth="1" opacity="0.4" />
                        <line x1="-130" y1="0" x2="130" y2="0" stroke="#9ef0ff" strokeWidth="0.5" opacity="0.3" />
                        <line x1="0" y1="-160" x2="0" y2="170" stroke="#9ef0ff" strokeWidth="0.5" opacity="0.2" />
                        <ellipse cx="0" cy="0" rx="165" ry="50" fill="none" stroke="#9ef0ff" strokeWidth="0.75" opacity="0.35" transform="rotate(-15)" />
                        <ellipse cx="0" cy="0" rx="165" ry="50" fill="none" stroke="#ffb86b" strokeWidth="0.5" opacity="0.25" transform="rotate(25)" />
                        <circle cx="150" cy="-40" r="5" fill="#d7ff6a" />
                        <circle cx="-155" cy="30" r="3" fill="#9ef0ff" />
                        <circle cx="80" cy="120" r="3" fill="#ffb86b" />
                      </g>
                      <text x="32" y="580" fontFamily="'DM Mono', monospace" fontSize="11" fill="#a8a49d" letterSpacing="3">ARIA NOVA / 2025</text>
                      <text x="468" y="580" fontFamily="'DM Mono', monospace" fontSize="11" fill="#d7ff6a" textAnchor="end" letterSpacing="2">● AVAILABLE</text>
                    </svg>
                  </div>
                  <div className="about-portrait-tag">
                    <span>Designer</span><span className="tag-sep">/</span><span>Developer</span>
                  </div>
                </div>
              </Reveal>
            </div>
            <div className="about-copy">
              <Reveal><SectionLabel index="02" label="About" /></Reveal>
              <Reveal delay={0.08}><h2 className="section-title" id="about-title">I believe the web should <span className="text-accent">feel like something.</span></h2></Reveal>
              <Reveal delay={0.14}><p className="about-text">I'm Aria, an independent creative developer with a soft spot for beautiful interfaces and the code that brings them to life. I work at the intersection of design and engineering, building digital experiences that are as thoughtful as they are expressive.</p></Reveal>
              <Reveal delay={0.2}><p className="about-text">My approach is simple: sweat the details, respect the craft, and make things people actually enjoy using. Whether it's a brand site, an interactive experiment, or a product interface — I care about how it moves, how it reads, and how it makes you feel.</p></Reveal>
              <Reveal delay={0.26}>
                <div className="about-stats">
                  <div className="stat"><span className="stat-num">5<span className="stat-plus">+</span></span><span className="stat-label">Years of craft</span></div>
                  <div className="stat"><span className="stat-num">30<span className="stat-plus">+</span></span><span className="stat-label">Projects shipped</span></div>
                  <div className="stat"><span className="stat-num">∞</span><span className="stat-label">Curiosity</span></div>
                </div>
              </Reveal>
              <Reveal delay={0.32}>
                <div className="about-signature">
                  <svg viewBox="0 0 220 60" width="180" height="50" aria-label="Signature of Aria Nova" className="signature-svg">
                    <path d="M10 40 Q 25 10 45 30 T 80 28 Q 95 26 100 38 Q 105 50 120 30 Q 135 10 150 28 Q 165 46 180 30 L 210 25" fill="none" stroke="#d7ff6a" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M130 45 Q 160 42 195 44" fill="none" stroke="#d7ff6a" strokeWidth="1.5" strokeLinecap="round" opacity="0.6"/>
                  </svg>
                  <span className="signature-label">Aria Nova</span>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="section section-services" id="services" aria-labelledby="services-title">
          <div className="section-inner">
            <div className="section-head section-head-row">
              <div>
                <Reveal><SectionLabel index="03" label="What I do" /></Reveal>
                <Reveal delay={0.08}><h2 className="section-title" id="services-title">Skills shaped by <span className="text-accent">obsession.</span></h2></Reveal>
              </div>
              <Reveal delay={0.14}><p className="section-lead section-lead-right">A blend of design sensitivity and technical depth, tuned for the modern web.</p></Reveal>
            </div>
            <div className="services-grid">
              {SERVICES.map((s, i) => (
                <Reveal key={s.title} delay={i * 0.07}>
                  <div className="service-card">
                    <div className="service-top">
                      <span className="service-icon" aria-hidden="true">{s.icon}</span>
                      <span className="service-num">0{i + 1}</span>
                    </div>
                    <h3 className="service-title">{s.title}</h3>
                    <p className="service-text">{s.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="section section-process" id="process" aria-labelledby="process-title">
          <div className="section-inner">
            <div className="section-head section-head-row">
              <div>
                <Reveal><SectionLabel index="04" label="The process" /></Reveal>
                <Reveal delay={0.08}><h2 className="section-title" id="process-title">From spark to <span className="text-accent">shipped.</span></h2></Reveal>
              </div>
              <Reveal delay={0.14}><p className="section-lead section-lead-right">A simple, collaborative way of working that keeps things clear and moving.</p></Reveal>
            </div>
            <div className="process-list">
              {PROCESS.map((p, i) => (
                <Reveal key={p.num} delay={i * 0.08}>
                  <div className="process-item">
                    <div className="process-num">{p.num}</div>
                    <div className="process-body">
                      <h3 className="process-title">{p.title}</h3>
                      <p className="process-text">{p.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="section section-contact" id="contact" aria-labelledby="contact-title">
          <div className="section-inner contact-inner">
            <Reveal><SectionLabel index="05" label="Get in touch" /></Reveal>
            <Reveal delay={0.08}><p className="contact-overline">Got an idea?</p></Reveal>
            <Reveal delay={0.14}>
              <h2 className="contact-title" id="contact-title">
                Let's make something
                <span className="contact-title-line"><span className="text-accent">unforgettable.</span></span>
              </h2>
            </Reveal>
            <Reveal delay={0.22}><p className="contact-lead">I'm always open to new projects, collaborations, or just a good conversation about the web.</p></Reveal>
            <Reveal delay={0.28}>
              <div className="contact-actions">
                <Magnetic className="btn-primary btn-primary-large" as="a" href="mailto:hello@arianova.studio" strength={0.14}>
                  <span>hello@arianova.studio</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" stroke="currentColor" strokeWidth="1.5"/></svg>
                </Magnetic>
                <p className="contact-note"><span className="contact-note-dot" aria-hidden="true" />Typically replies within 24 hours</p>
              </div>
            </Reveal>
            <Reveal delay={0.34}>
              <div className="contact-socials">
                <a className="social-link" href="https://dribbble.com" target="_blank" rel="noreferrer noopener"><span>Dribbble</span><span className="social-arrow" aria-hidden="true">↗</span></a>
                <a className="social-link" href="https://github.com" target="_blank" rel="noreferrer noopener"><span>GitHub</span><span className="social-arrow" aria-hidden="true">↗</span></a>
                <a className="social-link" href="https://www.linkedin.com" target="_blank" rel="noreferrer noopener"><span>LinkedIn</span><span className="social-arrow" aria-hidden="true">↗</span></a>
                <a className="social-link" href="https://x.com" target="_blank" rel="noreferrer noopener"><span>X / Twitter</span><span className="social-arrow" aria-hidden="true">↗</span></a>
              </div>
            </Reveal>
          </div>
          <div className="contact-glow" aria-hidden="true" />
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="brand-mark" aria-hidden="true" />
            <span>aria.nova</span>
          </div>
          <p className="footer-copy">Designed & built with care. © 2025</p>
          <button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}>
            <span>Back to top</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 19V5m-5 5 5-5 5 5" stroke="currentColor" strokeWidth="1.5"/></svg>
          </button>
        </div>
      </footer>
    </div>
  )
}

