import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import BestBoard from './pages/BestBoard';
import Gallery from './pages/Gallery';
import Rules from './pages/Rules';
import Write from './pages/Write';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-dark text-light font-sans flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/best" element={<BestBoard />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/rules" element={<Rules />} />
            <Route path="/write" element={<Write />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;