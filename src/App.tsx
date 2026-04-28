import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import OurStory from './pages/OurStory';
import Activities from './pages/Activities';
import Enroll from './pages/Enroll';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/story" element={<OurStory />} />
        <Route path="/activities" element={<Activities />} />
        <Route path="/enroll" element={<Enroll />} />
      </Routes>
    </Layout>
  );
}

export default App;
