import { Outlet } from 'react-router-dom';
import BottomNav from './BottomNav';
import ErrorState from './ErrorState';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import { useSocial } from '../context/SocialContext';

function AppShell() {
  const { error, retry, clearError, deletedTweet, undoDelete, clearDeletedTweet } = useSocial();

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(29,155,240,0.14),transparent_32%)] dark:bg-slate-950">
      <Navbar />
      <Sidebar />

      <main className="pt-24 lg:pl-72">
        <div className="page-shell pb-28 lg:pb-10">
          {error ? (
            <div className="mb-6">
              <ErrorState message={error} onRetry={retry} onDismiss={clearError} />
            </div>
          ) : null}
          <Outlet />
        </div>
      </main>

      {deletedTweet ? (
        <div className="fixed bottom-20 right-4 z-[60] max-w-sm rounded-3xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:right-6 lg:bottom-6">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-500">Deleted</p>
          <p className="mt-2 text-sm font-medium text-slate-900 dark:text-white">Tweet removed from your feed</p>
          <p className="mt-1 max-h-12 overflow-hidden text-sm leading-6 text-slate-500 dark:text-slate-400">{deletedTweet.content}</p>

          <div className="mt-4 flex items-center gap-2">
            <button
              type="button"
              onClick={undoDelete}
              className="inline-flex items-center justify-center rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
            >
              Undo
            </button>
            <button
              type="button"
              onClick={clearDeletedTweet}
              className="inline-flex items-center justify-center rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              Dismiss
            </button>
          </div>
        </div>
      ) : null}

      <BottomNav />
    </div>
  );
}

export default AppShell;