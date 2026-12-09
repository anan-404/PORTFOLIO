import React, { lazy, Suspense, useState, useEffect, useCallback, useRef } from 'react';
import Lenis from 'lenis';
import { flushSync } from 'react-dom';
import { useNavigationInk, type NavOrigin } from './components/useNavigationInk.ts';
import { ThemeMotionProvider, useThemeMotion } from './context/ThemeMotionContext.tsx';
import { PortalProvider } from './components/PortalTransition.tsx';
import { LiquidCursor } from './components/LiquidCursor.tsx';
import { Navbar } from './components/Navbar.tsx';
import { ThemeTogglePill } from './components/ThemeTogglePill.tsx';
import { PortfolioIntro } from './components/PortfolioIntro.tsx';
import { Hero } from './components/Hero.tsx';
import { WorkflowPrinciplesBand } from './components/WorkflowPrinciplesBand.tsx';
import { SelectedWorkSection } from './components/SelectedWorkSection.tsx';
import { DesignGallery } from './components/DesignGallery.tsx';
import { StrategyVaultSection } from './components/StrategyVaultSection.tsx';
import { FieldNotesSection } from './components/FieldNotesSection.tsx';
import { AboutPhilosophy } from './components/AboutPhilosophy.tsx';
import { CredentialsSection } from './components/CredentialsSection.tsx';
import { ContactSection } from './components/ContactSection.tsx';
import { Footer } from './components/Footer.tsx';
import { SELECTED_PROJECTS, ProjectEntry } from './data/projects.ts';
import { FIELD_NOTES_ARTICLES, Article } from './data/articles.ts';

import { getWritingSection, isWritingPage } from './data/writingSections.ts';

const loadProjectCaseStudy = () => import('./components/ProjectCaseStudyView.tsx').then(module => ({ default: module.ProjectCaseStudyView }));
const ProjectCaseStudyView = lazy(loadProjectCaseStudy);
const loadArticleReadingView = () => import('./components/ArticleReadingView.tsx').then(module => ({ default: module.ArticleReadingView }));
const ArticleReadingView = lazy(loadArticleReadingView);
const WritingStudioView = lazy(() => import('./components/WritingStudioView.tsx').then(module => ({ default: module.WritingStudioView })));

function getHeaderScrollTop(target: HTMLElement) {
  const headerHeight = document.querySelector('header')?.getBoundingClientRect().height ?? 64;
  return window.scrollY + target.getBoundingClientRect().top - headerHeight;
}

function jumpToScrollTop(top: number) {
  const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
  if (lenis) lenis.scrollTo(top, { immediate: true, force: true });
  else window.scrollTo({ top, behavior: 'instant' });
}

const sectionScrollMotion = {
  duration: .72,
  easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
};

function PortfolioShell() {
  const { motionEnabled } = useThemeMotion();
  const playNavigationInk = useNavigationInk();

  // Articles state with localStorage caching for persistence across studio edits
  const [articles, setArticles] = useState<Article[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('anand_field_notes');
        if (saved) {
          const parsed: Article[] = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            const existingIds = new Set(parsed.map((a) => a.id));
            const newBuiltIns = FIELD_NOTES_ARTICLES.filter((a) => !existingIds.has(a.id));
            return newBuiltIns.length > 0 ? [...newBuiltIns, ...parsed] : parsed;
          }
        }
      } catch (err) {
        console.warn('Failed to parse cached articles:', err);
      }
    }
    return FIELD_NOTES_ARTICLES;
  });

  // Navigation & Route state
  const [currentRoute, setCurrentRoute] = useState<string>('/');
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const isInitialLoad = useRef(true);
  const writingPage = isWritingPage(currentRoute);

  // Inertia momentum scrolling with Lenis (respects MOTION toggle)
  useEffect(() => {
    if (!motionEnabled) {
      return;
    }

    const lenis = new Lenis({
      // Wheel input uses lerp; timed easing is reserved for section links.
      lerp: 0.08,
      wheelMultiplier: 0.9,
      smoothWheel: true,
      syncTouch: false,
    });

    let animationFrameId = 0;
    function raf(time: number) {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    }
    animationFrameId = requestAnimationFrame(raf);

    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    return () => {
      cancelAnimationFrame(animationFrameId);
      lenis.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, [motionEnabled]);

  const smoothScrollTo = useCallback(
    (target: string | number) => {
      const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
      const scrollBehavior: ScrollBehavior = motionEnabled ? 'smooth' : 'auto';

      if (typeof target === 'number') {
        if (lenis && motionEnabled) {
          lenis.scrollTo(target, sectionScrollMotion);
        } else {
          window.scrollTo({ top: target, behavior: scrollBehavior });
        }
        return;
      }

      const el = document.getElementById(target);
      if (el) {
        if (lenis && motionEnabled) {
          lenis.scrollTo(el, { offset: -64, ...sectionScrollMotion });
        } else {
          el.scrollIntoView({ behavior: scrollBehavior });
        }
      }
    },
    [motionEnabled]
  );

  // Handle URL route resolution from both hash and pathname
  const resolveCurrentRoute = useCallback(() => {
    if (window.location.pathname === '/writing/selected' && !window.location.hash) {
      window.history.replaceState(window.history.state, '', '/#writing-selected');
    }
    const hash = window.location.hash === '#writing-journal' ? '#writing-article' : window.location.hash;
    if (hash !== window.location.hash) {
      window.history.replaceState(window.history.state, '', hash);
    }
    const pathname = window.location.pathname;

    // A section hash can be left in the address bar after a previous visit.
    // Home always opens at the hero, while case-study, essay, and studio routes remain direct links.
    if (
      isInitialLoad.current &&
      hash &&
      hash !== '#home' &&
      hash !== '#' &&
      hash !== '#studio' &&
      hash !== '#design' &&
      !isWritingPage(`/${hash}`) &&
      !hash.includes('/')
    ) {
      isInitialLoad.current = false;
      window.history.replaceState(null, '', `${pathname}${window.location.search}`);
      setSelectedProject(null);
      setSelectedArticle(null);
      setCurrentRoute('/');
      window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'auto' }));
      return;
    }

    isInitialLoad.current = false;

    if (hash === '#studio' || hash === '#/studio' || pathname === '/studio') {
      setCurrentRoute('/studio');
      setSelectedProject(null);
      setSelectedArticle(null);
      return;
    }

    if (isWritingPage(`/${hash}`)) {
      setSelectedProject(null);
      setSelectedArticle(null);
      setCurrentRoute(`/${hash}`);
      window.requestAnimationFrame(() => {
        if (window.location.hash === hash) jumpToScrollTop(0);
      });
      return;
    }
    let projectSlug = '';
    if (hash.startsWith('#work/')) {
      projectSlug = hash.replace('#work/', '');
    } else if (hash.startsWith('#/work/')) {
      projectSlug = hash.replace('#/work/', '');
    } else if (pathname.startsWith('/work/')) {
      projectSlug = pathname.replace('/work/', '');
    }

    if (projectSlug) {
      const matched = SELECTED_PROJECTS.find(
        (p) => p.slug === projectSlug || p.id === projectSlug
      );
      if (matched) {
        setSelectedProject(matched);
        setSelectedArticle(null);
        setCurrentRoute(`/work/${matched.slug}`);
        return;
      }
    }

    let articleSlug = '';
    if (hash.startsWith('#writing/')) {
      articleSlug = hash.replace('#writing/', '');
    } else if (hash.startsWith('#/writing/')) {
      articleSlug = hash.replace('#/writing/', '');
    } else if (pathname.startsWith('/writing/')) {
      articleSlug = pathname.replace('/writing/', '');
    }

    if (articleSlug) {
      const matched = articles.find(
        (a) => a.slug === articleSlug || a.id === articleSlug
      );
      if (matched) {
        setSelectedArticle(matched);
        setSelectedProject(null);
        setCurrentRoute(`/writing/${matched.slug}`);
        return;
      }
    }

    if (hash && hash !== '#home' && hash !== '#' && !hash.includes('/')) {
      setSelectedProject(null);
      setSelectedArticle(null);
      setCurrentRoute(`/${hash}`);
      const sectionId = hash.replace('#', '');
      // The archive restores the originating artwork and scroll after its exhibition closes.
      if (!window.history.state?.designArchiveReturn) {
        const fromHeader = window.history.state?.primaryNavigation === true;
        window.setTimeout(() => {
          if (window.location.hash !== hash) return;
          if (fromHeader) {
            const target = document.getElementById(sectionId);
            if (target) jumpToScrollTop(getHeaderScrollTop(target));
            return;
          }
          smoothScrollTo(sectionId);
        }, 60);
      }
      return;
    }

    setSelectedProject(null);
    setSelectedArticle(null);
    setCurrentRoute('/');
    if (!hash && window.history.state?.primaryNavigation === true) {
      const top = window.history.state.primaryScrollTop ?? 0;
      window.requestAnimationFrame(() => {
        if (!window.location.hash && window.location.pathname === pathname) jumpToScrollTop(top);
      });
    }
  }, [articles, smoothScrollTo]);

  useEffect(() => {
    resolveCurrentRoute();
    window.addEventListener('hashchange', resolveCurrentRoute);
    window.addEventListener('popstate', resolveCurrentRoute);
    return () => {
      window.removeEventListener('hashchange', resolveCurrentRoute);
      window.removeEventListener('popstate', resolveCurrentRoute);
    };
  }, [resolveCurrentRoute]);

  const handleSelectProject = (project: ProjectEntry) => {
    setSelectedProject(project);
    setSelectedArticle(null);
    setCurrentRoute(`/work/${project.slug}`);
    window.location.hash = `#work/${project.slug}`;
  };

  const openPortfolioDetail = (
    route: string,
    label: string,
    origin: NavOrigin,
    preload: () => Promise<unknown>,
    select: () => void,
  ) => {
    // Start loading during the cover so the reader sees the detail rather than its fallback.
    void preload().catch(() => {});
    playNavigationInk(label, origin, () => {
      const { pathname, search, hash } = window.location;
      if (pathname === '/' && !hash) {
        window.history.replaceState({
          ...window.history.state,
          primaryNavigation: true,
          primaryScrollTop: window.scrollY,
        }, '');
      }
      // Assigning location.hash would dispatch hashchange and remove the ink before its reveal.
      window.history.pushState({}, '', '/' + search + '#' + route.slice(1));
      flushSync(() => {
        select();
        setCurrentRoute(route);
      });
      jumpToScrollTop(0);
      requestAnimationFrame(() => {
        const main = document.getElementById('main-content');
        if (!main) return;
        main.tabIndex = -1;
        main.focus({ preventScroll: true });
      });
    });
  };

  const handleOpenSelectedProject = (project: ProjectEntry, label: string, origin: NavOrigin) => {
    openPortfolioDetail('/work/' + project.slug, label.toUpperCase(), origin, loadProjectCaseStudy, () => {
      setSelectedProject(project);
      setSelectedArticle(null);
    });
  };

  const handleOpenArticle = (article: Article, origin: NavOrigin) => {
    openPortfolioDetail('/writing/' + article.slug, 'ARTICLE', origin, loadArticleReadingView, () => {
      setSelectedArticle(article);
      setSelectedProject(null);
    });
  };


  const handleBackToWork = () => {
    setSelectedProject(null);
    setCurrentRoute('/#work');
    window.location.hash = '#work';
    window.setTimeout(() => {
      smoothScrollTo('work');
    }, 60);
  };

  const handleNavigate = (path: string) => {
    if (path === '/') {
      setSelectedProject(null);
      setSelectedArticle(null);
      setCurrentRoute('/');
      window.location.hash = '';
      smoothScrollTo(0);
      return;
    }

    if (path === '/studio') {
      setSelectedProject(null);
      setSelectedArticle(null);
      setCurrentRoute('/studio');
      window.location.hash = '#studio';
      smoothScrollTo(0);
      return;
    }

    if (isWritingPage(path)) {
      setSelectedProject(null);
      setSelectedArticle(null);
      setCurrentRoute(path);
      window.location.hash = path.slice(1);
      window.requestAnimationFrame(() => jumpToScrollTop(0));
      return;
    }
    if (path.startsWith('/#')) {
      const targetId = path.replace('/#', '');
      if (selectedProject || selectedArticle || writingPage || currentRoute === '/studio') {
        setSelectedProject(null);
        setSelectedArticle(null);
        setCurrentRoute(path);
        window.location.hash = `#${targetId}`;
        window.setTimeout(() => {
          smoothScrollTo(targetId);
        }, 80);
      } else {
        window.location.hash = `#${targetId}`;
        smoothScrollTo(targetId);
      }
    }
  };

  const handlePrimaryNavigate = (path: string, label: string, origin: NavOrigin, keyboard: boolean) => {
    const home = path === '/';
    if (!home && !path.startsWith('/#')) {
      handleNavigate(path);
      return;
    }
    const writingDestination = isWritingPage(path);
    const hash = home ? '' : path.slice(1);
    const id = home ? 'main-content' : writingDestination ? 'writing-page' : hash.slice(1);
    if (window.location.pathname === '/' && window.location.hash === hash) {
      const sectionTop = document.getElementById(id)?.getBoundingClientRect().top;
      if (home || writingDestination ? window.scrollY < 2
        : sectionTop !== undefined && sectionTop >= 0 && sectionTop < 100) return;
    }

    playNavigationInk(label, origin, () => {
      const { pathname, search } = window.location;
      if (pathname !== '/' || window.location.hash !== hash) {
        if (pathname === '/' && !window.location.hash) {
          window.history.replaceState({
            ...window.history.state,
            primaryNavigation: true,
            primaryScrollTop: window.scrollY,
          }, '');
        }
        window.history.pushState({ primaryNavigation: true }, '', '/' + (pathname === '/' ? search : '') + hash);
      }
      flushSync(() => {
        setSelectedProject(null);
        setSelectedArticle(null);
        setCurrentRoute(path);
      });
      const target = document.getElementById(id);
      if (!target) return;
      jumpToScrollTop(home || writingDestination ? 0 : getHeaderScrollTop(target));
      if (keyboard || document.activeElement === document.body) {
        const heading = target.querySelector<HTMLElement>(home || writingDestination ? 'h1' : 'h2') ?? target;
        if (!heading.hasAttribute('tabindex')) {
          heading.tabIndex = -1;
          heading.addEventListener('blur', () => heading.removeAttribute('tabindex'), { once: true });
        }
        heading.focus({ preventScroll: true });
      }
    });
  };

  const handleSaveArticle = (savedArticle: Article) => {
    setArticles((prev) => {
      const existingIdx = prev.findIndex((a) => a.id === savedArticle.id);
      const updated =
        existingIdx >= 0
          ? prev.map((a, i) => (i === existingIdx ? savedArticle : a))
          : [savedArticle, ...prev];
      try {
        localStorage.setItem('anand_field_notes', JSON.stringify(updated));
      } catch (err) {
        console.warn('LocalStorage save error:', err);
      }
      return updated;
    });
  };

  const handleDeleteArticle = (id: string) => {
    setArticles((prev) => {
      const updated = prev.filter((a) => a.id !== id);
      try {
        localStorage.setItem('anand_field_notes', JSON.stringify(updated));
      } catch (err) {
        console.warn('LocalStorage save error:', err);
      }
      return updated;
    });
  };

  return (
    <div className="relative min-h-screen bg-[var(--bg-gallery)] text-[var(--text-ink)] antialiased selection:bg-[#C9241B] selection:text-[#FAFAFA]">
      {/* Liquid Difference-Blend Cursor (Desktop pointer:fine + Motion enabled) */}
      <LiquidCursor />

      {/* Sticky Swiss Navbar */}
      <Navbar currentPath={currentRoute} onNavigate={handlePrimaryNavigate} />

      <main id="main-content" className="relative z-10">
        <Suspense fallback={<div className="min-h-[50vh] px-6 py-12 micro-label" role="status">Loading page...</div>}>
        {selectedProject ? (
          <ProjectCaseStudyView
            project={selectedProject}
            allProjects={SELECTED_PROJECTS}
            onBackToWork={handleBackToWork}
            onSelectProject={handleSelectProject}
          />
        ) : selectedArticle ? (
          <ArticleReadingView
            article={selectedArticle}
            onBackToWriting={(origin, keyboard = true) => handlePrimaryNavigate(
              '/#writing-article',
              'ARTICLE',
              origin ?? { x: window.innerWidth / 2, y: window.innerHeight / 2 },
              keyboard,
            )}
          />
        ) : writingPage ? (
          <FieldNotesSection
            articles={articles}
            onOpenArticle={handleOpenArticle}
            onNavigateWriting={handlePrimaryNavigate}
            section={getWritingSection(currentRoute.slice(2))}
            standalone
          />
        ) : currentRoute === '/studio' ? (
          <WritingStudioView
            articles={articles}
            onSaveArticle={handleSaveArticle}
            onDeleteArticle={handleDeleteArticle}
            onExitStudio={() => handleNavigate('/')}
          />
        ) : (
          <>
            {/* 1. Gallery Ground: Pure Swiss Editorial Hero */}
            <Hero
              onExploreWork={() => handleNavigate('/#work')}
              onExploreWriting={() => handleNavigate('/#writing')}
              onContact={() => handleNavigate('/#contact')}
            />

            {/* 2. Matte Charcoal: Consolidated Workflow & Editorial Principles */}
            <WorkflowPrinciplesBand />

            {/* 3. Gallery Ground: Selected Work */}
            <SelectedWorkSection onOpenProject={handleOpenSelectedProject} />

            {/* 4. Writing & Essays */}
            <FieldNotesSection
              articles={articles}
              onOpenArticle={handleOpenArticle}
              onNavigateWriting={handlePrimaryNavigate}
            />

            {/* 5. Strategy Vault */}
            <StrategyVaultSection />

            {/* 6. Design Archive */}
            <DesignGallery />

            {/* 7. Gallery Ground: About & Credentials */}
            <AboutPhilosophy />
            <CredentialsSection />

            {/* 8. Matte Charcoal: Contact */}
            <ContactSection />
          </>
        )}
        </Suspense>
      </main>

      {/* Matte Charcoal Footer */}
      <Footer onNavigate={handleNavigate} />

      <ThemeTogglePill />

    </div>
  );
}

export default function App() {
  return (
    <ThemeMotionProvider>
      <PortalProvider>
        <PortfolioIntro>
          <PortfolioShell />
        </PortfolioIntro>
      </PortalProvider>
    </ThemeMotionProvider>
  );
}
