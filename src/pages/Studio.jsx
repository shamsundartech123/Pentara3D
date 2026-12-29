import { StrictMode, useEffect, useState, lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useSearchParams } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight, Box, Layers3, Mail, Orbit, ScanLine, Menu, X, Instagram } from 'lucide-react';
import "../studio.css";

const HeroScene = lazy(() => import('../components/3d/HeroScene'));

const links = [['/', 'Home'], ['/products', 'Products'], ['/work', 'Our Work'], ['/contact', 'Contact']];

const collections = [
  { title: 'Living Spaces', category: 'Interiors', image: '/living.jpg', description: 'Furniture, lighting, and room-scale visuals that help people picture how a space will feel.', deliverables: 'Furniture models, material studies, and interior stills.' },
  { title: 'Game Assets', category: 'Gaming', image: '/gaming.jpg', description: 'Props, environments, and interactive objects designed to feel at home in your game world.', deliverables: 'Game-ready meshes, textures, and environment props.' },
  { title: 'Playful Objects', category: 'Collectibles', image: '/toys.jpg', description: 'Expressive character and collectible concepts with distinct silhouettes and tactile finishes.', deliverables: 'Character concepts, collectible renders, and presentation stills.' },
  { title: 'Industrial Models', category: 'Industrial', image: '/industry.jpg', description: 'Clear 3D visuals for explaining how a product looks, fits together, and works.', deliverables: 'Product visualizations, assembly views, and technical renders.' },
];

const projects = [
  { title: 'Form & Function', category: 'Industrial', image: '/industry.jpg', description: 'An industrial visualization concept that uses close views and directional lighting to make form and construction easier to read.' },
  { title: 'The Play Room', category: 'Collectibles', image: '/toys.jpg', description: 'A collectible concept that explores how color and silhouette make a small object feel expressive.' },
  { title: 'Quiet Spaces', category: 'Interiors', image: '/living.jpg', description: 'An interior study focused on scale, surface textures, and the way lighting changes the atmosphere of a room.' },
  { title: 'World Building', category: 'Gaming', image: '/gaming.jpg', description: 'A game art concept exploring the visual language of an environment through its props and details.' },
];

const email = 'pentara3d@gmail.com';

function SectionLabel({ children }) {
  return <p className="eyebrow"><span /> {children}</p>;
}

function Intro({ label, title, highlight, children }) {
  return <section className="page-intro shell">
    <SectionLabel>{label}</SectionLabel>
    <h1>{title} <em>{highlight}</em></h1>
    <p className="lead">{children}</p>
  </section>;
}

function ProjectCard({ item, product = false }) {
  return <article className="project-card">
    <div className="card-image"><img src={item.image} alt={`${item.title} — ${item.category} 3D studio visual`} loading="lazy" /></div>
    <div className="card-body">
      <p className="card-category">{item.category}</p>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      {product && <>
        <details><summary>What’s included</summary><p>{item.deliverables}</p></details>
        <Link className="text-link" to={`/contact?interest=${encodeURIComponent(item.category)}`}>Ask about this collection <ArrowUpRight size={16} /></Link>
      </>}
    </div>
  </article>;
}

function ProjectGrid({ items, product = false }) {
  const [filter, setFilter] = useState('All');
  const filters = ['All', ...new Set(items.map(({ category }) => category))];
  const visible = filter === 'All' ? items : items.filter(({ category }) => category === filter);
  return <section className="shell gallery" aria-label={product ? 'Product collections' : 'Project gallery'}>
    <div className="filters" role="group" aria-label="Filter by category">
      <span className="sr-only" aria-live="polite">Showing {visible.length} {product ? 'collections' : 'projects'}{filter === 'All' ? '' : ` in ${filter}`}</span>
      {filters.map((value) => <button type="button" key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>{value}</button>)}
    </div>
    <div className="card-grid">{visible.map((item) => <ProjectCard key={item.title} item={item} product={product} />)}</div>
  </section>;
}

function ContactBanner() {
  return <section className="shell section-space">
    <div className="contact-banner">
      <div><h2>What are you making?</h2><p>Tell us what you’re working on and what you’d like to see in 3D.</p></div>
      <Link className="button" to="/contact">Start a project <ArrowUpRight size={19} /></Link>
    </div>
  </section>;
}

export function Home() {
  const [loadScene, setLoadScene] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);

  useEffect(() => {
    let idleHandle;
    let timeoutHandle;
    if ('requestIdleCallback' in window) {
      idleHandle = window.requestIdleCallback(() => setLoadScene(true), { timeout: 2200 });
    } else {
      timeoutHandle = window.setTimeout(() => setLoadScene(true), 1200);
    }
    return () => {
      if (idleHandle !== undefined) window.cancelIdleCallback(idleHandle);
      window.clearTimeout(timeoutHandle);
    };
  }, []);

  return <>
    <section className="shell hero">
      <div className="hero-copy">
        <SectionLabel>Independent 3D design studio</SectionLabel>
        <h1>Give your ideas <em>another dimension.</em></h1>
        <p className="lead">We create 3D assets, product visuals, and interactive experiences for games, brands, and spaces.</p>
        <div className="actions">
          <Link to="/work" className="button">Explore our work <ArrowUpRight size={19} /></Link>
          <Link to="/products" className="button button-outline">Browse products <ArrowRight size={18} /></Link>
        </div>
      </div>
      <div className="hero-art">
        <div className="art-orbit orbit-outer" /><div className="art-orbit orbit-inner" />
        <div className="art-cross cross-one">+</div><div className="art-cross cross-two">+</div>
        <div className={`scene-fallback${sceneReady ? ' hidden' : ''}`} aria-hidden="true"><i /><i /><i /></div>
        {loadScene && <Suspense fallback={null}><HeroScene onReady={setSceneReady} /></Suspense>}
      </div>
      <a className="hero-scroll" href="#capabilities"><ArrowDown size={15} /> What we do</a>
    </section>
    <section className="capabilities" id="capabilities" aria-label="Studio services">
      <div className="shell capabilities-inner">
        <span><Box /> 3D modeling</span><span><Layers3 /> Product visualization</span><span><Orbit /> Interactive experiences</span>
      </div>
    </section>
    <section className="shell section-space">
      <div className="section-head"><h2>Selected work</h2><Link className="text-link" to="/work">View the gallery <ArrowUpRight size={18} /></Link></div>
      <div className="card-grid">{projects.slice(0, 2).map((item) => <ProjectCard key={item.title} item={item} />)}</div>
    </section>
    <ContactBanner />
  </>;
}

export function Products() {
  return <>
    <Intro label="Products" title="3D assets for" highlight="your next project.">Explore collections for interiors, games, collectibles, and industrial design. If a collection is close to what you need, ask about tailoring it to your project.</Intro>
    <ProjectGrid items={collections} product />
    <ContactBanner />
  </>;
}

export function Work() {
  return <>
    <Intro label="Our work" title="Ideas rendered" highlight="in three dimensions.">Explore concept studies across product design, interiors, collectibles, and games.</Intro>
    <ProjectGrid items={projects} />
    <ContactBanner />
  </>;
}

export function Contact() {
  const [params] = useSearchParams();
  const [draftOpened, setDraftOpened] = useState(false);
  const interest = params.get('interest');
  const validInterest = collections.some(({ category }) => category === interest) ? interest : '';

  function openDraft(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const subject = `Pentara3D inquiry${fields.get('interest') ? ` — ${fields.get('interest')}` : ''}`;
    const body = `Name: ${fields.get('name')}\nEmail: ${fields.get('email')}\n\n${fields.get('message')}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraftOpened(true);
  }

  return <>
    <Intro label="Contact" title="Let’s talk about" highlight="your project.">Share the idea, who it’s for, and what you need to show. If you have a deadline or references, include those too.</Intro>
    <section className="shell contact-layout gallery" aria-label="Project inquiry">
      <aside className="contact-side">
        <div className="contact-image"><img src="/living.jpg" alt="" /><ScanLine aria-hidden="true" /></div>
        <div className="contact-direct"><Mail size={21} /><div><h2>Email the studio</h2><a href={`mailto:${email}`}>{email}</a></div></div>
      </aside>
      <form className="contact-form" onSubmit={openDraft}>
        <h2>Your project brief</h2>
        <div className="form-row">
          <label>Name<input name="name" autoComplete="name" placeholder="Your name" required /></label>
          <label>Email<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
        </div>
        <label>Project type<select name="interest" defaultValue={validInterest}><option value="">Select a project type</option>{collections.map(({ category }) => <option key={category}>{category}</option>)}<option>Other</option></select></label>
        <label>Project details<textarea name="message" rows={5} placeholder="What are you making, and how can we help?" required /></label>
        <button className="button" type="submit">Open email draft <ArrowUpRight size={19} /></button>
        <p className="form-note" role="status">{draftOpened ? 'If the draft opened in your email app, review it and send it when you’re ready. You can also use the email address beside the form.' : 'Your email app will open with your brief ready to review and send.'}</p>
      </form>
    </section>
  </>;
}

export function NotFound() {
  return <Intro label="Page not found" title="This page" highlight="isn’t here."><Link className="text-link" to="/">Back to Home <ArrowRight size={18} /></Link></Intro>;
}

function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Pentara3D home">
      <img src="/logo.jpg" alt="Pentara3D Logo" />
    </Link>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Brand />
        <button
          className="menu-toggle"
          type="button"
          aria-controls="primary-nav"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="primary-nav"
          aria-label="Main navigation"
          className={open ? 'nav open' : 'nav'}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setOpen(false);
              document.querySelector('.menu-toggle')?.focus();
            }
          }}
        >
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end onClick={() => setOpen(false)}>
              {label}
            </NavLink>
          ))}
        </nav>
        <Link className="button button-small header-cta" to="/contact">
          Start a project <ArrowUpRight size={15} />
        </Link>
      </div>
    </header>
  );
}

function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const label = links.find(([url]) => url === pathname.replace(/\/$/, '') || url === pathname)?.[1];
    document.title =
      label === 'Home'
        ? 'Pentara3D Studio | 3D Design & Digital Experiences'
        : `${label ?? 'Page not found'} | Pentara3D Studio`;
  }, [pathname]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main" key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/work" element={<Work />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <Brand />
          <p>3D design and digital experiences.</p>
          <div className="footer-social">
            <a
              href="https://www.instagram.com/pentara3d/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pentara3D on Instagram"
              className="social-link"
            >
              <Instagram size={22} />
            </a>
          </div>
          <small>© {new Date().getFullYear()} Pentara3D Studio</small>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
