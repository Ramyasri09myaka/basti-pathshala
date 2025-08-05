import React from 'react';
import './style.css';

function Home() {
  return (
    <section id="home" className="home-section">
      <h2 className="main-heading">Welcome to Basti Ki Pathshala Foundation</h2>

      <div className="info-block">
        <h3>🏫 Basti Ki Pathshala</h3>
        <p>
          <strong>Introduction:</strong> Basti Ki Pathshala is a non-profit, volunteer-driven initiative
          aimed at educating underprivileged children living in slum areas. It serves children who are out of
          school due to poverty, lack of awareness, or social barriers, by providing them with free, quality
          education in a safe and encouraging environment.
        </p>
      </div>

      <div className="info-block">
        <h3>🎯 Objectives:</h3>
        <ul>
          <li>Provide free basic education to children from slum areas</li>
          <li>Reintegrate out-of-school children into the formal education system</li>
          <li>Reduce child labor through awareness and education</li>
          <li>Empower children with knowledge, life skills, and moral values</li>
        </ul>
      </div>

      <div className="info-block">
        <h3>👥 Beneficiaries:</h3>
        <ul>
          <li>Children (ages 4–14) living in slum communities</li>
          <li>Kids who have never attended school or have dropped out</li>
        </ul>
      </div>

      <div className="info-block">
        <h3>📚 Key Features:</h3>
        <ul>
          <li>Daily informal classes focused on foundational learning</li>
          <li>Subjects: Hindi, English, Mathematics, Science, General Knowledge</li>
          <li>Activities: drawing, games, singing, storytelling</li>
          <li>Moral education, hygiene, and personal development</li>
          <li>Health check-ups and nutritional support (when available)</li>
        </ul>
      </div>

      <div className="info-block">
        <h3>🤝 Support System:</h3>
        <ul>
          <li>Volunteer-led classes</li>
          <li>Donated books, stationery, and uniforms</li>
          <li>Supported by NGOs, CSR programs, and kind individuals</li>
        </ul>
      </div>

      <div className="info-block">
        <h3>🧑‍🏫 Role of Volunteers:</h3>
        <ul>
          <li>Teach children in a fun and engaging way</li>
          <li>Lead games, art, craft, and creative activities</li>
          <li>Motivate children and their parents for regular learning</li>
          <li>Track and report children’s progress</li>
        </ul>
      </div>
    </section>
  );
}

export default Home;

