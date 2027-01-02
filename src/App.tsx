import { useEffect, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import JobsPage from './pages/JobsPage';
import JobDetail from './pages/JobDetail';
import Apply from './pages/Apply';
import Employers from './pages/Employers';
import About from './pages/About';
import RegisterVacancy from './pages/RegisterVacancy';
import SpecialismsIndex from './pages/SpecialismsIndex';
import SpecialismPage from './pages/SpecialismPage';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import NotFound from './pages/NotFound';
import { pageMeta, SITE_URL } from './seo';

const clean = (p: string) => p.replace(/\/+$/, '') || '/';
const read = () => ({ path: clean(window.location.pathname), search: window.location.search });

export default function App() {
  const [loc, setLoc] = useState(read);

  const navigate = (next: string) => {
    window.history.pushState({}, '', next);
    setLoc(read());
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const onPop = () => setLoc(read());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const meta = pageMeta(loc.path);
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', meta.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', meta.description);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', meta.title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', meta.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE_URL + loc.path);
  }, [loc.path]);

  const seg = loc.path.split('/').filter(Boolean);
  let page;
  if (loc.path === '/') page = <Home navigate={navigate} />;
  else if (loc.path === '/jobs') page = <JobsPage key={loc.search} navigate={navigate} search={loc.search} />;
  else if (seg[0] === 'jobs' && seg.length === 2) page = <JobDetail id={seg[1]} navigate={navigate} />;
  else if (seg[0] === 'jobs' && seg.length === 3 && seg[2] === 'apply') page = <Apply id={seg[1]} navigate={navigate} />;
  else if (loc.path === '/employers') page = <Employers navigate={navigate} />;
  else if (loc.path === '/about') page = <About navigate={navigate} />;
  else if (loc.path === '/register-vacancy') page = <RegisterVacancy />;
  else if (loc.path === '/specialisms') page = <SpecialismsIndex navigate={navigate} />;
  else if (seg[0] === 'specialisms' && seg.length === 2) page = <SpecialismPage slug={seg[1]} navigate={navigate} />;
  else if (loc.path === '/contact') page = <Contact />;
  else if (loc.path === '/blog') page = <Blog navigate={navigate} />;
  else if (seg[0] === 'blog' && seg.length === 2) page = <BlogPost slug={seg[1]} navigate={navigate} />;
  else page = <NotFound navigate={navigate} />;

  return (
    <div className="page-shell">
      <Header path={loc.path} navigate={navigate} />
      <main>{page}</main>
      <Footer navigate={navigate} />
    </div>
  );
}
