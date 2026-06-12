function LoadingState() {
  return (
    <div className="space-y-4" aria-busy="true" aria-live="polite">
      {[1, 2, 3].map((item) => (
        <div key={item} className="card-surface animate-pulse p-5">
          <div className="flex items-start gap-4">
            <div className="h-12 w-12 rounded-2xl bg-slate-200 dark:bg-slate-800" />
            <div className="flex-1 space-y-3">
              <div className="h-4 w-2/5 rounded-full bg-slate-200 dark:bg-slate-800" />
              <div className="h-3 w-1/3 rounded-full bg-slate-200 dark:bg-slate-800" />
              <div className="space-y-2 pt-2">
                <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-800" />
                <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-800" />
                <div className="h-3 w-4/5 rounded-full bg-slate-200 dark:bg-slate-800" />
              </div>
              <div className="h-56 rounded-3xl bg-slate-200 dark:bg-slate-800" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default LoadingState;