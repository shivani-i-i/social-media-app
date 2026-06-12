import { useMemo } from 'react';
import { useSocial } from '../context/SocialContext';
import LoadingState from '../components/LoadingState';
import Timeline from '../components/Timeline';
import TrendingPanel from '../components/TrendingPanel';
import TweetComposer from '../components/TweetComposer';
import { SparklesIcon } from '../components/icons';

function Home() {
  const { loading, profile, tweets, ownTweets, createTweet, editTweet, toggleLike, deleteTweet, loadMoreTweets, hasMore, loadingMore } = useSocial();

  const feedStats = useMemo(() => {
    const totalLikes = tweets.reduce((sum, tweet) => sum + tweet.likes, 0);
    const engagementRate = tweets.length ? Math.round((totalLikes / (tweets.length * 10)) * 100) : 0;

    return [
      { label: 'Live posts', value: tweets.length },
      { label: 'Your posts', value: ownTweets.length },
      { label: 'Total likes', value: totalLikes.toLocaleString() },
      { label: 'Engagement', value: `${engagementRate}%` },
    ];
  }, [ownTweets.length, tweets]);

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
      <section className="space-y-6">
        <div className="card-surface overflow-hidden border-slate-200/70 bg-gradient-to-br from-white to-brand-50 p-6 dark:border-slate-800 dark:from-slate-900 dark:to-slate-950">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-500">For you</p>
              <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                Twitter-inspired social feed for the frontend internship demo
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-400">
                Create posts, like content, and navigate through a polished responsive interface backed by a mock API.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 self-start rounded-full border border-brand-200 bg-white/90 px-4 py-2 text-sm font-semibold text-brand-700 shadow-sm dark:border-brand-500/30 dark:bg-slate-950 dark:text-brand-200">
              <SparklesIcon className="h-4 w-4" />
              Demo ready
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {feedStats.map((stat) => (
              <div key={stat.label} className="rounded-3xl border border-slate-200 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-950/70">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">{stat.label}</p>
                <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>

        <TweetComposer profile={profile} onCreate={createTweet} />

        {loading ? (
          <LoadingState />
        ) : (
          <Timeline
            tweets={tweets}
            onLike={toggleLike}
            onDelete={deleteTweet}
            onEdit={editTweet}
            onLoadMore={loadMoreTweets}
            hasMore={hasMore}
            loadingMore={loadingMore}
            emptyTitle="Your timeline is empty"
            emptyDescription="Create the first post to populate the feed and demonstrate optimistic updates."
          />
        )}
      </section>

      <div className="xl:pt-2">
        <TrendingPanel />
      </div>
    </div>
  );
}

export default Home;