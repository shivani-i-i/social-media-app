import { NavLink } from 'react-router-dom';
import { primaryNavItems } from '../data/mockData';
import { BookmarkIcon, BellIcon, CompassIcon, HomeIcon, MessageIcon, SettingsIcon, UserIcon } from './icons';

const navIcons = {
  Home: HomeIcon,
  Explore: CompassIcon,
  Notifications: BellIcon,
  Messages: MessageIcon,
  Bookmarks: BookmarkIcon,
  Profile: UserIcon,
  Settings: SettingsIcon,
};

function Sidebar() {
  return (
    <aside className="fixed left-0 top-20 hidden h-[calc(100vh-5rem)] w-72 border-r border-slate-200 bg-white/80 px-4 py-6 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/70 lg:block">
      <nav className="space-y-2" aria-label="Sidebar navigation">
        {primaryNavItems.map((item) => {
          const Icon = navIcons[item.label];
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-4 rounded-2xl px-4 py-3 text-base font-semibold transition ${isActive ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'}`
              }
            >
              {Icon ? <Icon className="h-5 w-5" /> : null}
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-8 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-700 p-5 text-white shadow-lg shadow-slate-900/15 dark:from-slate-800 dark:to-slate-900">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-300">Internship build</p>
        <p className="mt-3 text-sm leading-6 text-slate-200">
          Modular React architecture, route-based pages, and API sync designed for viva explanation.
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;