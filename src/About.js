import React from 'react';
import { Link } from 'react-router-dom';
import './About.css'; // Remember to style accordingly

const teamMembers = [
  { name: "Ravi Prasad", role: "Founder & CEO", photo: "https://randomuser.me/api/portraits/men/32.jpg" },
  { name: "Sneha Sharma", role: "Community Manager", photo: "https://randomuser.me/api/portraits/women/44.jpg" },
  { name: "Amit Verma", role: "Tech Lead", photo: "https://randomuser.me/api/portraits/men/56.jpg" },
];

const About = () => {
  return (
    <div className="about-container">
      <h1>About Our Book Donation Platform 📚</h1>
      
      <section className="about-intro">
        <p>
          Welcome to our Book Donation Platform! Our mission is to promote literacy and education
          by making books accessible to everyone. Whether you want to donate books or request books,
          we’re here to help connect generous donors with eager readers.
        </p>
        <p>
          We believe that sharing knowledge can change the world — one book at a time. Join our
          growing community and help make a difference today.
        </p>
      </section>

      <section className="mission-vision">
        <div className="mission">
          <h2>🎯 Our Mission</h2>
          <p>To build a supportive network that encourages book sharing and enhances literacy worldwide.</p>
        </div>
        <div className="vision">
          <h2>🌟 Our Vision</h2>
          <p>To create a world where everyone has access to the books they need to learn, grow, and thrive.</p>
        </div>
      </section>

      <section className="team">
        <h2>👩‍💼 Meet Our Team</h2>
        <div className="team-members">
          {teamMembers.map((member, idx) => (
            <div key={idx} className="team-member-card">
              <img src={member.photo} alt={`${member.name}'s photo`} />
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="call-to-action">
        <h2>Ready to Make a Difference?</h2>
        <p>Your contribution can change someone's life. Donate a book or request one today!</p>
        <div className="buttons">
          <Link to="/donate">
            <button className="btn-donate">Donate a Book</button>
          </Link>
          <Link to="/request">
            <button className="btn-request">Request a Book</button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
