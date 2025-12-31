import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Contact from './pages/Contact.jsx';
import HookState from './pages/HookState.jsx';
import Navbar from './components/Navbar.jsx';

function App() {

  // Stocker le token pour tester l'API
  localStorage.setItem(
    "accessToken",
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzY3MTAyODAxLCJpYXQiOjE3NjcxMDE5MDEsImp0aSI6ImEzYzQ3MGY1NWJkZDQyYmZhYzZjNTFlMjU1ZTc5NDA0IiwidXNlcl9pZCI6IjEifQ.eT57ikz0CMWGLGXbMr30sOH_oxUj1ArLeg-ZRsTeqNA" // remplace par ton token Postman
  );

  return (
    <div className='bg-gradient-to-b from-pink-50 to-white'>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/hookstate' element={<HookState />} />
      </Routes>
    </div>
  );
}

export default App;
