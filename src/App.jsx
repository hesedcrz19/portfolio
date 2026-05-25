import { Routes, Route } from 'react-router';
import Home from './pages/Home.jsx';
import MainLayout from './layouts/MainLayout.jsx';
import Page404 from './pages/Page404.jsx';

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Page404 />} />
        <Route path=":lang/:id?" element={<Home />} />
        <Route path=":lang/:id?/*" element={<Page404 />} />
      </Route>
    </Routes>
  );
}

export default App;
