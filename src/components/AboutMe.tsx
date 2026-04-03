import React from "react";
import '../assets/styles/AboutMe.scss';

import riyu1 from '../assets/images/Riyu1.jpg';
import riyu2 from '../assets/images/Riyu2.jpg';
import riyu3 from '../assets/images/Riyu3.jpg';
import riyu4 from '../assets/images/Riyu4.jpg';
import riyu5 from '../assets/images/Riyu5.jpg';
import riyu6 from '../assets/images/Riyu6.jpg';
import riyu7 from '../assets/images/Riyu7.jpg';
import riyu8 from '../assets/images/Riyu8.jpg';
import riyu9 from '../assets/images/Riyu9.jpg';

const photos = [riyu1, riyu2, riyu3, riyu4, riyu5, riyu6, riyu7, riyu8, riyu9];

function AboutMe() {
    return (
    <div className="about-section-wrapper" id="about">
        <div className="about-bg-marquee">
            <div className="about-bg-track">
                {[...photos, ...photos].map((photo, index) => (
                    <img key={index} src={photo} alt="" className="about-bg-photo" />
                ))}
            </div>
        </div>
        <div className="about-overlay"></div>
        <div className="about-me-content">
            <h1>ABOUT ME</h1>
            <p>
                Hi, I'm Riya — a Software Engineer passionate about building impactful products 
                and solving complex problems through clean, efficient code. I enjoy working across 
                the full stack, from crafting intuitive user experiences to designing scalable 
                backend systems.
            </p>
            <p>
                When I'm not coding, you'll find me exploring new technologies, contributing to 
                open-source projects, and continuously learning to stay at the forefront of the 
                ever-evolving tech landscape.
            </p>
        </div>
    </div>
    );
}

export default AboutMe;
