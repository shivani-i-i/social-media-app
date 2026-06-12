import Timeline from '../components/Timeline';
import TrendingPanel from '../components/TrendingPanel';
import Avatar from '../components/Avatar';
import { useSocial } from '../context/SocialContext';
import LoadingState from '../components/LoadingState';

function Profile() {
  const { profile, ownTweets, loading, toggleLike, deleteTweet, editTweet, loadMoreTweets, hasMore, loadingMore } = useSocial();

  if (loading || !profile) {
    return <LoadingState />;
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
      <section className="space-y-6">
        <article className="card-surface overflow-hidden">
          <div className={`h-44 bg-gradient-to-r ${profile.coverGradient} relative overflow-hidden`}>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.45),transparent_40%)]" />
            <div className="absolute -bottom-8 left-6">
              <Avatar initials={profile.avatarInitials} name={profile.name} size="h-24 w-24" className="ring-4 ring-white dark:ring-slate-900" />
            </div>
          </div>

          <div className="px-6 pb-6 pt-12">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">{profile.name}</h1>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">@{profile.handle}</p>
              </div>

              <button type="button" className="inline-flex items-center justify-center rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200">
                Edit profile
              </button>
            </div>

            <p className="mt-5 max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-400">{profile.bio}</p>

            <dl className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
                <dt className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">Followers</dt>
                <dd className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{profile.followers.toLocaleString()}</dd>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
                <dt className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">Following</dt>
                <dd className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{profile.following.toLocaleString()}</dd>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
                <dt className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">Posts</dt>
                <dd className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{ownTweets.length}</dd>
              </div>
            </dl>
          </div>
        </article>

        <div className="card-surface p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-500">My posts</p>
          <h2 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">Recent activity</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">Posts you created in this demo feed appear here in reverse chronological order.</p>
        </div>

        {loading ? null : (
          <Timeline
            tweets={ownTweets}
            onLike={toggleLike}
            onDelete={deleteTweet}
            onEdit={editTweet}
            onLoadMore={loadMoreTweets}
            hasMore={hasMore}
            loadingMore={loadingMore}
            emptyTitle="No authored posts yet"
            emptyDescription="Add a tweet from the home composer and it will appear in this profile section."
          />
        )}
      </section>

      <div className="xl:pt-2">
        <TrendingPanel />
      </div>
    </div>
  );
}

export default Profile;