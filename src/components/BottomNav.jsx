import { NavLink } from 'react-router-dom';
import { BellIcon, BookmarkIcon, CompassIcon, HomeIcon, UserIcon } from './icons';

const bottomItems = [
  { label: 'Home', to: '/', icon: HomeIcon },
  { label: 'Explore', to: '/explore', icon: CompassIcon },
  { label: 'Alerts', to: '/notifications', icon: BellIcon },
  { label: 'Saved', to: '/bookmarks', icon: BookmarkIcon },
  { label: 'Profile', to: '/profile', icon: UserIcon },
];

function BottomNav() {
  return (
    <nav className="glass-surface fixed inset-x-0 bottom-0 z-50 border-x-0 border-b-0 md:hidden" aria-label="Mobile navigation">
      <div className="grid grid-cols-5 gap-1 px-2 py-2">
        {bottomItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 rounded-2xl py-2 text-[11px] font-semibold transition ${isActive ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' : 'text-slate-500 dark:text-slate-400'}`
              }
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}

export default BottomNav;