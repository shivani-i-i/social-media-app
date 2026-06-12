import { memo } from 'react';

const gradientClasses = [
  'from-sky-500 to-cyan-400',
  'from-violet-500 to-fuchsia-500',
  'from-emerald-500 to-teal-400',
  'from-amber-500 to-orange-400',
  'from-rose-500 to-pink-400',
];

function Avatar({ initials, name, size = 'h-12 w-12', className = '' }) {
  const gradientIndex = Math.abs((name || initials || '').split('').reduce((sum, char) => sum + char.charCodeAt(0), 0)) % gradientClasses.length;

  return (
    <div
      className={`${size} ${className} flex items-center justify-center rounded-2xl bg-gradient-to-br ${gradientClasses[gradientIndex]} text-sm font-bold text-white shadow-lg shadow-slate-900/10 ring-2 ring-white/80 dark:ring-slate-950/80`}
      aria-hidden="true"
    >
      {initials}
    </div>
  );
}

export default memo(Avatar);