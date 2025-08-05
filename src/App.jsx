import React from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import OurWork from './components/OurWork';
import Testimonials from './components/Testimonials';
import VolunteerForm from './components/VolunteerForm';
import AboutUs from './components/AboutUs';

function App() {
  return (
    <div>
      <Navbar />
      <Home />
      <OurWork />
      <Testimonials />
      <VolunteerForm />
      <AboutUs />
    </div>
  );
}

export default App;

