import { memo } from 'react';
import { trendingTopics } from '../data/mockData';
import { SparklesIcon } from './icons';

function TrendingPanel() {
  return (
    <aside className="card-surface sticky top-24 overflow-hidden p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-500">Trending now</p>
          <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">What people are discussing</h2>
        </div>
        <SparklesIcon className="h-5 w-5 text-brand-500" />
      </div>

      <div className="mt-5 space-y-3">
        {trendingTopics.map((topic) => (
          <div
            key={topic.label}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-4 transition hover:-translate-y-0.5 hover:border-brand-200 hover:bg-brand-50 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-brand-500/50 dark:hover:bg-slate-900"
          >
            <p className="text-sm font-semibold text-slate-900 dark:text-white">{topic.label}</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{topic.posts}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-2xl bg-gradient-to-br from-brand-500 to-sky-600 p-5 text-white shadow-lg shadow-brand-500/20">
        <p className="text-sm font-semibold">Demo ready</p>
        <p className="mt-2 text-sm/6 text-white/90">
          Optimistic likes, tweet creation, search, and responsive navigation are all wired for viva demo flow.
        </p>
      </div>
    </aside>
  );
}

export default memo(TrendingPanel);