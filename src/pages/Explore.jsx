import Timeline from '../components/Timeline';
import TrendingPanel from '../components/TrendingPanel';
import { useSocial } from '../context/SocialContext';
import { SearchIcon } from '../components/icons';

function Explore() {
  const { loading, tweets, toggleLike, deleteTweet, editTweet, searchQuery, loadMoreTweets, hasMore, loadingMore } = useSocial();

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
      <section className="space-y-6">
        <div className="card-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-500">Explore</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Trending hashtags and discovery feed</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
            Use the search bar in the top navbar or browse high-engagement posts from the mock data set.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {[
            ['#ReactJS', 'Component-driven UI patterns'],
            ['#WebDevelopment', 'Build accessible responsive layouts'],
            ['#Frontend', 'Performance, polish, and scalable patterns'],
            ['#AI', 'Experiment with new product workflows'],
          ].map(([hashtag, description]) => (
            <article key={hashtag} className="card-surface p-5">
              <p className="text-sm font-semibold text-brand-500">{hashtag}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{description}</p>
            </article>
          ))}
        </div>

        {searchQuery ? (
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-2 text-sm text-brand-700 dark:border-brand-500/30 dark:bg-brand-950/40 dark:text-brand-200">
            <SearchIcon className="h-4 w-4" />
            Showing matches for <span className="font-semibold">{searchQuery}</span>
          </p>
        ) : null}

        {loading ? (
          <div className="card-surface p-6 text-sm text-slate-500 dark:text-slate-400">Loading discovery feed...</div>
        ) : (
          <Timeline
            tweets={tweets}
            onLike={toggleLike}
            onDelete={deleteTweet}
            onEdit={editTweet}
            onLoadMore={loadMoreTweets}
            hasMore={hasMore}
            loadingMore={loadingMore}
            emptyTitle="No matches yet"
            emptyDescription="Try searching by username, handle, or post content to refine the explore feed."
          />
        )}
      </section>

      <TrendingPanel />
    </div>
  );
}

export default Explore;