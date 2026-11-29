
import './App.css';
import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Home } from './pages/Home';
import { Bio } from './pages/Bio';
import { Socials } from './pages/Socials';
import { Songs } from './pages/Songs';
import { Quiz } from './pages/Quiz';
import { Nova } from './pages/Nova';
import { Jerelo } from './pages/Jerelo';

function App() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    document.body.classList.toggle('home-page', isHome);

    return () => {
      document.body.classList.remove('home-page');
    };
  }, [isHome]);

  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bio" element={<Bio />} />
        <Route path="/socials" element={<Socials />} />
        <Route path="/songs" element={<Songs />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/nova" element={<Nova />} />
        <Route path="/jerelo" element={<Jerelo />} />
      </Routes>
    </div>
  );
}

export default App;
