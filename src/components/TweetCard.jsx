import { memo } from 'react';
import { useState } from 'react';
import Avatar from './Avatar';
import {
  ClockIcon,
  CommentIcon,
  PencilIcon,
  HeartIcon,
  ShareIcon,
  TrashIcon,
} from './icons';
import TweetEditorModal from './TweetEditorModal';

function formatRelativeTime(timestamp) {
  const date = new Date(timestamp);
  const diffInSeconds = Math.round((date.getTime() - Date.now()) / 1000);
  const absoluteSeconds = Math.abs(diffInSeconds);

  const timeUnits = [
    { limit: 60, divisor: 1, suffix: 's' },
    { limit: 3600, divisor: 60, suffix: 'm' },
    { limit: 86400, divisor: 3600, suffix: 'h' },
    { limit: 604800, divisor: 86400, suffix: 'd' },
  ];

  for (const unit of timeUnits) {
    if (absoluteSeconds < unit.limit) {
      const value = Math.max(1, Math.round(absoluteSeconds / unit.divisor));
      return `${value}${unit.suffix} ago`;
    }
  }

  return date.toLocaleDateString();
}

function TweetCard({ tweet, onLike, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = (updates) => {
    onEdit(tweet.id, updates);
    setIsEditing(false);
  };

  return (
    <>
      <article className="card-surface overflow-hidden p-5 transition hover:-translate-y-0.5 hover:shadow-soft">
        <div className="flex items-start gap-4">
          <Avatar initials={tweet.avatarInitials} name={tweet.username} />

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <p className="truncate font-semibold text-slate-900 dark:text-white">{tweet.username}</p>
              <span className="text-sm text-slate-500 dark:text-slate-400">@{tweet.handle}</span>
              <span className="flex items-center gap-1 text-xs text-slate-400 dark:text-slate-500">
                <ClockIcon className="h-3.5 w-3.5" />
                {formatRelativeTime(tweet.createdAt)}
              </span>
            </div>

            <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-700 dark:text-slate-200">{tweet.content}</p>

            {tweet.imageUrl ? (
              <div className="mt-4 overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800">
                <img src={tweet.imageUrl} alt="Tweet attachment" className="h-72 w-full object-cover" />
              </div>
            ) : null}

            <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <button
                type="button"
                onClick={() => onLike(tweet.id)}
                className={`inline-flex items-center gap-2 rounded-full px-3 py-2 font-medium transition ${tweet.likedByMe ? 'bg-rose-50 text-rose-600 hover:bg-rose-100 dark:bg-rose-950/60 dark:text-rose-300 dark:hover:bg-rose-950' : 'hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white'}`}
                aria-pressed={tweet.likedByMe}
                aria-label={tweet.likedByMe ? 'Unlike tweet' : 'Like tweet'}
              >
                <HeartIcon className="h-4 w-4" filled={tweet.likedByMe} />
                <span>{tweet.likes}</span>
              </button>

              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full px-3 py-2 font-medium transition hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
                aria-label="Comment"
              >
                <CommentIcon className="h-4 w-4" />
                <span>{tweet.comments}</span>
              </button>

              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full px-3 py-2 font-medium transition hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
                aria-label="Share"
              >
                <ShareIcon className="h-4 w-4" />
                <span>{tweet.shares}</span>
              </button>

              {tweet.isOwn ? (
                <>
                  <button
                    type="button"
                    onClick={() => setIsEditing(true)}
                    className="ml-auto inline-flex items-center gap-2 rounded-full px-3 py-2 font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                    aria-label="Edit tweet"
                  >
                    <PencilIcon className="h-4 w-4" />
                    <span>Edit</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onDelete(tweet.id)}
                    className="inline-flex items-center gap-2 rounded-full px-3 py-2 font-medium text-slate-500 transition hover:bg-rose-50 hover:text-rose-600 dark:text-slate-400 dark:hover:bg-rose-950/60 dark:hover:text-rose-300"
                    aria-label="Delete tweet"
                  >
                    <TrashIcon className="h-4 w-4" />
                    <span>Delete</span>
                  </button>
                </>
              ) : null}
            </div>
          </div>
        </div>

        {isEditing ? <TweetEditorModal tweet={tweet} onClose={() => setIsEditing(false)} onSave={handleSave} /> : null}
      </article>
    </>
  );
}

export default memo(TweetCard);