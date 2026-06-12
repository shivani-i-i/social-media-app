import { NavLink } from 'react-router-dom';
import { useSocial } from '../context/SocialContext';
import { useTheme } from '../context/ThemeContext';
import { BellIcon, BrandMark, CloseIcon, CompassIcon, HomeIcon, MoonIcon, SearchIcon, SunIcon, UserIcon } from './icons';

const quickLinks = [
  { label: 'Home', to: '/', icon: HomeIcon },
  { label: 'Explore', to: '/explore', icon: CompassIcon },
  { label: 'Notifications', to: '/notifications', icon: BellIcon },
  { label: 'Profile', to: '/profile', icon: UserIcon },
];

function Navbar() {
  const { theme, isDark, toggleTheme } = useTheme();
  const { searchQuery, setSearchQuery, profile } = useSocial();

  return (
    <header className="glass-surface fixed inset-x-0 top-0 z-50 border-x-0 border-t-0">
      <div className="page-shell flex h-20 items-center gap-4 py-3">
        <NavLink to="/" className="flex items-center gap-3 rounded-2xl px-2 py-1 transition hover:bg-slate-100 dark:hover:bg-slate-800">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-lg shadow-slate-900/15 dark:bg-white dark:text-slate-900">
            <BrandMark className="h-6 w-6" />
          </span>
          <span className="hidden text-lg font-bold tracking-tight sm:block">PulseX</span>
        </NavLink>

        <nav className="hidden flex-1 items-center justify-center gap-2 md:flex" aria-label="Primary navigation">
          {quickLinks.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${isActive ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'}`
                }
              >
                <Icon className="h-4 w-4" />
                <span>{link.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="flex flex-1 items-center justify-end gap-3">
          <label className="relative hidden max-w-md flex-1 items-center md:flex" htmlFor="global-search">
            <SearchIcon className="pointer-events-none absolute left-4 h-4 w-4 text-slate-400" />
            <input
              id="global-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search tweets, users, hashtags"
              className="w-full rounded-full border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-400 focus:bg-white focus:ring-4 focus:ring-brand-500/10 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-900"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
                aria-label="Clear search"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            ) : null}
          </label>

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            aria-label="Toggle theme"
          >
            {isDark ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
            <span className="hidden lg:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>

          {profile ? (
            <NavLink to="/profile" className="hidden items-center gap-3 rounded-full border border-slate-200 px-3 py-2 transition hover:bg-slate-100 dark:border-slate-800 dark:hover:bg-slate-800 sm:flex">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-sky-500 font-bold text-white">
                {profile.avatarInitials}
              </div>
              <div className="hidden text-left lg:block">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{profile.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">@{profile.handle}</p>
              </div>
            </NavLink>
          ) : null}
        </div>
      </div>
    </header>
  );
}

export default Navbar;