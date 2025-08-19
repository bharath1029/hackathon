import React from 'react';
import { Routes, Route } from 'react-router-dom';


import Main from './cakehouse/pages/Main.jsx';
import Cakes from './cakehouse/pages/Cakes.jsx';
import Bouquets from './cakehouse/pages/Bouquets.jsx';
import Plants from './cakehouse/pages/Plants.jsx';
import Chocolates from './cakehouse/pages/Chocolates.jsx';
import Combos from './cakehouse/pages/Combos.jsx';
import Contact from './cakehouse/pages/Contact.jsx';
import About from './cakehouse/pages/About.jsx';

import './App.css';

function App() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Main />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/cakes' element={<Cakes />} />
        <Route path='/bouquets' element={<Bouquets />} />
        <Route path='/plants' element={<Plants />} />
        <Route path='/chocolates' element={<Chocolates />} />
        <Route path='/combos' element={<Combos />} />
        {/* <Route path="/cakes/anniversary" element={<Anniversary />} />
        <Route path="/cakes/birthday" element={<Birthday />} />
        <Route path="/cakes/marriage" element={<Marriage />} />
        <Route path="/cakes/party" element={<Party />} />
        <Route path="/cakes/fondant" element={<Fondant />} />
        <Route path="/cakes/semifondant" element={<SemiFondant />} /> */}

      </Routes>
    </div>
  );
}

export default App;
