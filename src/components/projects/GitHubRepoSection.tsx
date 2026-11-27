import React, { useState, useEffect, useMemo } from 'react';
import { GitHubRepository } from '../../types';
import { fetchGitHubRepositories } from '../../services/githubService';
import { Button } from '../common/Button';
import {
  Github,
  Star,
  GitFork,
  ExternalLink,
  Search,
  Filter,
  ArrowUpDown,
  RefreshCw,
  Archive,
  Code2,
  Calendar,
  AlertCircle,
  Radio,
} from 'lucide-react';
import clsx from 'clsx';

export const GitHubRepoSection: React.FC = () => {
  const [repos, setRepos] = useState<GitHubRepository[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorNotice, setErrorNotice] = useState<string | null>(null);
  const [isLive, setIsLive] = useState(false);

  // Filters and search
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'updated' | 'stars'>('updated');
  const [visibleCount, setVisibleCount] = useState(6);

  const loadData = async () => {
    setLoading(true);
    const result = await fetchGitHubRepositories();
    setRepos(result.repos);
    setIsLive(result.isLive);
    setErrorNotice(result.error || null);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  // Compute available languages
  const availableLanguages = useMemo(() => {
    const set = new Set<string>();
    repos.forEach((r) => {
      if (r.language) set.add(r.language);
    });
    return Array.from(set).sort();
  }, [repos]);

  // Filtered and sorted repos
  const processedRepos = useMemo(() => {
    return repos
      .filter((r) => {
        const matchesLang = selectedLanguage === 'All' || r.language === selectedLanguage;
        const q = searchQuery.toLowerCase().trim();
        const matchesQuery =
          q === '' ||
          r.name.toLowerCase().includes(q) ||
          (r.description && r.description.toLowerCase().includes(q)) ||
          r.topics.some((t) => t.toLowerCase().includes(q));

        return matchesLang && matchesQuery;
      })
      .sort((a, b) => {
        if (sortBy === 'stars') {
          return b.stars - a.stars;
        }
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      });
  }, [repos, selectedLanguage, searchQuery, sortBy]);

  const visibleRepos = processedRepos.slice(0, visibleCount);
  const hasMore = visibleCount < processedRepos.length;

  return (
    <div className="mt-20 pt-16 border-t border-surface-border">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2 font-mono text-[11px] text-primary tracking-widest uppercase">
            <Github className="w-4 h-4 text-primary" />
            <span>// REPOSITORY ECOSYSTEM</span>
            {isLive ? (
              <span className="flex items-center gap-1 ml-2 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] border border-emerald-500/30">
                <Radio className="w-2.5 h-2.5 animate-pulse text-emerald-400" /> Live GitHub API
              </span>
            ) : (
              <span className="ml-2 px-2 py-0.5 rounded-full bg-surface-elevated text-text-muted text-[10px] border border-surface-border">
                Cached Snapshot
              </span>
            )}
          </div>

          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-text-primary tracking-tight">
            All Public GitHub Repositories
          </h2>
          <p className="text-xs sm:text-sm text-text-secondary mt-1 max-w-2xl">
            Live synchronization with <span className="font-mono text-primary">@reegangladis</span> public repositories, including open-source libraries, prototypes, dashboards, and research implementations.
          </p>
        </div>

        <a
          href="https://github.com/reegangladis"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button variant="secondary" size="sm" leftIcon={<Github className="w-3.5 h-3.5" />} rightIcon={<ExternalLink className="w-3 h-3" />}>
            Visit GitHub Profile
          </Button>
        </a>
      </div>

      {/* Notice if rate limited */}
      {errorNotice && (
        <div className="mb-6 p-3 rounded-lg bg-surface-elevated border border-primary/20 flex items-center gap-2.5 text-xs text-text-secondary">
          <AlertCircle className="w-4 h-4 text-primary shrink-0" />
          <span>{errorNotice}</span>
        </div>
      )}

      {/* Controls: Search, Language Filter, Sort */}
      <div className="p-4 rounded-xl bg-surface border border-surface-border mb-8 space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search repositories by name, topic, or keyword..."
              className="w-full pl-10 pr-4 py-2 rounded-lg bg-surface-elevated border border-surface-border focus:border-primary/50 text-xs text-text-primary placeholder:text-text-muted focus:outline-none transition-colors"
            />
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2 shrink-0 font-mono text-xs">
            <ArrowUpDown className="w-3.5 h-3.5 text-text-muted" />
            <span className="text-text-muted">Sort:</span>
            <button
              onClick={() => setSortBy('updated')}
              className={clsx(
                'px-2.5 py-1 rounded border transition-colors',
                sortBy === 'updated'
                  ? 'bg-primary/20 text-primary border-primary/40 font-medium'
                  : 'bg-surface-elevated border-surface-border text-text-secondary hover:text-text-primary'
              )}
            >
              Recently Updated
            </button>
            <button
              onClick={() => setSortBy('stars')}
              className={clsx(
                'px-2.5 py-1 rounded border transition-colors',
                sortBy === 'stars'
                  ? 'bg-primary/20 text-primary border-primary/40 font-medium'
                  : 'bg-surface-elevated border-surface-border text-text-secondary hover:text-text-primary'
              )}
            >
              Stars
            </button>
          </div>
        </div>

        {/* Language Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin font-mono text-xs">
          <Filter className="w-3 h-3 text-text-muted shrink-0 mr-1" />
          <button
            onClick={() => setSelectedLanguage('All')}
            className={clsx(
              'px-2.5 py-1 rounded-md transition-colors whitespace-nowrap',
              selectedLanguage === 'All'
                ? 'bg-primary text-[#07090E] font-bold'
                : 'bg-surface-elevated text-text-secondary hover:text-text-primary border border-surface-border'
            )}
          >
            All Languages ({repos.length})
          </button>
          {availableLanguages.map((lang) => {
            const count = repos.filter((r) => r.language === lang).length;
            return (
              <button
                key={lang}
                onClick={() => setSelectedLanguage(lang)}
                className={clsx(
                  'px-2.5 py-1 rounded-md transition-colors whitespace-nowrap',
                  selectedLanguage === lang
                    ? 'bg-primary text-[#07090E] font-bold'
                    : 'bg-surface-elevated text-text-secondary hover:text-text-primary border border-surface-border'
                )}
              >
                {lang} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Repositories Cards Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="p-5 rounded-xl bg-surface border border-surface-border animate-pulse space-y-3"
            >
              <div className="h-4 bg-surface-elevated rounded w-3/4" />
              <div className="h-3 bg-surface-elevated rounded w-full" />
              <div className="h-3 bg-surface-elevated rounded w-5/6" />
              <div className="pt-4 flex items-center justify-between">
                <div className="h-3 bg-surface-elevated rounded w-20" />
                <div className="h-3 bg-surface-elevated rounded w-16" />
              </div>
            </div>
          ))}
        </div>
      ) : visibleRepos.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleRepos.map((repo) => (
            <div
              key={repo.id}
              className="group flex flex-col justify-between p-5 rounded-xl bg-surface border border-surface-border hover:border-primary/40 transition-all duration-300 hud-bracket shadow-subtle-card hover:shadow-[0_0_15px_rgba(0,240,255,0.1)]"
            >
              <div>
                {/* Top Badges */}
                <div className="flex items-center justify-between gap-2 mb-2.5 font-mono text-[10px]">
                  <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-surface-elevated text-primary border border-primary/20">
                    <Code2 className="w-3 h-3 text-primary shrink-0" />
                    <span className="truncate">{repo.language || 'Codebase'}</span>
                  </span>

                  <div className="flex items-center gap-2">
                    {repo.isArchived && (
                      <span className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30">
                        <Archive className="w-3 h-3" /> Archived
                      </span>
                    )}
                    {repo.isFork && (
                      <span className="px-1.5 py-0.5 rounded bg-surface-elevated text-text-muted border border-surface-border">
                        Fork
                      </span>
                    )}
                  </div>
                </div>

                {/* Repo Name */}
                <h3 className="font-heading font-bold text-base text-text-primary group-hover:text-primary transition-colors flex items-center justify-between gap-2 mb-2">
                  <a
                    href={repo.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline flex items-center gap-1.5 truncate"
                  >
                    <span>{repo.name}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-primary shrink-0" />
                  </a>
                </h3>

                {/* Description */}
                <p className="text-xs text-text-secondary leading-relaxed line-clamp-3 mb-4 min-h-[3rem]">
                  {repo.description || 'Public GitHub repository maintaining source code and engineering documentation.'}
                </p>

                {/* Topics / Tags */}
                {repo.topics.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-4">
                    {repo.topics.slice(0, 4).map((topic) => (
                      <span
                        key={topic}
                        className="font-mono text-[10px] px-2 py-0.5 rounded bg-surface-elevated border border-surface-border text-text-muted"
                      >
                        #{topic}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Card Footer: Metadata & Actions */}
              <div className="pt-3 border-t border-surface-border/60 flex items-center justify-between text-xs font-mono text-text-muted">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1" title="Stars">
                    <Star className="w-3.5 h-3.5 text-amber-400" />
                    <span>{repo.stars}</span>
                  </span>
                  <span className="flex items-center gap-1" title="Forks">
                    <GitFork className="w-3.5 h-3.5 text-secondary" />
                    <span>{repo.forks}</span>
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1 text-[10px]">
                    <Calendar className="w-3 h-3 text-text-muted" />
                    <span>{new Date(repo.updatedAt).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}</span>
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {repo.homepage && (
                    <a
                      href={repo.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2 py-1 rounded bg-secondary/10 hover:bg-secondary/20 text-secondary border border-secondary/30 text-[10px] font-bold transition-colors flex items-center gap-1"
                    >
                      Demo <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  )}
                  <a
                    href={repo.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded bg-surface-elevated hover:bg-primary/20 hover:text-primary transition-colors text-text-secondary"
                    aria-label={`View ${repo.name} on GitHub`}
                  >
                    <Github className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-surface/40 rounded-xl border border-surface-border p-6">
          <Github className="w-8 h-8 text-text-muted mx-auto mb-2 opacity-50" />
          <p className="text-xs text-text-secondary">No repositories match your active filter criteria.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedLanguage('All');
            }}
            className="mt-3 text-xs font-mono text-primary hover:underline"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Load More Button */}
      {hasMore && (
        <div className="mt-8 text-center">
          <Button
            onClick={() => setVisibleCount((prev) => prev + 6)}
            variant="secondary"
            size="sm"
            leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
          >
            Load More Repositories ({processedRepos.length - visibleCount} remaining)
          </Button>
        </div>
      )}
    </div>
  );
};
