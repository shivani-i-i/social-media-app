import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AppShell from './components/AppShell';
import { SocialProvider } from './context/SocialContext';
import { ThemeProvider } from './context/ThemeContext';
import Explore from './pages/Explore';
import FeaturePage from './pages/FeaturePage';
import Home from './pages/Home';
import Profile from './pages/Profile';

function App() {
  return (
    <ThemeProvider>
      <SocialProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<AppShell />}>
              <Route path="/" element={<Home />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/profile" element={<Profile />} />
              <Route
                path="/notifications"
                element={<FeaturePage title="Notifications" description="Your notification inbox, mentions, and activity highlights live here." />}
              />
              <Route
                path="/messages"
                element={<FeaturePage title="Messages" description="Direct messages and private conversations can be expanded here later." />}
              />
              <Route
                path="/bookmarks"
                element={<FeaturePage title="Bookmarks" description="Saved tweets and reading lists are ready for a future API-backed extension." />}
              />
              <Route
                path="/settings"
                element={<FeaturePage title="Settings" description="Theme, privacy, and account preferences can be managed from this section." />}
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </SocialProvider>
    </ThemeProvider>
  );
}

export default App;