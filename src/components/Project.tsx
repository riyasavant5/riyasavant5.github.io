import React, { useEffect, useRef, useState } from "react";
import Chip from '@mui/material/Chip';
import '../assets/styles/Project.scss';

const projects = [
    {
        title: "Adaptive Display for Motion Sickness",
        date: "Sept 2025",
        event: "Microsoft Global Hackathon 2025",
        description: "Built an AI-driven, real-time fusion to reduce motion sickness in moving environments. Implemented dynamic UI adjustments (parallax, speed and stabilisation).",
        highlight: "Top Hack in Surface India (2025)",
        tags: ["AI", "Real-time Systems", "Display", "Sensors"],
    },
    {
        title: "Ambient Light-based Keyboard Backlight Adjustment",
        date: "2025",
        event: "Microsoft Fix+Hack+Learn 2025",
        description: "Developed a Q-learning RL model to auto-adjust keyboard backlight levels using ALS (Ambient Light Sensor) readings.",
        tags: ["Reinforcement Learning", "Q-Learning", "Sensors"],
    },
    {
        title: "Surface Times",
        date: "Sept 2024",
        event: "Microsoft Global Hackathon 2024",
        description: "AI-powered summariser and weekly newsletter generator for Surface-related updates to tasks, products and top priority bugs.",
        tags: ["AI", "NLP", "Automation"],
    },
    {
        title: "Predictive Parking Place",
        date: "April 2023",
        event: "BMC x Cummins College Hackathon 2023",
        description: "Built a prototype to predict parking slot availability at a destination based on various factors.",
        highlight: "Second Runner Up",
        tags: ["Data Analytics", "Logistic Regression", "Python"],
    },
    {
        title: "Internship Portal for College Website",
        date: "Dec 2022",
        event: "Java Full Stack Development Laboratory",
        description: "Built an internship portal for the official college website with all internship, placement, recruiter, CTC and stipend data.",
        tags: ["Java", "Full Stack", "Web Development"],
    },
    {
        title: "HealthifyMe Clone",
        date: "Nov 2022",
        event: "Android Studio Laboratory",
        description: "Developed a clone of the HealthifyMe app featuring step tracking, hydration monitoring, BMI calculation, sleep analysis, and personalised workout suggestions.",
        tags: ["Android Studio", "Java", "Mobile"],
    },
    {
        title: "Book Recommendation System",
        date: "May 2022",
        event: "Microsoft Engage Mentorship Program",
        description: "Developed a Book Recommendation System using Flask framework.",
        tags: ["Flask", "Python", "Machine Learning"],
    },
];

function Project() {
    const pubRef = useRef<HTMLDivElement>(null);
    const [pubVisible, setPubVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setPubVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.2 }
        );
        if (pubRef.current) observer.observe(pubRef.current);
        return () => observer.disconnect();
    }, []);

    return(
    <div className="projects-container" id="projects">
        <h1>PROJECTS</h1>
        <div className="projects-grid">
            {projects.map((project, index) => (
                <div className="project-card" key={index}>
                    <div className="project-header">
                        <h2>{project.title}</h2>
                        <span className="project-date">{project.date}</span>
                    </div>
                    <p className="project-event">{project.event}</p>
                    <p className="project-description">{project.description}</p>
                    {project.highlight && (
                        <p className="project-highlight">{project.highlight}</p>
                    )}
                    <div className="project-tags">
                        {project.tags.map((tag, i) => (
                            <Chip key={i} className="project-chip" label={tag} size="small" />
                        ))}
                    </div>
                </div>
            ))}
        </div>

        <div ref={pubRef} className={`publications-section ${pubVisible ? 'pub-animate' : ''}`}>
            <div className="publications-label">
                <h1>PUBLICATIONS</h1>
            </div>
            <div className="publications-cards">
                <a href="https://ieeexplore.ieee.org/document/10543381/authors#authors" target="_blank" rel="noreferrer" className="publication-card">
                    <span className="pub-venue">IEEE I2CT, 2024</span>
                    <h2>Universal Cross Lingual Text Classification</h2>
                    <p>Proposed a multilingual SBERT-based strategy for cross-lingual text classification in low-resource languages using blended supervised training and achieved 90-94% accuracy on unseen Indian languages.</p>
                    <p className="pub-location">Pune, India</p>
                    <span className="pub-link">View Paper →</span>
                </a>
                <a href="https://aclanthology.org/2024.paclic-1.68/" target="_blank" rel="noreferrer" className="publication-card">
                    <span className="pub-venue">PACLIC 38, 2024</span>
                    <h2>Towards Building Efficient Sentence BERT Models using Layer Pruning</h2>
                    <p>Demonstrates that layer pruning in Sentence BERT models reduces complexity while maintaining high embedding quality, outperforming similarly sized scratch-trained models.</p>
                    <p className="pub-location">Tokyo, Japan</p>
                    <span className="pub-link">View Paper →</span>
                </a>
            </div>
        </div>
    </div>
    );
}

export default Project;