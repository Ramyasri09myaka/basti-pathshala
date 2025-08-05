import React from 'react';
import './style.css';

function OurWork() {
  const workList = [
    {
      image: "/images/work1.jpg",
      title: "Slum Education Program",
      description: "Our mobile teaching teams visit slums and conduct daily classes using portable blackboards and study kits. We've educated over 500+ children who had no prior access to school."
    },
    {
      image: "/images/work2.jpg",
      title: "Clothes & Essentials Drive",
      description: "Seasonal drives to collect and distribute warm clothes, footwear, books, and hygiene kits. Volunteers across India helped distribute over 3000+ items in the last year alone."
    },
    {
      image: "/images/work3.jpg",
      title: "Health Camps & Nutrition",
      description: "Organized regular health checkups, anemia screening, and distributed protein-rich meals. Children are also taught basic hygiene, dental care, and handwashing techniques."
    }
  ];

  return (
    <section className="work-section">
      <h2>Our Work</h2>
      <div className="work-cards">
        {workList.map((work, index) => (
          <div className="work-card" key={index}>
            <img src={work.image} alt={work.title} />
            <h3>{work.title}</h3>
            <p>{work.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default OurWork;

