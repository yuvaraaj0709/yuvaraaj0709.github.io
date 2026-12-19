import { useEffect, useState } from 'react'
import {
  ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, Cpu,
  Trophy, GraduationCap, Rocket, Terminal, Download, Sun, Moon,
  ExternalLink, ArrowUp, CheckCircle2, Sparkles, Gamepad2
} from 'lucide-react'
import { projects, skills, tools, certifications, achievements } from './data'

const email = 'yuvaraaj0709@gmail.com'
const githubUrl = 'https://github.com/yuvaraaj0709'
const linkedinUrl = 'https://www.linkedin.com/in/yuvaraaj-d-69221a434/'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [light, setLight] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1650)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const nav = [
    ['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'],
    ['Journey', '#journey'], ['Achievements', '#achievements'], ['Contact', '#contact']
  ]

  const sendMessage = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
  }

  return (
    <div className={light ? 'app light' : 'app'}>
      {loading && <div className="site-loader"><div className="loader-mark">YD<span>.</span></div><div className="loader-terminal"><span>yuvaraaj@portfolio:~$</span> initializing_creativity<span className="loader-caret">▌</span></div><div className="loader-track"><i/></div><small>BUILDING SOMETHING MEANINGFUL</small></div>}
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="navbar">
        <a className="brand" href="#home" aria-label="YUVARAAJ D. home"><span>Y</span>UVARAAJ<span className="brand-dot">.</span></a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        </nav>
        <div className="nav-actions">
          <button className="icon-button" onClick={() => setLight(!light)} aria-label="Toggle light and dark mode">{light ? <Moon size={18}/> : <Sun size={18}/>}</button>
          <a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={16}/></a>
          <button className="icon-button mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <main>
        <section className="hero section-shell" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot"/> AVAILABLE TO LEARN & BUILD</div>
            <p className="hello">Hello, I'm</p>
            <h1>YUVARAAJ <span>D.</span></h1>
            <h2>Aspiring Developer.<br/><em>Future Innovator.</em></h2>
            <p className="hero-text">Developer in Progress <b>|</b> Leader by Mindset <b>|</b> Innovator by Passion</p>
            <p className="hero-description">A first-year Computer Science and Engineering student who enjoys turning ideas into useful digital experiences through code, creativity and continuous learning.</p>
            <div className="hero-buttons">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button button-ghost" href="#contact">Get in touch</a>
            </div>
            <div className="social-row">
              <a href={githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a>
              <a href={linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a>
              <a href={`mailto:${email}`} aria-label="Email"><Mail/></a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
            <div className="profile-card">
              <div className="card-top"><span><i/> PROFILE.JS</span><span className="dots">•••</span></div>
              <div className="code-line"><span className="line-no">01</span><span className="purple">const</span> developer = {'{'}</div>
              <div className="code-line indent"><span className="line-no">02</span> name: <span className="green">'Yuvaraaj D.'</span>,</div>
              <div className="code-line indent"><span className="line-no">03</span> role: <span className="green">'CSE Student'</span>,</div>
              <div className="code-line indent"><span className="line-no">04</span> mindset: <span className="green">'Keep learning'</span>,</div>
              <div className="code-line indent"><span className="line-no">05</span> passion: <span className="green">'Build & innovate'</span></div>
              <div className="code-line"><span className="line-no">06</span>{'}'};</div>
              <div className="terminal-bottom"><span><Terminal size={14}/> yuvaraaj@portfolio:~</span><span className="cursor-block"/></div>
            </div>
            <div className="floating-chip chip-one"><Code2 size={16}/> Code with purpose</div>
            <div className="floating-chip chip-two"><Cpu size={16}/> Build with curiosity</div>
          </div>
          <a className="scroll-cue" href="#about"><span/> SCROLL TO EXPLORE</a>
        </section>

        <section className="section-shell section" id="about">
          <div className="section-heading"><span className="section-kicker">01 / ABOUT ME</span><h2>A little about <em>myself.</em></h2></div>
          <div className="about-grid">
            <div className="about-main panel">
              <div className="initials">YD<span>.</span></div>
              <h3>Learning today.<br/><em>Building for tomorrow.</em></h3>
              <p>I'm pursuing B.E. in Computer Science and Engineering at KPR Institute of Engineering and Technology. I enjoy exploring technology, solving problems and working with people to turn creative ideas into practical projects.</p>
              <p>My goal is to become a skilled software developer and build impactful applications. Alongside technology, cricket has a special place in my life — I enjoy both playing and following the game.</p>
              <div className="quote">“Built by passion. Driven by ambition. Defined by achievements.”</div>
            </div>
            <div className="about-side">
              <div className="info-card panel"><GraduationCap/><div><small>EDUCATION</small><strong>B.E. Computer Science & Engineering</strong><span>KPR Institute of Engineering and Technology</span><span>2026 – 2030 · First Year</span></div></div>
              <div className="info-card panel"><Trophy/><div><small>CAREER GOAL</small><strong>Software Developer</strong><span>Build impactful applications and grow through continuous learning.</span></div></div>
              <div className="info-card panel"><Gamepad2/><div><small>BEYOND CODE</small><strong>Cricket, football & chess</strong><span>Also interested in athletics, drawing and exploring technology.</span></div></div>
            </div>
          </div>
        </section>

        <section className="section-shell section" id="skills">
          <div className="section-heading"><span className="section-kicker">02 / WHAT I WORK WITH</span><h2>Skills & <em>toolbox.</em></h2><p>Skills I'm developing through coursework, practice and projects.</p></div>
          <div className="skills-layout">
            <div className="panel skills-panel"><h3><Code2/> Programming languages</h3>{skills.map(skill => <div className="skill" key={skill.name}><div><strong>{skill.name}</strong><span>{skill.level}</span></div><div className="skill-track"><i style={{width: `${skill.value}%`}}/></div></div>)}</div>
            <div className="panel tools-panel"><h3><Cpu/> Tools & technologies</h3><div className="tag-cloud">{tools.map(tool => <span key={tool}>{tool}</span>)}</div><div className="learning-note"><Sparkles size={17}/><span>Progress is a process. I'm always learning something new.</span></div></div>
          </div>
          <div className="language-strip panel"><strong>LANGUAGES</strong><span>Tamil <i>Fluent</i></span><span>English <i>Good</i></span></div>
        </section>

        <section className="section-shell section" id="projects">
          <div className="section-heading"><span className="section-kicker">03 / SELECTED WORK</span><h2>Ideas into <em>projects.</em></h2><p>Concepts, prototypes and applications from my learning journey.</p></div>
          <div className="project-grid">
            {projects.map(project => <article className="project-card panel" key={project.number}>
              <div className="project-top"><span className="project-number">{project.number} / PROJECT</span><span className={`project-status ${project.status === 'Completed' ? 'done' : ''}`}>{project.status}</span></div>
              <div className="project-icon">{project.number === '02' ? <Cpu/> : project.number === '03' ? <GraduationCap/> : <Rocket/>}</div>
              <h3>{project.name}</h3><p className="project-type">{project.type}</p><p className="project-description">{project.description}</p>
              <div className="stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
              <div className="project-links">
                {project.github ? <a href={project.github} target="_blank" rel="noreferrer">GitHub <Github size={15}/></a> : <span className="link-pending">GitHub link coming soon</span>}
                {project.demo ? <a href={project.demo} target="_blank" rel="noreferrer">Live demo <ExternalLink size={15}/></a> : <span className="link-pending">Demo coming soon</span>}
              </div>
            </article>)}
          </div>
        </section>

        <section className="section-shell section" id="journey">
          <div className="section-heading"><span className="section-kicker">04 / MY JOURNEY</span><h2>Every step builds <em>the future.</em></h2><p>A work in progress — shaped by curiosity, effort and experience.</p></div>
          <div className="timeline">
            <div className="timeline-item"><span className="timeline-dot"/><small>FOUNDATION</small><h3>School years</h3><p>Built a foundation through academics, competitions and interests beyond the classroom.</p></div>
            <div className="timeline-item"><span className="timeline-dot"/><small>2026 – 2030</small><h3>Computer Science journey</h3><p>Started B.E. Computer Science and Engineering at KPR Institute of Engineering and Technology, beginning a deeper journey into software and technology.</p></div>
            <div className="timeline-item"><span className="timeline-dot"/><small>LEARNING BY BUILDING</small><h3>Projects & teamwork</h3><p>Exploring Android development, web technologies and embedded systems through Resumecraft, NEXORA PULSE and new project ideas.</p></div>
            <div className="timeline-item"><span className="timeline-dot"/><small>WHAT'S NEXT</small><h3>Keep learning. Keep creating.</h3><p>Grow as a developer, contribute to meaningful projects, strengthen leadership and pursue ambitious goals in technology and cricket.</p></div>
          </div>
        </section>

        <section className="section-shell section" id="achievements">
          <div className="section-heading"><span className="section-kicker">05 / MILESTONES</span><h2>Achievements & <em>certifications.</em></h2></div>
          <div className="achievement-grid">
            <div className="panel achievement-panel"><h3><Trophy/> Highlights</h3>{achievements.map(item => <div className="achievement-row" key={item.title}><div><strong>{item.title}</strong><span>{item.result}</span></div><small>{item.year}</small></div>)}</div>
            <div className="panel achievement-panel"><h3><CheckCircle2/> Certifications</h3>{certifications.map((item, i) => <div className="cert-row" key={item}><span>0{i+1}</span><strong>{item}</strong><CheckCircle2 size={16}/></div>)}</div>
          </div>
          <div className="leadership-strip"><span>LEADERSHIP & ACTIVITIES</span><b>Hackathon Team Leader</b><b>Sports Team Captain</b><b>College events</b><b>Technical events & exhibitions</b></div>
        </section>

        <section className="section-shell section contact-section" id="contact">
          <div className="section-heading"><span className="section-kicker">06 / CONTACT</span><h2>Have an idea? Let's <em>connect.</em></h2><p>Open to learning, collaboration and meaningful conversations.</p></div>
          <div className="contact-grid">
            <div className="contact-copy panel"><h3>Let's make something<br/><em>meaningful.</em></h3><p>Whether it's a project idea, a learning opportunity or a collaboration, feel free to reach out.</p><a className="email-link" href={`mailto:${email}`}><Mail/> {email} <ArrowUpRight/></a><div className="contact-social"><a href={githubUrl} target="_blank" rel="noreferrer"><Github/> GitHub</a><a href={linkedinUrl} target="_blank" rel="noreferrer"><Linkedin/> LinkedIn</a></div></div>
            <form className="contact-form panel" onSubmit={sendMessage}><label>Your name<input required value={form.name} onChange={e => setForm({...form, name:e.target.value})} placeholder="Enter your name"/></label><label>Your email<input required type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} placeholder="you@example.com"/></label><label>Your message<textarea required rows="5" value={form.message} onChange={e => setForm({...form, message:e.target.value})} placeholder="Tell me what you have in mind..."/></label><button className="button button-primary" type="submit">Prepare email <ArrowUpRight size={17}/></button><small className="form-note">This form opens your email app with the message prepared. It does not send or store messages automatically.</small></form>
          </div>
        </section>
      </main>

      <footer className="footer section-shell"><a className="brand" href="#home"><span>Y</span>UVARAAJ<span className="brand-dot">.</span></a><p>Built by passion. Driven by ambition. Defined by achievements.</p><div className="footer-links"><a href={linkedinUrl} target="_blank" rel="noreferrer">LinkedIn</a><a href={githubUrl} target="_blank" rel="noreferrer">GitHub</a><a href={`mailto:${email}`}>Email</a></div><small>© {new Date().getFullYear()} YUVARAAJ D. · Designed with curiosity.</small></footer>
      {showTop && <button className="back-top" onClick={() => window.scrollTo({top:0, behavior:'smooth'})} aria-label="Back to top"><ArrowUp/></button>}
    </div>
  )
}

export default App