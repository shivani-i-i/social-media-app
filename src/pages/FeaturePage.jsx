function FeaturePage({ title, description }) {
  return (
    <section className="card-surface mx-auto max-w-3xl p-8 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-500">Route ready</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">{title}</h1>
      <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-400">{description}</p>
    </section>
  );
}

export default FeaturePage;