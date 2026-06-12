import { memo, useEffect, useRef } from 'react';
import TweetCard from './TweetCard';

function Timeline({
  tweets,
  onLike,
  onDelete,
  onEdit,
  onLoadMore,
  hasMore = false,
  loadingMore = false,
  emptyTitle = 'Nothing here yet',
  emptyDescription = 'Post something or adjust your search to populate the feed.',
}) {
  const sentinelRef = useRef(null);

  useEffect(() => {
    if (!onLoadMore || !hasMore || loadingMore) {
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const sentinelElement = sentinelRef.current;
    if (!sentinelElement) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry?.isIntersecting && !loadingMore) {
          onLoadMore();
        }
      },
      {
        root: null,
        rootMargin: '240px',
        threshold: 0,
      },
    );

    observer.observe(sentinelElement);

    return () => observer.disconnect();
  }, [hasMore, loadingMore, onLoadMore]);

  if (!tweets.length) {
    return (
      <section className="card-surface flex min-h-80 flex-col items-center justify-center px-6 py-14 text-center">
        <p className="text-lg font-semibold text-slate-900 dark:text-white">{emptyTitle}</p>
        <p className="mt-2 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">{emptyDescription}</p>
      </section>
    );
  }

  return (
    <div className="space-y-4">
      {tweets.map((tweet) => (
        <TweetCard key={tweet.id} tweet={tweet} onLike={onLike} onDelete={onDelete} onEdit={onEdit} />
      ))}

      {onLoadMore ? (
        <div className="pt-2">
          <div ref={sentinelRef} className="h-2" aria-hidden="true" />

          {hasMore ? (
            <button
              type="button"
              onClick={onLoadMore}
              disabled={loadingMore}
              className="mt-3 w-full rounded-3xl border border-slate-200 bg-white px-5 py-4 text-sm font-semibold text-slate-700 transition hover:border-brand-300 hover:bg-brand-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-brand-500/40 dark:hover:bg-slate-950"
            >
              {loadingMore ? 'Loading more posts...' : 'Load more posts'}
            </button>
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 px-5 py-4 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
              You are caught up.
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}

export default memo(Timeline);