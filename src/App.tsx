import { useEffect, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Placeholder from './pages/Placeholder';
import { pageMeta, SITE_URL } from './seo';

export default function App() {
  const [path, setPath] = useState(window.location.pathname.replace(/\/+$/, '') || '/');

  const navigate = (next: string) => {
    const pathname = next.split('#')[0];
    window.history.pushState({}, '', next);
    setPath(pathname.replace(/\/+$/, '') || '/');
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname.replace(/\/+$/, '') || '/');
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const meta = pageMeta[path] || pageMeta['/'];
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', meta.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', meta.description);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', meta.title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', meta.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE_URL + path);
  }, [path]);

  return (
    <div className="page-shell">
      <Header path={path} navigate={navigate} />
      <main>{path === '/' ? <Home navigate={navigate} /> : <Placeholder path={path} navigate={navigate} />}</main>
      <Footer navigate={navigate} />
    </div>
  );
}
