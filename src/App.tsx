import React from 'react';
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import Text from './components/Text';
import { profile } from './data/portfolio';
import { Footer, Main, Nav } from './layout/Layout.styles';
import Home from './pages/Home';
import Work from './pages/Work';
import Skills from './pages/Skills';
import Resources from './pages/Resources';
import Setup from './pages/Setup';
import NotFound from './pages/NotFound';

// One list drives both the navigation bar and the routes
const pages = [
  { path: '/', name: 'Home', element: <Home /> },
  { path: '/work', name: 'Work', element: <Work /> },
  { path: '/skills', name: 'Skills', element: <Skills /> },
  { path: '/resources', name: 'Resources', element: <Resources /> },
  { path: '/setup', name: 'Developer Setup', element: <Setup /> },
];

function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Nav aria-label="Main">
        {pages.map((page) => (
          <NavLink key={page.path} to={page.path} end>
            {page.name}
          </NavLink>
        ))}
      </Nav>
      <Main>
        <Routes>
          {pages.map((page) => (
            <Route key={page.path} path={page.path} element={page.element} />
          ))}
          {/* any other address */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Main>
      <Footer>
        <Text text={`© 2026 ${profile.name}`} />
      </Footer>
    </BrowserRouter>
  );
}

export default App;
