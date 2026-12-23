import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PORTFOLIO } from './data/portfolioData';
import { Header, RouteKey } from './components/Header';
import { Loader } from './components/Loader';
import { HomePage } from './pages/HomePage';
import { ProjectPage } from './pages/ProjectPage';
import { AboutPage } from './pages/AboutPage';
import { ArchivePage } from './pages/ArchivePage';
import { SkillsPage } from './pages/SkillsPage';
import { runRouteTransition } from './lib/motion';

function parsePath(pathname: string): { route: RouteKey; slug?: string } {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/about') return { route: 'about' };
  if (clean === '/archive') return { route: 'archive' };
  if (clean === '/skills') return { route: 'skills' };
  if (clean.startsWith('/project/')) {
    const slug = clean.replace('/project/', '');
    return { route: 'project', slug };
  }
  return { route: 'home' };
}

export const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState<string>(
    () => window.location.pathname || '/'
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [loaderDone, setLoaderDone] = useState(false);
  const [lastProjectIndex, setLastProjectIndex] = useState(0);

  const curtainRef = useRef<HTMLDivElement | null>(null);

  const parsed = useMemo(() => parsePath(currentPath), [currentPath]);

  const allProjects = useMemo(
    () => [...PORTFOLIO.projects, ...PORTFOLIO.textCaseStudies],
    []
  );

  const activeProject = useMemo(() => {
    if (parsed.route !== 'project' || !parsed.slug) return undefined;
    return allProjects.find((p) => p.slug === parsed.slug) ?? PORTFOLIO.projects[0];
  }, [parsed, allProjects]);

  // Preload ONLY lightweight homepage visuals (videos never slow down initial load!)
  const preloadUrls = useMemo(() => {
    const urls: string[] = [PORTFOLIO.portrait.src];
    PORTFOLIO.projects.forEach((p) => {
      urls.push(p.thumbnail);
      p.collageCards?.forEach((c) => urls.push(c.src));
    });
    return urls;
  }, []);

  useEffect(() => {
    const body = document.body;

    if (parsed.route === 'archive' && !menuOpen) {
      body.classList.add('light');
      body.style.backgroundColor = '#cfcfcf';
    } else {
      body.classList.remove('light');
      if (parsed.route === 'project' && activeProject && !menuOpen) {
        body.style.backgroundColor = activeProject.darkerColor;
      } else {
        body.style.backgroundColor = '#111111';
      }
    }

    if (menuOpen || parsed.route === 'home') {
      body.classList.add('no-scroll');
    } else {
      body.classList.remove('no-scroll');
    }
  }, [parsed.route, activeProject, menuOpen]);

  useEffect(() => {
    const handlePopState = () => {
      setMenuOpen(false);
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const setVh = () => {
      document.documentElement.style.setProperty(
        '--fullvh',
        `${window.innerHeight}px`
      );
    };
    setVh();
    window.addEventListener('resize', setVh);
    return () => window.removeEventListener('resize', setVh);
  }, []);

  const navigate = useCallback(
    (nextPath: string) => {
      const normalized = nextPath || '/';
      if (normalized === currentPath) return;

      runRouteTransition(curtainRef.current, () => {
        window.history.pushState({}, '', normalized);
        setMenuOpen(false);
        setCurrentPath(normalized);
      });
    },
    [currentPath]
  );

  const handleOpenProject = useCallback(
    (slug: string) => {
      const idx = PORTFOLIO.projects.findIndex((p) => p.slug === slug);
      if (idx >= 0) setLastProjectIndex(idx);
      navigate(`/project/${slug}`);
    },
    [navigate]
  );

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
  }, []);

  useEffect(() => {
    if (parsed.route === 'project' && activeProject) {
      document.title = `${activeProject.plainTitle} — ${PORTFOLIO.name}`;
    } else if (parsed.route === 'about') {
      document.title = `About — ${PORTFOLIO.name}`;
    } else if (parsed.route === 'archive') {
      document.title = `Archive — ${PORTFOLIO.name}`;
    } else if (parsed.route === 'skills') {
      document.title = `Skills — ${PORTFOLIO.name}`;
    } else {
      document.title = `${PORTFOLIO.name} — Operations Portfolio`;
    }
  }, [parsed.route, activeProject]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Loader assetUrls={preloadUrls} onComplete={handleLoaderComplete} />
      <div ref={curtainRef} className="route-curtain" aria-hidden="true" />

      <Header
        currentRoute={parsed.route}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onNavigate={navigate}
      />

      <main id="main-content" data-router-wrapper>
        {parsed.route === 'home' && (
          <HomePage
            initialIndex={lastProjectIndex}
            loaderDone={loaderDone}
            onIndexChange={setLastProjectIndex}
            onOpenProject={handleOpenProject}
          />
        )}

        {parsed.route === 'project' && activeProject && (
          <ProjectPage
            project={activeProject}
            onClose={() => navigate('/')}
            onNextProject={handleOpenProject}
          />
        )}

        {parsed.route === 'about' && <AboutPage onNavigate={navigate} />}

        {parsed.route === 'archive' && <ArchivePage onNavigate={navigate} />}

        {parsed.route === 'skills' && <SkillsPage />}
      </main>
    </>
  );
};

export default App;
