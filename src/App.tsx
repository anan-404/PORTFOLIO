import React, { useState, useEffect, useCallback, useRef } from 'react';
import Lenis from 'lenis';
import { ThemeMotionProvider, useThemeMotion } from './context/ThemeMotionContext.tsx';
import { PortalProvider } from './components/PortalTransition.tsx';
import { LiquidCursor } from './components/LiquidCursor.tsx';
import { ThemeTogglePill } from './components/ThemeTogglePill.tsx';
import { Navbar } from './components/Navbar.tsx';
import { Hero } from './components/Hero.tsx';
import { WorkflowPrinciplesBand } from './components/WorkflowPrinciplesBand.tsx';
import { SelectedWorkSection } from './components/SelectedWorkSection.tsx';
import { DesignGallery } from './components/DesignGallery.tsx';
import { StrategyVaultSection } from './components/StrategyVaultSection.tsx';
import { ProjectCaseStudyView } from './components/ProjectCaseStudyView.tsx';
import { FieldNotesSection } from './components/FieldNotesSection.tsx';
import { ArticleReadingView } from './components/ArticleReadingView.tsx';
import { AboutPhilosophy } from './components/AboutPhilosophy.tsx';
import { CredentialsSection } from './components/CredentialsSection.tsx';
import { ContactSection } from './components/ContactSection.tsx';
import { Footer } from './components/Footer.tsx';
import { WritingStudioView } from './components/WritingStudioView.tsx';
import { SELECTED_PROJECTS, ProjectEntry } from './data/projects.ts';
import { FIELD_NOTES_ARTICLES, Article } from './data/articles.ts';

function PortfolioShell() {
  const { motionEnabled } = useThemeMotion();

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

  // Inertia momentum scrolling with Lenis (respects MOTION toggle)
  useEffect(() => {
    if (!motionEnabled) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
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
          lenis.scrollTo(target, { duration: 1.1 });
        } else {
          window.scrollTo({ top: target, behavior: scrollBehavior });
        }
        return;
      }

      const el = document.getElementById(target);
      if (el) {
        if (lenis && motionEnabled) {
          lenis.scrollTo(el, { offset: -64, duration: 1.1 });
        } else {
          el.scrollIntoView({ behavior: scrollBehavior });
        }
      }
    },
    [motionEnabled]
  );

  // Handle URL route resolution from both hash and pathname
  const resolveCurrentRoute = useCallback(() => {
    const hash = window.location.hash;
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
        window.setTimeout(() => {
          smoothScrollTo(sectionId);
        }, 60);
      }
      return;
    }

    setSelectedProject(null);
    setSelectedArticle(null);
    setCurrentRoute('/');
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

  const handleSelectArticle = (article: Article) => {
    setSelectedArticle(article);
    setSelectedProject(null);
    setCurrentRoute(`/writing/${article.slug}`);
    window.location.hash = `#writing/${article.slug}`;
  };

  const handleBackToWork = () => {
    setSelectedProject(null);
    setCurrentRoute('/#work');
    window.location.hash = '#work';
    window.setTimeout(() => {
      smoothScrollTo('work');
    }, 60);
  };

  const handleBackToWriting = () => {
    setSelectedArticle(null);
    setCurrentRoute('/#writing');
    window.location.hash = '#writing';
    window.setTimeout(() => {
      smoothScrollTo('writing');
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

    if (path.startsWith('/#')) {
      const targetId = path.replace('/#', '');
      if (selectedProject || selectedArticle || currentRoute === '/studio') {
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
      <Navbar currentPath={currentRoute} onNavigate={handleNavigate} />

      <main id="main-content" className="relative z-10">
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
            onBackToWriting={handleBackToWriting}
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
            <SelectedWorkSection onSelectProject={handleSelectProject} />
            <DesignGallery />

            {/* 4. Concrete Band: Strategy Vault Brutalist Crimson Index */}
            <StrategyVaultSection />

            {/* 5. Warm Bone Band: Writing & Essays */}
            <FieldNotesSection
              articles={articles}
              onSelectArticle={handleSelectArticle}
            />

            {/* 6. Gallery Ground: About & Credentials */}
            <AboutPhilosophy />
            <CredentialsSection />

            {/* 7. Matte Charcoal: Contact */}
            <ContactSection />
          </>
        )}
      </main>

      {/* Matte Charcoal Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Fixed Bottom-Right Radial Theme Toggle Pill */}
      <ThemeTogglePill />
    </div>
  );
}

export default function App() {
  return (
    <ThemeMotionProvider>
      <PortalProvider>
        <PortfolioShell />
      </PortalProvider>
    </ThemeMotionProvider>
  );
}
