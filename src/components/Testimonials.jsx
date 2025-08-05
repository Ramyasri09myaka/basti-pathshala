import React from 'react';
import './style.css';

function Testimonials() {
  const feedbacks = [
    {
      image: "/images/feedback1.jpg",
      name: "Rohit Sharma",
      comment: "Volunteering here changed my life. The joy of teaching these kids is priceless!"
    },
    {
      image: "/images/feedback2.jpg",
      name: "Sunita Devi",
      comment: "Thanks to the Pathshala, my daughter now dreams of becoming a doctor."
    },
    {
      image: "/images/feedback3.jpg",
      name: "Priya Mehra",
      comment: "A well-organized NGO with a clear purpose. Proud to be part of this mission!"
    },
    {
      image: "/images/feedback4.jpg",
      name: "Imran Qureshi",
      comment: "As a parent, I’m grateful. My child now reads fluently and loves to go to class."
    }
  ];

  return (
    <section className="testimonial-section">
      <h2>People's Feedback</h2>
      <div className="testimonial-cards">
        {feedbacks.map((person, index) => (
          <div className="testimonial-card" key={index}>
            <img src={person.image} alt={person.name} />
            <h4>{person.name}</h4>
            <p>"{person.comment}"</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;

