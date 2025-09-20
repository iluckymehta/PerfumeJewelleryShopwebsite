import React from "react";
import "../Style/about.css";

function About() {
  return (
    <div className="about">
      {/* Hero Section */}
      <header className="hero">
        <div className="hero-content">
          <h1>About Us</h1>
          <p>Luxury Perfume brand committed to excellence.</p>
        </div>
      </header>

      {/* Brand Story Section */}
      <section className="brand-story container text-center">
        <h2><b>Our Story</b></h2>
        <p>
          We are a luxury Perfume brand that has been at the forefront of elegance fredrences.
           we create such nice perfume product that tell a story of the real fregrences.
        </p>
      </section>

      {/* Mission & Vision Section */}
      <section className="mission-vision container text-center">
        <div className="row">
          <div className="col-md-6">
            <h3><b>Our Mission</b></h3>
            <p>To create most unique and real fregrences of the Perfumeshop</p>
          </div>
          <div className="col-md-6">
            <h3><b>Our Vision</b></h3>
            <p>To be the leading luxury Perfume brand that celebrates beauty of raw and real smells.</p>
          </div>
        </div>
      </section>

      {/* Team Introduction Section */}
      {/* <section className="team container text-center">
        <h2>Meet Our Team</h2>
        <div className="row">
          <div className="col-md-4">
            <div className="team-member">
              <img src="\image\member1.jpeg" alt="Team Member 1" className="img-fluid" />
              <h4>Shelina Doe</h4>
              <p>Founder & CEO</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="team-member">
              <img src="\image\member2.jpeg" alt="Team Member 2" className="img-fluid" />
              <h4>Jane Smith</h4>
              <p>Creative Director</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="team-member">
              <img src="\image\member3.jpeg" alt="Team Member 3" className="img-fluid" />
              <h4>Alexender Porter</h4>
              <p>Lead Designer</p>
            </div>
          </div>
        </div>
      </section> */}
    </div>
  );
}

export default About;