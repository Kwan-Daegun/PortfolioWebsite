import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  ExternalLink,
  Gamepad2,
  Github,
  Layers3,
  Mail,
  Menu,
  Play,
  Send,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { supabase } from '@/supabaseClient';

// Edit the fields in each game below to update the Games section and game detail window.
type Game = {
  title: string;
  subtitle: string;
  description: string;
  genre: string;
  engine: string;
  status: string;
  year: string;
  image: string;
  accent: string;
  downloadUrl?: string; // Add a ZIP or installer path here to show download buttons.
  features: string[];
};

type Project = {
  title: string;
  type: string;
  description: string;
  image: string;
  tech: string[];
  href: string;
};

// EDIT GAMES HERE: add, remove, or update games in this list.
const games: Game[] = [
  {
    title: 'City Runaway Kid',
    subtitle: 'a run towards your freedom.',
    description: 'ed up with endless chores, a kid runs away from home and into the city. Keep running, dodge everything in your path, and see how far freedom can take you.',
    genre: 'Endless Runner',
    engine: 'Unity',
    status: 'Complete',
    year: '2025',
    image: 'https://images.pexels.com/photos/7773745/pexels-photo-7773745.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    accent: 'violet',
    downloadUrl: 'https://wakeytongting.itch.io/le-gamin-en-cavalethe-runaway-kid',
    features: ['Endless runner gameplay', 'Dodge obstacles through the city', 'Chase a high score'],
  },
  {
    title: 'Signal / Noise',
    subtitle: 'Find the signal before it finds you.',
    description: 'A neon-soaked puzzle thriller about decoding a city that is quietly coming undone.',
    genre: 'Puzzle thriller',
    engine: 'Unity',
    status: 'Prototype',
    year: '2024',
    image: 'https://images.pexels.com/photos/14189711/pexels-photo-14189711.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    accent: 'blue',
    downloadUrl: '',
    features: ['Reactive environments', 'Analog-inspired puzzles', 'Dynamic soundtrack'],
  },
  {
    title: 'Soft Reset',
    subtitle: 'Some loops are worth keeping.',
    description: 'A tiny arcade meditation on rhythm, repetition, and the joy of getting one more try.',
    genre: 'Arcade / rhythm',
    engine: 'Godot',
    status: 'Released',
    year: '2023',
    image: 'https://images.pexels.com/photos/34592708/pexels-photo-34592708.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    accent: 'amber',
    downloadUrl: '',
    features: ['One-button controls', 'Score-chasing loops', 'Original chip soundtrack'],
  },
  {
    title: 'Soft Reset',
    subtitle: 'Some loops are worth keeping.',
    description: 'A tiny arcade meditation on rhythm, repetition, and the joy of getting one more try.',
    genre: 'Arcade / rhythm',
    engine: 'Godot',
    status: 'Released',
    year: '2023',
    image: 'https://images.pexels.com/photos/34592708/pexels-photo-34592708.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    accent: 'amber',
    downloadUrl: '',
    features: ['One-button controls', 'Score-chasing loops', 'Original chip soundtrack'],
  },
  {
    title: 'Soft Reset',
    subtitle: 'Some loops are worth keeping.',
    description: 'A tiny arcade meditation on rhythm, repetition, and the joy of getting one more try.',
    genre: 'Arcade / rhythm',
    engine: 'Godot',
    status: 'Released',
    year: '2023',
    image: 'https://images.pexels.com/photos/34592708/pexels-photo-34592708.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    accent: 'amber',
    downloadUrl: '',
    features: ['One-button controls', 'Score-chasing loops', 'Original chip soundtrack'],
  },
];

// EDIT EXPERIMENTS HERE: update the smaller projects shown below the games.
const projects: Project[] = [
  {
    title: 'Weather System Study',
    type: 'Technical study / 2024',
    description: 'A little sandbox for making storms feel weighty, noisy, and alive.',
    image: 'https://images.pexels.com/photos/7773719/pexels-photo-7773719.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tech: ['C#', 'Shaders', 'VFX Graph'],
    href: 'https://github.com/',
  },
  {
    title: 'Pocket Inventory',
    type: 'UI experiment / 2023',
    description: 'A tactile inventory interface inspired by field notes and old camera menus.',
    image: 'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tech: ['Unity UI', 'UI/UX', 'Motion'],
    href: 'https://github.com/',
  },
];

// EDIT YOUR SKILLS HERE: these appear as tags in the About section.
const skills = ['Unity', 'C#', 'Game design', 'Gameplay programming'];

// The page layout starts here. Most visible text can be edited directly in the sections below.
function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  useEffect(() => {
    document.body.style.overflow = selectedGame ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedGame]);

  const closeMenu = () => setIsMenuOpen(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormStatus('sending');
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') ?? '').trim();
    const email = String(form.get('email') ?? '').trim();
    const message = String(form.get('message') ?? '').trim();

    if (!supabase) {
      setFormStatus('error');
      return;
    }

    const { error } = await supabase.from('contact_messages').insert({ name, email, message });
    setFormStatus(error ? 'error' : 'success');
    if (!error) event.currentTarget.reset();
  };

  return (
    <div className="site-shell">
      {/* HEADER: change the brand name and navigation labels here. */}
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Mara Vale home">
          <span className="brand-mark"><Gamepad2 size={17} strokeWidth={2.5} /></span>
          <span>mara<span className="brand-dot">.</span>vale</span>
        </a>

        <nav className={`main-nav ${isMenuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          <a href="#games" onClick={closeMenu}>Games</a>
          <a href="#projects" onClick={closeMenu}>Experiments</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let&apos;s talk <ArrowUpRight size={14} /></a>
        </nav>

        <button className="menu-toggle" type="button" aria-label="Toggle navigation" onClick={() => setIsMenuOpen((open) => !open)}>
          {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <main id="top">
        {/* HERO: this is the first screen visitors see. Update the headline and introduction here. */}
        <section className="hero section-wrap">
          <div className="hero-orbit hero-orbit-one" />
          <div className="hero-orbit hero-orbit-two" />
          <div className="hero-kicker"><span className="status-pulse" /> Independent developer / 01—24</div>
          <div className="hero-copy">
            <h1>I make <em>small</em><br /><span>worlds</span> to get lost in.</h1>
            <p className="hero-intro">I&apos;m Mara, an indie game developer building atmospheric stories, tactile systems, and playful places with a little bit of soul.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#games">Explore my games <ArrowDownRight size={17} /></a>
              <a className="text-link" href="#about">More about me <ArrowUpRight size={15} /></a>
            </div>
          </div>
          <div className="hero-aside">
            <span>currently making</span>
            <strong>LUMENFALL</strong>
            <span>narrative adventure / unity</span>
          </div>
          <a href="#games" className="scroll-cue" aria-label="Scroll to games"><span>Scroll to explore</span><ArrowDownRight size={17} /></a>
        </section>

        {/* GAMES SECTION: the first game in the games list becomes the large featured game. */}
        <section id="games" className="section-wrap games-section">
          <div className="section-heading">
            <div><span className="eyebrow">Selected work / 01</span><h2>Games I&apos;m making<span className="heading-dot">.</span></h2></div>
            <p>Each project starts with a feeling I want to hold onto. Then I build the world around it.</p>
          </div>

          {/* FEATURED GAME: this uses games[0], meaning the first game in the list above. */}
          <div className="featured-game">
            <div className="featured-image image-frame">
              <img src={games[0].image} alt="Glowing controller representing Lumenfall" />
              <div className="image-wash" />
              <div className="image-label"><span>Playable soon</span><span>↗</span></div>
              <div className="featured-title">LUMEN<br /><span>FALL</span></div>
            </div>
            <div className="featured-details">
              <div className="game-meta"><span>01 / 03</span><span>{games[0].year}</span></div>
              <p className="game-kicker">{games[0].genre}</p>
              <h3>{games[0].title}</h3>
              <p className="game-subtitle">{games[0].subtitle}</p>
              <p className="game-description">{games[0].description}</p>
              <div className="tag-row"><span>{games[0].engine}</span><span>{games[0].status}</span></div>
              <div className="featured-actions">
                <button className="outline-button" type="button" onClick={() => setSelectedGame(games[0])}>View game details <ChevronRight size={16} /></button>
              </div>
              <div className="featured-footnote"><Sparkles size={14} /> A game about the light we leave behind.</div>
            </div>
          </div>

          {/* OTHER GAME CARDS: games after the first item appear in this grid automatically. */}
          <div className="game-grid">
            {games.slice(1).map((game, index) => (
              <article className={`game-card accent-${game.accent}`} key={game.title}>
                <button className="card-image" type="button" onClick={() => setSelectedGame(game)} aria-label={`View ${game.title} details`}>
                  <img src={game.image} alt={`${game.title} game mood`} />
                  <span className="card-number">0{index + 2}</span>
                  <span className="card-arrow"><ArrowUpRight size={18} /></span>
                </button>
                <div className="card-body">
                  <div className="card-topline"><span>{game.genre}</span><span>{game.year}</span></div>
                  <h3>{game.title}</h3>
                  <p>{game.description}</p>
                  <div className="card-footer">
                    <span>{game.engine} / {game.status}</span>
                    <div className="card-footer-actions">
                      <button type="button" onClick={() => setSelectedGame(game)}>View details <ChevronRight size={14} /></button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EXPERIMENTS: smaller prototypes and studies are controlled by the projects list above. */}
        <section id="projects" className="section-wrap experiments-section">
          <div className="section-heading compact-heading">
            <div><span className="eyebrow">Side quests / 02</span><h2>Experiments<span className="heading-dot">.</span></h2></div>
            <p>Small, curious things I make between the big ones.</p>
          </div>
          <div className="project-list">
            {projects.map((project, index) => (
              <article className="project-row" key={project.title}>
                <div className="project-index">0{index + 1}</div>
                <div className="project-thumb"><img src={project.image} alt="" /></div>
                <div className="project-info"><span className="project-type">{project.type}</span><h3>{project.title}</h3><p>{project.description}</p><div className="tag-row">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div></div>
                <a className="project-link" href={project.href} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} on GitHub`}><Github size={18} /><ExternalLink size={14} /></a>
              </article>
            ))}
          </div>
        </section>

        {/* ABOUT: replace the portrait, personal introduction, and skills here. */}
        <section id="about" className="section-wrap about-section">
          <div className="about-portrait image-frame"><img src="https://images.pexels.com/photos/12660514/pexels-photo-12660514.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" alt="Developer holding a controller in neon light" /><div className="portrait-note">made with curiosity<br /><span>and too much coffee</span></div></div>
          <div className="about-copy"><span className="eyebrow">A little context / 03</span><h2>Hi, I&apos;m Mara<span className="heading-dot">.</span></h2><p className="about-lede">I&apos;m a one-person studio making games about quiet moments, odd little systems, and the beautiful mess of being human.</p><p>I care about the tiny details that make a world feel lived in: the right hum in a room, a menu that feels good to touch, the pause before a character says what they mean.</p><div className="skills-block"><span className="skill-label">Things I work with</span><div className="skill-list">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div><a className="text-link" href="mailto:hello@maravale.dev">Say hello <ArrowUpRight size={15} /></a></div>
        </section>

        {/* CONTACT: update the email and social links here. The form saves messages to the contact inbox. */}
        <section id="contact" className="section-wrap contact-section">
          <div className="contact-intro"><span className="eyebrow">Open channel / 04</span><h2>Have a good<br /><em>story?</em> Let&apos;s talk<span className="heading-dot">.</span></h2><p>Whether you&apos;re a fellow maker, a curious player, or just want to say hi, my inbox is open.</p><div className="contact-links"><a href="mailto:hello@maravale.dev"><Mail size={16} /> hello@maravale.dev</a><a href="https://github.com/" target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={13} /></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Layers3 size={16} /> LinkedIn <ArrowUpRight size={13} /></a></div></div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label><span>Your name</span><input name="name" type="text" placeholder="Jane Doe" required /></label>
            <label><span>Email address</span><input name="email" type="email" placeholder="jane@example.com" required /></label>
            <label><span>What&apos;s on your mind?</span><textarea name="message" placeholder="Tell me a little about your idea..." rows={4} required /></label>
            <button className="button button-primary submit-button" type="submit" disabled={formStatus === 'sending'}>{formStatus === 'sending' ? 'Sending...' : formStatus === 'success' ? <>Message sent <Check size={16} /></> : <>Send message <Send size={15} /> </>}</button>
            {formStatus === 'success' && <p className="form-feedback success"><Check size={14} /> Thanks — I&apos;ll get back to you soon.</p>}
            {formStatus === 'error' && <p className="form-feedback error">Something went wrong. Please email me directly at hello@maravale.dev.</p>}
          </form>
        </section>
      </main>

      {/* FOOTER: update the copyright name and closing message here. */}
      <footer className="site-footer section-wrap"><span>© 2025 Mara Vale</span><span>Made somewhere between here and the next world <Zap size={13} /></span><a href="#top">Back to top <ArrowUpRight size={13} /></a></footer>

      {/* GAME DETAIL WINDOW: opens when a visitor clicks View details on a game. */}
      {selectedGame && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedGame(null); }}>
          <div className="game-modal" role="dialog" aria-modal="true" aria-labelledby="game-modal-title">
            <button className="modal-close" type="button" onClick={() => setSelectedGame(null)} aria-label="Close game details"><X size={19} /></button>
            <div className="modal-image"><img src={selectedGame.image} alt={`${selectedGame.title} atmosphere`} /><span>{selectedGame.status}</span></div>
            <div className="modal-content">
              <div className="game-meta"><span>{selectedGame.genre}</span><span>{selectedGame.engine} / {selectedGame.year}</span></div>
              <h2 id="game-modal-title">{selectedGame.title}</h2>
              <p className="game-subtitle">{selectedGame.subtitle}</p>
              <p>{selectedGame.description}</p>
              <div className="modal-features">{selectedGame.features.map((feature) => <span key={feature}><Check size={14} /> {feature}</span>)}</div>
              <div className="modal-actions">
                <button className="button button-primary" type="button" onClick={() => setSelectedGame(null)}>Got it <ArrowUpRight size={15} /></button>
                {selectedGame.downloadUrl ? <a className="button button-primary" href={selectedGame.downloadUrl} target="_blank" rel="noreferrer"><ExternalLink size={15} /> Play on itch.io</a> : <span><Play size={14} /> More soon</span>}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
