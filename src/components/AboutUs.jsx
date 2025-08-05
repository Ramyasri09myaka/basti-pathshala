import React from 'react';
import './style.css';

function AboutUs() {
  return (
    <section id="about" className="about-section">
      <h2>About Us</h2>

      <p>
        <strong>Basti Ki Pathshala Foundation</strong> is a registered non-governmental organization (NGO) dedicated to the upliftment of underprivileged children living in urban slums. Since our inception in 2015, we have worked tirelessly to provide free education, meals, clothing, and basic healthcare to hundreds of children and families who lack access to these necessities.
      </p>

      <p>
        Our primary goal is to empower children through education, encourage community participation, and build a more equitable society. We believe that quality education should not be a privilege but a basic right for every child.
      </p>

      <p>
        <strong>Vision:</strong> A society where every child, regardless of their background, has access to education, safety, and a dignified life.
      </p>

      <p>
        <strong>Mission:</strong> To bridge the education gap by bringing schools to slums and creating community-driven learning environments.
      </p>

      <h3>Contact Information</h3>
      <p><strong>📍 Address:</strong> 45, Community Center, Sector 3, New Delhi - 110001, India</p>
      <p><strong>📞 Phone:</strong> +91 9876543210</p>
      <p><strong>✉️ Email:</strong> contact@bastikipathshala.org</p>

      <h3>Follow Us</h3>
      <ul className="social-links">
        <li><a href="https://facebook.com" target="_blank" rel="noopener noreferrer">🌐 Facebook</a></li>
        <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer">📸 Instagram</a></li>
        <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer">🐦 Twitter</a></li>
      </ul>
    </section>
  );
}
export default AboutUs;


