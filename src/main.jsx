import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Home, Products, Work, Contact, NotFound } from './pages/Studio';
import './studio.css';

const links = [['/', 'Home'], ['/products', 'Products'], ['/work', 'Our Work'], ['/contact', 'Contact']];

function Brand() {
  return <Link to="/" className="brand" aria-label="Pentara3D home"><img src="/logo.svg" alt="" /></Link>;
}

function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="shell header-inner">
      <Brand />
      <button className="menu-toggle" type="button" aria-controls="primary-nav" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <nav id="primary-nav" aria-label="Main navigation" className={open ? 'nav open' : 'nav'} onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setOpen(false);
          document.querySelector('.menu-toggle')?.focus();
        }
      }}>
        {links.map(([to, label]) => <NavLink key={to} to={to} end onClick={() => setOpen(false)}>{label}</NavLink>)}
      </nav>
      <Link className="button button-small header-cta" to="/contact">Start a project <ArrowUpRight size={15} /></Link>
    </div>
  </header>;
}

function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const label = links.find(([url]) => url === pathname.replace(/\/$/, '') || url === pathname)?.[1];
    document.title = label === 'Home' ? 'Pentara3D Studio | 3D Design & Digital Experiences' : `${label ?? 'Page not found'} | Pentara3D Studio`;
  }, [pathname]);
  return <>
    <a href="#main" className="skip-link">Skip to content</a>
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
    <footer className="site-footer"><div className="shell footer-inner">
      <Brand />
      <p>3D design and digital experiences.</p>
      <small>© {new Date().getFullYear()} Pentara3D Studio</small>
    </div></footer>
  </>;
}

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

createRoot(document.getElementById('root')).render(<StrictMode><BrowserRouter basename={basename}><App /></BrowserRouter></StrictMode>);
