import React, { useState } from 'react';
import { ArrowLeft, Plus, Edit3, Trash2, Globe, FileText, Check, AlertTriangle, Eye, ShieldCheck, Key, RefreshCw } from 'lucide-react';
import { Article } from '../data/articles.ts';
import { ADMIN_ALLOWLIST, isAuthorizedAdmin } from '../config/admin.ts';
import { slugify } from '../utils/logic.ts';

interface WritingStudioViewProps {
  articles: Article[];
  onSaveArticle: (article: Article) => void;
  onDeleteArticle: (id: string) => void;
  onExitStudio: () => void;
}

export const WritingStudioView: React.FC<WritingStudioViewProps> = ({
  articles,
  onSaveArticle,
  onDeleteArticle,
  onExitStudio,
}) => {
  // Authentication state
  const [currentUserEmail, setCurrentUserEmail] = useState<string | null>(null);
  const [authInput, setAuthInput] = useState<string>('anan.convo@gmail.com');
  const [authError, setAuthError] = useState<string | null>(null);

  // Editor mode
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState<boolean>(false);
  const [previewTab, setPreviewTab] = useState<'edit' | 'preview'>('edit');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [saveToast, setSaveToast] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<Article>>({
    title: '',
    slug: '',
    subtitle: '',
    category: 'CONTENT STRATEGY',
    body: '',
    tags: [],
    coverImageUrl: '',
    seoTitle: '',
    seoDescription: '',
    status: 'DRAFT',
  });
  const [rawTags, setRawTags] = useState<string>('');

  const isAuthenticated = isAuthorizedAdmin(currentUserEmail);

  const handleLogin = (email: string) => {
    if (isAuthorizedAdmin(email)) {
      setCurrentUserEmail(email);
      setAuthError(null);
    } else {
      setAuthError(`Access denied. The account "${email}" is not on the administrator allowlist.`);
    }
  };

  const handleSignOut = () => {
    setCurrentUserEmail(null);
    setEditingArticle(null);
    setIsCreatingNew(false);
  };

  const startNewArticle = () => {
    setIsCreatingNew(true);
    setEditingArticle(null);
    setFormData({
      id: `article-${Date.now()}`,
      title: '',
      headline: '',
      slug: '',
      subtitle: '',
      category: 'CONTENT STRATEGY',
      publishedAt: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      readingTimeMinutes: 4,
      author: 'Anand',
      body: '',
      tags: [],
      status: 'DRAFT',
      seoTitle: '',
      seoDescription: '',
    });
    setRawTags('');
    setPreviewTab('edit');
  };

  const startEditArticle = (art: Article) => {
    setEditingArticle(art);
    setIsCreatingNew(false);
    setFormData({ ...art });
    setRawTags(art.tags?.join(', ') || '');
    setPreviewTab('edit');
  };

  const handleTitleChange = (title: string) => {
    setFormData((prev) => ({
      ...prev,
      title,
      headline: title,
      slug: prev.slug || slugify(title),
      seoTitle: prev.seoTitle || `${title} — Anand`,
    }));
  };

  const handleAutoGenerateSlug = () => {
    if (formData.title) {
      setFormData((prev) => ({
        ...prev,
        slug: slugify(prev.title || ''),
      }));
    }
  };

  const handleSave = (targetStatus?: 'DRAFT' | 'PUBLISHED') => {
    if (!formData.title || formData.title.trim().length === 0) {
      alert('Please enter an article title.');
      return;
    }

    const finalSlug = formData.slug || slugify(formData.title);
    const tagsArray = rawTags.split(',').map((t) => t.trim()).filter(Boolean);
    const wordsCount = (formData.body || '').trim().split(/\s+/).filter(Boolean).length;
    const estTime = Math.max(1, Math.ceil(wordsCount / 200));

    const finalArticle: Article = {
      id: formData.id || editingArticle?.id || `article-${Date.now()}`,
      slug: finalSlug,
      title: formData.title,
      headline: formData.headline || formData.title,
      subtitle: formData.subtitle || '',
      category: (formData.category as any) || 'CONTENT STRATEGY',
      publishedAt: formData.publishedAt || new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      readingTimeMinutes: estTime,
      author: 'Anand',
      pullQuote: formData.pullQuote,
      body: formData.body || '',
      tags: tagsArray,
      status: targetStatus || formData.status || 'DRAFT',
      coverImageUrl: formData.coverImageUrl,
      seoTitle: formData.seoTitle || `${formData.title} — Anand`,
      seoDescription: formData.seoDescription || formData.subtitle || '',
    };

    onSaveArticle(finalArticle);
    setSaveToast(`Article "${finalArticle.title}" saved successfully as ${finalArticle.status}.`);
    setTimeout(() => setSaveToast(null), 3000);
    setIsCreatingNew(false);
    setEditingArticle(null);
  };

  const handleDelete = (id: string) => {
    onDeleteArticle(id);
    setDeleteConfirmId(null);
    if (editingArticle?.id === id) {
      setEditingArticle(null);
      setIsCreatingNew(false);
    }
    setSaveToast('Article deleted successfully.');
    setTimeout(() => setSaveToast(null), 3000);
  };

  // If NOT authenticated, show the authentication gate
  if (!isAuthenticated) {
    return (
      <div className="pt-32 pb-32 min-h-screen flex items-center justify-center px-6">
        <div className="max-w-md w-full border border-[#D8D2C7] dark:border-[#383632] bg-[#F5F2EB] dark:bg-[#1D1C19] p-8 sm:p-10 shadow-lg rounded-sm text-[#242421] dark:text-[#F5F2EB]">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#D8D2C7] dark:border-[#383632]">
            <div className="flex items-center gap-2">
              <span className="font-serif italic text-2xl">a.</span>
              <span className="text-xs font-mono uppercase tracking-widest text-[#A34D3E] dark:text-[#C76654] font-medium">
                Writing Studio
              </span>
            </div>
            <button
              onClick={onExitStudio}
              className="text-xs font-mono text-[#77766F] dark:text-[#9E9C94] hover:text-[#242421] dark:hover:text-[#F5F2EB] transition-colors cursor-pointer"
            >
              Exit to Portfolio
            </button>
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl font-normal mb-3">
            Administrator Gateway
          </h2>

          <p className="text-xs sm:text-sm text-[#77766F] dark:text-[#9E9C94] leading-relaxed mb-6 font-light">
            Authorized administrative access for publishing and managing Field Notes essays without editing code. 
            Access is strictly governed by the administrator allowlist.
          </p>

          {/* Backend Status Notice */}
          <div className="p-4 bg-white/60 dark:bg-[#242421]/40 border border-[#D8D2C7] dark:border-[#383632] rounded-xs mb-6 text-xs font-mono space-y-2">
            <div className="flex items-center gap-2 text-[#A34D3E] dark:text-[#C76654] font-medium">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Firebase Cloud Integration Ready</span>
            </div>
            <p className="text-[#77766F] dark:text-[#9E9C94] text-[11px] leading-relaxed">
              Google AI Studio Firebase Setup (Cloud Firestore & Google Auth) is prepared. You can unlock the studio in administrator verification mode using the allowlisted account below.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#77766F] dark:text-[#9E9C94] mb-1.5">
                Authorized Administrator Email
              </label>
              <input
                type="email"
                value={authInput}
                onChange={(e) => setAuthInput(e.target.value)}
                className="w-full px-3.5 py-2 text-sm bg-white dark:bg-[#242421] border border-[#D8D2C7] dark:border-[#383632] rounded-xs text-[#242421] dark:text-[#F5F2EB] font-mono focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-[#242421]"
              />
            </div>

            {authError && (
              <p className="text-xs text-red-600 dark:text-red-400 font-mono">
                {authError}
              </p>
            )}

            <button
              onClick={() => handleLogin(authInput)}
              className="w-full py-2.5 px-4 bg-[#242421] hover:bg-[#242421]/90 text-[#F5F2EB] dark:bg-[#F5F2EB] dark:hover:bg-[#F5F2EB]/90 dark:text-[#242421] text-xs font-mono uppercase tracking-wider rounded-xs transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-xs"
            >
              <Key className="w-4 h-4" />
              <span>Verify & Access Studio</span>
            </button>
          </div>

          <div className="mt-8 pt-4 border-t border-[#D8D2C7] dark:border-[#383632] text-[11px] font-mono text-[#77766F] dark:text-[#9E9C94]">
            Configured Allowlist: <code className="text-[#A34D3E] dark:text-[#C76654]">{ADMIN_ALLOWLIST[0]}</code>
          </div>
        </div>
      </div>
    );
  }

  // If AUTHENTICATED, show full writing studio
  return (
    <div className="pt-28 md:pt-36 pb-32 max-w-[1600px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20">
      {/* Studio Banner & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#D8D2C7] dark:border-[#383632] mb-10">
        <div className="flex items-center gap-3">
          <button
            onClick={onExitStudio}
            className="group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#77766F] dark:text-[#9E9C94] hover:text-[#242421] dark:hover:text-[#F5F2EB] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            <span>Return to Portfolio</span>
          </button>
          <span className="text-[#D8D2C7] dark:text-[#383632]">/</span>
          <div className="flex items-center gap-2 text-xs font-mono text-[#A34D3E] dark:text-[#C76654]">
            <ShieldCheck className="w-4 h-4" />
            <span>Authenticated: {currentUserEmail}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={startNewArticle}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#242421] text-[#F5F2EB] dark:bg-[#F5F2EB] dark:text-[#242421] text-xs font-mono uppercase tracking-wider rounded-xs cursor-pointer hover:opacity-90 transition-opacity"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Article</span>
          </button>

          <button
            onClick={handleSignOut}
            className="px-3 py-2 border border-[#D8D2C7] dark:border-[#383632] text-xs font-mono uppercase tracking-wider text-[#77766F] dark:text-[#9E9C94] hover:text-[#242421] dark:hover:text-[#F5F2EB] rounded-xs cursor-pointer transition-colors"
          >
            Sign Out
          </button>
        </div>
      </div>

      {/* Toast Notification */}
      {saveToast && (
        <div className="mb-6 p-4 bg-[#242421] text-[#F5F2EB] dark:bg-[#F5F2EB] dark:text-[#242421] text-xs font-mono rounded-xs flex items-center justify-between animate-in fade-in">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
            <span>{saveToast}</span>
          </div>
          <button onClick={() => setSaveToast(null)} className="text-xs opacity-75 hover:opacity-100">✕</button>
        </div>
      )}

      {/* Main Studio Area */}
      {isCreatingNew || editingArticle ? (
        /* Article Editor & Live Preview */
        <div className="space-y-8 animate-in fade-in duration-200">
          <div className="flex items-center justify-between pb-4 border-b border-[#D8D2C7] dark:border-[#383632]">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#242421] dark:text-[#F5F2EB]">
              {isCreatingNew ? 'Create New Field Note' : `Editing: ${editingArticle?.title}`}
            </h2>

            {/* Edit / Preview Tabs */}
            <div className="inline-flex items-center p-1 bg-white/60 dark:bg-[#242421]/60 border border-[#D8D2C7] dark:border-[#383632] rounded-xs">
              <button
                onClick={() => setPreviewTab('edit')}
                className={`px-3 py-1 text-xs font-mono uppercase tracking-wider rounded-xs cursor-pointer ${
                  previewTab === 'edit'
                    ? 'bg-[#242421] text-[#F5F2EB] dark:bg-[#F5F2EB] dark:text-[#242421]'
                    : 'text-[#77766F] dark:text-[#9E9C94]'
                }`}
              >
                Editor
              </button>
              <button
                onClick={() => setPreviewTab('preview')}
                className={`px-3 py-1 text-xs font-mono uppercase tracking-wider rounded-xs cursor-pointer ${
                  previewTab === 'preview'
                    ? 'bg-[#242421] text-[#F5F2EB] dark:bg-[#F5F2EB] dark:text-[#242421]'
                    : 'text-[#77766F] dark:text-[#9E9C94]'
                }`}
              >
                Live Preview
              </button>
            </div>
          </div>

          {previewTab === 'edit' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Primary Content Column */}
              <div className="lg:col-span-8 space-y-6">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#77766F] dark:text-[#9E9C94] mb-1.5">
                    Headline / Title *
                  </label>
                  <input
                    type="text"
                    value={formData.title || ''}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    placeholder="e.g. The Architecture of Moral Conviction"
                    className="w-full px-4 py-3 font-serif text-2xl bg-white dark:bg-[#242421] border border-[#D8D2C7] dark:border-[#383632] rounded-xs text-[#242421] dark:text-[#F5F2EB]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#77766F] dark:text-[#9E9C94] mb-1.5">
                    Subtitle / Excerpt
                  </label>
                  <textarea
                    rows={2}
                    value={formData.subtitle || ''}
                    onChange={(e) => setFormData((p) => ({ ...p, subtitle: e.target.value }))}
                    placeholder="Brief editorial thesis or introduction..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#242421] border border-[#D8D2C7] dark:border-[#383632] rounded-xs text-[#242421] dark:text-[#F5F2EB]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#77766F] dark:text-[#9E9C94] mb-1.5">
                    Optional Pull Quote
                  </label>
                  <input
                    type="text"
                    value={formData.pullQuote || ''}
                    onChange={(e) => setFormData((p) => ({ ...p, pullQuote: e.target.value }))}
                    placeholder="Memorable statement highlighted in editorial column..."
                    className="w-full px-3.5 py-2 text-sm bg-white dark:bg-[#242421] border border-[#D8D2C7] dark:border-[#383632] rounded-xs text-[#242421] dark:text-[#F5F2EB]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#77766F] dark:text-[#9E9C94] mb-1.5">
                    Article Body (Markdown Supported) *
                  </label>
                  <textarea
                    rows={16}
                    value={formData.body || ''}
                    onChange={(e) => setFormData((p) => ({ ...p, body: e.target.value }))}
                    placeholder="Write in standard Markdown (### Subheadings, **bold**, 1. lists)..."
                    className="w-full p-4 font-mono text-sm leading-relaxed bg-white dark:bg-[#242421] border border-[#D8D2C7] dark:border-[#383632] rounded-xs text-[#242421] dark:text-[#F5F2EB]"
                  />
                </div>
              </div>

              {/* Settings / Metadata Column */}
              <div className="lg:col-span-4 space-y-6 bg-white/40 dark:bg-[#242421]/30 p-6 border border-[#D8D2C7] dark:border-[#383632] rounded-xs">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider text-[#77766F] dark:text-[#9E9C94]">
                      URL Slug *
                    </label>
                    <button
                      type="button"
                      onClick={handleAutoGenerateSlug}
                      className="text-[11px] font-mono text-[#A34D3E] dark:text-[#C76654] hover:underline cursor-pointer"
                    >
                      Generate from title
                    </button>
                  </div>
                  <input
                    type="text"
                    value={formData.slug || ''}
                    onChange={(e) => setFormData((p) => ({ ...p, slug: e.target.value }))}
                    placeholder="article-slug"
                    className="w-full px-3 py-2 text-xs font-mono bg-white dark:bg-[#242421] border border-[#D8D2C7] dark:border-[#383632] rounded-xs text-[#242421] dark:text-[#F5F2EB]"
                  />
                  <div className="text-[10px] font-mono text-[#77766F] dark:text-[#9E9C94] mt-1">
                    Route: /writing/{formData.slug || 'slug'}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#77766F] dark:text-[#9E9C94] mb-1.5">
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData((p) => ({ ...p, category: e.target.value as any }))}
                    className="w-full px-3 py-2 text-xs font-mono bg-white dark:bg-[#242421] border border-[#D8D2C7] dark:border-[#383632] rounded-xs text-[#242421] dark:text-[#F5F2EB]"
                  >
                    <option value="CONTENT STRATEGY">CONTENT STRATEGY</option>
                    <option value="BRAND ARCHITECTURE">BRAND ARCHITECTURE</option>
                    <option value="EDITORIAL STORYTELLING">EDITORIAL STORYTELLING</option>
                    <option value="CULTURE & BEHAVIOUR">CULTURE & BEHAVIOUR</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#77766F] dark:text-[#9E9C94] mb-1.5">
                    Tags (Comma Separated)
                  </label>
                  <input
                    type="text"
                    value={rawTags}
                    onChange={(e) => setRawTags(e.target.value)}
                    placeholder="Brand Strategy, Writing, Research"
                    className="w-full px-3 py-2 text-xs font-mono bg-white dark:bg-[#242421] border border-[#D8D2C7] dark:border-[#383632] rounded-xs text-[#242421] dark:text-[#F5F2EB]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#77766F] dark:text-[#9E9C94] mb-1.5">
                    Cover Image URL (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.coverImageUrl || ''}
                    onChange={(e) => setFormData((p) => ({ ...p, coverImageUrl: e.target.value }))}
                    placeholder="/src/assets/images/cover.jpg"
                    className="w-full px-3 py-2 text-xs font-mono bg-white dark:bg-[#242421] border border-[#D8D2C7] dark:border-[#383632] rounded-xs text-[#242421] dark:text-[#F5F2EB]"
                  />
                </div>

                <div className="pt-4 border-t border-[#D8D2C7] dark:border-[#383632] space-y-3">
                  <div className="text-xs font-mono uppercase tracking-wider text-[#A34D3E] dark:text-[#C76654] font-medium">
                    Search Engine Optimization
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-[#77766F] dark:text-[#9E9C94] mb-1">
                      SEO Title
                    </label>
                    <input
                      type="text"
                      value={formData.seoTitle || ''}
                      onChange={(e) => setFormData((p) => ({ ...p, seoTitle: e.target.value }))}
                      placeholder="Title | Anand"
                      className="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-[#242421] border border-[#D8D2C7] dark:border-[#383632] rounded-xs text-[#242421] dark:text-[#F5F2EB]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-[#77766F] dark:text-[#9E9C94] mb-1">
                      SEO Description
                    </label>
                    <textarea
                      rows={2}
                      value={formData.seoDescription || ''}
                      onChange={(e) => setFormData((p) => ({ ...p, seoDescription: e.target.value }))}
                      placeholder="Meta description for search crawlers..."
                      className="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-[#242421] border border-[#D8D2C7] dark:border-[#383632] rounded-xs text-[#242421] dark:text-[#F5F2EB]"
                    />
                  </div>
                </div>

                {/* Save and Publish Buttons */}
                <div className="pt-6 border-t border-[#D8D2C7] dark:border-[#383632] space-y-2">
                  <button
                    type="button"
                    onClick={() => handleSave('PUBLISHED')}
                    className="w-full py-2.5 bg-[#242421] hover:bg-[#242421]/90 text-[#F5F2EB] dark:bg-[#F5F2EB] dark:hover:bg-[#F5F2EB]/90 dark:text-[#242421] text-xs font-mono uppercase tracking-wider rounded-xs cursor-pointer transition-colors"
                  >
                    Publish to Field Notes
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSave('DRAFT')}
                    className="w-full py-2 border border-[#D8D2C7] dark:border-[#383632] text-xs font-mono uppercase tracking-wider text-[#242421] dark:text-[#F5F2EB] hover:bg-white dark:hover:bg-[#1D1C19] rounded-xs cursor-pointer transition-colors"
                  >
                    Save as Draft
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsCreatingNew(false);
                      setEditingArticle(null);
                    }}
                    className="w-full py-1.5 text-xs font-mono text-[#77766F] dark:text-[#9E9C94] hover:text-[#242421] dark:hover:text-[#F5F2EB] cursor-pointer"
                  >
                    Cancel Editing
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Live Reading Preview Tab */
            <div className="p-8 sm:p-12 border border-[#D8D2C7] dark:border-[#383632] bg-white/40 dark:bg-[#242421]/30 rounded-xs max-w-3xl mx-auto">
              <div className="text-xs font-mono uppercase tracking-widest text-[#A34D3E] dark:text-[#C76654] mb-3">
                {formData.category} · PREVIEW MODE
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#242421] dark:text-[#F5F2EB] mb-4">
                {formData.title || 'Untitled Article'}
              </h1>
              <p className="font-serif italic text-lg sm:text-xl text-[#77766F] dark:text-[#9E9C94] mb-6 font-light">
                {formData.subtitle}
              </p>
              {formData.pullQuote && (
                <div className="p-6 my-6 border-l-2 border-[#A34D3E] dark:border-[#C76654] bg-[#242421]/5 dark:bg-[#F5F2EB]/5 font-serif italic text-lg text-[#242421] dark:text-[#F5F2EB]">
                  "{formData.pullQuote}"
                </div>
              )}
              <div className="font-sans text-base sm:text-lg leading-relaxed text-[#242421]/85 dark:text-[#F5F2EB]/85 font-light whitespace-pre-wrap">
                {formData.body || 'Article body content will appear here...'}
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Article Table / Inventory */
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-3xl font-normal text-[#242421] dark:text-[#F5F2EB]">
              Articles & Manuscripts ({articles.length})
            </h2>
            <div className="text-xs font-mono text-[#77766F] dark:text-[#9E9C94]">
              Public readers only see PUBLISHED articles.
            </div>
          </div>

          <div className="border border-[#D8D2C7] dark:border-[#383632] rounded-xs overflow-hidden bg-white/40 dark:bg-[#242421]/30">
            <table className="w-full text-left border-collapse text-xs font-mono">
              <thead>
                <tr className="border-b border-[#D8D2C7] dark:border-[#383632] bg-[#F5F2EB] dark:bg-[#1D1C19] text-[#77766F] dark:text-[#9E9C94]">
                  <th className="py-3 px-4 uppercase tracking-wider font-medium">Status</th>
                  <th className="py-3 px-4 uppercase tracking-wider font-medium">Title & Category</th>
                  <th className="py-3 px-4 uppercase tracking-wider font-medium hidden sm:table-cell">Slug</th>
                  <th className="py-3 px-4 uppercase tracking-wider font-medium hidden md:table-cell">Published Date</th>
                  <th className="py-3 px-4 uppercase tracking-wider font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D8D2C7]/60 dark:divide-[#383632]/60">
                {articles.map((art) => (
                  <tr key={art.id} className="hover:bg-white dark:hover:bg-[#242421]/60 transition-colors">
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`inline-block px-2 py-0.5 text-[10px] uppercase tracking-wider font-medium rounded-xs ${
                          art.status === 'PUBLISHED'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-stone-200 text-stone-800 dark:bg-stone-800 dark:text-stone-300'
                        }`}
                      >
                        {art.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-serif text-base text-[#242421] dark:text-[#F5F2EB] font-normal truncate max-w-xs sm:max-w-md">
                        {art.title}
                      </div>
                      <div className="text-[11px] text-[#A34D3E] dark:text-[#C76654] uppercase tracking-wider">
                        {art.category}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 hidden sm:table-cell text-[#77766F] dark:text-[#9E9C94] truncate max-w-[160px]">
                      /writing/{art.slug}
                    </td>
                    <td className="py-3.5 px-4 hidden md:table-cell text-[#77766F] dark:text-[#9E9C94] whitespace-nowrap">
                      {art.publishedAt}
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap space-x-2">
                      <button
                        onClick={() => startEditArticle(art)}
                        className="p-1.5 text-[#242421] dark:text-[#F5F2EB] hover:text-[#A34D3E] dark:hover:text-[#C76654] transition-colors cursor-pointer"
                        title="Edit Article"
                        aria-label={`Edit ${art.title}`}
                      >
                        <Edit3 className="w-3.5 h-3.5 inline" />
                      </button>
                      <button
                        onClick={() => setDeleteConfirmId(art.id)}
                        className="p-1.5 text-stone-400 hover:text-red-600 transition-colors cursor-pointer"
                        title="Delete Article"
                        aria-label={`Delete ${art.title}`}
                      >
                        <Trash2 className="w-3.5 h-3.5 inline" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal Dialog */}
      {deleteConfirmId && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#242421]/80 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-w-md w-full bg-[#F5F2EB] dark:bg-[#1D1C19] border border-[#D8D2C7] dark:border-[#383632] p-6 rounded-xs shadow-xl space-y-4">
            <h3 className="font-serif text-xl font-normal text-[#242421] dark:text-[#F5F2EB]">
              Confirm Article Deletion
            </h3>
            <p className="text-xs text-[#77766F] dark:text-[#9E9C94] leading-relaxed font-mono">
              Are you certain you wish to delete this article? This action cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-3 py-1.5 text-xs font-mono uppercase tracking-wider text-[#77766F] dark:text-[#9E9C94] hover:text-[#242421] dark:hover:text-[#F5F2EB] cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirmId)}
                className="px-4 py-1.5 bg-red-700 hover:bg-red-800 text-white text-xs font-mono uppercase tracking-wider rounded-xs cursor-pointer transition-colors"
              >
                Delete Article
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
