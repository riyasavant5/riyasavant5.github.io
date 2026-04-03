import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase } from '@fortawesome/free-solid-svg-icons';
import { VerticalTimeline, VerticalTimelineElement }  from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import '../assets/styles/Timeline.scss'

import microsoftLogo from '../assets/images/Microsoft_logo.png';
import maanticLogo from '../assets/images/maantic_inc.jpg';
import quiksolvLogo from '../assets/images/quicsolv.jpg';

const experiences = [
  {
    title: "Software Engineer",
    company: "MICROSOFT",
    location: "Bengaluru, India",
    date: "July 2024 - Present",
    description: "Developing and optimizing intelligent low-level display system software and drivers for Microsoft Surface devices, focusing on display pipelines, cross-product innovation, and Snapdragon-based platform integration.",
    logo: microsoftLogo,
  },
  {
    title: "Software Engineering Intern",
    company: "MICROSOFT",
    location: "Bengaluru, India",
    date: "June 2023 - July 2023",
    description: "Software Engineering Summer Intern in Surface Devices Display team.",
    logo: microsoftLogo,
  },
  {
    title: "NLP Research Intern",
    company: "L3Cube",
    location: "Pune, India",
    date: "August 2023 - December 2024",
    description: "Research Intern in low-resource Indian languages. Published 2 Research papers with L3Cube.",
    logo: null,
  },
  {
    title: "Software Development Intern",
    company: "Maantic Inc",
    location: "Pune, India",
    date: "August 2023 - November 2023",
    description: "AI/ML implementation in CLM for Salesforce.",
    logo: maanticLogo,
  },
  {
    title: "IoT Intern",
    company: "QuikSolv Technologies Pvt. Ltd.",
    location: "Pune, India",
    date: "October 2022 - December 2022",
    description: "IoT development for Smart Bin project.",
    logo: quiksolvLogo,
  },
];

function Timeline() {
  const [flippedIndex, setFlippedIndex] = React.useState<number | null>(null);

  const handleFlip = (index: number) => {
    setFlippedIndex(flippedIndex === index ? null : index);
  };

  return (
    <div id="history">
      <div className="items-container">
        <h1>CAREER HISTORY</h1>
        <VerticalTimeline>
          {experiences.map((exp, index) => (
            <VerticalTimelineElement
              key={index}
              className="vertical-timeline-element--work"
              contentStyle={{ background: '#1a1a2e', color: 'rgba(255, 255, 255, 0.9)' }}
              contentArrowStyle={{ borderRight: '7px solid #1a1a2e' }}
              date={exp.date}
              iconStyle={{ background: '#8da3de', color: 'rgb(39, 40, 34)' }}
              icon={exp.logo ? <img src={exp.logo} alt={exp.company} className="timeline-logo" /> : <FontAwesomeIcon icon={faBriefcase} />}
            >
              <div className={`flip-card ${flippedIndex === index ? 'flipped' : ''}`} onClick={() => handleFlip(index)}>
                <div className="flip-card-inner">
                  <div className="flip-card-front">
                    <h3 className="vertical-timeline-element-title">{exp.title}</h3>
                    <h4 className="vertical-timeline-element-subtitle">{exp.company}</h4>
                    <p>{exp.location}</p>
                  </div>
                  <div className="flip-card-back">
                    <p>{exp.description}</p>
                  </div>
                </div>
              </div>
            </VerticalTimelineElement>
          ))}
        </VerticalTimeline>
        <p className="career-start-text">RIYA'S CAREER STARTS</p>
      </div>
    </div>
  );
}

export default Timeline;