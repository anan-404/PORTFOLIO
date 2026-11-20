import React, { useState, useEffect, useCallback } from 'react';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar.tsx';
import { Hero } from './components/Hero.tsx';
import { SelectedWorkSection } from './components/SelectedWorkSection.tsx';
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

export default function App() {
  // Theme state
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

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

  // Sync dark theme on <html>
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Silky inertia momentum scrolling inspired by the reference video
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    let animationFrameId: number;
    function raf(time: number) {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    }
    animationFrameId = requestAnimationFrame(raf);

    // Provide window reference for programmatic scrolls
    (window as any).__lenis = lenis;

    return () => {
      cancelAnimationFrame(animationFrameId);
      lenis.destroy();
      delete (window as any).__lenis;
    };
  }, []);

  const smoothScrollTo = useCallback((target: string | number) => {
    const lenis = (window as any).__lenis;
    if (typeof target === 'number') {
      if (lenis) {
        lenis.scrollTo(target, { duration: 1.2 });
      } else {
        window.scrollTo({ top: target, behavior: 'smooth' });
      }
      return;
    }

    const el = document.getElementById(target);
    if (el) {
      if (lenis) {
        lenis.scrollTo(el, { offset: -90, duration: 1.2 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  // Handle URL route resolution from both hash and pathname
  const resolveCurrentRoute = useCallback(() => {
    const hash = window.location.hash;
    const pathname = window.location.pathname;

    // Check Studio
    if (hash === '#studio' || hash === '#/studio' || pathname === '/studio') {
      setCurrentRoute('/studio');
      setSelectedProject(null);
      setSelectedArticle(null);
      return;
    }

    // Check Case Studies: #work/:slug or #/work/:slug or /work/:slug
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

    // Check Field Notes Articles: #writing/:slug or #/writing/:slug or /writing/:slug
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

    // Section jump on homepage
    if (hash && hash !== '#home' && hash !== '#' && !hash.includes('/')) {
      setSelectedProject(null);
      setSelectedArticle(null);
      setCurrentRoute(`/${hash}`);
      const sectionId = hash.replace('#', '');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 50);
      return;
    }

    // Fallback to home
    setSelectedProject(null);
    setSelectedArticle(null);
    setCurrentRoute('/');
  }, [articles]);

  // Hash & Popstate listener
  useEffect(() => {
    resolveCurrentRoute();
    window.addEventListener('hashchange', resolveCurrentRoute);
    window.addEventListener('popstate', resolveCurrentRoute);
    return () => {
      window.removeEventListener('hashchange', resolveCurrentRoute);
      window.removeEventListener('popstate', resolveCurrentRoute);
    };
  }, [resolveCurrentRoute]);

  // Project Selection Handler
  const handleSelectProject = (project: ProjectEntry) => {
    setSelectedProject(project);
    setSelectedArticle(null);
    setCurrentRoute(`/work/${project.slug}`);
    window.location.hash = `#work/${project.slug}`;
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Article Selection Handler
  const handleSelectArticle = (article: Article) => {
    setSelectedArticle(article);
    setSelectedProject(null);
    setCurrentRoute(`/writing/${article.slug}`);
    window.location.hash = `#writing/${article.slug}`;
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Back to Work
  const handleBackToWork = () => {
    setSelectedProject(null);
    setCurrentRoute('/#work');
    window.location.hash = '#work';
    setTimeout(() => {
      smoothScrollTo('work');
    }, 60);
  };

  // Back to Writing
  const handleBackToWriting = () => {
    setSelectedArticle(null);
    setCurrentRoute('/#writing');
    window.location.hash = '#writing';
    setTimeout(() => {
      smoothScrollTo('writing');
    }, 60);
  };

  // Central Navigation Handler (from Navbar & Links)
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
        setTimeout(() => {
          smoothScrollTo(targetId);
        }, 80);
      } else {
        window.location.hash = `#${targetId}`;
        smoothScrollTo(targetId);
      }
    }
  };

  // Article saving from studio
  const handleSaveArticle = (savedArticle: Article) => {
    setArticles((prev) => {
      const existingIdx = prev.findIndex((a) => a.id === savedArticle.id);
      let updated: Article[];
      if (existingIdx >= 0) {
        updated = [...prev];
        updated[existingIdx] = savedArticle;
      } else {
        updated = [savedArticle, ...prev];
      }
      try {
        localStorage.setItem('anand_field_notes', JSON.stringify(updated));
      } catch (err) {
        console.warn('LocalStorage save error:', err);
      }
      return updated;
    });
  };

  // Article deletion from studio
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
    <div className="min-h-screen bg-[#F5F2EB] text-[#242421] dark:bg-[#1D1C19] dark:text-[#F5F2EB] transition-colors duration-200 antialiased selection:bg-[#A34D3E]/20 selection:text-[#A34D3E]">
      {/* Editorial Navigation */}
      <Navbar
        currentPath={currentRoute}
        onNavigate={handleNavigate}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
      />

      <main id="main-content">
        {/* Dedicated Case Study View */}
        {selectedProject ? (
          <ProjectCaseStudyView
            project={selectedProject}
            allProjects={SELECTED_PROJECTS}
            onBackToWork={handleBackToWork}
            onSelectProject={handleSelectProject}
          />
        ) : selectedArticle ? (
          /* Dedicated Article Reading View */
          <ArticleReadingView
            article={selectedArticle}
            onBackToWriting={handleBackToWriting}
          />
        ) : currentRoute === '/studio' ? (
          /* Private Writing Studio View */
          <WritingStudioView
            articles={articles}
            onSaveArticle={handleSaveArticle}
            onDeleteArticle={handleDeleteArticle}
            onExitStudio={() => handleNavigate('/')}
          />
        ) : (
          /* Primary Editorial Homepage */
          <>
            {/* Hero Section */}
            <Hero
              onExploreWork={() => handleNavigate('/#work')}
              onExploreWriting={() => handleNavigate('/#writing')}
            />

            {/* About & Thinking Monograph */}
            <AboutPhilosophy />

            {/* Selected Work Section */}
            <SelectedWorkSection onSelectProject={handleSelectProject} />

            {/* Field Notes Section */}
            <FieldNotesSection
              articles={articles}
              onSelectArticle={handleSelectArticle}
            />

            {/* Credentials & Continued Learning Ribbon */}
            <CredentialsSection />

            {/* Editorial Contact & Inquiry Section */}
            <ContactSection />
          </>
        )}
      </main>

      {/* Colophon Footer */}
      <Footer />
    </div>
  );
}
