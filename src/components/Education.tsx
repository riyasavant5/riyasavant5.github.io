import React from "react";
import columbiaLogo from '../assets/images/Columbia.png';
import cumminsLogo from '../assets/images/Cummins.jpg';
import bishopsLogo from '../assets/images/Bishops.png';
import '../assets/styles/Education.scss';

function Education() {
  return (
    <div id="education">
      <div className="items-container">
        <h1>EDUCATION</h1>
        <div className="education-cards">
          <div className="education-card">
            <img src={columbiaLogo} alt="Columbia University" className="school-logo" />
            <div className="education-content">
              <h3>COLUMBIA UNIVERSITY</h3>
              <h4 style={{ color: 'white' }}>Fu College of Engineering and Applied Science</h4>
              <h4>Master of Science in Computer Science <i>(2026 - 2027)</i></h4>
              <div className="education-details">
                <p>New York City, New York</p>
                <p className="grade">GPA: 4.0 / 4.0</p>
              </div>
            </div>
          </div>

          <div className="education-card">
            <img src={cumminsLogo} alt="Cummins College of Engineering" className="school-logo" />
            <div className="education-content">
              <h3>Cummins College of Engineering for Women</h3>
              <h4>Bachelor of Technology in Computer Science <i>(2020 - 2024)</i></h4>
              <div className="education-details">
                <p>Pune, India</p>
                <p className="grade">CGPA: 3.92 / 4.0</p>
              </div>
            </div>
          </div>

          <div className="education-card">
            <img src={bishopsLogo} alt="The Bishop's Co-Ed School" className="school-logo" />
            <div className="education-content">
              <h3>The Bishop's Co-Ed School, Kalyaninagar</h3>
              <h4>Indian School Certificate (ISC) <i>(2018 - 2020)</i></h4>
              <div className="education-details">
                <p>Pune, India</p>
                <p className="grade">95.2%</p>
                <p className="des">Computer Science Topper</p>
              </div>
            </div>
          </div>

          <div className="education-card">
            <img src={bishopsLogo} alt="The Bishop's Co-Ed School" className="school-logo" />
            <div className="education-content">
              <h3>The Bishop's Co-Ed School, Kalyaninagar</h3>
              <h4>Indian Certificate of Secondary Education (ICSE) <i>(2005 - 2018)</i></h4>
              <div className="education-details">
                <p>Pune, India</p>
                <p className="grade">95.0%</p>
                <p className="des">Computer Application: 100/100</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Education;
